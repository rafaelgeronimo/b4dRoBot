// Brazilian Portuguese. A key that is not translated yet reads in English.
import { en } from "./en.ts";
import { part01 } from "./pt/part-01.ts";
import { part02 } from "./pt/part-02.ts";
import { part03 } from "./pt/part-03.ts";
import { part04 } from "./pt/part-04.ts";
import { part05 } from "./pt/part-05.ts";
import { part06 } from "./pt/part-06.ts";
import { part07 } from "./pt/part-07.ts";
import { part08 } from "./pt/part-08.ts";
import { part09 } from "./pt/part-09.ts";
import { part10 } from "./pt/part-10.ts";
import { part11 } from "./pt/part-11.ts";
import { part12 } from "./pt/part-12.ts";
import { part13 } from "./pt/part-13.ts";
import type { TranslationKey } from "./zh.ts";

export const pt: Readonly<Record<TranslationKey, string>> = {
  ...en,
  ...part01,
  ...part02,
  ...part03,
  ...part04,
  ...part05,
  ...part06,
  ...part07,
  ...part08,
  ...part09,
  ...part10,
  ...part11,
  ...part12,
  ...part13,
};
