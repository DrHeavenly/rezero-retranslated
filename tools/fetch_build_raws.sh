#!/bin/sh
# Puts the Japanese raws in raws_jp/ before a build, for hosts that build from a fresh clone.
# The raws are not in this repository. Locally, fetch them with tools/scrape/scrape_syosetu_raws.py.
# On a build host, set RAWS_REPO (owner/name of a private GitHub repository whose raws_jp/
# folder holds them) and RAWS_REPO_TOKEN (a read-only token for it).
set -eu

if [ -f raws_jp/READING_ORDER.md ]; then
  exit 0
fi

if [ -z "${RAWS_REPO:-}" ] || [ -z "${RAWS_REPO_TOKEN:-}" ]; then
  echo "raws_jp/ is missing. Fetch the raws with tools/scrape/scrape_syosetu_raws.py (see README.md)," >&2
  echo "or set RAWS_REPO and RAWS_REPO_TOKEN so the build can copy them from a private repository." >&2
  exit 1
fi

url="${RAWS_GIT_URL:-https://github.com/${RAWS_REPO}.git}"
auth=$(printf 'x-access-token:%s' "$RAWS_REPO_TOKEN" | base64 | tr -d '\n')
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

git -c http.extraHeader="Authorization: Basic $auth" clone --quiet --depth 1 --filter=blob:none --sparse "$url" "$tmp/src"
git -C "$tmp/src" -c http.extraHeader="Authorization: Basic $auth" sparse-checkout set raws_jp
if [ ! -f "$tmp/src/raws_jp/READING_ORDER.md" ]; then
  echo "$RAWS_REPO has no raws_jp/READING_ORDER.md." >&2
  exit 1
fi
mv "$tmp/src/raws_jp" raws_jp
echo "Copied raws_jp/ from $RAWS_REPO."
