import { agentDelegationToolGroup, agentDelegationTools } from "@b4drobot/external-agents-contract";
import { knowledgeToolGroup, knowledgeTools, pluginInstallTools } from "@b4drobot/plugins-contract";
import {
  appCapabilityTools,
  type CapabilityToolGroup,
  type CapabilityToolSpec,
} from "@b4drobot/protocol-base";
import {
  phoneToolGroup,
  phoneTools,
  runnerToolGroup,
  runnerTools,
} from "@b4drobot/remote-contract";
import { routineToolGroup, routineTools } from "@b4drobot/routines-contract";
import { skillReferenceTools } from "@b4drobot/skills-contract";
import { piHealthTools, piManagerTools, piSettingsTools } from "@b4drobot/teams-contract";

import { videoToolGroup, videoTools } from "@b4drobot/videos-contract";

/**
 * Model-facing tools the enabled capabilities contribute, composed here at the
 * aggregation layer like their RPC schemas, so the brain kernel can build its static tool catalog
 * without naming any capability. Adding a capability's tools is one spread here.
 */
export const capabilityTools = {
  ...appCapabilityTools,
  ...routineTools,
  ...phoneTools,
  ...runnerTools,
  ...knowledgeTools,
  ...pluginInstallTools,
  ...agentDelegationTools,
  ...skillReferenceTools,
  ...piManagerTools,
  ...piHealthTools,
  ...piSettingsTools,
  ...videoTools,
} as const satisfies Record<string, CapabilityToolSpec>;

export const capabilityToolGroups = [
  routineToolGroup,
  phoneToolGroup,
  runnerToolGroup,
  knowledgeToolGroup,
  agentDelegationToolGroup,
  videoToolGroup,
] as const satisfies readonly CapabilityToolGroup[];

export type CapabilityToolName = keyof typeof capabilityTools;

/** The same specs widened, for code that iterates and reads optional fields (group, rule). */
export const capabilityToolSpecs: Readonly<Record<string, CapabilityToolSpec>> = capabilityTools;

export function isCapabilityTool(name: string): name is CapabilityToolName {
  return Object.hasOwn(capabilityTools, name);
}
