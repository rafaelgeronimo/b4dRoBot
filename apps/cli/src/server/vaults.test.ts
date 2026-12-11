import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { serverVaults } from "./vaults.ts";

describe("serverVaults", () => {
  let root: string;
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "b4drobot-vaults-"));
  });
  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });
  const detect = (folder: string) => serverVaults(folder).detect(new AbortController().signal);

  it("offers each folder in the root, without dot folders or files", async () => {
    await mkdir(join(root, "Notes"));
    await mkdir(join(root, "Archive"));
    await mkdir(join(root, ".stversions"));
    await writeFile(join(root, "loose.md"), "x");
    const found = await detect(root);
    expect(found.obsidian.vaults).toEqual([
      { name: "Archive", path: join(root, "Archive") },
      { name: "Notes", path: join(root, "Notes") },
    ]);
  });

  it("finds nothing when the folder does not exist yet", async () => {
    expect((await detect(join(root, "missing"))).obsidian.vaults).toEqual([]);
  });
});
