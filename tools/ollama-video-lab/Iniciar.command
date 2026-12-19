#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
PYTHON="${ORCA_VIDEO_PYTHON:-$PWD/.venv/bin/python}"
if [ ! -x "$PYTHON" ]; then
  printf 'Prepare a .venv conforme README.md antes de iniciar.\n'
  exit 1
fi
"$PYTHON" video_lab.py doctor
video=$(osascript -e 'POSIX path of (choose file with prompt "Selecione o vídeo para análise local")')
"$PYTHON" video_lab.py analyze "$video" --vision gemma3:4b --text gemma3:4b --whisper small --allow-model-download
printf '\nPressione Enter para fechar.'
read -r
