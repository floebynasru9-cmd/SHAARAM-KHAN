#!/usr/bin/env bash
# Run this script in the same folder as shaaram-khan-website.zip.
set -euo pipefail
ZIP_FILE="$(dirname "$0")/shaaram-khan-website.zip"
DEST_DIR="$(dirname "$0")/shaaram-khan-website"

if [[ ! -f "$ZIP_FILE" ]]; then
  echo "ZIP file not found: $ZIP_FILE" >&2
  exit 1
fi

mkdir -p "$DEST_DIR"
unzip -o "$ZIP_FILE" -d "$DEST_DIR"
echo "Extracted website to: $DEST_DIR"
