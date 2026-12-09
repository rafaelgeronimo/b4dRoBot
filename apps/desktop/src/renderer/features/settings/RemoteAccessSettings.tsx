import { ChannelsSettingsPage } from "@b4drobot/channels/ui";
import { RemoteSettingsPage } from "@b4drobot/remote/ui";
import { useT } from "@b4drobot/renderer-kit";
import { SegmentedControl } from "@b4drobot/ui";
import { useEffect, useState } from "react";
import styles from "./remote-access.module.css";

/** Remote access settings: Phones & computers (paired devices) | Messaging apps. */
export function RemoteAccessSettings({
  initialTab = "devices",
}: {
  initialTab?: "devices" | "messaging";
}) {
  const t = useT();
  const [tab, setTab] = useState<"devices" | "messaging">(initialTab);
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);
  return (
    <div>
      <SegmentedControl
        className={styles.tabs}
        label={t("settings.remote")}
        value={tab}
        options={[
          { value: "devices", label: t("channels.tab.devices") },
          { value: "messaging", label: t("channels.tab.messaging") },
        ]}
        onValueChange={setTab}
      />
      {tab === "devices" ? <RemoteSettingsPage /> : <ChannelsSettingsPage />}
    </div>
  );
}
