import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createConnection, createServer, type Server } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { framedSocket } from "@b4drobot/sdk/node";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  connectServer,
  readServerHost,
  reconnectServer,
  SERVER_LINK_FILE,
  type Ssh,
} from "./server-link.ts";

const closers: Array<() => unknown> = [];
afterEach(async () => {
  for (const close of closers.splice(0).reverse()) await close();
});

const dataDir = async () => {
  const dir = await mkdtemp(join(tmpdir(), "b4drobot-link-"));
  closers.push(() => rm(dir, { recursive: true, force: true }));
  return dir;
};

const listen = async (server: Server, port: number) => {
  await new Promise<void>((resolve) => server.listen(port, "127.0.0.1", resolve));
  closers.push(() => new Promise((resolve) => server.close(resolve)));
  const address = server.address();
  return typeof address === "object" && address ? address.port : port;
};

const instance = "3f0c6f0e-7d0a-4b8e-9a55-2f5b2b8f6a10";
const token = "a".repeat(64);

/** A server that accepts the token, and an ssh whose tunnel is a local forwarder. */
async function fakeServer() {
  const remote = await listen(
    createServer((socket) => {
      const wire = framedSocket(socket, (message) => {
        if (message.kind === "auth" && message.token === token) {
          wire.send({ kind: "ready", instance });
        }
      });
    }),
    0,
  );
  const calls: string[][] = [];
  const kill = vi.fn(() => true);
  const ssh: Ssh = {
    async run(args) {
      calls.push(args);
      return `${JSON.stringify({ type: "desktop", instance, token, port: remote })}\n`;
    },
    tunnel(args) {
      calls.push(args);
      const [, local] = /^127\.0\.0\.1:(\d+):/.exec(args[args.indexOf("-L") + 1] ?? "") ?? [];
      const forwarder = createServer((socket) => {
        const up = createConnection({ host: "127.0.0.1", port: remote });
        socket.pipe(up).pipe(socket);
        socket.on("error", () => up.destroy());
        up.on("error", () => socket.destroy());
      });
      void listen(forwarder, Number(local));
      return { kill, once: vi.fn() as never };
    },
  };
  return { ssh, calls, kill };
}

describe("server link", () => {
  it("is off without a setting, and reads one from the file or the environment", async () => {
    const dir = await dataDir();
    expect(await readServerHost(dir, {})).toBeUndefined();
    await writeFile(join(dir, SERVER_LINK_FILE), '﻿{"ssh":"home-server"}');
    expect(await readServerHost(dir, {})).toBe("home-server");
    expect(await readServerHost(dir, { B4DROBOT_SERVER_SSH: "me@other" })).toBe("me@other");
  });

  it("refuses a host that ssh would read as an option", async () => {
    const dir = await dataDir();
    await writeFile(join(dir, SERVER_LINK_FILE), '{"ssh":"-oProxyCommand=calc"}');
    await expect(readServerHost(dir, {})).rejects.toThrow();
  });

  it("asks for the offer, opens the tunnel and closes it with the connection", async () => {
    const { ssh, calls, kill } = await fakeServer();
    const connection = await connectServer({
      host: "home-server",
      dataDir: await dataDir(),
      receive: () => undefined,
      closed: () => undefined,
      ssh,
    });
    expect(calls[0]?.slice(-3)).toEqual(["--", "home-server", "b4drobot-desktop"]);
    expect(calls[1]?.slice(-2)).toEqual(["--", "home-server"]);
    connection.close();
    expect(kill).toHaveBeenCalled();
  });

  it("reports one fixed code when the server cannot be asked", async () => {
    const ssh: Ssh = {
      run: async () => {
        throw new Error("Permission denied for me@secret-host");
      },
      tunnel: () => {
        throw new Error("unreachable");
      },
    };
    await expect(
      connectServer({
        host: "home-server",
        dataDir: await dataDir(),
        receive: () => undefined,
        closed: () => undefined,
        ssh,
      }),
    ).rejects.toThrow("server_link_unavailable");
  });
});

describe("reconnectServer", () => {
  it("keeps trying while the server is restarting", async () => {
    const server = await fakeServer();
    let failures = 2;
    const connection = await reconnectServer({
      host: "my-server",
      dataDir: await dataDir(),
      receive: () => undefined,
      closed: () => undefined,
      signal: AbortSignal.timeout(10_000),
      firstWaitMs: 1,
      ssh: {
        ...server.ssh,
        async run(args, signal) {
          if (failures-- > 0) throw new Error("connection refused");
          return server.ssh.run(args, signal);
        },
      },
    });
    closers.push(() => connection.close());
    expect(failures).toBeLessThan(0);
  });

  it("stops when the app gives up", async () => {
    const controller = new AbortController();
    await expect(
      reconnectServer({
        host: "my-server",
        dataDir: await dataDir(),
        receive: () => undefined,
        closed: () => undefined,
        signal: controller.signal,
        firstWaitMs: 1,
        ssh: {
          async run() {
            controller.abort();
            throw new Error("connection refused");
          },
          tunnel: () => ({ kill: () => true, once: (() => undefined) as never }),
        },
      }),
    ).rejects.toThrow();
  });
});
