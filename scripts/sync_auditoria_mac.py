#!/usr/bin/env python3
"""Copy generated audit Markdown to an isolated Obsidian directory and issue local receipt."""
import argparse,datetime,hashlib,json,platform,shutil,subprocess,tempfile,os,sys,plistlib
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
DEFAULT=Path.home()/'Documents/Lucas/Consultoria/auditoria'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def reject_links(path):
 for part in [path,*path.parents]:
  if part.is_symlink():raise ValueError('Destino ou componente usa symlink; nada será sobrescrito por ele')
def sync(source,target,receipt,provenance=None):
 # Own namespace leaves manual notes untouched; source may be the repo audit directory itself.
 reject_links(target.absolute());reject_links(receipt.absolute())
 source=source.resolve();target=target.resolve();receipt=receipt.resolve()
 if source in target.parents:raise ValueError('Destino dentro da fonte causaria recursão')
 destination=source if target==source else target/'repo-ferramentas-ia'
 reject_links(destination);destination.mkdir(parents=True,exist_ok=True)
 files=[];stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
 for p in sorted(source.rglob('*')):
  if not p.is_file() or p.is_symlink() or p.suffix not in ('.md','.json'):continue
  rel=p.relative_to(source)
  if any(x.startswith('.') for x in rel.parts):continue
  out=destination/rel;reject_links(out);out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists() and out.resolve()!=p.resolve() and sha(out)!=sha(p):
   backup=target/'.historico'/stamp/rel;reject_links(backup);backup.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(out,backup)
  if out.resolve()!=p.resolve():shutil.copy2(p,out)
  if sha(out)!=sha(p):raise ValueError('Hash de destino divergente')
  files.append({'file':str(rel),'sha256':sha(out)})
 if not files:raise ValueError('Nenhum arquivo de auditoria encontrado')
 snapshot=destination/'manifest.json'
 if snapshot.is_file():
  for item in json.loads(snapshot.read_text()).get('records',[]):
   relative=Path(item['file'])
   if relative.is_absolute() or '..' in relative.parts:raise ValueError('Caminho inválido no manifesto')
   copied=destination/relative;reject_links(copied)
   if not copied.is_file() or sha(copied)!=item['sha256']:raise ValueError('Cópia incompleta ou manifesto divergente; recibo não emitido')
 receipt.parent.mkdir(parents=True,exist_ok=True)
 with tempfile.NamedTemporaryFile(mode='w',dir=receipt.parent,prefix='.audit-receipt-',delete=False) as receipt_file:
  receipt_file.write(json.dumps({'synced_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'target':str(destination),'files':files,'source_git':provenance or {'commit':None,'dirty':None},'meaning':'Arquivos copiados e hashes conferidos; não comprova aplicativo Obsidian aberto nem envio ao Hub.'},ensure_ascii=False,indent=2)+'\n');temporary=Path(receipt_file.name)
 os.replace(temporary,receipt);return len(files)
def launch_config(target,interval,logs):
 if interval<60:raise ValueError('Intervalo mínimo:60segundos')
 return {'Label':'com.aquino.consultoria.audit-sync','ProgramArguments':[sys.executable,str(ROOT/'scripts/sync_auditoria_mac.py'),'--target',str(target)],'WorkingDirectory':str(ROOT),'RunAtLoad':True,'StartInterval':interval,'WatchPaths':[str(ROOT/'auditoria'),str(ROOT/'auditoria/registros')],'StandardOutPath':str(logs/'audit-sync.log'),'StandardErrorPath':str(logs/'audit-sync-error.log')}
def main():
 p=argparse.ArgumentParser();p.add_argument('--target',type=Path,default=DEFAULT);g=p.add_mutually_exclusive_group();g.add_argument('--install-job',action='store_true');g.add_argument('--remove-job',action='store_true');p.add_argument('--interval',type=int,default=300);a=p.parse_args()
 if platform.system()!='Darwin':raise SystemExit('Execute no Mac; destino não foi acessado daqui.')
 target=a.target.expanduser().absolute();source=ROOT/'auditoria'
 label='com.aquino.consultoria.audit-sync';domain=f'gui/{os.getuid()}';plist=Path.home()/'Library/LaunchAgents'/f'{label}.plist'
 if a.remove_job:
  subprocess.run(['launchctl','bootout',domain,str(plist)],capture_output=True);plist.unlink(missing_ok=True);print('Job removido; arquivos e recibos preservados.');return
 if a.install_job:
  reject_links(target);normalized=target.resolve()
  if source.resolve() in normalized.parents:raise ValueError('Destino recursivo')
  logs=Path.home()/'Library/Application Support/FerramentasIA';reject_links(logs);logs.mkdir(parents=True,exist_ok=True)
  plist.parent.mkdir(parents=True,exist_ok=True);reject_links(plist)
  plist.write_bytes(plistlib.dumps(launch_config(target,a.interval,logs)))
  subprocess.run(['launchctl','bootout',domain,str(plist)],capture_output=True)
  subprocess.run(['launchctl','bootstrap',domain,str(plist)],check=True);print('Job local instalado. Recepção do próximo lote exige recibo, confira os logs.');return
 if source.resolve() in target.parents:raise SystemExit('Escolha o destino de auditoria fora do diretório fonte para evitar recursão.')
 subprocess.run([sys.executable,str(ROOT/'scripts/audit_journal.py'),'check'],check=True)
 commit=subprocess.run(['git','-C',str(ROOT),'rev-parse','HEAD'],capture_output=True,text=True)
 status=subprocess.run(['git','-C',str(ROOT),'status','--porcelain','--','auditoria'],capture_output=True,text=True)
 provenance={'commit':commit.stdout.strip() if commit.returncode==0 else None,'dirty':bool(status.stdout.strip()) if status.returncode==0 else None}
 receipt=Path.home()/'Library/Application Support/FerramentasIA/auditoria-sync.json'
 print('Arquivos sincronizados:',sync(source,target,receipt,provenance));print('Recibo local:',receipt)
if __name__=='__main__':main()
