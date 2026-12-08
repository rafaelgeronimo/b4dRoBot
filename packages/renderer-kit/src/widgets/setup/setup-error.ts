import type { TranslationKey } from "@b4drobot/i18n";
import type { Peer } from "../../rpc/context.ts";
export class SetupError extends Error {
  constructor(readonly key: TranslationKey) {
    super(key);
  }
}

export function requirePeer(peer: Peer | null): Peer {
  if (!peer) throw new SetupError("setup.disconnected");
  return peer;
}
