import { ROBOT_AVATARS } from "@b4drobot/teams-contract/robot-avatars";
import { useNavigation, useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { useLinkState, useRuntime, useText } from "../../runtime/context.tsx";
import { confirmLocally } from "../../runtime/local-auth.ts";
import { useAction } from "../../runtime/use-action.ts";
import { BotAvatar } from "../../ui/avatar.tsx";
import { Button, Field, ListCard, SectionTitle, Separator } from "../../ui/controls.tsx";
import { TextAction } from "../../ui/headers.tsx";
import { OptionRow } from "../../ui/sheet.tsx";
import { useToast } from "../../ui/toast.tsx";
import { useRemoteValue } from "../chat/controls/use-remote-value.ts";
import { avatarColors, avatarShapes } from "./avatar-presets.ts";
import { createCustomBot, createRoleBot } from "./calls.ts";
import { Note, SettingsPage } from "./fields.tsx";

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)] as T;

/** A built-in role, or a Bot described in the person's own words. Models are set on the computer. */
export function CreateBotScreen() {
  const t = useText(),
    runtime = useRuntime(),
    mobile = useLinkState(),
    router = useRouter(),
    navigation = useNavigation(),
    toast = useToast();
  const catalog = useRemoteValue(
    "new-bot:roles",
    (signal) => runtime.call("builtin.catalog", undefined, signal),
    ["bots.changed"],
  );
  const action = useAction(`${mobile.selectedId}:new-bot`, mobile.peer);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const ready = !!description.trim() && catalog.online && !action.busy;
  const open = (botId: string) => {
    toast(t("botCreated"));
    // Same as a new group: back from the new chat skips the form, and a left form stays left.
    if (navigation.isFocused()) router.replace(`/conversation/bot/${botId}`);
  };
  const createOwn = () =>
    action.run(async (signal) => {
      const bot = await createCustomBot(
        runtime,
        {
          description: description.trim(),
          ...(name.trim() ? { name: name.trim() } : {}),
          avatarShape: pick(avatarShapes),
          avatarColor: pick(avatarColors),
        },
        signal,
      );
      open(bot.id);
    });
  const createFromRole = (roleId: string) =>
    action.run(async (signal) => {
      const bot = await createRoleBot(
        runtime,
        roleId,
        (unlockSignal) => confirmLocally(t("unlockCreateBot"), t("cancel"), unlockSignal ?? signal),
        signal,
      );
      open(bot.id);
    });
  return (
    <SettingsPage
      title={t("newBot")}
      state={{
        online: catalog.online,
        cached: !catalog.online,
        conflict: false,
        error: action.error ?? catalog.action.error,
      }}
      footer={t("newBotDesktopOnly")}
      left={<TextAction plain title={t("cancel")} onPress={() => router.back()} />}
    >
      <SectionTitle title={t("newBotOwn")} />
      <View style={{ paddingHorizontal: 16, gap: 8 }}>
        <Field
          value={name}
          maxLength={200}
          placeholder={t("newBotName")}
          accessibilityLabel={t("newBotName")}
          onChangeText={setName}
        />
        <Field
          multiline
          value={description}
          maxLength={4000}
          placeholder={t("newBotDescription")}
          accessibilityLabel={t("newBotDescription")}
          onChangeText={setDescription}
        />
        <Button
          title={t(action.busy ? "creatingBot" : "createGroup")}
          variant="primary"
          size="lg"
          disabled={!ready}
          onPress={() => void createOwn()}
        />
      </View>
      <SectionTitle title={t("newBotRoles")} />
      <ListCard>
        {(catalog.value?.roles ?? []).map((role, index) => (
          <View key={role.id}>
            {index > 0 && <Separator />}
            <OptionRow
              title={role.name}
              subtitle={role.unavailable ? t("roleUnavailable") : role.summary}
              lead={
                <BotAvatar
                  bot={{
                    name: role.name,
                    shape: role.avatar.shape,
                    color: role.avatar.color,
                    eyes: role.avatar.eyes,
                    image: ROBOT_AVATARS[role.id],
                  }}
                  size={44}
                />
              }
              disabled={!!role.unavailable || !catalog.online || action.busy}
              onPress={() => void createFromRole(role.id)}
            />
          </View>
        ))}
        {!catalog.value && <Note text={t("loadingRoles")} />}
      </ListCard>
    </SettingsPage>
  );
}
