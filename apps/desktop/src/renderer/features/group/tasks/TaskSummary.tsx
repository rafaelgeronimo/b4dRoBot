import type { GroupTask } from "@b4drobot/protocol";
import { useT } from "@b4drobot/renderer-kit";
import styles from "../group.module.css";

export function TaskSummary({ task }: { task: GroupTask }) {
  const t = useT();
  if (!task.summary?.trim()) return null;
  return (
    <details className={styles.taskFold}>
      <summary>{t("group.taskSummary")}</summary>
      <p className={styles.taskInstructions}>{task.summary}</p>
    </details>
  );
}
