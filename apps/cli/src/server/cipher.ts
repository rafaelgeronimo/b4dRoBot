import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";

/**
 * Secret storage for the server: AES-256-GCM under a key derived from a 32-byte master key that
 * only ever reaches the process through a systemd credential, never a file in the data directory.
 *
 * Layout of a sealed value: version(1) | nonce(12) | ciphertext | tag(16). The version byte lets a
 * later format coexist with stored values; an unknown one is refused, not guessed.
 */
const VERSION = 1;
const NONCE_BYTES = 12;
const TAG_BYTES = 16;
const MASTER_BYTES = 32;
// Binds a sealed value to this use, so a blob from another store cannot be replayed here.
const CONTEXT = Buffer.from("b4drobot/server-secrets/v1");

export interface SecretsPort {
  isAvailable(): Promise<boolean>;
  encrypt(plain: string): Promise<Uint8Array>;
  decrypt(cipher: Uint8Array): Promise<string>;
}

export class CipherError extends Error {
  constructor(readonly code: "bad_master_key" | "bad_ciphertext") {
    super(code);
  }
}

export function createServerSecrets(master: Uint8Array): SecretsPort {
  if (master.length !== MASTER_BYTES) throw new CipherError("bad_master_key");
  const key = Buffer.from(hkdfSync("sha256", master, Buffer.alloc(0), CONTEXT, 32) as ArrayBuffer);
  return {
    isAvailable: async () => true,
    encrypt: async (plain) => {
      const nonce = randomBytes(NONCE_BYTES);
      const cipher = createCipheriv("aes-256-gcm", key, nonce);
      cipher.setAAD(CONTEXT);
      const body = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
      return Buffer.concat([Buffer.of(VERSION), nonce, body, cipher.getAuthTag()]);
    },
    decrypt: async (sealed) => {
      const bytes = Buffer.from(sealed);
      if (bytes.length < 1 + NONCE_BYTES + TAG_BYTES || bytes[0] !== VERSION)
        throw new CipherError("bad_ciphertext");
      const nonce = bytes.subarray(1, 1 + NONCE_BYTES);
      const tag = bytes.subarray(bytes.length - TAG_BYTES);
      const body = bytes.subarray(1 + NONCE_BYTES, bytes.length - TAG_BYTES);
      try {
        const decipher = createDecipheriv("aes-256-gcm", key, nonce);
        decipher.setAAD(CONTEXT);
        decipher.setAuthTag(tag);
        return Buffer.concat([decipher.update(body), decipher.final()]).toString("utf8");
      } catch {
        // A wrong key and a tampered value look the same on purpose; neither is echoed.
        throw new CipherError("bad_ciphertext");
      }
    },
  };
}
