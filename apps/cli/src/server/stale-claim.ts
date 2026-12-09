import { readFile, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";

const Claim = z.object({ pid: z.number().int().positive() });
/** An unreadable claim this old is a write cut short by a crash, not one still being written. */
const HALF_WRITTEN_MS = 60_000;

/** The command line of a process, or undefined when no process has that id. */
async function linuxCommandLine(pid: number): Promise<string | undefined> {
  // Without /proc there is nothing to check against, so every owner counts as running.
  if (process.platform !== "linux") return "b4drobot";
  try {
    return await readFile(`/proc/${pid}/cmdline`, "utf8");
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "ENOENT" ? undefined : "b4drobot";
  }
}

/**
 * Removes the data-directory claim left by a server process that died without releasing it (power
 * loss, OOM kill, crash), so the unit can restart by itself. Only for the long-running service:
 * systemd runs one instance of it, so two recoveries cannot race, and a unit's processes are all
 * killed with it, so a dead owner leaves no writer behind. A claim whose owner may still be alive
 * is kept.
 */
export async function removeStaleClaim(
  dataDir: string,
  commandLine: (pid: number) => Promise<string | undefined> = linuxCommandLine,
): Promise<boolean> {
  const path = join(dataDir, "headless-owner.lock");
  let text: string;
  let modified: number;
  try {
    text = await readFile(path, "utf8");
    modified = (await stat(path)).mtimeMs;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
  let owner: number | undefined;
  try {
    owner = Claim.parse(JSON.parse(text)).pid;
  } catch {
    if (Date.now() - modified < HALF_WRITTEN_MS) return false;
  }
  // After a reboot the old id may belong to this process or to an unrelated one.
  if (owner !== undefined && owner !== process.pid) {
    if ((await commandLine(owner))?.includes("b4drobot")) return false;
  }
  await unlink(path);
  return true;
}
