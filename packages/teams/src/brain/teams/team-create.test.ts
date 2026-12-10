import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { AvatarImageSchema } from "@b4drobot/protocol";
import { BotsRepo, runMigrations } from "@b4drobot/storage";
import { ROBOT_AVATARS } from "@b4drobot/teams-contract";
import { expect, it } from "vitest";
import { loadBuiltin } from "../builtin/load.ts";
import { createTeam } from "./team-create.ts";

it("gives every built-in role a robot head a Bot can store", async () => {
  const content = await loadBuiltin(fileURLToPath(new URL("../../../builtin", import.meta.url)));
  const roles = [...content.roles.keys()].sort();
  expect(Object.keys(ROBOT_AVATARS).sort()).toEqual([...roles, "custom"].sort());
  for (const image of Object.values(ROBOT_AVATARS)) {
    expect(AvatarImageSchema.safeParse(image).success).toBe(true);
    // The phone only caches pictures up to 64 KiB.
    expect(image.length).toBeLessThanOrEqual(64 * 1024);
  }

  using db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys=ON");
  runMigrations(db);
  const template = content.roles.get("code-reviewer")?.en.template;
  if (!template) throw new Error("code-reviewer is missing");
  const made = createTeam(
    { db, language: "en", redact: (text) => text, introduce: () => {} },
    { template },
  );
  const bot = new BotsRepo(db).list().find((entry) => entry.role?.id === "code-reviewer");
  expect(made).toBeDefined();
  expect(bot?.avatarImage).toBe(ROBOT_AVATARS["code-reviewer"]);
});
