#!/bin/bash
# Derruba o Estúdio e o endereço público.
cd "$(dirname "$0")" || exit 1
DADOS="apps/estudio/dados"
for nome in tunel servidor; do
  if [ -f "$DADOS/$nome.pid" ]; then kill "$(cat "$DADOS/$nome.pid")" 2>/dev/null; rm -f "$DADOS/$nome.pid"; fi
done
pkill -f "apps/estudio/server.mjs" 2>/dev/null
rm -f "$DADOS/url.txt"
[ "$1" = "--quieto" ] || echo "Estúdio parado."
exit 0
