#!/usr/bin/env python3
"""Gera ZIPs publicáveis sem segredos, dependências ou mídia pessoal."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import hashlib,json
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'downloads'
OUT.mkdir(exist_ok=True)
EXCLUDED={'.git','node_modules','.venv','__pycache__','.cache','output','.state','handoffs'}
def include(path):
    rel=path.relative_to(ROOT)
    return path.is_file() and not any(p in EXCLUDED or p.startswith('.env') for p in rel.parts) and path.suffix not in {'.zip','.log','.pyc','.sqlite3','.db'} and not path.name.endswith(('.sqlite3-wal','.sqlite3-shm'))
def write(name, files):
    target=OUT/name
    with ZipFile(target,'w',ZIP_DEFLATED) as z:
        for p in sorted(files):
            if include(p):z.write(p,'ferramentas-de-trabalho-ia/'+str(p.relative_to(ROOT)))
    with ZipFile(target) as z:
        if z.testzip() is not None:raise RuntimeError('ZIP inválido')
    return {'file':name,'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()}
results=[]
for folder in sorted((ROOT/'tools').iterdir()):
    if folder.is_dir():results.append(write(folder.name+'.zip',list(folder.rglob('*'))+[ROOT/'LICENSE',ROOT/'NOTICE.md']))
results.append(write('guias-e-prompts.zip',list((ROOT/'docs').rglob('*'))+[ROOT/'LICENSE',ROOT/'NOTICE.md']))
all_files=[p for p in ROOT.rglob('*') if 'downloads' not in p.relative_to(ROOT).parts or p == OUT/'README.md']
results.append(write('colecao-publica-completa.zip',all_files))
(OUT/'manifest.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(results,ensure_ascii=False,indent=2))
