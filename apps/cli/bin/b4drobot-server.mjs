#!/usr/bin/env node
import { createRequire } from "node:module";

// Same loader as b4drobot.mjs: the brain ships TypeScript sources that jiti runs directly.
const desktop = createRequire(new URL("../../desktop/package.json", import.meta.url));
const { createJiti } = createRequire(desktop.resolve("vite/package.json"))("jiti");
const jiti = createJiti(import.meta.url, { fsCache: false, moduleCache: false });
const { serverMain } = await jiti.import("../src/server/main.ts");
const code = await serverMain(process.argv.slice(2), process.env);
process.exitCode = code;
// A handle the brain left behind must not keep the process alive until systemd kills it.
setTimeout(() => process.exit(code), 5000).unref();
