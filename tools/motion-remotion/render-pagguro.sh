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
# Comercial com personagem ilustrada e narração (11), normal e acelerado.
for par in Pagguro-criativos:11-criativos-o-que-eu-posto-hoje Pagguro-criativos-rapido:11-criativos-acelerado; do
  npx remotion render src/index.jsx "${par%%:*}" "output/pagguro/${par##*:}.mp4" --codec=h264 --pixel-format=yuv420p "$@"
done
# Agenda Pagguro (12 a 14): Story em imagem, vídeo de 18 s e feed 4:5.
npx remotion still src/index.jsx Pagguro-agenda-story output/pagguro/12-agenda-story.png --frame=0 "$@"
npx remotion render src/index.jsx Pagguro-agenda-video output/pagguro/13-agenda-video.mp4 --codec=h264 --pixel-format=yuv420p "$@"
npx remotion still src/index.jsx Pagguro-agenda-feed output/pagguro/14-agenda-feed.png --frame=0 --height=1350 "$@"
# Dica de conteúdo "Repita o que funcionou" (15 e 16): Reel cinético e carrossel de feed com 5 imagens.
npx remotion render src/index.jsx Pagguro-cinetico-repetir output/pagguro/15-cinetico-repita-o-que-funcionou.mp4 --codec=h264 --pixel-format=yuv420p "$@"
for i in 0 1 2 3 4; do npx remotion still src/index.jsx Pagguro-carrossel-repetir "output/pagguro/16-carrossel-repita-o-que-funcionou-$((i + 1)).png" --frame=$i --height=1350 "$@"; done
# Presença digital "A IA indicou a sua empresa?" (17 e 18): Reel cinético no preset do Instagram e carrossel de feed.
./render-instagram.sh Pagguro-cinetico-ia output/pagguro/17-cinetico-a-ia-indicou-a-sua-empresa.mp4 "$@"
for i in 0 1 2 3 4; do npx remotion still src/index.jsx Pagguro-carrossel-ia "output/pagguro/18-carrossel-a-ia-indicou-a-sua-empresa-$((i + 1)).png" --frame=$i --height=1350 "$@"; done
# Hub agentes de IA (19 a 22): dois Reels cinéticos no preset do Instagram, Story de enquete e carrossel de feed.
./render-instagram.sh Pagguro-cinetico-agente-novo output/pagguro/19-cinetico-agente-de-ia-funcionario-novo.mp4 "$@"
./render-instagram.sh Pagguro-cinetico-delegar output/pagguro/20-cinetico-o-que-delegar-ao-agente.mp4 "$@"
npx remotion still src/index.jsx Pagguro-story-agente output/pagguro/21-story-agente-de-ia-enquete.png --frame=0 "$@"
for i in 0 1 2 3 4; do npx remotion still src/index.jsx Pagguro-carrossel-agente "output/pagguro/22-carrossel-agente-de-ia-funcionario-novo-$((i + 1)).png" --frame=$i --height=1350 "$@"; done
# Hub clínicas (23 e 24): Reel no preset do Instagram e carrossel de feed com 9 imagens.
./render-instagram.sh Pagguro-cinetico-clinica output/pagguro/23-cinetico-a-clinica-fechou-as-mensagens-nao.mp4 "$@"
for i in 0 1 2 3 4 5 6 7 8; do npx remotion still src/index.jsx Pagguro-carrossel-clinica "output/pagguro/24-carrossel-a-clinica-fechou-as-mensagens-nao-$((i + 1)).png" --frame=$i --height=1350 "$@"; done
# Hub clínicas, conteúdo com IA (25 e 26): Reel no preset do Instagram e carrossel de feed com 7 imagens.
./render-instagram.sh Pagguro-cinetico-pauta output/pagguro/25-cinetico-clinica-sem-pauta.mp4 "$@"
for i in 0 1 2 3 4 5 6; do npx remotion still src/index.jsx Pagguro-carrossel-pauta "output/pagguro/26-carrossel-clinica-sem-pauta-$((i + 1)).png" --frame=$i --height=1350 "$@"; done
