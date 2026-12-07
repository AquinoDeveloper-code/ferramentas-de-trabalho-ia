#!/bin/sh
# Renderiza os seis shorts de marketing em output/marketing/. Argumentos extras vão para o Remotion.
set -e
for par in Mkt-organico:01-organico-nao-e-de-graca Mkt-perfil:02-perfil-vitrine Mkt-post:03-anatomia-do-post Mkt-comunidade:04-comunidade-em-4-gestos Mkt-conversa:05-audiencia-ou-comunidade Mkt-caminho:06-de-desconhecido-a-membro; do
  npx remotion render src/index.jsx "${par%%:*}" "output/marketing/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
