/**
 * The desktop's OS (`process.platform` values), read from the preload bridge. Capability UIs use
 * this instead of `window.b4drobot`, whose full type belongs to the desktop app.
 */
export function hostPlatform(): string | undefined {
  return (globalThis as { b4drobot?: { platform?: string } }).b4drobot?.platform;
}
