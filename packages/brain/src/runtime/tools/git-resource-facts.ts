import type { GitResourceSnapshot } from "@b4drobot/execution";
import { type GitResourceFacts, GitResourceFactsSchema } from "@b4drobot/protocol-base";

/** The execution boundary owns discovery; this adapter cannot infer an approval from its facts. */
export function toPolicyGitResourceFacts(snapshot: GitResourceSnapshot): GitResourceFacts {
  return GitResourceFactsSchema.parse(snapshot);
}
