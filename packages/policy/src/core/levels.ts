import type { Level } from "@b4drobot/protocol-base";

export function effectiveLevel(global: Level, override?: Level): Level {
  return override ?? global;
}
