#!/usr/bin/env python3
"""Serial local worker. Reports require human review; never auto-publishes."""
import argparse,fcntl,json,os,subprocess,sys,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from manager import Queue
p=argparse.ArgumentParser();p.add_argument('--state',required=True);p.add_argument('--codex',required=True);a=p.parse_args()
state=Path(a.state).expanduser();state.mkdir(parents=True,exist_ok=True)
lock=(state/'worker.lock').open('w')
try:fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
except BlockingIOError:sys.exit(0)
q=Queue(state/'queue.sqlite3'); deadline=time.monotonic()+900
while time.monotonic()<deadline:
 job=q.claim('mac-codex')
 if not job['claimed']:break
 jid=job['id'];token=job['token'];q.start(jid,token)
 out=state/'reports'/str(jid);out.mkdir(parents=True,exist_ok=True);report=out/'RELATORIO.md'
 prompt=f'''Analise somente esta URL pública: {job['url']}. Índices solicitados: {job['requested_images']}.
Produza relatório próprio em português até 1000 palavras. Verifique mídia real, frames e áudio se acessíveis, explique mecânica e passo a passo. Não simule acesso: legenda/capa não equivalem a vídeo assistido. Declare evidências, limitações e o que não foi executado. Preserve mídia somente nesta pasta privada. Não comente, envie DMs, faça login, execute código de terceiros, gaste dinheiro ou publique no GitHub. Não altere a fila. Este diretório é sua área de trabalho. Sua resposta final será salva como RELATORIO.md para revisão humana.'''
 try:
  with (out/'agent.log').open('w') as log:
   proc=subprocess.Popen([a.codex,'exec','--sandbox','workspace-write','--cd',str(out),'--skip-git-repo-check','--output-last-message',str(report),prompt],stdout=log,stderr=log)
   started=time.monotonic()
   while proc.poll() is None:
    if time.monotonic()-started>600:
     proc.terminate()
     try:proc.wait(timeout=10)
     except subprocess.TimeoutExpired:proc.kill();proc.wait()
     raise RuntimeError('agent_timeout')
    q.heartbeat(jid,token,900);time.sleep(10)
   if proc.returncode:raise RuntimeError('agent_failed')
  if not report.is_file() or report.stat().st_size<100:raise RuntimeError('report_missing')
  # Existence is not proof of source access or quality. Human review is mandatory.
  q.fail(jid,token,'awaiting_human_review',transient=False,result=str(report))
  print(f'Item {jid}: relatório aguardando revisão em {report}',flush=True)
 except Exception as exc:
  q.fail(jid,token,'analysis_failed',transient=True)
  print(f'Item {jid}: falha de execução ({type(exc).__name__}); retentativa preservada',flush=True)
(state/'estado-local.json').write_text(json.dumps(q.snapshot(),ensure_ascii=False,indent=2)+'\n')
