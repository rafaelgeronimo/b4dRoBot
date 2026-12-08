import type { LoadExtensionsResult, SettingsManager } from "@earendil-works/pi-coding-agent";
import { AgentError } from "../core/errors.ts";
import type { LocalToolPorts } from "../core/types.ts";
import { loadPiSdk } from "../runtime/pi-sdk.ts";
import type { SessionAdditions } from "../session/session-additions.ts";
import { activityExtension } from "./b4drobot-activity.ts";
import { b4drobotAppsExtension, isConnectorTool } from "./b4drobot-apps.ts";
import { b4drobotCapabilitiesExtension } from "./b4drobot-capabilities.ts";
import { policyExtension } from "./b4drobot-policy.ts";
import { toolsExtension } from "./b4drobot-tools.ts";
import type { CompactionState } from "./compaction.ts";
import type { PromptState } from "./prompt-context.ts";
import { ToolLoadout } from "./tool-loadout.ts";

export async function loadLocalExtensions(
  cwd: string,
  agentDir: string,
  settingsManager: SettingsManager,
  ports?: LocalToolPorts,
  promptState?: PromptState,
  compaction?: CompactionState,
  additions?: SessionAdditions,
  toolLoading: "grouped" | "eager" = "grouped",
): Promise<LoadExtensionsResult & { loadout?: ToolLoadout }> {
  const { createExtensionRuntime, DefaultResourceLoader } = await loadPiSdk();
  const runtime = createExtensionRuntime();
  if (!ports) return { runtime, extensions: [], errors: [] };
  // Registration shares one catalog view; execution and later synchronization keep live ports.
  const definitions = ports.definitions;
  const capabilityDefinitions = ports.capabilityDefinitions ?? [];
  const permits = new Map<string, string>();
  const loadout = new ToolLoadout(ports, toolLoading, definitions);
  const builtinDefinitions = capabilityDefinitions.length
    ? definitions.filter((tool) => !tool.capabilityImplementation)
    : definitions;
  // b4drobot-apps joins the whitelist only when the brain wires connector tools;
  // the count check below keeps the set exact either way.
  const factories: { name: string; factory: ReturnType<typeof toolsExtension> }[] = [
    {
      name: "b4drobot-tools",
      factory: toolsExtension(ports, permits, loadout, builtinDefinitions),
    },
    { name: "b4drobot-policy", factory: policyExtension(ports, permits) },
    {
      name: "b4drobot-activity",
      factory: activityExtension(ports, promptState, compaction, additions),
    },
  ];
  if (capabilityDefinitions.length)
    factories.push({
      name: "b4drobot-capabilities",
      factory: b4drobotCapabilitiesExtension(ports, permits, loadout, capabilityDefinitions),
    });
  if (definitions.some((definition) => isConnectorTool(definition.name)))
    factories.push({
      name: "b4drobot-apps",
      factory: b4drobotAppsExtension(ports, permits, loadout, definitions),
    });
  const toolFactories = factories.map((entry) => entry.name);
  const loader = new DefaultResourceLoader({
    cwd,
    agentDir,
    settingsManager,
    extensionFactories: factories,
  });
  // Explicitly permits this one locked-version private call; reload would restore disk discovery.
  const bridge = loader as unknown as {
    loadExtensionFactories(
      runtime: LoadExtensionsResult["runtime"],
    ): Promise<Omit<LoadExtensionsResult, "runtime">>;
  };
  if (typeof bridge.loadExtensionFactories !== "function") throw new AgentError("internal");
  const loaded = await bridge.loadExtensionFactories(runtime);
  const names = toolFactories;
  if (
    loaded.errors.length ||
    loaded.extensions.length !== names.length ||
    names.some((name) => !loaded.extensions.some((e) => e.path === `<inline:${name}>`))
  )
    throw new AgentError("internal");
  if (
    compaction &&
    !loaded.extensions
      .find((e) => e.path === "<inline:b4drobot-activity>")
      ?.handlers.get("session_before_compact")?.length
  )
    throw new AgentError("internal");
  if (
    !loaded.extensions.find((e) => e.path === "<inline:b4drobot-policy>")?.handlers.get("tool_call")
      ?.length
  )
    throw new AgentError("internal");
  if (
    additions &&
    !loaded.extensions
      .find((e) => e.path === "<inline:b4drobot-activity>")
      ?.handlers.get("agent_before_settle")?.length
  )
    throw new AgentError("internal");
  return { ...loaded, runtime, loadout };
}
