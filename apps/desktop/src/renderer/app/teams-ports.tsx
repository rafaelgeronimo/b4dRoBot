import { ExternalAgentsCategory } from "@b4drobot/external-agents/ui";
import { useT } from "@b4drobot/renderer-kit";
import { type RoleCategoryExtension, TeamsUiProvider } from "@b4drobot/teams/ui";
import { type ReactNode, useMemo } from "react";

/** New Bot's role browser shows external agents as a category of its own. */
export function TeamsPorts({ children }: { children: ReactNode }) {
  const t = useT();
  const label = t("externalAgents.category");
  const roleCategories = useMemo<RoleCategoryExtension[]>(
    () => [{ id: "external-agents", label, render: () => <ExternalAgentsCategory /> }],
    [label],
  );
  return <TeamsUiProvider roleCategories={roleCategories}>{children}</TeamsUiProvider>;
}
