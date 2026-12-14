#!/bin/sh
# Copies the public pages of the product guide from the core repository into ./guide.
# Usage: scripts/sync-guide.sh [path-to-core-repo]   (default ../decoy)
set -eu
SRC="${1:-../decoy}/docs/guide"
[ -d "$SRC" ] || { echo "guide not found at $SRC" >&2; exit 1; }
rm -rf guide && mkdir guide
for f in "$SRC"/*.md "$SRC"/_sidebar.json; do
  case "$(basename "$f")" in
    distribution.md | repository-layout.md | local-setup.md | testing.md | contributing.md) ;;
    *) cp "$f" guide/ ;;
  esac
done
echo "guide synced from $SRC"
