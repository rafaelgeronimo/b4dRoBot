import { createConnection } from "node:net";
import QRCode from "qrcode";

const Line = (value: unknown): value is { type: string; [key: string]: unknown } =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as { type?: unknown }).type === "string";

/**
 * Asks the running server for a pairing code, shows it as a QR code and text, then waits for the
 * phone. The security code printed at the end must match the one the phone shows.
 */
export function pairClient(socketPath: string, out: (text: string) => void): Promise<number> {
  return new Promise((resolve) => {
    const socket = createConnection(socketPath);
    let buffered = "";
    let finished = false;
    const finish = (code: number) => {
      if (finished) return;
      finished = true;
      socket.destroy();
      resolve(code);
    };
    socket.on("error", () => {
      out("b4drobot-server: the server is not running (no control socket)\n");
      finish(1);
    });
    socket.on("connect", () => socket.write("pair\n"));
    socket.on("close", () => finish(finished ? 0 : 1));
    socket.on("data", async (chunk) => {
      buffered += chunk.toString("utf8");
      let newline = buffered.indexOf("\n");
      while (newline >= 0) {
        const raw = buffered.slice(0, newline);
        buffered = buffered.slice(newline + 1);
        newline = buffered.indexOf("\n");
        let message: unknown;
        try {
          message = JSON.parse(raw);
        } catch {
          continue;
        }
        if (!Line(message)) continue;
        if (message.type === "code") {
          out(await QRCode.toString(String(message.payload), { type: "terminal", small: true }));
          out(
            `\nPairing code (valid until ${String(message.expiresAt)}):\n${String(message.payload)}\n`,
          );
          out("\nScan the QR code or paste the code in the phone app. Waiting...\n");
        } else if (message.type === "result") {
          if (message.status === "paired")
            out(
              `Paired. Security code: ${String(message.securityCode ?? "")} (must match the phone)\n`,
            );
          else out(`Pairing ${String(message.status)}.\n`);
          finish(message.status === "paired" ? 0 : 1);
        } else if (message.type === "error") {
          out(`b4drobot-server: ${String(message.code)}\n`);
          finish(1);
        }
      }
    });
  });
}
