import type { MethodParams } from "@b4drobot/protocol";
import { useNavigation, useT } from "@b4drobot/renderer-kit";
import { Button, IconTile } from "@b4drobot/ui";

export function ShareTeamButton({
  target,
  disabled = false,
  role,
}: {
  target: MethodParams["teams.export"];
  disabled?: boolean;
  role?: "menuitem";
}) {
  const { openWorkspace } = useNavigation();
  const t = useT();
  return (
    <Button
      role={role}
      variant="pill"
      disabled={disabled}
      onClick={() => openWorkspace({ name: "share", target })}
    >
      {role === "menuitem" && <IconTile icon="send" tone="teal" size="sm" />}
      {t("workspace.share")}
    </Button>
  );
}
