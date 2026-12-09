# b4dRoBot on a Linux server

A headless brain with **sealed credentials**: everything the brain stores that is secret
(provider keys, tokens) is encrypted with AES-256-GCM under a master key that exists only as a
systemd encrypted credential (`/etc/b4drobot/*.cred`, root-only, bound to this machine). Nothing
secret is written to the repository, the data directory or the shell history.

This is the first slice: one-shot questions and MCP over stdio, run through systemd. A long-running
service that phones and the desktop app connect to comes later.

## Requirements

- Linux with systemd 250 or newer (`systemd-creds`), root access once.
- An OpenAI-compatible endpoint. The default is a local OmniRoute at `http://127.0.0.1:20128/v1`.
- A checkout with dependencies installed, and a Node build matching `.nvmrc`.

## Set up

```sh
# as your normal user: install Node (see .nvmrc) and dependencies for the CLI
pnpm install --frozen-lockfile --filter "@b4drobot/cli..." --filter "@b4drobot/desktop"

# once, as root: user, directories, encrypted credentials (it asks for the endpoint key, hidden)
sudo deploy/server/setup.sh <node-dir> <repo-dir>

# name the model, then ask
sudoedit /etc/b4drobot/server.env        # B4DROBOT_MODEL=<model id on the endpoint>
b4drobot-ask run --message "Say hello in one sentence."
```

## How it is arranged

| Piece | Where | Why |
|---|---|---|
| Code and Node | `/opt/b4drobot`, owned by root | The agent cannot rewrite the program it runs under |
| Master key, endpoint key | `/etc/b4drobot/*.cred`, root 0600 | Encrypted by systemd for this host; only the unit sees them, as files in `$CREDENTIALS_DIRECTORY` |
| Brain data | `/var/lib/b4drobot/brain`, service user, 0700 | Chats and settings; secret fields sealed by the master key |
| Model name | `/etc/b4drobot/server.env` | Not secret |

The master key is never replaced by `setup.sh`: a new one could not open what the old one sealed.
Back up `/etc/b4drobot` together with `/var/lib/b4drobot`; the credentials only decrypt on the same
machine (or with its `/var/lib/systemd/credential.secret`).

## Not covered yet

- The agent's approval cards still have nobody to answer them in this mode, so risky actions are
  refused rather than asked about.
- Command isolation (bubblewrap) needs unprivileged user namespaces; Ubuntu 24.04 restricts them
  through AppArmor and may need a profile for the service user.
