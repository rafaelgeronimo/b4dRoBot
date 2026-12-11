// Brazilian Portuguese. A key that is not translated yet reads in English.
import { en } from "./en.ts";
import { part01 } from "./pt/part-01.ts";
import type { TranslationKey } from "./zh.ts";

export const pt: Readonly<Record<TranslationKey, string>> = {
  ...en,
  ...part01,
};
