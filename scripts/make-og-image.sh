#!/usr/bin/env bash
# Regenerate public/og-image.png — the 1200×630 link-preview image for the homepage
# (shown by Slack, LinkedIn, Discord, etc.). It's a screenshot of the top of the built
# homepage: banner + world map.
#
# Usage:  npm run build && scripts/make-og-image.sh
# Needs:  google-chrome (or chromium) and python3 on PATH.
set -euo pipefail

cd "$(dirname "$0")/.."
CHROME=$(command -v google-chrome-stable || command -v google-chrome || command -v chromium)
PORT=4455

python3 -m http.server "$PORT" --bind 127.0.0.1 --directory dist >/dev/null 2>&1 &
SERVER=$!
trap 'kill "$SERVER"' EXIT
sleep 1

"$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --virtual-time-budget=8000 --window-size=1200,630 \
  --screenshot=public/og-image.png "http://127.0.0.1:$PORT/" >/dev/null 2>&1

echo "wrote public/og-image.png"
