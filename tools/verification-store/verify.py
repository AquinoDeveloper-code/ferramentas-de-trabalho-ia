#!/usr/bin/env python3
"""Private evidence registry and collector; review is a separate recorded action."""
import argparse,datetime as dt,hashlib,importlib.util,json,os,re,sqlite3,subprocess,sys,uuid
from pathlib import Path
from urllib.request import Request,urlopen
ROOT=Path(__file__).resolve().parents[2]
def module(name,path):
 spec=importlib.util.spec_from_file_location(name,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
queue=module('queue_manager',ROOT/'tools/processing-queue/manager.py')
def now():return dt.datetime.now(dt.timezone.utc).isoformat()
def digest(path):
 h=hashlib.sha256()
 with path.open('rb') as f:
  for block in iter(lambda:f.read(1024*1024),b''):h.update(block)
 return h.hexdigest()
def manifest(folder):
 return [{'path':str(p.relative_to(folder)),'bytes':p.stat().st_size,'sha256':digest(p)} for p in sorted(folder.rglob('*')) if p.is_file() and not p.is_symlink() and '__pycache__' not in p.parts]
class Store:
 def __init__(self,root):
  self.root=Path(root).expanduser().resolve();self.root.mkdir(parents=True,exist_ok=True)
  self.db=sqlite3.connect(self.root/'verifications.sqlite3',timeout=30);self.db.row_factory=sqlite3.Row
  self.db.executescript('''PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY,url TEXT NOT NULL,focus TEXT NOT NULL,created TEXT NOT NULL,folder TEXT NOT NULL,state TEXT NOT NULL,manifest TEXT,details TEXT);
CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY,run TEXT NOT NULL,at TEXT NOT NULL,kind TEXT NOT NULL,data TEXT NOT NULL,previous TEXT NOT NULL,hash TEXT NOT NULL);
''')
 def event(self,rid,kind,data):
  with self.db:
   self.db.execute('BEGIN IMMEDIATE')
   row=self.db.execute('SELECT hash FROM events ORDER BY seq DESC LIMIT 1').fetchone();prev=row[0] if row else ''
   at=now();payload=json.dumps([rid,at,kind,data,prev],ensure_ascii=False,separators=(',',':'))
   h=hashlib.sha256(payload.encode()).hexdigest()
   self.db.execute('INSERT INTO events(run,at,kind,data,previous,hash)VALUES(?,?,?,?,?,?)',(rid,at,kind,json.dumps(data,ensure_ascii=False),prev,h))
 def create(self,url,folder=None):
  url,kind,focus=queue.canonical(url);rid=uuid.uuid4().hex
  folder=Path(folder).expanduser().resolve() if folder else self.root/'runs'/rid
  folder.mkdir(parents=True,exist_ok=True)
  with self.db:self.db.execute('INSERT INTO runs VALUES(?,?,?,?,?,?,?,?)',(rid,url,json.dumps(focus),now(),str(folder),'collecting','[]','{}'))
  self.event(rid,'created',{'url':url,'focus':focus});return rid,folder
 def finish(self,rid,details,state='awaiting_review'):
  row=self.get(rid);files=manifest(Path(row['folder']))
  with self.db:self.db.execute('UPDATE runs SET state=?,manifest=?,details=? WHERE id=?',(state,json.dumps(files),json.dumps(details,ensure_ascii=False),rid))
  self.event(rid,'collected',{'state':state,'files':len(files),'details':details})
 def get(self,rid):
  row=self.db.execute('SELECT * FROM runs WHERE id=?',(rid,)).fetchone()
  if not row:raise ValueError('Verificação não encontrada')
  return dict(row)
 def integrity(self,rid):
  row=self.get(rid);folder=Path(row['folder']);errors=[]
  for f in json.loads(row['manifest']):
   p=folder/f['path']
   if not p.is_file() or p.is_symlink() or digest(p)!=f['sha256']:errors.append(f['path'])
  return errors
 def review(self,rid,decision,note,report):
  row=self.get(rid)
  if row['state']=='collecting':raise ValueError('Coleta ainda não finalizada')
  if self.integrity(rid):raise ValueError('Evidências alteradas ou ausentes; importe nova execução')
  report=Path(report).expanduser().resolve()
  if not report.is_file() or report.stat().st_size<100:raise ValueError('Informe relatório real com pelo menos 100 bytes')
  if report not in [Path(row['folder'])/f['path'] for f in json.loads(row['manifest'])]:raise ValueError('Relatório deve estar no manifesto desta execução')
  if len(note.strip())<20:raise ValueError('Explique escopo e limites da revisão em pelo menos 20 caracteres')
  self.event(rid,'review',{'decision':decision,'note':note,'report':str(report),'report_sha256':digest(report),'actor':os.environ.get('USER','local')})
  with self.db:self.db.execute('UPDATE runs SET state=? WHERE id=?',('reviewed_'+decision,rid))
 def audit(self):
  prev=''
  for row in self.db.execute('SELECT * FROM events ORDER BY seq'):
   payload=json.dumps([row['run'],row['at'],row['kind'],json.loads(row['data']),prev],ensure_ascii=False,separators=(',',':'))
   if row['previous']!=prev or row['hash']!=hashlib.sha256(payload.encode()).hexdigest():raise ValueError('Cadeia de eventos inconsistente')
   prev=row['hash']
  return {'events':self.db.execute('SELECT count(*) FROM events').fetchone()[0],'head':prev}
def add_claim(store,rid,kind,text,paths):
 row=store.get(rid);known={f['path'] for f in json.loads(row['manifest'])}
 if not text.strip() or len(text)>8000:raise ValueError('Texto deve ter 1–8000 caracteres')
 if not paths or not set(paths)<=known:raise ValueError('Referencie arquivos existentes no manifesto')
 if store.integrity(rid):raise ValueError('Evidências alteradas')
 store.event(rid,'claim',{'kind':kind,'text':text,'evidence_paths':paths})
 # A new assertion invalidates previous approval until reviewed again.
 with store.db:store.db.execute("UPDATE runs SET state='awaiting_review' WHERE id=?",(rid,))
def export_public(store,rid,target):
 row=store.get(rid)
 if row['state']!='reviewed_approved':raise ValueError('Exportação exige revisão aprovada atual')
 store.audit()
 if store.integrity(rid):raise ValueError('Evidências alteradas desde a revisão')
 events=[dict(x) for x in store.db.execute('SELECT * FROM events WHERE run=? ORDER BY seq',(rid,))]
 review=json.loads([x for x in events if x['kind']=='review'][-1]['data']);report=Path(review['report']);text=report.read_text()
 if hashlib.sha256(text.encode()).hexdigest()!=review['report_sha256']:raise ValueError('Relatório diverge da revisão registrada')
 if re.search(r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{40,})\b',text):raise ValueError('Possível credencial no relatório; exportação recusada')
 if re.search(r'/workspace/\.state/|/Users/[^/]+/|/home/[^/]+/|https?://[^\s]+(?:cdninstagram|fbcdn)',text):raise ValueError('Caminho privado ou URL CDN no relatório; prepare uma cópia pública e importe nova verificação')
 target=Path(target).expanduser().resolve();target.mkdir(parents=True,exist_ok=False)
 (target/'RELATORIO.md').write_text(text)
 payload={'version':1,'id':rid,'source_url':row['url'],'focus':json.loads(row['focus']),'reviewed_at':[x['at'] for x in events if x['kind']=='review'][-1],'state':'reviewed_approved','report_sha256':digest(target/'RELATORIO.md'),'claim_counts':{},'audit_event_hash':events[-1]['hash'],'limitations':'Aprovação é ação registrada por operador; não garante verdade ou auditoria independente.'}
 for event in events:
  if event['kind']=='claim':
   kind=json.loads(event['data'])['kind'];payload['claim_counts'][kind]=payload['claim_counts'].get(kind,0)+1
 (target/'verification.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
 store.event(rid,'public_export',{'report_sha256':payload['report_sha256']})
 return {'directory':str(target),'files':['RELATORIO.md','verification.json'],'published':False}

def embed_metadata(url,folder):
 req=Request(url+'embed/',headers={'User-Agent':'Mozilla/5.0'})
 with urlopen(req,timeout=30) as response:raw=response.read(4*1024*1024+1)
 if len(raw)>4*1024*1024:raise ValueError('Embed excede limite')
 text=raw.decode('utf-8','replace');(folder/'embed.html').write_text(text)
 match=re.search(r'"contextJSON":("(?:\\.|[^"\\])*")',text)
 if not match:raise ValueError('Contexto público indisponível')
 data=json.loads(json.loads(match.group(1)));(folder/'context.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
 media=data.get('gql_data',{}).get('shortcode_media',{})
 children=[x['node'] for x in media.get('edge_sidecar_to_children',{}).get('edges',[])]
 summary={'shortcode':media.get('shortcode'),'owner':media.get('owner',{}).get('username'),'date_timestamp':media.get('taken_at_timestamp'),'type':media.get('__typename'),'ordered_children':[{'index':i,'media_id':v.get('id'),'shortcode':v.get('shortcode')} for i,v in enumerate(children,1)]}
 (folder/'metadata.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2));return summary
def collect(store,args):
 rid,folder=store.create(args.url);details={'errors':[],'media_requested':bool(args.download or args.media),'automatic_collection_is_not_verified_analysis':True}
 try:details['metadata']=embed_metadata(store.get(rid)['url'],folder)
 except Exception as e:details['errors'].append({'stage':'embed','error_type':type(e).__name__})
 cmd=[sys.executable,str(ROOT/'tools/url-research-lab/lab.py'),'run',args.url,'--out',str(folder/'research')]
 for name in ['download','transcribe','research']:
  if getattr(args,name):cmd+=['--'+name]
 if args.media:cmd+=['--media',str(Path(args.media).expanduser().resolve())]
 if args.language:cmd+=['--language',args.language]
 for ref in args.reference:cmd+=['--reference',ref]
 try:
  with (folder/'collector.log').open('w') as log:
   result=subprocess.run(cmd,stdout=log,stderr=log,timeout=1800)
  details['collector_exit_code']=result.returncode
  if result.returncode:details['errors'].append({'stage':'research','error_type':'partial_or_failed'})
 except Exception as e:details['errors'].append({'stage':'research','error_type':type(e).__name__})
 focus=json.loads(store.get(rid)['focus'])
 details['focus_requires_visual_review']=focus
 details['note']='Metadados/frames/transcrição são evidências coletadas; inspeção e análise exigem revisão.'
 store.finish(rid,details,'partial' if details['errors'] else 'awaiting_review');return {'id':rid,'folder':str(folder),'state':store.get(rid)['state']}
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--store',default=str(Path.home()/'.local/share/ferramentas-ia/verifications'))
 s=p.add_subparsers(dest='action',required=True)
 c=s.add_parser('collect');c.add_argument('url');c.add_argument('--download',action='store_true');c.add_argument('--media');c.add_argument('--transcribe',action='store_true');c.add_argument('--language');c.add_argument('--research',action='store_true');c.add_argument('--reference',action='append',default=[])
 i=s.add_parser('import-run');i.add_argument('url');i.add_argument('--folder',required=True)
 s.add_parser('list');v=s.add_parser('show');v.add_argument('id');v.add_argument('--check-files',action='store_true')
 a=s.add_parser('audit')
 c=s.add_parser('claim');c.add_argument('id');c.add_argument('--kind',required=True,choices=['observed','source_claim','documented','proposed','executed']);c.add_argument('--text',required=True);c.add_argument('--evidence',action='append',required=True)
 e=s.add_parser('export');e.add_argument('id');e.add_argument('--out',required=True)
 v=s.add_parser('review');v.add_argument('id');v.add_argument('--decision',choices=['approved','partial','rejected'],required=True);v.add_argument('--note',required=True);v.add_argument('--report',required=True)
 args=p.parse_args();store=Store(args.store)
 if args.action=='collect':result=collect(store,args)
 elif args.action=='import-run':
  folder=Path(args.folder).expanduser().resolve()
  if not folder.is_dir() or not any(folder.iterdir()):raise ValueError('Pasta existente e não vazia obrigatória')
  rid,folder=store.create(args.url,folder);store.finish(rid,{'imported_existing_evidence':True,'copied':False});result={'id':rid,'folder':str(folder)}
 elif args.action=='list':result=[dict(x) for x in store.db.execute('SELECT id,url,focus,created,state,folder FROM runs ORDER BY created')]
 elif args.action=='show':
  result=store.get(args.id)
  for k in ['focus','manifest','details']:result[k]=json.loads(result[k])
  if args.check_files:result['integrity_errors']=store.integrity(args.id)
 elif args.action=='audit':result=store.audit()
 elif args.action=='claim':add_claim(store,args.id,args.kind,args.text,args.evidence);result={'id':args.id,'claim_recorded':True,'state':'awaiting_review'}
 elif args.action=='export':result=export_public(store,args.id,args.out)
 elif args.action=='review':store.review(args.id,args.decision,args.note,args.report);result={'id':args.id,'state':store.get(args.id)['state']}
 print(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=='__main__':
 try:main()
 except (ValueError,sqlite3.Error) as e:print(str(e),file=sys.stderr);sys.exit(1)
