import { EventEmitter } from "node:events";
import { describe, expect, it } from "vitest";
import { stopSignal } from "./stop-signals.ts";

describe("stopSignal", () => {
  it.each(["SIGTERM", "SIGINT"])("aborts on %s and keeps listening", (name) => {
    const target = new EventEmitter();
    const signal = stopSignal(target);
    // What signal-exit sees when it runs after us: it kills the process if it counts only itself.
    let others = 0;
    target.on(name, () => {
      others = target.listenerCount(name) - 1;
    });
    target.emit(name);
    expect(signal.aborted).toBe(true);
    expect(others).toBe(1);
  });
});
