#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ZIP_PATH="$(dirname "$SCRIPT_DIR")/shaaram-khan-website.zip"
unzip -o "$ZIP_PATH" -d "$SCRIPT_DIR"
printf 'Extracted to: %s\n' "$SCRIPT_DIR"
