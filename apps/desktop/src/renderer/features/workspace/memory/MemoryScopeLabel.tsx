import type { MemoryProposal } from "@b4drobot/protocol";
import { useT } from "@b4drobot/renderer-kit";

export function MemoryScopeLabel({ scope }: Pick<MemoryProposal, "scope">) {
  const t = useT();
  return <p>{t(`workspace.memoryScope.${scope ?? "bot"}`)}</p>;
}
