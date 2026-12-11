#!/bin/bash
# Exporta uma composição no preset do Instagram (Reels, Stories e feed em vídeo).
# Uso: ./render-instagram.sh <composição> <saida.mp4> [argumentos extras do Remotion]
# Passo 1: master sem perda visível (quadros PNG, ProRes HQ, Rec.709) direto da fonte.
# Passo 2: H.264 High yuv420p em faixa de TV, 30 fps constante, ~14 Mbps (máx. 20), GOP de 2 s,
#          faststart, AAC 48 kHz 192 kbps e um grão leve contra o banding dos fundos escuros.
set -e
comp="$1"; saida="$2"; shift 2
master="$(mktemp -d)/master.mov"
npx remotion render src/index.jsx "$comp" "$master" --codec=prores --prores-profile=hq --image-format=png --color-space=bt709 "$@"
ffmpeg -y -v error -i "$master" \
  -vf "noise=alls=3:allf=t,scale=in_color_matrix=bt709:out_color_matrix=bt709:out_range=tv,fps=30,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.2 -preset slow -b:v 14M -maxrate 20M -bufsize 40M \
  -g 60 -keyint_min 60 -sc_threshold 0 -bf 2 \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -ar 48000 -b:a 192k -ac 2 -movflags +faststart "$saida"
rm -rf "$(dirname "$master")"
echo "Exportado: $saida"
