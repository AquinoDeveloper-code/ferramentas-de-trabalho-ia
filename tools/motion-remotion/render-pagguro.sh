#!/bin/sh
# Renderiza os quatro comerciais da Pagguro Tech em output/pagguro/. Argumentos extras vão para o Remotion.
set -e
for par in Pagguro-dor:01-dor-a-conta-das-horas Pagguro-beneficio:02-beneficio-crescer-sem-inchar Pagguro-demo:03-demonstracao-agente-na-rotina Pagguro-prova:04-prova-e-como-contratar; do
  npx remotion render src/index.jsx "${par%%:*}" "output/pagguro/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
# Anúncios estáticos (PNG): dois projetos em 1080x1920 e a oferta em 1080x1350.
npx remotion still src/index.jsx Pagguro-img-projeto output/pagguro/05-anuncio-projeto-01.png --frame=0 "$@"
npx remotion still src/index.jsx Pagguro-img-projeto output/pagguro/06-anuncio-projeto-02.png --frame=1 "$@"
npx remotion still src/index.jsx Pagguro-img-oferta output/pagguro/07-anuncio-oferta-diagnostico.png --height=1350 "$@"
# Os mesmos anúncios em vídeo vertical de 18 s.
for par in Pagguro-anuncio-projeto-01:05-anuncio-projeto-01 Pagguro-anuncio-projeto-02:06-anuncio-projeto-02 Pagguro-anuncio-oferta:07-anuncio-oferta-diagnostico; do
  npx remotion render src/index.jsx "${par%%:*}" "output/pagguro/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
# Tipografia cinética (08 a 10).
for par in Pagguro-cinetico-rotina:08-cinetico-rotina Pagguro-cinetico-crescer:09-cinetico-crescer-sem-inchar Pagguro-cinetico-prova:10-cinetico-prova; do
  npx remotion render src/index.jsx "${par%%:*}" "output/pagguro/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
