/**
 * Claude Code session options b4dRoBot always passes (`_meta.claudeCode.options`). Its own sandbox is
 * off because b4dRoBot isolates the agent, and permission bypass is never offered.
 *
 * Its scheduling tools are off (owner 2026-12-02): CronCreate and ScheduleWakeup only live as long
 * as the session, so a "daily reminder" silently stops, and RemoteTrigger creates a task in
 * Anthropic's cloud, which would send the user's request out. Reminders and recurring work go
 * through b4dRoBot's routines (routine_propose over the `b4drobot` bridge) instead.
 */
export const CLAUDE_SESSION_OPTIONS = {
  sandbox: { enabled: false },
  allowDangerouslySkipPermissions: false,
  disallowedTools: ["CronCreate", "CronDelete", "CronList", "ScheduleWakeup", "RemoteTrigger"],
} as const;
