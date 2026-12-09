import { createHash, randomUUID } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

export const builtinModelKey = "blink-multilingual-64m-int8-be9afd08";
// The author's own repository, pinned to one revision; size and SHA-256 pin the content.
const revision = "be9afd08023ccaee679d5a8039c05dc16e3c6d38";
export const builtinModelUrl = `https://huggingface.co/minishlab/blink-multilingual-64M-int8/resolve/${revision}/`;
type Pin = { bytes: number; sha256: string };
const pins = new Map<string, Pin>([
  [
    "model.safetensors",
    {
      bytes: 64_000_088,
      sha256: "728507cfe6788644c6186c18d883c3804468cd14fa317d938a596c12b34df88d",
    },
  ],
  [
    "tokenizer.json",
    {
      bytes: 11_647_800,
      sha256: "ef35c27d219591f17dede1e0c14f4c5b9ccf5240faad4b1bb24bcbf51470b97d",
    },
  ],
]);

export type SemanticFailure =
  | "download"
  | "checksum"
  | "disk_full"
  | "index"
  | "ollama_unavailable"
  | "unsupported";

export class SemanticError extends Error {
  constructor(readonly reason: SemanticFailure) {
    super(reason);
  }
}

export function semanticFailure(error: unknown): SemanticFailure {
  if (error instanceof SemanticError) return error.reason;
  const cause = error as (NodeJS.ErrnoException & { errcode?: number }) | undefined;
  if (cause?.code === "ENOSPC" || ((cause?.errcode ?? 0) & 255) === 13) return "disk_full";
  return "index";
}

export async function installedModel(directory: string) {
  try {
    for (const [name, pin] of pins)
      if ((await stat(join(directory, name))).size !== pin.bytes) return false;
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return false;
  }
}

async function verifyFile(path: string, pin: Pin, signal: AbortSignal) {
  const hash = createHash("sha256");
  let bytes = 0;
  const input = createReadStream(path, { signal });
  for await (const chunk of input) {
    bytes += (chunk as Buffer).length;
    if (bytes > pin.bytes) throw new SemanticError("checksum");
    hash.update(chunk as Buffer);
  }
  if (bytes !== pin.bytes || hash.digest("hex") !== pin.sha256) throw new SemanticError("checksum");
}

/** Reads the model files, checking the very bytes that are about to be used. */
export async function readModel(directory: string, signal: AbortSignal) {
  const files = new Map<string, Buffer>();
  for (const [name, pin] of pins) {
    const data = await readFile(join(directory, name), { signal });
    if (data.length !== pin.bytes || createHash("sha256").update(data).digest("hex") !== pin.sha256)
      throw new SemanticError("checksum");
    files.set(name, data);
  }
  return files;
}

async function download(
  fetcher: typeof fetch,
  url: string | undefined,
  source: string | undefined,
  destination: string,
  limit: number,
  signal: AbortSignal,
) {
  let stream: Readable;
  if (source) stream = createReadStream(source, { signal });
  else {
    try {
      // Hugging Face answers with a redirect to its file hosts; the SHA-256 is what is trusted.
      const response = await fetcher(url ?? "", { credentials: "omit", signal });
      if (!response.ok || !response.body) throw new SemanticError("download");
      const reader = response.body.getReader();
      stream = Readable.from(
        (async function* () {
          let finished = false;
          try {
            while (!finished) {
              const read = await reader.read();
              finished = read.done;
              if (!read.done) yield read.value;
            }
          } finally {
            try {
              if (!finished) await reader.cancel();
            } finally {
              reader.releaseLock();
            }
          }
        })(),
      );
    } catch {
      // Do not include proxy errors, URLs or server content in diagnostics.
      signal.throwIfAborted();
      throw new SemanticError("download");
    }
  }
  let bytes = 0;
  const cap = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      bytes += chunk.length;
      callback(bytes > limit ? new SemanticError("checksum") : null, chunk);
    },
  });
  try {
    await pipeline(stream, cap, createWriteStream(destination, { flags: "wx", mode: 0o600 }), {
      signal,
    });
  } catch (error) {
    signal.throwIfAborted();
    const reason = semanticFailure(error);
    throw new SemanticError(reason === "index" ? "download" : reason);
  }
}

/** `source` is a local folder holding the same files, for development. */
export async function ensureModel(
  directory: string,
  fetcher: typeof fetch,
  source: string | undefined,
  signal: AbortSignal,
) {
  if (await installedModel(directory)) {
    for (const [name, pin] of pins) await verifyFile(join(directory, name), pin, signal);
    return;
  }
  await mkdir(directory, { recursive: true, mode: 0o700 });
  // A hard kill may leave a partial file. The brain owns this data directory exclusively.
  for (const file of await readdir(directory))
    if (file.endsWith(".part")) await rm(join(directory, file), { force: true });
  for (const [name, pin] of pins) {
    const target = join(directory, name);
    const part = `${target}.${randomUUID()}.part`;
    try {
      await download(
        fetcher,
        new URL(name, builtinModelUrl).href,
        source ? join(source, name) : undefined,
        part,
        pin.bytes,
        signal,
      );
      await verifyFile(part, pin, signal);
      await rename(part, target);
    } finally {
      await rm(part, { force: true });
    }
  }
}
