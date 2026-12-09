import { type Bot, type ModelInfo, resolveThinkingLevel } from "@b4drobot/protocol";

export function normalizedThinking(
  model: Pick<ModelInfo, "reasoning" | "thinkingLevels">,
  thinking: Bot["thinkingLevel"] | null | undefined,
): Bot["thinkingLevel"] {
  return resolveThinkingLevel(model, thinking);
}
