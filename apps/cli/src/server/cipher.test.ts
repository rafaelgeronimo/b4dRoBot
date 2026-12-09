import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import { CipherError, createServerSecrets } from "./cipher.ts";

describe("server secrets cipher", () => {
  const master = randomBytes(32);

  it("round-trips text and never stores it readable", async () => {
    const secrets = createServerSecrets(master);
    const sealed = await secrets.encrypt("sk-test-value");
    expect(Buffer.from(sealed).includes(Buffer.from("sk-test-value"))).toBe(false);
    expect(await secrets.decrypt(sealed)).toBe("sk-test-value");
  });

  it("uses a fresh nonce for the same text", async () => {
    const secrets = createServerSecrets(master);
    const [a, b] = [await secrets.encrypt("same"), await secrets.encrypt("same")];
    expect(Buffer.from(a).equals(Buffer.from(b))).toBe(false);
  });

  it("refuses another key, a changed byte, a short blob and an unknown version", async () => {
    const sealed = await createServerSecrets(master).encrypt("x");
    await expect(createServerSecrets(randomBytes(32)).decrypt(sealed)).rejects.toBeInstanceOf(
      CipherError,
    );
    const changed = Buffer.from(sealed);
    const at = changed.length - 20;
    changed[at] = (changed[at] ?? 0) ^ 1;
    await expect(createServerSecrets(master).decrypt(changed)).rejects.toThrow("bad_ciphertext");
    await expect(createServerSecrets(master).decrypt(new Uint8Array(5))).rejects.toThrow(
      "bad_ciphertext",
    );
    const future = Buffer.from(sealed);
    future[0] = 2;
    await expect(createServerSecrets(master).decrypt(future)).rejects.toThrow("bad_ciphertext");
  });

  it("requires a 32-byte master key", () => {
    expect(() => createServerSecrets(randomBytes(16))).toThrow("bad_master_key");
  });
});
