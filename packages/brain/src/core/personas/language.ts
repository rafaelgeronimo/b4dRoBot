import type { Settings } from "@b4drobot/protocol-base";

export function resolvePersonaLanguage(
  language: Settings["language"],
  locale: string,
): "zh" | "en" {
  return language === "system"
    ? locale.toLowerCase().startsWith("zh")
      ? "zh"
      : "en"
    : language === "zh"
      ? "zh"
      : "en";
}
