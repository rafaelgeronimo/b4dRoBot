import type { BrainHost } from "@b4drobot/brain-app";

/**
 * Host ports for the headless CLI. There is no Electron, no keychain and no user to answer a file
 * dialog, so every optional port that needs one stays absent and the brain refuses those features
 * with a defined error instead of pretending to support them.
 *
 * Unless the caller supplies a real cipher (the server entry does), the cipher is a plain
 * passthrough: the developer entry point is for scripted checks on a throwaway `--data` directory
 * and must not be used with real credentials.
 */
export function cliHost(options?: {
  pickFolder?: BrainHost["pickFolder"];
  secrets?: BrainHost["secrets"];
  knowledge?: BrainHost["knowledge"];
}): BrainHost {
  return {
    secrets: options?.secrets ?? {
      isAvailable: async () => true,
      encrypt: async (plain) => new TextEncoder().encode(plain),
      decrypt: async (cipher) => new TextDecoder().decode(cipher),
    },
    env: { detect: async () => [], read: async () => undefined },
    ...(options?.pickFolder ? { pickFolder: options.pickFolder } : {}),
    ...(options?.knowledge ? { knowledge: options.knowledge } : {}),
  };
}
