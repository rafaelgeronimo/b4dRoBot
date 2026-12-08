import { type ChatPeer, updateChatBots } from "@b4drobot/client-core";
import type { MethodParams } from "@b4drobot/protocol";

export {
  choosePiModel,
  configureOllama,
  providerIdentity,
  registerOllama,
  saveKey,
  testProvider,
  validateCustom,
  writeCredential,
} from "@b4drobot/models/ui";
export { requirePeer, SetupError } from "@b4drobot/renderer-kit";
export async function updateBot(peer: ChatPeer, params: MethodParams["bots.update"]) {
  const bot = await peer.call("bots.update", params);
  // All cached topics for this Bot share the confirmed result; unrelated Bots keep their own state.
  updateChatBots(peer, bot);
  return bot;
}
