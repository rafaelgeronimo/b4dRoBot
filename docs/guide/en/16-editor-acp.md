# 16 · Using b4dRoBot from your editor (ACP)

Editors that speak the [Agent Client Protocol (ACP)](https://agentclientprotocol.com), such as Zed, can put b4dRoBot's Bots to work: what you type in the editor is handled by a b4dRoBot Bot, and commands and approvals still go through b4dRoBot's permissions on this computer.

The other way round, adding coding agents on your computer such as Codex or Claude Agent to b4dRoBot as Bots, is described in [2 · Bots and roles](02-bots-and-roles.md#external-agents).

## Open b4dRoBot from pi


## Connect

1. Open the desktop b4dRoBot first (ACP connects to the running app; it does not start another one).
2. In the editor's ACP agent settings, set the command to the b4dRoBot app with `--acp`:
   - macOS: `"/Applications/b4dRoBot.app/Contents/MacOS/b4dRoBot" --acp`
   - Linux: `b4drobot --acp` in the install folder (implemented, not yet verified on a real machine)
   - Windows: connecting to the running app is not supported yet and returns `attach_unsupported_platform`.

Common answers: `app_not_running` (b4dRoBot is not open), `acp_busy` (another editor is already connected), `version_mismatch` (the editor started a different version from the one running).

## Choose a Bot

The editor's **mode** list is your Bots (and groups). A new session uses the ACP default Bot from Settings; switching the mode in the editor switches to another Bot. Each Bot keeps its own working folders, permissions and memory.

## Switch the model and thinking level from the editor

A session offers three settings (editors usually show them at the model picker):

| Setting | What it does |
|---|---|
| Model | The model this Bot uses. Same as switching it in the Bot's settings, so the Bot's other topics follow. |
| Thinking | Choose from Off, Low, Medium, High, Extra high and Max. The editor lists the current model's supported levels and hides this setting when there is only one choice. |
| b4dRoBot default model | The app-wide default model (Settings › Models), used by every Bot without its own model. If the new model cannot use your preferred thinking level, b4dRoBot uses the closest supported level. Switching back restores your preference. |

The lists only contain models of providers you have set up. Group sessions do not offer these settings (each member uses its own model).

## Development mode

In the open-source repository, `node apps/cli/bin/b4drobot.mjs acp` connects to a desktop app built from the same checkout; `acp --data <folder>` uses a private development data folder with credentials stored in plain text, for development and scripted checks only. See `apps/cli/README.md`.
