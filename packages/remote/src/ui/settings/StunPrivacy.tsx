import { type RemoteSettings, remoteStunConnection } from "@b4drobot/remote-contract";
import { SettingsRow, useT } from "@b4drobot/renderer-kit";
import { Chip } from "@b4drobot/ui";

/** Rows inside the Devices 高级 fold (it used to be a section of its own there). */
export function StunPrivacy({ settings, compare }: { settings: RemoteSettings; compare: boolean }) {
  const t = useT();
  const entry = remoteStunConnection(settings, compare);
  return (
    <SettingsRow
      icon="shield"
      tone="green"
      label={`${t("remote.stun.privacy")} · ${entry.addresses.join(" / ")}`}
      note={t("remote.stun.inventory")}
      info={t("remote.stun.disclosure")}
    >
      <Chip tone={entry.enabled ? "ok" : "neutral"}>
        {t(entry.enabled ? "remote.stun.active" : "remote.stun.inactive")}
      </Chip>
    </SettingsRow>
  );
}
