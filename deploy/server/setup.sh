#!/usr/bin/env bash
# One-time setup of the b4dRoBot server user, directories and encrypted credentials.
# Run as root:  sudo ./setup.sh <node-dir> <repo-dir>
# <node-dir> holds bin/node; <repo-dir> is an installed checkout (pnpm install already done).
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "run as root (sudo)" >&2; exit 1; }
NODE_DIR=${1:?usage: setup.sh <node-dir> <repo-dir>}
REPO_DIR=${2:?usage: setup.sh <node-dir> <repo-dir>}
[ -x "$NODE_DIR/bin/node" ] || { echo "no node in $NODE_DIR" >&2; exit 1; }
[ -f "$REPO_DIR/apps/cli/bin/b4drobot-server.mjs" ] || { echo "not a b4dRoBot checkout: $REPO_DIR" >&2; exit 1; }
systemd-creds --version >/dev/null || { echo "systemd-creds is required (systemd 250+)" >&2; exit 1; }

id b4drobot >/dev/null 2>&1 || useradd --system --home-dir /var/lib/b4drobot --shell /usr/sbin/nologin b4drobot

# The code is owned by root and only readable by the service user, so a compromised agent cannot
# rewrite the program it runs under. Re-run this script to update it.
install -d -m 755 /opt/b4drobot
rm -rf /opt/b4drobot/node /opt/b4drobot/app
cp -a "$NODE_DIR" /opt/b4drobot/node
cp -a "$REPO_DIR" /opt/b4drobot/app
chown -R root:root /opt/b4drobot

# Only the credential files are secret (root, 0600); the directory stays listable for server.env.
install -d -m 755 /etc/b4drobot
touch /etc/b4drobot/server.env
chmod 644 /etc/b4drobot/server.env
# Add the settings a fresh install needs; never overwrite what is already there.
for pair in "B4DROBOT_MODEL=" "B4DROBOT_SERVER_RELAY=" "B4DROBOT_SERVER_NAME=Server" "B4DROBOT_SERVER_DESKTOP_PORT="; do
  grep -q "^${pair%%=*}=" /etc/b4drobot/server.env || echo "$pair" >> /etc/b4drobot/server.env
done

# The master key seals everything the brain stores. Replacing it would orphan stored secrets, so
# an existing one is never overwritten.
if [ -f /etc/b4drobot/master-key.cred ]; then
  echo "master key already present: kept"
else
  head -c 32 /dev/urandom | systemd-creds encrypt --name=master-key - /etc/b4drobot/master-key.cred
  chmod 600 /etc/b4drobot/master-key.cred
  echo "master key created (encrypted by systemd for this machine)"
fi

# The endpoint key is typed here, hidden, so it never lands in shell history or the repository.
if [ -f /etc/b4drobot/omniroute-key.cred ]; then
  echo "endpoint key already present: kept (delete /etc/b4drobot/omniroute-key.cred to replace it)"
else
  read -rsp "OmniRoute API key (hidden): " KEY; echo
  [ -n "$KEY" ] || { echo "empty key" >&2; exit 1; }
  printf %s "$KEY" | systemd-creds encrypt --name=omniroute-key - /etc/b4drobot/omniroute-key.cred
  chmod 600 /etc/b4drobot/omniroute-key.cred
  unset KEY
fi
install -m 755 "$REPO_DIR/deploy/server/b4drobot-ask" /usr/local/bin/b4drobot-ask
install -m 755 "$REPO_DIR/deploy/server/b4drobot-pair" /usr/local/bin/b4drobot-pair
install -m 755 "$REPO_DIR/deploy/server/b4drobot-devices" /usr/local/bin/b4drobot-devices
install -m 755 "$REPO_DIR/deploy/server/b4drobot-desktop" /usr/local/bin/b4drobot-desktop
install -m 644 "$REPO_DIR/deploy/server/b4drobot.service" /etc/systemd/system/b4drobot.service
systemctl daemon-reload
echo "done. Try: b4drobot-ask run --message 'hello'"
echo "Start the service with: sudo systemctl enable --now b4drobot"
