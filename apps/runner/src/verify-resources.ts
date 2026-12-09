import { verifyResourceManifest } from "@b4drobot/execution/resource-manifest";

declare const __B4DROBOT_RUNNER_RESOURCES_SHA256__: string;

export function verifyResources(root: string) {
  return verifyResourceManifest(root, __B4DROBOT_RUNNER_RESOURCES_SHA256__);
}
