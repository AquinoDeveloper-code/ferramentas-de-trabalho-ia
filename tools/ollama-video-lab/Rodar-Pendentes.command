#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
PYTHON="$PWD/.venv/bin/python"
if [ ! -x "$PYTHON" ]; then printf 'Execute Instalar-Mac.command primeiro.\n'; exit 1; fi
"$PYTHON" - <<'PY'
import json,subprocess,sys
from pathlib import Path
state=Path.home()/'Library/Application Support/Orca/video-queue'
config=json.loads((state/'models.json').read_text())
subprocess.run([sys.executable,'local_queue.py','import'],check=True)
snapshot=json.loads(subprocess.run([sys.executable,'local_queue.py','status'],check=True,capture_output=True,text=True).stdout)
limit=sum(job['status'] in ('pending','retry_wait') for job in snapshot['jobs'])
if limit:
    subprocess.run([sys.executable,'local_queue.py','run','--download','--allow-model-download','--max-items',str(min(limit,100)),
        '--vision',config['vision'],'--text',config['text'],'--whisper',config['whisper']],check=True)
subprocess.run([sys.executable,'local_queue.py','status'],check=True)
PY
printf '\nResultados aguardam revisão antes de conclusão/publicação. Pressione Enter.'; read -r
