// Lets the desktop app use this server's brain instead of starting its own.
import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { createConnection, createServer, type Server, type Socket } from "node:net";
import { type BackgroundWire, Methods, type Port, RpcErrorCodes } from "@b4drobot/protocol";
import { createBackgroundHeartbeat, framedSocket } from "@b4drobot/sdk/node";
import { z } from "zod";

/**
 * What the desktop app needs to attach. It travels only over the operator's own SSH session: the
 * token is kept in memory and handed out through the owner-only control socket, so it never sits
 * in a file that a tool of the agent could read.
 */
export const DesktopOfferSchema = z.strictObject({
  type: z.literal("desktop"),
  instance: z.uuid(),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  port: z.number().int().min(1024).max(65_535),
});
export type DesktopOffer = z.infer<typeof DesktopOfferSchema>;

const RequestSchema = z.strictObject({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string().max(100), z.number().int().safe(), z.null()]),
  method: z.string().max(100),
  params: z.unknown().optional(),
});

const MAX_CLIENTS = 4;
const MAX_PENDING = 64;
const AUTH_MS = 5_000;

interface Client {
  send(message: BackgroundWire): void;
  attached: boolean;
  pending: Map<string, string | number | null>;
}

/** Same framed protocol as the app's own background service, minus what needs a screen. */
export async function listenForDesktop(options: {
  brain: Port;
  /** 0 picks a free port. Always bound to loopback: the way in from outside is SSH. */
  port: number;
  log(line: string): void;
}): Promise<{ offer: DesktopOffer; close(): Promise<void> }> {
  const instance = randomUUID();
  const token = randomBytes(32).toString("hex");
  const startedAt = new Date().toISOString();
  const clients = new Set<Client>();
  const sockets = new Set<Socket>();

  const state = () => ({
    lifecycle: "ready" as const,
    instance,
    startedAt,
    version: "server",
    brainPhase: "working" as const,
    // Closing the window must never stop a brain that phones are also using.
    preferences: { exitBehavior: "continue" as const, startAtLogin: false },
    effectiveExitBehavior: "continue" as const,
    clients: clients.size,
    management: {
      kind: "systemd-user" as const,
      available: false,
      registered: null,
      enabled: null,
      reason: "platform_unverified" as const,
    },
  });

  const accept = (socket: Socket) => {
    if (sockets.size >= MAX_CLIENTS) {
      socket.destroy();
      return;
    }
    sockets.add(socket);
    let client: Client | undefined;
    let heartbeat: ReturnType<typeof createBackgroundHeartbeat> | undefined;
    const timer = setTimeout(() => socket.destroy(), AUTH_MS);
    const wire = framedSocket(
      socket,
      (message) => {
        if (!client) {
          if (
            message.kind !== "auth" ||
            message.clientKind ||
            message.instance !== instance ||
            !timingSafeEqual(Buffer.from(message.token), Buffer.from(token))
          ) {
            socket.destroy();
            return;
          }
          clearTimeout(timer);
          wire.authenticated();
          client = { send: wire.send, attached: false, pending: new Map() };
          clients.add(client);
          wire.send({ kind: "ready", instance });
          heartbeat = createBackgroundHeartbeat({
            send: wire.send,
            failed: () => socket.destroy(),
          });
          options.log("desktop_connected");
          return;
        }
        if (heartbeat?.receive(message)) return;
        if (message.kind === "control") {
          const { type } = message.control;
          if (type === "attach") client.attached = true;
          // Restarting the brain and its diagnostics belong to the server's operator.
          if (type === "restart-brain" || type === "brain-state" || type === "diagnostics")
            wire.send({
              kind: "reply",
              id: message.id,
              ok: false,
              code: RpcErrorCodes.unsupported,
            });
          else
            wire.send({
              kind: "reply",
              id: message.id,
              ok: true,
              result: type === "state" || type === "detach" ? state() : null,
            });
          if (type === "detach") client.attached = false;
          return;
        }
        // There is no screen here to answer for, and no browser frames to acknowledge.
        if (message.kind !== "business") return;
        const request = RequestSchema.safeParse(message.message);
        const method = request.success ? request.data.method : "";
        const schema = Object.hasOwn(Methods, method)
          ? (Methods as unknown as Record<string, { params: z.ZodType }>)[method]
          : undefined;
        if (
          !client.attached ||
          !request.success ||
          !schema?.params.safeParse(request.data.params).success
        ) {
          socket.destroy();
          return;
        }
        if (client.pending.size >= MAX_PENDING) {
          wire.send({
            kind: "business",
            message: {
              jsonrpc: "2.0",
              id: request.data.id,
              error: { code: RpcErrorCodes.busy, message: "background_busy" },
            },
          });
          return;
        }
        const route = `desktop:${randomUUID()}`;
        client.pending.set(route, request.data.id);
        options.brain.post({ ...request.data, id: route });
      },
      4096,
    );
    socket.once("close", () => {
      clearTimeout(timer);
      heartbeat?.dispose();
      sockets.delete(socket);
      if (client && clients.delete(client)) options.log("desktop_disconnected");
    });
  };

  const deliver = (client: Client, message: unknown) => {
    try {
      client.send({ kind: "business", message });
    } catch {
      // The socket is already being torn down; its close handler removes the client.
    }
  };
  const off = options.brain.onMessage((message) => {
    if (!message || typeof message !== "object") return;
    if (!("id" in message)) {
      for (const client of clients) if (client.attached) deliver(client, message);
      return;
    }
    for (const client of clients) {
      const original = client.pending.get(String(message.id));
      if (original === undefined) continue;
      client.pending.delete(String(message.id));
      deliver(client, { ...message, id: original });
      return;
    }
  });

  const server: Server = createServer(accept);
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(options.port, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : options.port;
  return {
    offer: { type: "desktop", instance, token, port },
    async close() {
      off();
      for (const socket of sockets) socket.destroy();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}

/** `desktop`: asks the running server how to attach and prints it as one JSON line. */
export function desktopClient(socketPath: string, out: (text: string) => void): Promise<number> {
  return new Promise((resolve) => {
    const socket = createConnection(socketPath);
    let buffered = "";
    socket.setEncoding("utf8");
    socket.once("connect", () => socket.write("desktop\n"));
    socket.on("data", (chunk) => {
      buffered += chunk;
    });
    socket.once("error", () => {
      out("The server is not running (no control socket).\n");
      resolve(1);
    });
    socket.once("close", (hadError) => {
      if (hadError) return;
      const line = buffered.split("\n")[0] ?? "";
      let offered = false;
      try {
        offered = DesktopOfferSchema.safeParse(JSON.parse(line)).success;
      } catch {
        // An empty or cut-off reply is reported like a disabled feature below.
      }
      out(
        offered
          ? `${line}\n`
          : "The desktop connection is off. Set B4DROBOT_SERVER_DESKTOP_PORT in server.env and restart.\n",
      );
      resolve(offered ? 0 : 1);
    });
  });
}
