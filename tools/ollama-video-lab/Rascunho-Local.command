#!/bin/bash
set -euo pipefail
umask 077
cd "$(dirname "$0")"
PYTHON="${ORCA_VIDEO_PYTHON:-$PWD/.venv/bin/python}"
if [ ! -x "$PYTHON" ]; then
  printf 'Prepare a .venv conforme README.md antes de iniciar.\n'
  exit 1
fi
video="${1:-}"
modelo="${ORCA_DRAFT_MODEL:-evidence}"
finder=0
if [ -z "$video" ]; then
  finder=1
  if [ -z "${ORCA_DRAFT_MODEL:-}" ]; then
    modelo=$(osascript -e 'set choice to choose from list {"evidence", "qwen3-vl:2b-instruct", "gemma3:4b"} with prompt "evidence = quadros, texto e fala. Um modelo acrescenta um rascunho experimental para revisão." default items {"evidence"}' -e 'if choice is false then error number -128' -e 'return item 1 of choice')
  fi
  video=$(osascript -e 'POSIX path of (choose file with prompt "Selecione um vídeo de até 60 segundos para rascunho local")')
fi
"$PYTHON" - "$video" "$modelo" "$finder" <<'PY'
import json
import os
from pathlib import Path
import subprocess
import sys
import compare_local as compare
import video_lab as lab

source = Path(sys.argv[1]).expanduser().resolve(strict=True)
model = sys.argv[2]


def reveal(path):
    if sys.argv[3] == '1':
        subprocess.run(['open', '-R', str(path)], check=False)


if model != 'evidence' and model not in compare.MODELS:
    raise SystemExit('Escolha um modelo local compatível.')
if not source.is_file():
    raise SystemExit('Escolha um vídeo local.')
start = compare.swap_mb()
lab.check_resources(Path.home())
seconds = float(lab.run(['ffprobe', '-v', 'error', '-protocol_whitelist', 'file,pipe',
                         '-show_entries', 'format=duration', '-of', 'csv=p=0', str(source)]))
if not 0 < seconds <= 60:
    raise SystemExit('Escolha um clipe de até 60 segundos.')
env = dict(os.environ, HF_HUB_OFFLINE='1')
result = subprocess.run([sys.executable, 'video_lab.py', 'analyze', str(source),
                         '--evidence-only', '--whisper', 'small'], stdout=subprocess.PIPE,
                         env=env, text=True)
state = json.loads(result.stdout.strip().splitlines()[-1])
print('Evidências:', state['directory'], flush=True)
if result.returncode or state['status'] != 'evidence_only':
    raise SystemExit(state.get('error') or 'Extração incompleta')
if model == 'evidence':
    reveal(Path(state['directory']) / 'evidence.md')
    raise SystemExit(0)
output = lab.PRIVATE / 'drafts'
output.mkdir(mode=0o700, parents=True, exist_ok=True)
try:
    folder = compare.compare(Path(state['directory']), output, model, start)
except (lab.ResourceLimit, OSError, ValueError, RuntimeError) as error:
    reveal(Path(state['directory']) / 'evidence.md')
    raise SystemExit(f'Somente evidências. {error}')
print('Revise o texto em', folder / 'draft.md')
reveal(folder / 'draft.md')
PY
