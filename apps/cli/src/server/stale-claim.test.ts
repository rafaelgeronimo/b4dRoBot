import { access, mkdtemp, rm, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { removeStaleClaim } from "./stale-claim.ts";

let dataDir: string;
const claim = () => join(dataDir, "headless-owner.lock");
const write = (text: string) => writeFile(claim(), text);
const owned = (pid: number) => write(JSON.stringify({ pid, version: 1 }));
const dead = async () => undefined;

beforeEach(async () => {
  dataDir = await mkdtemp(join(tmpdir(), "b4drobot-claim-"));
});
afterEach(async () => {
  await rm(dataDir, { recursive: true, force: true });
});

describe("removeStaleClaim", () => {
  it("does nothing without a claim", async () => {
    expect(await removeStaleClaim(dataDir, dead)).toBe(false);
  });

  it("removes the claim of a process that is gone", async () => {
    await owned(process.pid + 1);
    expect(await removeStaleClaim(dataDir, dead)).toBe(true);
    await expect(access(claim())).rejects.toThrow();
  });

  it("keeps the claim of a running b4drobot process", async () => {
    await owned(process.pid + 1);
    const running = async () => "node\0/opt/b4drobot/app/apps/cli/bin/b4drobot-server.mjs\0run";
    expect(await removeStaleClaim(dataDir, running)).toBe(false);
    await expect(access(claim())).resolves.toBeUndefined();
  });

  it("removes a claim whose process id was reused", async () => {
    await owned(process.pid + 1);
    expect(await removeStaleClaim(dataDir, async () => "/usr/sbin/cron\0-f")).toBe(true);
    await owned(process.pid);
    expect(await removeStaleClaim(dataDir, async () => "b4drobot")).toBe(true);
  });

  it("removes a half-written claim only once it is old", async () => {
    await write("");
    expect(await removeStaleClaim(dataDir, dead)).toBe(false);
    const past = new Date(Date.now() - 120_000);
    await utimes(claim(), past, past);
    expect(await removeStaleClaim(dataDir, dead)).toBe(true);
  });
});
