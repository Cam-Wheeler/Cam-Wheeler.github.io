#!/usr/bin/env bash
# Serve the site locally with live reload at http://localhost:4321/
set -e
cd "$(dirname "$0")"
npm install --no-fund --no-audit
npm run dev -- "$@"
