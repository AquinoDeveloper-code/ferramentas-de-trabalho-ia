#!/bin/sh
# Renderiza os quatro comerciais da Pagguro Tech em output/pagguro/. Argumentos extras vão para o Remotion.
set -e
for par in Pagguro-dor:01-dor-a-conta-das-horas Pagguro-beneficio:02-beneficio-crescer-sem-inchar Pagguro-demo:03-demonstracao-agente-na-rotina Pagguro-prova:04-prova-e-como-contratar; do
  npx remotion render src/index.jsx "${par%%:*}" "output/pagguro/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
