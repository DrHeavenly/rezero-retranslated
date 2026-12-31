#!/bin/sh
# Copies the local raws_jp/ into the private repository that the build host reads (RAWS_REPO),
# so newly fetched chapters can be published. Run after fetching new raws, before pushing finals.
# Needs push access to RAWS_REPO through your usual git credentials.
set -eu

: "${RAWS_REPO:?Set RAWS_REPO to the owner/name of the private raws repository}"
[ -f raws_jp/READING_ORDER.md ] || { echo "No raws_jp/ here." >&2; exit 1; }

root=$(pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

git clone --quiet --depth 1 --filter=blob:none --sparse "https://github.com/${RAWS_REPO}.git" "$tmp/src"
git -C "$tmp/src" sparse-checkout set raws_jp
rsync -a --delete "$root/raws_jp/" "$tmp/src/raws_jp/"
git -C "$tmp/src" add -A raws_jp
if git -C "$tmp/src" diff --cached --quiet; then
  echo "$RAWS_REPO already has these raws."
  exit 0
fi
git -C "$tmp/src" commit --quiet -m "Update raws"
git -C "$tmp/src" push --quiet origin HEAD
echo "Pushed the current raws_jp/ to $RAWS_REPO."
