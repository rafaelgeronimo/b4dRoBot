import { describe, expect, it, vi } from "vitest";
import type { Headless } from "../headless.ts";
import { describeReply, deviceRequest } from "./devices.ts";

const fake = (call: (method: string, params: unknown) => unknown) =>
  ({
    call: vi.fn(async (method, params) => call(method, params)),
  }) as unknown as Headless["client"];

const phone = {
  id: "abc",
  name: "Phone",
  kind: "phone" as const,
  online: false,
  lastSeenAt: "2026-01-02T03:04:05.000Z",
};

describe("deviceRequest", () => {
  it("lists devices without anything beyond what the operator needs", async () => {
    const client = fake(() => ({ items: [{ ...phone, securityCode: "123456" }] }));
    const reply = await deviceRequest(client, "devices");
    expect(reply).toEqual({ type: "devices", items: [{ ...phone, revocationPending: false }] });
    expect(describeReply(reply).text).toBe(
      "abc  Phone  [phone] (last seen 2026-01-02T03:04:05.000Z)\n",
    );
  });

  it("removes the device it was given", async () => {
    const client = fake(() => ({ ok: true }));
    expect(await deviceRequest(client, "remove abc")).toEqual({ type: "removed" });
    expect(client.call).toHaveBeenCalledWith("devices.revoke", { id: "abc" });
  });

  it("answers a fixed code when the brain refuses", async () => {
    const client = fake(() => {
      throw new Error("room secret");
    });
    expect(await deviceRequest(client, "remove abc")).toEqual({
      type: "error",
      code: "remove_failed",
    });
    expect(await deviceRequest(client, "remove")).toEqual({
      type: "error",
      code: "unknown_command",
    });
  });
});

describe("describeReply", () => {
  it("neutralises control characters in a device name", () => {
    const items = [{ ...phone, name: "a\u001b[2Jb", online: true, revocationPending: false }];
    expect(describeReply({ type: "devices", items }).text).toBe("abc  a?[2Jb  [phone] (online)\n");
  });
});
