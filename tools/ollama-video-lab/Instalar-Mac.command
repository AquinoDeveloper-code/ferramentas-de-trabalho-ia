#!/bin/bash
set -euo pipefail
umask 077
export OLLAMA_HOST=http://127.0.0.1:11434
export OLLAMA_NO_CLOUD=1
cd "$(dirname "$0")"
if [ "$(uname -s)" != Darwin ]; then
  printf 'Este instalador é exclusivo do macOS.\n'; exit 1
fi
if ! command -v brew >/dev/null; then
  printf 'Instale Homebrew pelo site https://brew.sh e execute novamente.\n'; exit 1
fi
brew install python ffmpeg ollama
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
STATE="$HOME/Library/Application Support/Orca/video-queue"
mkdir -p "$STATE"
if ! curl --noproxy '*' -fsS --max-time 3 http://127.0.0.1:11434/api/tags >/dev/null; then
  ollama serve >"$STATE/ollama-server.log" 2>&1 &
  for attempt in {1..30}; do
    if curl --noproxy '*' -fsS --max-time 2 http://127.0.0.1:11434/api/tags >/dev/null; then break; fi
    sleep 1
  done
fi
.venv/bin/python -c 'from pathlib import Path; from video_lab import check_resources; check_resources(Path.home())'
VISION='gemma3:4b'
TEXT="$VISION"
ollama pull "$VISION"
.venv/bin/python - "$VISION" "$TEXT" "$STATE" <<'PY'
import json,sys
from pathlib import Path
state=Path(sys.argv[3]);(state/'models.json').write_text(json.dumps({'vision':sys.argv[1],'text':sys.argv[2],'whisper':'small'},indent=2)+'\n')
PY
.venv/bin/python video_lab.py doctor >"$STATE/doctor.json"
.venv/bin/python local_queue.py import
printf '\nPreparação concluída. Diagnóstico em %s\nPara executar a rodada, abra Rodar-Pendentes.command. Não foi instalado agendamento.\n' "$STATE"
printf 'Pressione Enter para fechar.'; read -r
