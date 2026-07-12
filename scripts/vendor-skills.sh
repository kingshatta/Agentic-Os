#!/usr/bin/env bash
# vendor-skills.sh v2 — vendor third-party skill families into .claude/skills/
#
# Vendors ONLY the skill markdown (SKILL.md + references/) from each upstream.
# Never runs upstream install scripts, never touches ~/.claude/, never vendors
# eval/ or any executable harness. Records the resolved commit SHA per skill in
# .claude/skills/VENDORED.md so every vendored file traces to an exact upstream
# commit.
#
# Usage:
#   scripts/vendor-skills.sh            # vendor everything in the table below
#   FABLE_REF=<sha-or-ref> scripts/vendor-skills.sh   # pin fable-method upstream
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$REPO_ROOT/.claude/skills"
MANIFEST="$DEST/VENDORED.md"

# Upstream table: one vendor_repo call per source repository.
#   vendor_repo <clone-url> <ref> <upstream-skills-subdir> <skill>...
vendor_repo() {
  local url="$1" ref="$2" subdir="$3"
  shift 3
  local tmp
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' RETURN

  git clone --quiet --depth 1 ${ref:+--branch "$ref"} "$url" "$tmp/src"
  local sha
  sha="$(git -C "$tmp/src" rev-parse HEAD)"

  for skill in "$@"; do
    local src="$tmp/src/$subdir/$skill"
    [ -d "$src" ] || { echo "ERROR: $skill not found in $url at $sha" >&2; exit 1; }
    rm -rf "$DEST/$skill"
    mkdir -p "$DEST"
    cp -R "$src" "$DEST/$skill"
    printf '| %s | %s | %s | %s |\n' "$skill" "$url" "$sha" "$(date -u +%F)" >>"$MANIFEST"
    printf '%s\t%s bytes\n' "$skill" "$(du -sb "$DEST/$skill" | cut -f1)"
  done
  echo "resolved $url -> $sha"
}

mkdir -p "$DEST"
{
  echo "# Vendored skills — do not edit by hand; re-run scripts/vendor-skills.sh"
  echo ""
  echo "| skill | source | commit | vendored |"
  echo "|---|---|---|---|"
} >"$MANIFEST"

# fable family (Amendment 01, notes/tooling-decisions.md). fable-loop is
# vendored but ON HOLD — see the amendment for the reversal condition.
vendor_repo "https://github.com/Sahir619/fable-method.git" "${FABLE_REF:-}" "skills" \
  fable-method fable-loop fable-judge

echo "done. manifest: ${MANIFEST#"$REPO_ROOT"/}"
