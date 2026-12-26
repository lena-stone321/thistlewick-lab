#!/usr/bin/env bash
# Tells open copies of the live page to load the commit you just pushed.
set -euo pipefail
commit=$(git rev-parse HEAD)
curl -fsS --retry 5 --retry-all-errors -o /dev/null "https://cdn.jsdelivr.net/gh/lena-stone321/thistlewick-lab@$commit/live/scene.json"
curl -fsS -o /dev/null -d "$commit" https://ntfy.sh/thistlewick-lab-live-30db1387
echo "Open pages now load $commit"
