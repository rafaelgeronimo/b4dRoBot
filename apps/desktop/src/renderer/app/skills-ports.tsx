import { BrowserPane } from "@b4drobot/browser/ui";
import { useConnectionChoices } from "@b4drobot/plugins/ui";
import { useRoutineNavigation } from "@b4drobot/routines/ui";
import { type SkillsUiPorts, SkillsUiProvider } from "@b4drobot/skills/ui";
import type { ReactNode } from "react";
import { PanelMenu } from "../features/workspace/profile/PanelMenu.tsx";

const ports: SkillsUiPorts = { BrowserPane, PanelMenu, useRoutineNavigation, useConnectionChoices };
export function SkillsPorts({ children }: { children: ReactNode }) {
  return <SkillsUiProvider ports={ports}>{children}</SkillsUiProvider>;
}
