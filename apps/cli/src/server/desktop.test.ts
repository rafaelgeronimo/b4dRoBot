import { randomUUID } from "node:crypto";
import type { Port } from "@b4drobot/protocol";
import { IndependentBackgroundStateSchema } from "@b4drobot/protocol/background";
import { connectBackground } from "@b4drobot/sdk/node";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type DesktopOffer, listenForDesktop } from "./desktop.ts";

const closers: Array<() => unknown> = [];
afterEach(async () => {
  for (const close of closers.splice(0).reverse()) await close();
});

/** A brain that answers every request with its method name. */
function fakeBrain() {
  const listeners = new Set<(value: unknown) => void>();
  const seen: Array<{ id: string; method: string }> = [];
  const emit = (value: unknown) => {
    for (const listener of listeners) listener(value);
  };
  const port: Port = {
    post(value) {
      const request = value as { id: string; method: string };
      seen.push(request);
      queueMicrotask(() => emit({ jsonrpc: "2.0", id: request.id, result: request.method }));
    },
    onMessage(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
  return { port, seen, emit };
}

async function connect(offer: DesktopOffer, token = offer.token) {
  const descriptor = {
    protocol: 1,
    instance: offer.instance,
    version: "test",
    endpoint: `tcp:127.0.0.1:${offer.port}`,
    token,
    pid: process.pid,
    utilityPid: null,
  };
  const received: unknown[] = [];
  const connection = await connectBackground(
    "unused",
    "test",
    (message) => {
      if (message.kind === "business") received.push(message.message);
    },
    () => undefined,
    undefined,
    undefined,
    { read: async () => descriptor, validateOwner: async () => undefined },
  );
  closers.push(() => connection.close());
  return { connection, received };
}

async function start() {
  const brain = fakeBrain();
  const listener = await listenForDesktop({ brain: brain.port, port: 0, log: () => undefined });
  closers.push(() => listener.close());
  return { brain, offer: listener.offer };
}

describe("listenForDesktop", () => {
  it("forwards an attached window's requests under its own ids and relays events", async () => {
    const { brain, offer } = await start();
    const { connection, received } = await connect(offer);
    await connection.control({ type: "attach" });
    connection.send({
      kind: "business",
      message: { jsonrpc: "2.0", id: 7, method: "bots.list" },
    });
    await vi.waitFor(() =>
      expect(received).toEqual([{ jsonrpc: "2.0", id: 7, result: "bots.list" }]),
    );
    expect(brain.seen[0]?.id).toMatch(/^desktop:/);
    const event = { jsonrpc: "2.0", method: "bots.changed", params: { seq: 1, payload: {} } };
    brain.emit(event);
    brain.emit({ jsonrpc: "2.0", id: randomUUID(), result: "for someone else" });
    await vi.waitFor(() => expect(received).toHaveLength(2));
    expect(received[1]).toEqual(event);
  });

  it("reports a brain that closing the window leaves running", async () => {
    const { offer } = await start();
    const { connection } = await connect(offer);
    await connection.control({ type: "attach" });
    const state = IndependentBackgroundStateSchema.parse(
      await connection.control({ type: "detach" }),
    );
    expect(state.effectiveExitBehavior).toBe("continue");
    await expect(connection.control({ type: "restart-brain" })).rejects.toThrow();
  });

  it("refuses a wrong token", async () => {
    const { offer } = await start();
    await expect(connect(offer, "0".repeat(64))).rejects.toThrow();
  });
});
