// A server has no folder dialog and no Obsidian app. The operator syncs vaults into one folder, and
// the Knowledge tab offers each folder in it, so a client still never names a path for the brain.
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import type { BrainHost } from "@b4drobot/brain-app";

/** The detection contract's own limits. */
const MAX_VAULTS = 50;
const MAX_NAME_UNITS = 200;

export function serverVaults(root: string): NonNullable<BrainHost["knowledge"]> {
  return {
    async detect(signal) {
      const entries = await readdir(root, { withFileTypes: true }).catch(
        (error: NodeJS.ErrnoException) => {
          // No folder yet means nothing was synced; anything else is a setup problem to report.
          if (error.code === "ENOENT") return [];
          throw error;
        },
      );
      signal.throwIfAborted();
      const vaults = entries
        // Symlinks are skipped so that what is offered stays inside the folder the operator chose.
        // Dot folders are Syncthing's markers and version history, not vaults.
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
        .filter((entry) => entry.name.length <= MAX_NAME_UNITS)
        .map((entry) => ({ name: entry.name, path: join(root, entry.name) }))
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, MAX_VAULTS);
      return { obsidian: { installed: false, vaults }, notion: { installed: false } };
    },
  };
}
