#!/usr/bin/env bash
# Shows one Obsidian vault that is already on this server to the b4dRoBot service, read-only.
# How the vault gets here (Syncthing, git, …) is not touched. Run after setup.sh:
#   sudo deploy/server/vault-share.sh <vault-dir> [name]
#   sudo deploy/server/vault-share.sh --remove <name>
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "run with sudo" >&2; exit 1; }
id b4drobot >/dev/null 2>&1 || { echo "run setup.sh first" >&2; exit 1; }
VAULTS=/srv/b4drobot-vaults
DROPINS=/etc/systemd/system/b4drobot.service.d
usage="usage: vault-share.sh <vault-dir> [name] | --remove <name>"
# The name becomes a folder and a file name, and both paths are written into a unit file.
check_name() { [[ $1 =~ ^[A-Za-z0-9_-][A-Za-z0-9._-]*$ ]] || { echo "use letters, digits, . _ - in the name" >&2; exit 1; }; }

apply() {
  systemctl daemon-reload
  systemctl try-restart b4drobot
}

if [ "${1:-}" = "--remove" ]; then
  NAME=${2:?$usage}
  check_name "$NAME"
  rm -f "$DROPINS/vault-$NAME.conf"
  apply
  rmdir "$VAULTS/$NAME" 2>/dev/null || true
  echo "removed $NAME. The vault itself was not touched."
  exit 0
fi

SOURCE=$(realpath -e -- "${1:?$usage}")
# Only a vault: this keeps a whole home folder from being shown by mistake.
[ -d "$SOURCE/.obsidian" ] || { echo "not an Obsidian vault (no .obsidian inside): $SOURCE" >&2; exit 1; }
case $SOURCE in
  *[[:space:]:\'\"\\%]*) echo "paths with spaces, quotes, ':' or '%' are not supported: $SOURCE" >&2; exit 1 ;;
esac
NAME=${2:-$(basename -- "$SOURCE")}
check_name "$NAME"

install -d -m 755 "$VAULTS" "$VAULTS/$NAME" "$DROPINS"
# ProtectHome hides /home from the service; this makes only this folder visible, and the kernel
# refuses writes through it. The leading "-" lets the service start if the folder is gone.
printf '[Service]\nBindReadOnlyPaths=-%s:%s\n' "$SOURCE" "$VAULTS/$NAME" > "$DROPINS/vault-$NAME.conf"
apply

PID=$(systemctl show -p MainPID --value b4drobot)
if [ "$PID" = 0 ]; then
  echo "shared as $NAME. The service is not running, so access was not checked."
  exit 0
fi
as_service() { nsenter -t "$PID" -m -- setpriv --reuid=b4drobot --regid=b4drobot --clear-groups "$@"; }
sleep 2
as_service test -r "$VAULTS/$NAME/.obsidian" || { echo "the service cannot read $VAULTS/$NAME" >&2; exit 1; }
# find also fails on a folder it cannot enter, which is what is being counted.
HIDDEN=$({ as_service find "$VAULTS/$NAME" -name '.*' -prune -o ! -readable -print 2>/dev/null || true; } | wc -l)
echo "shared $SOURCE read-only as $NAME."
[ "$HIDDEN" -eq 0 ] || echo "warning: $HIDDEN file(s) or folder(s) are not readable by the service."
