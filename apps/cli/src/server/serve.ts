import { chmod, rm } from "node:fs/promises";
import { createServer, type Socket } from "node:net";
import { join } from "node:path";
import { createHeadless } from "../headless.ts";
import type { cliHost } from "../host.ts";
import { configureModel, targetBot } from "../run.ts";
import { listenForDesktop } from "./desktop.ts";
import { deviceRequest } from "./devices.ts";
import { removeStaleClaim } from "./stale-claim.ts";
import { serverVaults } from "./vaults.ts";

export interface ServeConfig {
  /** The brain's data directory (inside the unit's state directory). */
  dataDir: string;
  secrets: ReturnType<typeof cliHost>["secrets"];
  provider: { baseUrl: string; model: string; apiKey: string };
  /** A `wss://` address of the operator's own relay. Setting it is the consent to use it. */
  relayUrl: string;
  deviceName: string;
  /** The folder whose subfolders the Knowledge tab offers as vaults. */
  vaultsDir: string;
  socketPath: string;
  /** Loopback port for the desktop app; absent keeps that way in closed. */
  desktopPort?: number;
  signal: AbortSignal;
  log(line: string): void;
}

const SHUTDOWN_MS = 20_000;

/** One line of JSON per message; the pairing client reads them in order. */
const send = (socket: Socket, message: object) => socket.write(`${JSON.stringify(message)}\n`);

/**
 * The long-running server: the headless brain with the remote link on, so paired phones reach it
 * through the relay even when the desktop is off. Pairing is requested over a local socket
 * because the brain allows exactly one process in its data directory.
 */
export async function serve(config: ServeConfig): Promise<number> {
  if (await removeStaleClaim(config.dataDir)) config.log("removed_stale_claim");
  const owner = createHeadless(config.dataDir, {
    secrets: config.secrets,
    knowledge: serverVaults(config.vaultsDir),
  });
  const { client } = owner;
  let pairing = false;
  let desktop: Awaited<ReturnType<typeof listenForDesktop>> | undefined;
  const listener = createServer((socket) => {
    socket.on("error", () => socket.destroy());
    socket.once("data", async (chunk) => {
      const line = chunk.toString("utf8").split("\n")[0] ?? "";
      if (line === "desktop") {
        send(socket, desktop?.offer ?? { type: "error", code: "desktop_disabled" });
        socket.end();
        return;
      }
      if (line !== "pair" && line !== "pair runner") {
        send(socket, await deviceRequest(client, line));
        socket.end();
        return;
      }
      if (pairing) {
        send(socket, { type: "error", code: "pairing_busy" });
        socket.end();
        return;
      }
      pairing = true;
      const dropped = new AbortController();
      socket.once("close", () => dropped.abort());
      try {
        const started = await client.call(
          "devices.pairStart",
          line === "pair runner" ? { kind: "runner" } : undefined,
        );
        send(socket, { type: "code", payload: started.payload, expiresAt: started.expiresAt });
        for (;;) {
          if (dropped.signal.aborted) {
            await client.call("devices.pairCancel", { id: started.id }).catch(() => undefined);
            break;
          }
          const status = await client.call("devices.pairStatus", { id: started.id });
          if (status.status !== "waiting") {
            send(socket, {
              type: "result",
              status: status.status,
              ...(status.securityCode ? { securityCode: status.securityCode } : {}),
            });
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, 1_000));
        }
      } catch {
        // The message is fixed on purpose: the brain's error text can quote room data.
        send(socket, { type: "error", code: "pair_failed" });
      } finally {
        pairing = false;
        socket.end();
      }
    });
  });

  const stop = async (code: number) => {
    listener.close();
    await desktop?.close();
    await rm(config.socketPath, { force: true });
    const timer = setTimeout(() => {
      config.log("shutdown_timeout");
      process.exit(1);
    }, SHUTDOWN_MS);
    timer.unref();
    try {
      await owner.stop();
      return code;
    } catch {
      config.log("shutdown_failed");
      return 1;
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    await owner.ready;
    const botId = await targetBot(client, undefined);
    await configureModel(client, botId, {
      ...config.provider,
      api: "openai-completions",
      contextWindow: 128_000,
    });
    const settings = await client.call("remote.settings.get", undefined);
    if (
      !settings.enabled ||
      settings.relay !== "custom" ||
      settings.relayUrl !== config.relayUrl ||
      settings.desktopName !== config.deviceName
    )
      await client.call("remote.settings.set", {
        expectedVersion: settings.version,
        patch: {
          enabled: true,
          relay: "custom",
          relayUrl: config.relayUrl,
          desktopName: config.deviceName,
          keepAwake: false,
        },
        disclosureAccepted: true,
      });
    if (config.desktopPort !== undefined)
      desktop = await listenForDesktop({
        brain: owner.port,
        port: config.desktopPort,
        log: config.log,
      });
    await rm(config.socketPath, { force: true });
    await new Promise<void>((resolve, reject) => {
      listener.once("error", reject);
      listener.listen(config.socketPath, resolve);
    });
    await chmod(config.socketPath, 0o600);
    const status = await client.call("remote.status", undefined);
    config.log(`ready remote=${status.reason}`);
  } catch (error) {
    config.log(`startup_failed ${error instanceof Error ? error.message.slice(0, 80) : ""}`);
    return await stop(1);
  }

  await new Promise<void>((resolve) => {
    if (config.signal.aborted) resolve();
    config.signal.addEventListener("abort", () => resolve(), { once: true });
  });
  config.log("stopping");
  return await stop(0);
}

export const controlSocket = (runtimeDirectory: string) => join(runtimeDirectory, "control.sock");
