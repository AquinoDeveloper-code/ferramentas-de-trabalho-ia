#!/usr/bin/env python3
"""Install user LaunchAgent; no root or embedded credentials."""
import argparse,os,plistlib,shutil,subprocess,sys
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--interval',type=int,default=600);p.add_argument('--uninstall',action='store_true');a=p.parse_args()
if sys.platform!='darwin':raise SystemExit('Execute no Terminal do Mac.')
label='com.aquino.ferramentas-ia.queue';domain=f'gui/{os.getuid()}'
plist=Path.home()/'Library/LaunchAgents'/f'{label}.plist'
if a.uninstall:
 subprocess.run(['launchctl','bootout',domain,str(plist)],check=False);plist.unlink(missing_ok=True);raise SystemExit('Agendamento removido; relatórios preservados.')
if a.interval<60:raise SystemExit('Intervalo mínimo: 60 segundos.')
codex=shutil.which('codex')
if not codex:raise SystemExit('Instale e autentique Codex CLI antes: codex login')
state=Path.home()/'Library/Application Support/FerramentasIA';state.mkdir(parents=True,exist_ok=True)
repo=Path(__file__).resolve().parents[3];sys.path.insert(0,str(repo/'tools/processing-queue'))
from manager import Queue
q=Queue(state/'queue.sqlite3')
# Seed only once; never reimport completed local work on reinstall.
marker=state/'snapshot-importado'
if not marker.exists():
 snap=repo/'docs/processing-queue/estado.json'
 subprocess.run([sys.executable,str(repo/'tools/processing-queue/manager.py'),'--db',str(state/'queue.sqlite3'),'restore','--snapshot',str(snap)],check=True)
 marker.touch()
plist.parent.mkdir(parents=True,exist_ok=True)
config={'Label':label,'ProgramArguments':[sys.executable,str(Path(__file__).with_name('run.py')),'--state',str(state),'--codex',codex],'StartInterval':a.interval,'RunAtLoad':True,'WorkingDirectory':str(repo),'StandardOutPath':str(state/'schedule.log'),'StandardErrorPath':str(state/'schedule-error.log'),'EnvironmentVariables':{'PATH':os.environ.get('PATH','/usr/bin:/bin')}}
plist.write_bytes(plistlib.dumps(config))
subprocess.run(['launchctl','bootout',domain,str(plist)],capture_output=True)
subprocess.run(['launchctl','bootstrap',domain,str(plist)],check=True)
print(f'Instalado: {label}; intervalo {a.interval}s. Logs e relatórios: {state}')
