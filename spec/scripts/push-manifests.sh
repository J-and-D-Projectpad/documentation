#!/bin/bash
set -uo pipefail
ORIG="Toolchain-Family"
BRANCH="chore/toolchain-manifest-json"
EXAMPLES="/c/Users/Deane/switchdrive/Institution/Apps/CourseWeaver/toolchain-manifest/examples"

pairs=(
  "pestle:pestel"
  "tam-sam-som-calculator:tamsamsom"
  "swot:swot"
  "tows:tows"
  "vision-mission-values:vmcv"
  "distance-from-core-mapper:distancecore"
  "scoring-model:scoring"
  "systemic-consensing:sysconsens"
  "kano-quality-model:kano"
  "ranker:ranker"
)

for pair in "${pairs[@]}"; do
  repo="${pair%%:*}"
  tool="${pair##*:}"
  echo "=== $ORIG/$repo (manifest: $tool) ==="

  default=$(gh api "repos/$ORIG/$repo" --jq .default_branch 2>&1) || { echo "SKIP: $default"; continue; }
  sha=$(gh api "repos/$ORIG/$repo/git/ref/heads/$default" --jq .object.sha 2>&1) || { echo "SKIP: $sha"; continue; }

  # branch anlegen (idempotent)
  if gh api "repos/$ORIG/$repo/git/ref/heads/$BRANCH" >/dev/null 2>&1; then
    echo "branch exists"
  else
    gh api -X POST "repos/$ORIG/$repo/git/refs" -f ref="refs/heads/$BRANCH" -f sha="$sha" >/dev/null 2>&1 && echo "branch created"
  fi

  # manifest.json von public entfernen falls schon da, dann anlegen
  existing=$(gh api "repos/$ORIG/$repo/contents/public/manifest.json?ref=$BRANCH" --jq .sha 2>/dev/null || true)
  content=$(base64 -w0 "$EXAMPLES/$tool.manifest.json")
  msg="chore: add public/manifest.json per unified Toolchain-Family manifest schema (TTM contract)"
  if [ -n "$existing" ]; then
    gh api -X PUT "repos/$ORIG/$repo/contents/public/manifest.json" \
      -f message="$msg" -f content="$content" -f branch="$BRANCH" -f sha="$existing" >/dev/null 2>&1 && echo "manifest updated"
  else
    gh api -X PUT "repos/$ORIG/$repo/contents/public/manifest.json" \
      -f message="$msg" -f content="$content" -f branch="$BRANCH" >/dev/null 2>&1 && echo "manifest created"
  fi

  pr=$(gh pr list -R "$ORIG/$repo" --head "$BRANCH" --json number --jq '.[0].number' 2>/dev/null || true)
  if [ -n "$pr" ] && [ "$pr" != "null" ]; then
    echo "PR #$pr exists"
  else
    gh pr create -R "$ORIG/$repo" --head "$BRANCH" --base "$default" \
      --title "Add public/manifest.json (unified manifest schema)" \
      --body "Adds \`public/manifest.json\` following the unified Toolchain-Family manifest JSON Schema (TTM contract, \`toolchain-manifest.schema.json\`).

- Validated with Ajv against the schema.
- Gets served at \`<tool-url>/manifest.json\` after deploy so the Toolchain Tool Manager can discover it.
- Deployment note: the host must return \`Access-Control-Allow-Origin: *\` on the manifest response, otherwise TTM reports *Manifest not found*." \
      2>&1 | tail -1
  fi
  echo
done
