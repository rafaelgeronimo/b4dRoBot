#!/usr/bin/env bash
# Shows one Obsidian vault that is already on this server to the b4dRoBot service, read-only
# unless --write is given.
# How the vault gets here (Syncthing, git, …) is not touched. Run after setup.sh:
#   sudo deploy/server/vault-share.sh [--write] <vault-dir> [name]
#   sudo deploy/server/vault-share.sh --remove <name>
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "run with sudo" >&2; exit 1; }
id b4drobot >/dev/null 2>&1 || { echo "run setup.sh first" >&2; exit 1; }
VAULTS=/srv/b4drobot-vaults
DROPINS=/etc/systemd/system/b4drobot.service.d
usage="usage: vault-share.sh [--write] <vault-dir> [name] | --remove <name>"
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

WRITE=
if [ "${1:-}" = "--write" ]; then WRITE=1; shift; fi

SOURCE=$(realpath -e -- "${1:?$usage}")
# Only a vault: this keeps a whole home folder from being shown by mistake.
[ -d "$SOURCE/.obsidian" ] || { echo "not an Obsidian vault (no .obsidian inside): $SOURCE" >&2; exit 1; }
case $SOURCE in
  *[[:space:]:\'\"\\%]*) echo "paths with spaces, quotes, ':' or '%' are not supported: $SOURCE" >&2; exit 1 ;;
esac
NAME=${2:-$(basename -- "$SOURCE")}
check_name "$NAME"

install -d -m 755 "$VAULTS" "$VAULTS/$NAME" "$DROPINS"
# ProtectHome hides /home from the service; the drop-in makes only this folder visible, and the
# kernel refuses writes through a read-only mount. The leading "-" lets the service start if a
# folder is gone.
UNIT="$DROPINS/vault-$NAME.conf"
if [ -z "$WRITE" ]; then
  printf '[Service]\nBindReadOnlyPaths=-%s:%s\n' "$SOURCE" "$VAULTS/$NAME" > "$UNIT"
else
  command -v setfacl >/dev/null || { apt-get update && apt-get install -y acl; }
  # The files stay the owner's. The service gets in through an ACL, and the setgid bit plus the
  # default ACL keep what either side creates open to the other.
  OWNER=$(stat -c %U -- "$SOURCE")
  # Settings and Syncthing's own folders are not notes: Obsidian runs plugins from .obsidian on
  # every device it syncs to.
  SKIP=( '(' -name .obsidian -o -name .stfolder -o -name .stversions ')' -prune )
  find "$SOURCE" "${SKIP[@]}" -o -type d \
    -exec setfacl -m "u:b4drobot:rwx,u:$OWNER:rwx,d:u:b4drobot:rwx,d:u:$OWNER:rwx" {} + \
    -exec chmod g+s {} +
  find "$SOURCE" "${SKIP[@]}" -o -type f -exec setfacl -m "u:b4drobot:rw,u:$OWNER:rw" {} +
  {
    printf '[Service]\nUMask=0002\nBindPaths=-%s:%s\nReadWritePaths=-%s\n' \
      "$SOURCE" "$VAULTS/$NAME" "$VAULTS/$NAME"
    for KEEP in .obsidian .stfolder .stversions; do
      [ ! -d "$SOURCE/$KEEP" ] ||
        printf 'BindReadOnlyPaths=-%s:%s\n' "$SOURCE/$KEEP" "$VAULTS/$NAME/$KEEP"
    done
  } > "$UNIT"
fi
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
if [ -z "$WRITE" ]; then
  echo "shared $SOURCE read-only as $NAME."
else
  as_service sh -c 'probe=$(mktemp -p "$1" .b4drobot-check-XXXXXX) && rm -- "$probe"' sh "$VAULTS/$NAME" ||
    { echo "the service cannot write in $VAULTS/$NAME" >&2; exit 1; }
  echo "shared $SOURCE as $NAME, with writing. Turn editing on for it in the app."
fi
[ "$HIDDEN" -eq 0 ] || echo "warning: $HIDDEN file(s) or folder(s) are not readable by the service."
