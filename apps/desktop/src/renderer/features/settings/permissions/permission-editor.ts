import type { Permissions, PermissionsPatch } from "@b4drobot/protocol";
export interface PermissionEditorProps {
  data: Permissions;
  disabled: boolean;
  save(patch: PermissionsPatch): Promise<boolean>;
}
