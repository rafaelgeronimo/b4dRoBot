import { createConnection } from "node:net";
import { z } from "zod";
import type { Headless } from "../headless.ts";

const Reply = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("devices"),
    items: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        kind: z.enum(["phone", "runner"]),
        online: z.boolean(),
        lastSeenAt: z.string().nullable(),
        revocationPending: z.boolean(),
      }),
    ),
  }),
  z.object({ type: z.literal("removed") }),
  z.object({ type: z.literal("error"), code: z.string() }),
]);
export type DevicesReply = z.infer<typeof Reply>;

/** Server side: answers one `devices` or `remove <id>` line from the control socket. */
export async function deviceRequest(
  client: Headless["client"],
  line: string,
): Promise<DevicesReply> {
  const [command, id] = line.split(" ");
  try {
    if (command === "devices") {
      const page = await client.call("devices.list", {
        limit: 100,
        includeRevocationPending: true,
      });
      return {
        type: "devices",
        items: page.items.map((device) => ({
          id: device.id,
          name: device.name,
          kind: device.kind,
          online: device.online,
          lastSeenAt: device.lastSeenAt,
          revocationPending: !!device.revocationPending,
        })),
      };
    }
    if (command === "remove" && id) {
      await client.call("devices.revoke", { id });
      return { type: "removed" };
    }
    return { type: "error", code: "unknown_command" };
  } catch {
    // The message is fixed on purpose: the brain's error text can quote room data.
    return { type: "error", code: command === "remove" ? "remove_failed" : "list_failed" };
  }
}

/** A device chooses its own name, so nothing in it may steer the operator's terminal. */
const printable = (text: string) => text.replace(/\p{C}/gu, "?");

export function describeReply(reply: DevicesReply): { text: string; code: number } {
  if (reply.type === "error") return { text: `b4drobot-server: ${reply.code}\n`, code: 1 };
  if (reply.type === "removed")
    return { text: "Removed. That device can no longer reach this server.\n", code: 0 };
  if (!reply.items.length) return { text: "No paired devices.\n", code: 0 };
  const lines = reply.items.map((device) => {
    const state = device.revocationPending
      ? "removed, relay cleanup pending (run remove again)"
      : device.online
        ? "online"
        : `last seen ${device.lastSeenAt ?? "never"}`;
    const kind = device.kind === "runner" ? "computer" : "phone";
    return `${printable(device.id)}  ${printable(device.name)}  [${kind}] (${state})`;
  });
  return { text: `${lines.join("\n")}\n`, code: 0 };
}

/** Operator side: sends one line to the running server and prints its answer. */
export function devicesClient(
  socketPath: string,
  line: string,
  out: (text: string) => void,
): Promise<number> {
  return new Promise((resolve) => {
    const socket = createConnection(socketPath);
    let received = "";
    socket.on("error", () => {
      out("b4drobot-server: the server is not running (no control socket)\n");
      resolve(1);
    });
    socket.on("connect", () => socket.write(`${line}\n`));
    socket.on("data", (chunk) => {
      received += chunk.toString("utf8");
    });
    socket.on("end", () => {
      let reply: DevicesReply;
      try {
        reply = Reply.parse(JSON.parse(received));
      } catch {
        reply = { type: "error", code: "bad_reply" };
      }
      const { text, code } = describeReply(reply);
      out(text);
      socket.destroy();
      resolve(code);
    });
  });
}
