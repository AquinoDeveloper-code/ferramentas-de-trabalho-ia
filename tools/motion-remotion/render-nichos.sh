#!/bin/sh
# Renderiza os cinco shorts de nichos em output/nichos/. Argumentos extras vão para o Remotion.
set -e
for par in Nicho-fila:01-engenharia-fila Nicho-interface:02-historia-interface Nicho-retentativa:03-infra-retentativa Nicho-relatorio:04-falhas-relatorio Nicho-copia:05-ferramentas-copia; do
  npx remotion render src/index.jsx "${par%%:*}" "output/nichos/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
