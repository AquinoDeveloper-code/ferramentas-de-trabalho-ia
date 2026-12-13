#!/usr/bin/env python3
"""Sanitized Markdown audit journal. No chat interception or external publication."""
import argparse,datetime,hashlib,json,re,uuid,fcntl
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
BASE=ROOT/'auditoria';MANIFEST=BASE/'manifest.json'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def unsafe(text):return bool(re.search(r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{40,})\b',text))
def records():return sorted((BASE/'registros').glob('*.md'))
def build():return {'version':1,'scope':'public_sanitized_summaries_not_raw_conversation','records':[{'file':str(p.relative_to(BASE)),'sha256':sha(p)} for p in records()]}
def main():
 p=argparse.ArgumentParser();s=p.add_subparsers(dest='action',required=True)
 r=s.add_parser('record');r.add_argument('--title',required=True);r.add_argument('--summary',required=True);r.add_argument('--decision',required=True);r.add_argument('--artifact',action='append',default=[]);r.add_argument('--source',default='user_message_received_in_this_conversation')
 s.add_parser('check');a=p.parse_args()
 BASE.mkdir(parents=True,exist_ok=True)
 with (BASE/'.journal.lock').open('a') as lock:
  fcntl.flock(lock,fcntl.LOCK_EX)
  if a.action=='record':
   if MANIFEST.exists() and json.loads(MANIFEST.read_text())!=build():raise ValueError('Histórico modificado; não regravar hashes antigos')
   if unsafe(a.title+a.summary+a.decision+a.source):raise ValueError('Possível credencial: não registrar conteúdo bruto')
   for artifact in a.artifact:
    path=(ROOT/artifact).resolve()
    if ROOT not in path.parents or not path.is_file():raise ValueError('Artefato precisa existir dentro do repositório')
   created=datetime.datetime.now(datetime.timezone.utc);rid=created.strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8]
   text=f'# {a.title}\n\n- ID: `{rid}`\n- Registrado em UTC: {created.isoformat()}\n- Origem: {a.source}\n- Tipo: síntese sanitizada; não transcrição integral.\n\n## Pedido ou fato\n\n{a.summary}\n\n## Decisão e execução\n\n{a.decision}\n\n## Artefatos\n\n'
   text+='\n'.join(f'- [{x}](../../{x}) — SHA-256 `{sha(ROOT/x)}`' for x in a.artifact) if a.artifact else 'Sem artefato adicional neste registro.'
   text+='\n\n## Destinos\n\nGitHub: exigir SHA remoto confirmado. Obsidian/Mac: exigir recibo local. Hub: exigir recibo autenticado. Ausência de recibo não é sucesso.\n'
   # Entries live two levels below repo root: auditoria/registros/file.md.
   (BASE/'registros').mkdir(parents=True,exist_ok=True);(BASE/'registros'/f'{rid}.md').write_text(text)
   tmp=MANIFEST.with_suffix('.json.tmp');tmp.write_text(json.dumps(build(),ensure_ascii=False,indent=2)+'\n');tmp.replace(MANIFEST);print(rid)
  else:
   if not MANIFEST.exists() or json.loads(MANIFEST.read_text())!=build():raise ValueError('Diário alterado ou manifesto desatualizado; preserve entradas anteriores e registre novo evento')
   for file in records():
    if unsafe(file.read_text()):raise ValueError('Possível credencial em diário')
   print('OK: diário Markdown, manifesto e hashes consistentes.')
if __name__=='__main__':main()
