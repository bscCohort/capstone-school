#!/bin/sh
# Builds the site, prints docs/syllabus.md to a PDF with headless Chrome, then rebuilds so the PDF ships with the site.
set -eu
cd "$(dirname "$0")/.."
BIN=.venv/bin
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT=docs/assets/capstone-school-syllabus.pdf
PORT=8765
BASE=$(grep '^site_url' zensical.toml | sed -E 's#.*"https?://[^/]+(/.*)".*#\1#')
mkdir -p docs/assets
[ -f "$OUT" ] || : > "$OUT"
python3 scripts/gen-schedule.py
$BIN/zensical build --clean
TMP=$(mktemp -d)
ln -s "$PWD/site" "$TMP/$(echo "$BASE" | tr -d '/')"
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$TMP" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
sleep 1
"$CHROME" --headless=new --disable-gpu --user-data-dir="$TMP/chrome-profile" --no-pdf-header-footer --virtual-time-budget=8000 \
  --print-to-pdf="$PWD/$OUT" "http://127.0.0.1:$PORT${BASE}syllabus/" >"$TMP/chrome.log" 2>&1 || cat "$TMP/chrome.log"
$BIN/zensical build --clean
echo "Wrote $OUT"
