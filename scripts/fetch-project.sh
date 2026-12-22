#!/usr/bin/env bash
# Fetch one content project from the private Mechly repo into projects/.
#
# Usage: scripts/fetch-project.sh <project-folder> [ref]
# Auth:  MECHLY_REPO_TOKEN env (fine-grained PAT, read-only Contents on
#        damartripamungkas/mechly-shorts-studio-sandbox), or an existing
#        git credential helper that can read that repo. The token is
#        passed via git config header, never printed.
set -euo pipefail
project="${1:?usage: fetch-project.sh <project-folder> [ref]}"
ref="${2:-master}"
case "$project" in *[!A-Za-z0-9._-]*|*..*) echo "bad project name" >&2; exit 2;; esac
root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
auth=()
if [ -n "${MECHLY_REPO_TOKEN:-}" ]; then
  auth=(-c "http.https://github.com/.extraheader=AUTHORIZATION: basic $(printf 'x-access-token:%s' "$MECHLY_REPO_TOKEN" | base64 -w0)")
fi
git "${auth[@]}" clone --depth 1 --branch "$ref" --filter=blob:none --sparse \
  https://github.com/damartripamungkas/mechly-shorts-studio-sandbox.git "$tmp/mechly"
git -C "$tmp/mechly" sparse-checkout set --no-cone "projects/$project"
test -f "$tmp/mechly/projects/$project/scene.html" || {
  echo "projects/$project/scene.html not found in Mechly repo" >&2; exit 1; }
mkdir -p "$root/projects"
rm -rf "$root/projects/$project"
cp -R "$tmp/mechly/projects/$project" "$root/projects/$project"
echo "fetched projects/$project from Mechly @$ref"
