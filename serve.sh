#!/usr/bin/env bash
# Serve the Living Pixels website. Open http://localhost:8080 in your (Windows) browser.
cd "$(dirname "$0")"
echo "Living Pixels running at http://localhost:${1:-8080}  (Ctrl+C to stop)"
exec python3 -m http.server "${1:-8080}" --bind 127.0.0.1
