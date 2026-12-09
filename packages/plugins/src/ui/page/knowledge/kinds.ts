import type { KnowledgeKind } from "@b4drobot/plugins-contract/full";
import type { IconName, Tone } from "@b4drobot/ui";

/** One tile per source kind, shared by the tab's rows and the detail panel. */
export const KIND_ICON: Record<KnowledgeKind, IconName> = {
  obsidian: "box",
  folder: "folder",
  notion: "file",
};
export const KIND_TONE: Record<KnowledgeKind, Tone> = {
  obsidian: "violet",
  folder: "amber",
  notion: "teal",
};
