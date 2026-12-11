import { mkdtemp, realpath, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { createFileTools, fileIdentity } from "../index.ts";

describe("folders made for a new file", () => {
  // Windows has no POSIX permission bits.
  it.skipIf(process.platform === "win32")("follow the umask like the file does", async () => {
    const root = await realpath(await mkdtemp(join(tmpdir(), "b4drobot-mode-")));
    try {
      const identity = fileIdentity(await stat(root, { bigint: true }));
      await createFileTools().writeFile({
        path: join(root, "new", "note.md"),
        cwd: root,
        writeRoots: [root],
        rootIdentities: [{ canonicalPath: root, ...identity, role: "primary" }],
        content: "x",
        signal: new AbortController().signal,
      });
      expect((await stat(join(root, "new"))).mode & 0o777).toBe(0o777 & ~process.umask());
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
