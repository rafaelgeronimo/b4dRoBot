import { type BrowserUiPorts, BrowserUiProvider } from "@b4drobot/browser/ui";
import { SaveLoginPrompt, TakeoverAccounts } from "@b4drobot/credentials/ui";
import type { ReactNode } from "react";
import { PopupMenu } from "../features/execution/PopupMenu.tsx";

const ports: BrowserUiPorts = {
  SaveLoginPrompt,
  TakeoverAccounts,
  PopupMenu,
  onBrowserFrames: (callback) => window.b4drobot.onBrowserFrames(callback),
};
export function BrowserPorts({ children }: { children: ReactNode }) {
  return <BrowserUiProvider ports={ports}>{children}</BrowserUiProvider>;
}
