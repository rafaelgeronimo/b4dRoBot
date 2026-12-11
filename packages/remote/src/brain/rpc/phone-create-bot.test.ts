import { expect, it, vi } from "vitest";
import { restrictPhoneParams } from "./allowlist.ts";
import { phoneSettingsGuard } from "./settings-gate.ts";

it("lets a phone describe a Bot, and nothing else about it", () => {
  expect(() =>
    restrictPhoneParams("bots.create", { description: "Helps me", avatarShape: "blob" }),
  ).not.toThrow();
  for (const extra of [{ model: { provider: "p", id: "m" } }, { systemPrompt: "x" }])
    expect(() => restrictPhoneParams("bots.create", { description: "d", ...extra })).toThrow();
});

it("asks for the phone unlock before creating a role Bot", async () => {
  const audit = vi.fn();
  const guard = phoneSettingsGuard({
    kernel: { dispatch: vi.fn() } as never,
    deviceId: "phone",
    signal: new AbortController().signal,
    audit,
  });
  const signal = new AbortController().signal;
  const request = { roleId: "researcher" };
  await expect(guard("builtin.createBot", request, signal)).rejects.toThrow(
    "remote_unlock_required",
  );
  expect(audit).toHaveBeenCalledWith("builtin.createBot", "unlock_required", { fields: [] });
  const marked = { ...request, phoneUnlock: true };
  expect(() => restrictPhoneParams("builtin.createBot", marked)).not.toThrow();
  await expect(guard("builtin.createBot", marked, signal)).resolves.toEqual(request);
});
