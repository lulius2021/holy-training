#!/bin/bash

# Zeigt die richtige URL je nach Umgebung
if [ -n "$CODESPACE_NAME" ]; then
  URL="https://${CODESPACE_NAME}-3000.app.github.dev"
else
  URL="http://localhost:3000"
fi

echo ""
echo "  🏋️  Julius Trainingsplan 2026"
echo "  ─────────────────────────────"
echo "  👉  $URL"
echo ""
echo "  Ctrl+C zum Stoppen"
echo ""

npm run dev
