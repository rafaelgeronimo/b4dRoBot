# b4dRoBot on a Linux server

A headless brain with **sealed credentials**: everything the brain stores that is secret
(provider keys, tokens) is encrypted with AES-256-GCM under a master key that exists only as a
systemd encrypted credential (`/etc/b4drobot/*.cred`, root-only, bound to this machine). Nothing
secret is written to the repository, the data directory or the shell history.

It runs one-shot questions and MCP over stdio through systemd, and an always-on service that your
phones reach through your own relay. The desktop app can use the same brain over SSH.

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

## Always-on service and relay (phones)

```sh
# 1. the relay, on this machine only (127.0.0.1:8443)
cd /path/to/repo && docker build -f apps/relay/docker/Dockerfile -t b4drobot-relay:latest .
RELAY_DOMAIN=relay.example.com docker compose -f deploy/server/relay/docker-compose.yml up -d
#    8443 taken? Add RELAY_LOCAL_PORT=<free port> before every compose command and use it below.

# 2. Cloudflare: Zero Trust > Networks > Tunnels > your tunnel > Public hostname
#    relay.example.com -> HTTPS, localhost:8443. Under TLS, set "Origin Server Name" to
#    relay.example.com (the relay refuses "localhost") and turn on "Disable TLS certificate
#    verification" ("No TLS Verify"): its certificate is its own.
#    Do NOT put Cloudflare Access in front: the phone app cannot pass it.

# 3. the service (B4DROBOT_SERVER_RELAY in /etc/b4drobot/server.env must match the hostname)
sudo systemctl enable --now b4drobot
journalctl -u b4drobot -n 20 --no-pager     # expect: ready remote=ready

# 4. pair a phone: shows a QR code and a code, then the security code to compare
b4drobot-pair

# 5. let the bot work on files and commands of another computer (a "runner", see
#    docs/guide/en/10-runners.md). The Windows installer comes from the "Windows runner"
#    workflow in your repository's Actions tab. Then choose a folder on it from the phone.
b4drobot-pair runner

# 6. see what is paired, and cut off a lost one
b4drobot-devices
b4drobot-devices remove <id>
```

Setting `B4DROBOT_SERVER_RELAY` is your consent for the brain to use that relay (the desktop app
asks the same question in a dialog). STUN is off, so phones always use the relay path. The unit
runs as `b4drobot` with a read-only system, a private `/tmp`, and a 1.5 GB memory cap.

Only one process can use the data at a time, so `b4drobot-ask` reports `data_dir_busy` while the
service runs. After a power loss or a crash the service removes the claim the dead process left in
the data directory and starts by itself.

## The desktop app (server mode)

The desktop app can show this server's brain instead of starting one on the computer. The way in
is your own SSH: the server only listens on its loopback address, and the app opens an SSH tunnel.

On the server, set a port in `/etc/b4drobot/server.env` and restart the service:

```bash
echo "B4DROBOT_SERVER_DESKTOP_PORT=47811" | sudo tee -a /etc/b4drobot/server.env
sudo systemctl restart b4drobot
b4drobot-desktop     # prints a line with a one-run token: do not share it
```

The computer needs `ssh` to reach the server without asking for anything (a key without a
passphrase or one held by an agent, and the host already trusted), and that account needs
`sudo` without a password for `b4drobot-desktop`. Check from the computer with
`ssh -o BatchMode=yes <host> b4drobot-desktop`.

Then create `server-link.json` in the app's data directory (Windows: `%APPDATA%\b4dRoBot`,
Linux: `~/.local/share/b4drobot`, macOS: `~/Library/Application Support/b4dRoBot`):

```json
{ "ssh": "my-server" }
```

Delete the file to go back to a brain on this computer. On Windows, the "Windows app" workflow of
your repository builds the installer (it is not code signed).

Known limits: texts that say "this computer" mean the server; attaching and choosing folders from
the computer is untested; keep the app and the server on the same commit.

## Obsidian vaults

The brain reads files on the server and cannot open a folder dialog there. The Knowledge tab offers
every folder inside `/srv/b4drobot-vaults` (`B4DROBOT_SERVER_VAULTS` in `server.env` changes it).

Get the vault onto the server with whatever you already use (Syncthing, git, …), then share it:

```bash
sudo deploy/server/vault-share.sh /home/me/notes          # read-only, restarts the service
sudo deploy/server/vault-share.sh --remove notes          # take it back
```

In the app: Connections > Knowledge, then add the vault under the vaults found.

To let Bots edit notes, add `--write`, then turn editing on for the source in the app:

```bash
sudo deploy/server/vault-share.sh --write /home/me/notes
```

It gives `b4drobot` an ACL on the vault; the files stay yours, so your sync keeps working.
`.obsidian` and Syncthing's folders stay read-only. Turn on file versioning in your sync first: it
is the way back from a bad edit. A folder that appears later without group write needs the command
run again.

Without `--write` the mount is read-only and Bots cannot change or delete anything. Either way the
vault is visible to the whole service, including the commands a Bot runs: share only what may be
sent to your model provider. The files must be readable by the `b4drobot` user; the script reports
those that are not.

## Not covered yet

- Command isolation (bubblewrap) needs unprivileged user namespaces; Ubuntu 24.04 restricts them
  through AppArmor and may need a profile for the service user.
- The Android app is not published anywhere: run the "Android APK" workflow of your repository
  (Actions tab), download the artifact and install it on the phone. It learns the relay address
  from the pairing code.
