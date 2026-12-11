export function resolveCredentialLanguage(
  language: "zh" | "en" | "pt" | "system",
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
