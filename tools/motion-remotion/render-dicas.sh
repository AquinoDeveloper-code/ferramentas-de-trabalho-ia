#!/bin/bash
# Renderiza a leva de dicas em output/dicas/: reels (MP4), stories (2 MP4 por dica) e feed (5 PNG por dica).
# Argumentos extras vão para o Remotion. Depois rode: python3 montar_pacote_dicas.py
set -e
for id in abertura sequencia corte pauta rotina referencia; do
  npx remotion render src/index.jsx "Dica-reel-$id" "output/dicas/reels/$id.mp4" --codec=h264 --pixel-format=yuv420p "$@"
  for t in 1 2; do npx remotion render src/index.jsx "Dica-story-$id-$t" "output/dicas/stories/$id-tela-$t.mp4" --codec=h264 --pixel-format=yuv420p "$@"; done
  for n in 0 1 2 3 4; do npx remotion still src/index.jsx "Dica-feed-$id" "output/dicas/feed/$id-0$((n+1)).png" --frame=$n "$@"; done
done
