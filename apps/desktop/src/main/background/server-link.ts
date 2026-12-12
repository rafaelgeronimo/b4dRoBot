// Server mode: the window attaches to a brain on another machine, reached through the system's SSH.
import { type ChildProcess, execFile, spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createConnection, createServer } from "node:net";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { promisify } from "node:util";
import type { BackgroundWire } from "@b4drobot/protocol/background";
import { connectBackground } from "@b4drobot/sdk/node";
import { z } from "zod";

// A leading dash would be read by ssh as an option, which can run programs on this computer.
const HostSchema = z.string().regex(/^(?!-)[A-Za-z0-9._@-]{1,255}$/);
const LinkFileSchema = z.strictObject({ ssh: HostSchema });
const OfferSchema = z.strictObject({
  type: z.literal("desktop"),
  instance: z.uuid(),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  port: z.number().int().min(1024).max(65_535),
});

export const SERVER_LINK_FILE = "server-link.json";
/** No local process owns this brain; a PID that cannot exist makes every "owner exit" immediate. */
const NO_LOCAL_OWNER = 2_147_483_646;
const SSH_OPTIONS = ["-o", "BatchMode=yes", "-o", "ConnectTimeout=10"];
const TUNNEL_BUDGET_MS = 20_000;

/** The SSH host of the server to use, or undefined for a brain on this computer. */
export async function readServerHost(
  dataDir: string,
  env: Readonly<NodeJS.ProcessEnv>,
): Promise<string | undefined> {
  if (env.B4DROBOT_SERVER_SSH) return HostSchema.parse(env.B4DROBOT_SERVER_SSH);
  let text: string;
  try {
    text = await readFile(join(dataDir, SERVER_LINK_FILE), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
  // A file that exists but is wrong must not silently fall back to a second, local brain.
  // PowerShell 5 writes UTF-8 with a byte order mark.
  return LinkFileSchema.parse(JSON.parse(text.replace(/^﻿/, ""))).ssh;
}

/** The two things asked of the system's ssh; replaced in tests. */
export interface Ssh {
  run(args: string[], signal?: AbortSignal): Promise<string>;
  tunnel(args: string[]): Pick<ChildProcess, "kill" | "once">;
}

const systemSsh: Ssh = {
  async run(args, signal) {
    const { stdout } = await promisify(execFile)("ssh", args, {
      timeout: 30_000,
      maxBuffer: 64 * 1024,
      windowsHide: true,
      signal,
    });
    return stdout;
  },
  tunnel: (args) => spawn("ssh", args, { stdio: "ignore", windowsHide: true }),
};

const freePort = () =>
  new Promise<number>((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      probe.close(() => resolve(typeof address === "object" && address ? address.port : 0));
    });
  });

const accepts = (port: number) =>
  new Promise<boolean>((resolve) => {
    const socket = createConnection({ host: "127.0.0.1", port });
    const done = (ok: boolean) => {
      socket.destroy();
      resolve(ok);
    };
    socket.once("connect", () => done(true));
    socket.once("error", () => done(false));
  });

export async function connectServer(options: {
  host: string;
  dataDir: string;
  receive(message: BackgroundWire): void;
  closed(): void;
  signal?: AbortSignal;
  ssh?: Ssh;
}) {
  const ssh = options.ssh ?? systemSsh;
  let offer: z.infer<typeof OfferSchema>;
  try {
    offer = OfferSchema.parse(
      JSON.parse(
        await ssh.run([...SSH_OPTIONS, "--", options.host, "b4drobot-desktop"], options.signal),
      ),
    );
  } catch {
    options.signal?.throwIfAborted();
    // ssh's own output can name keys, users and hosts; only the step that failed is kept.
    throw new Error("server_link_unavailable");
  }
  const port = await freePort();
  const tunnel = ssh.tunnel([
    ...SSH_OPTIONS,
    "-N",
    "-o",
    "ExitOnForwardFailure=yes",
    "-o",
    "ServerAliveInterval=15",
    "-o",
    "ServerAliveCountMax=3",
    "-L",
    `127.0.0.1:${port}:127.0.0.1:${offer.port}`,
    "--",
    options.host,
  ]);
  let ended = false;
  const stop = () => {
    process.off("exit", stop);
    tunnel.kill();
  };
  const lost = () => {
    ended = true;
  };
  tunnel.once("exit", lost);
  tunnel.once("error", lost);
  process.once("exit", stop);
  try {
    const deadline = Date.now() + TUNNEL_BUDGET_MS;
    while (!(await accepts(port))) {
      if (ended || Date.now() >= deadline) throw new Error("server_link_tunnel_failed");
      await delay(200, undefined, { signal: options.signal });
    }
    const descriptor = {
      protocol: 1,
      instance: offer.instance,
      version: "server",
      endpoint: `tcp:127.0.0.1:${port}`,
      token: offer.token,
      pid: NO_LOCAL_OWNER,
      utilityPid: null,
    };
    const connection = await connectBackground(
      options.dataDir,
      descriptor.version,
      options.receive,
      () => {
        stop();
        options.closed();
      },
      options.signal,
      undefined,
      // The offer came over the authenticated SSH session, which is what proves the owner here.
      { read: async () => descriptor, validateOwner: async () => undefined },
    );
    return {
      ...connection,
      close() {
        connection.close();
        stop();
      },
    };
  } catch (error) {
    stop();
    throw error;
  }
}

const RETRY_CEILING_MS = 10_000;

/**
 * Reaches the server again after the link dropped. A restarting or unreachable server answers with
 * errors for a minute or more, so every failure is retried until the caller gives up.
 */
export async function reconnectServer(
  options: Parameters<typeof connectServer>[0] & { signal: AbortSignal; firstWaitMs?: number },
) {
  let wait = options.firstWaitMs ?? 500;
  for (;;) {
    try {
      return await connectServer(options);
    } catch {
      // The reason is one of the fixed link errors, and the next attempt reports it again.
      options.signal.throwIfAborted();
      await delay(wait, undefined, { signal: options.signal });
      wait = Math.min(wait * 2, RETRY_CEILING_MS);
    }
  }
}
