#!/bin/bash
set -e

# Define paths (Relative to script execution from project root, or absolute)
# We assume this script is run from the project root or we can derive it.
# To be safe, let's use absolute paths derived from the script location.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
REPO_ROOT="$(dirname "$PROJECT_ROOT")"

GAME_DIR="$PROJECT_ROOT"
STORE_DIR="$REPO_ROOT/interactive-ad-store"

echo "📦 Packaging Ad..."
echo "   Game Dir:  $GAME_DIR"
echo "   Store Dir: $STORE_DIR"

# Check if directories exist
if [ ! -d "$STORE_DIR" ]; then
  echo "❌ Error: Interactive Ad Store directory not found at $STORE_DIR"
  exit 1
fi

# 1. Build Interactive Ad Store
echo "--------------------------------------------------"
echo "🏗️  Building Interactive Ad Store..."
cd "$STORE_DIR"
npm install
npm audit fix
npm run build

# 2. Build Game Mystery Scratch Off
echo "--------------------------------------------------"
echo "🏗️  Building Game Mystery Scratch Off..."
cd "$GAME_DIR"
npm install
npm run build

# 3. Bundle Store into Game
echo "--------------------------------------------------"
echo "🔗 Bundling Store into Game..."
STORE_DEST="$GAME_DIR/dist/interactive_ad_store"
# Ensure clean destination
rm -rf "$STORE_DEST"
mkdir -p "$STORE_DEST"
# Copy contents of store dist to game dist/interactive_ad_store
cp -R "$STORE_DIR/dist/." "$STORE_DEST/"
echo "   Copied store assets to $STORE_DEST"

# 4. Zip the Result
echo "--------------------------------------------------"
echo "🤐 Zipping..."
cd "$GAME_DIR"
# Remove existing zip if any
rm -f game_mystery_scratch_off.zip

# Zip the contents of dist
cd dist
# Use -X to exclude extra file attributes (resource forks on macOS)
zip -r -X ../game_mystery_scratch_off.zip .
cd ..

echo "--------------------------------------------------"
echo "✅ Done! Package created at:"
echo "   $GAME_DIR/game_mystery_scratch_off.zip"
echo "--------------------------------------------------"
