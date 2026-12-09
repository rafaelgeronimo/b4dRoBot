import { posix, win32 } from "node:path";

export interface DataDirOptions {
  platform: NodeJS.Platform;
  env: Readonly<NodeJS.ProcessEnv>;
  homedir: string;
  dev: boolean;
}

export function resolveDataDir({ platform, env, homedir, dev }: DataDirOptions): string {
  if (env.B4DROBOT_DATA_DIR) return env.B4DROBOT_DATA_DIR;
  switch (platform) {
    case "darwin":
      return posix.join(
        homedir,
        "Library",
        "Application Support",
        dev ? "b4dRoBot Dev" : "b4dRoBot",
      );
    case "win32":
      return win32.join(
        env.APPDATA || win32.join(homedir, "AppData", "Roaming"),
        dev ? "b4dRoBot Dev" : "b4dRoBot",
      );
    case "linux":
      return posix.join(
        env.XDG_DATA_HOME || posix.join(homedir, ".local", "share"),
        dev ? "b4drobot-dev" : "b4drobot",
      );
    default:
      throw new Error(`Unsupported platform: ${platform}`);
  }
}
