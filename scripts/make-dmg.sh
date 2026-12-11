#!/bin/sh
# Wraps Jot.app in a DMG whose window shows Jot on the left, an Applications link on the right and an arrow
# with "drag to Applications" in between (layout: bundle.macOS.dmg in src-tauri/tauri.conf.json).
#
#   ./scripts/make-dmg.sh <path/to/Jot.app> <out.dmg>
#   ./scripts/make-dmg.sh src-tauri/target/release/bundle/macos/Jot.app Jot.dmg
#
# Uses dmgbuild, which writes Finder's .DS_Store directly (no Finder or AppleScript), so it works on headless
# CI runners. dmgbuild is taken from PATH, or installed (pinned) into a venv under
# src-tauri/target/dmgbuild-venv on first use. Signing and notarizing the DMG is left to the caller.
set -eu
cd "$(dirname "$0")/.."

app="${1:?usage: make-dmg.sh <Jot.app> <out.dmg>}"
dmg="${2:?usage: make-dmg.sh <Jot.app> <out.dmg>}"
DMGBUILD_VERSION="2.0.0"

[ -d "$app" ] || { echo "$app not found" >&2; exit 1; }

if command -v dmgbuild >/dev/null 2>&1; then
  DMGBUILD=dmgbuild
else
  venv=src-tauri/target/dmgbuild-venv
  if [ ! -x "$venv/bin/dmgbuild" ]; then
    python3 -m venv "$venv"
    "$venv/bin/pip" install --quiet --disable-pip-version-check "dmgbuild==$DMGBUILD_VERSION"
  fi
  DMGBUILD="$venv/bin/dmgbuild"
fi

mkdir -p "$(dirname "$dmg")"
rm -f "$dmg"
"$DMGBUILD" -s scripts/dmg/settings.py -D app="$app" -D root="$PWD" "Jot" "$dmg"
echo "$dmg"
