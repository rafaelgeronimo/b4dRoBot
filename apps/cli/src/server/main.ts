import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { main as runCli } from "../main.ts";
import { createServerSecrets } from "./cipher.ts";
import { desktopClient } from "./desktop.ts";
import { devicesClient } from "./devices.ts";
import { pairClient } from "./pair.ts";
import { controlSocket, serve } from "./serve.ts";
import { stopSignal } from "./stop-signals.ts";

const DEFAULT_BASE_URL = "http://127.0.0.1:20128/v1";
const DEFAULT_VAULTS_DIR = "/srv/b4drobot-vaults";
const DEFAULT_RUNTIME_DIRECTORY = "/run/b4drobot";

class ConfigError extends Error {}

/** Credentials arrive as files systemd mounted for this unit only; their values are never logged. */
async function credential(directory: string, name: string): Promise<Buffer> {
  try {
    return await readFile(join(directory, name));
  } catch {
    throw new ConfigError(`missing credential "${name}" in $CREDENTIALS_DIRECTORY`);
  }
}

function required(env: NodeJS.ProcessEnv, name: string, hint: string): string {
  const value = env[name];
  if (!value) throw new ConfigError(`${name} is not set${hint ? ` (${hint})` : ""}`);
  return value;
}

/**
 * The server entry: the same headless brain as `b4drobot`, but stored secrets are sealed with a
 * master key from a systemd credential and the model endpoint (the local OmniRoute) comes from
 * the unit's configuration instead of the command line.
 *
 * Commands: `serve` (long-running, phones connect through the relay), `pair [runner]` (asks the
 * running server for a pairing code for a phone, or for a computer's runner),
 * `devices [remove <id>]` (lists or removes what is paired), `desktop` (how the desktop app
 * attaches, for the app to run over SSH), and the one-shot `run` / `mcp`.
 *
 * Configuration (environment, set by the unit): `STATE_DIRECTORY` holds the data,
 * `B4DROBOT_SERVER_MODEL` names the model, `B4DROBOT_SERVER_BASE_URL` overrides the endpoint,
 * `B4DROBOT_SERVER_RELAY` is the relay's `wss://` address and `B4DROBOT_SERVER_NAME` the device
 * name phones see; `B4DROBOT_SERVER_DESKTOP_PORT` opens the loopback port for the desktop app and
 * `B4DROBOT_SERVER_VAULTS` names the folder of synced vaults. Credentials: `master-key` (32 bytes) and `omniroute-key` (the endpoint key).
 */
export async function serverMain(argv: string[], env: NodeJS.ProcessEnv): Promise<number> {
  try {
    if (argv[0] === "pair" || argv[0] === "devices" || argv[0] === "desktop") {
      const runtime = env.RUNTIME_DIRECTORY?.split(":")[0] ?? DEFAULT_RUNTIME_DIRECTORY;
      const out = (text: string) => process.stdout.write(text);
      if (argv[0] === "desktop") return await desktopClient(controlSocket(runtime), out);
      if (argv[0] === "pair") {
        if (argv[1] && argv[1] !== "runner") throw new ConfigError("usage: pair [runner]");
        const kind = argv[1] === "runner" ? "runner" : "phone";
        return await pairClient(controlSocket(runtime), out, kind);
      }
      const line = argv[1] === "remove" && argv[2] ? `remove ${argv[2]}` : "devices";
      if (argv[1] && line === "devices") throw new ConfigError("usage: devices [remove <id>]");
      return await devicesClient(controlSocket(runtime), line, out);
    }
    const credentials = required(env, "CREDENTIALS_DIRECTORY", "run under systemd");
    const state = required(env, "STATE_DIRECTORY", "run under systemd").split(":")[0] as string;
    const model =
      env.B4DROBOT_SERVER_MODEL ?? required(env, "B4DROBOT_MODEL", "name the model in server.env");
    const baseUrl = env.B4DROBOT_SERVER_BASE_URL ?? DEFAULT_BASE_URL;
    const master = await credential(credentials, "master-key");
    const secrets = createServerSecrets(master);
    master.fill(0);
    const key = (await credential(credentials, "omniroute-key")).toString("utf8").trim();
    if (!key) throw new ConfigError('credential "omniroute-key" is empty');

    if (argv[0] === "serve") {
      const runtime = required(env, "RUNTIME_DIRECTORY", "RuntimeDirectory= in the unit");
      const desktop = env.B4DROBOT_SERVER_DESKTOP_PORT;
      const desktopPort = desktop ? Number(desktop) : undefined;
      if (
        desktopPort !== undefined &&
        !(Number.isInteger(desktopPort) && desktopPort >= 1024 && desktopPort <= 65_535)
      )
        throw new ConfigError("B4DROBOT_SERVER_DESKTOP_PORT must be a port from 1024 to 65535");
      const stop = stopSignal();
      return await serve({
        dataDir: join(state, "brain"),
        secrets,
        provider: { baseUrl, model, apiKey: key },
        relayUrl: required(env, "B4DROBOT_SERVER_RELAY", "the wss:// address of your relay"),
        deviceName: env.B4DROBOT_SERVER_NAME ?? "Server",
        vaultsDir: env.B4DROBOT_SERVER_VAULTS || DEFAULT_VAULTS_DIR,
        socketPath: controlSocket(runtime.split(":")[0] as string),
        desktopPort,
        signal: stop,
        log: (line) => process.stderr.write(`b4drobot-server: ${line}\n`),
      });
    }

    // `main` reads the key from this variable and removes it before anything else starts.
    process.env.B4DROBOT_API_KEY = key;
    return await runCli(
      [...argv, "--data", join(state, "brain"), "--base-url", baseUrl, "--model", model],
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
