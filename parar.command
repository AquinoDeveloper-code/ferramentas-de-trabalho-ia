#!/bin/bash
# Derruba o Estúdio e o endereço público.
cd "$(dirname "$0")" || exit 1
DADOS="apps/estudio/dados"
NOMES="tunel servidor"
[ "$1" = "--so-servidor" ] && NOMES="servidor"
for nome in $NOMES; do
  if [ -f "$DADOS/$nome.pid" ]; then kill "$(cat "$DADOS/$nome.pid")" 2>/dev/null; rm -f "$DADOS/$nome.pid"; fi
done
pkill -f "apps/estudio/server.mjs" 2>/dev/null
[ "$1" = "--so-servidor" ] && exit 0
rm -f "$DADOS/url.txt"
[ "$1" = "--quieto" ] || echo "Estúdio parado."
exit 0
