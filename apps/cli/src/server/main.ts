import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { main as runCli } from "../main.ts";
import { createServerSecrets } from "./cipher.ts";

const DEFAULT_BASE_URL = "http://127.0.0.1:20128/v1";

class ConfigError extends Error {}

/** Credentials arrive as files systemd mounted for this unit only; their values are never logged. */
async function credential(directory: string, name: string): Promise<Buffer> {
  try {
    return await readFile(join(directory, name));
  } catch {
    throw new ConfigError(`missing credential "${name}" in $CREDENTIALS_DIRECTORY`);
  }
}

/**
 * The server entry: the same headless brain as `b4drobot`, but stored secrets are sealed with a
 * master key from a systemd credential and the model endpoint (the local OmniRoute) comes from
 * the unit's configuration instead of the command line.
 *
 * Configuration (environment, set by the unit): `STATE_DIRECTORY` holds the data,
 * `B4DROBOT_SERVER_MODEL` names the model, `B4DROBOT_SERVER_BASE_URL` overrides the endpoint.
 * Credentials: `master-key` (32 bytes) and `omniroute-key` (the endpoint's API key).
 */
export async function serverMain(argv: string[], env: NodeJS.ProcessEnv): Promise<number> {
  try {
    const credentials = env.CREDENTIALS_DIRECTORY;
    const state = env.STATE_DIRECTORY?.split(":")[0];
    const model = env.B4DROBOT_SERVER_MODEL;
    if (!credentials) throw new ConfigError("CREDENTIALS_DIRECTORY is not set (run under systemd)");
    if (!state) throw new ConfigError("STATE_DIRECTORY is not set (run under systemd)");
    if (!model) throw new ConfigError("B4DROBOT_SERVER_MODEL is not set");
    const master = await credential(credentials, "master-key");
    const secrets = createServerSecrets(master);
    master.fill(0);
    const key = (await credential(credentials, "omniroute-key")).toString("utf8").trim();
    if (!key) throw new ConfigError('credential "omniroute-key" is empty');
    // `main` reads the key from this variable and removes it before anything else starts.
    process.env.B4DROBOT_API_KEY = key;
    return await runCli(
      [
        ...argv,
        "--data",
        join(state, "brain"),
        "--base-url",
        env.B4DROBOT_SERVER_BASE_URL ?? DEFAULT_BASE_URL,
        "--model",
        model,
      ],
      { secrets },
    );
  } catch (error) {
    // Only configuration errors have messages written for people; anything else may quote values.
    process.stderr.write(
      `b4drobot-server: ${error instanceof ConfigError ? error.message : "startup_failed"}\n`,
    );
    return 1;
  }
}
