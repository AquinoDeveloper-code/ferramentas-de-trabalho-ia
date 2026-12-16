#!/usr/bin/env python3
"""Serial local queue coordinator. Never performs semantic analysis in this process."""
import argparse, contextlib, datetime as dt, fcntl, hashlib, importlib.util, json, os, shutil, signal, subprocess, sys, time, uuid
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('queue_manager',ROOT/'tools/processing-queue/manager.py')
manager=importlib.util.module_from_spec(spec);spec.loader.exec_module(manager)
DEFAULT=Path.home()/'Library/Application Support/Orca/video-queue'

def sha(file):
    h=hashlib.sha256()
    with Path(file).open('rb') as stream:
        for chunk in iter(lambda:stream.read(1024*1024),b''):h.update(chunk)
    return h.hexdigest()
def save(path,data):
    temp=path.with_suffix(path.suffix+'.tmp');temp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');temp.replace(path)
def unsafe(text):
    import re
    return bool(re.search(r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{40,})\b|BEGIN .*PRIVATE KEY',text))

class LocalQueue:
    def __init__(self,state):
        self.state=Path(state).expanduser().resolve()
        if self.state==ROOT or ROOT in self.state.parents:raise ValueError('Estado privado precisa ficar fora do repo')
        self.state.mkdir(parents=True,exist_ok=True,mode=0o700)
        self.q=manager.Queue(self.state/'queue.sqlite3')
        self.q.db.executescript('''CREATE TABLE IF NOT EXISTS local_runs(
            job_id INTEGER PRIMARY KEY, url TEXT NOT NULL, images TEXT NOT NULL,
            folder TEXT NOT NULL, manifest_sha TEXT, approved_sha TEXT, approved_report TEXT);
            CREATE TABLE IF NOT EXISTS local_bindings(job_id INTEGER PRIMARY KEY, video TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS local_receipts(id INTEGER PRIMARY KEY, at REAL, kind TEXT, detail TEXT);''')
    @contextlib.contextmanager
    def lock(self):
        with (self.state/'coordinator.lock').open('a') as file:
            try:fcntl.flock(file,fcntl.LOCK_EX|fcntl.LOCK_NB)
            except BlockingIOError:raise ValueError('Outro coordenador local está trabalhando')
            self.lock_fd=file.fileno()
            try:yield
            finally:del self.lock_fd
    def job(self,id):
        row=self.q.db.execute('SELECT * FROM jobs WHERE id=?',(id,)).fetchone()
        if not row:raise ValueError('ID ausente; importe o snapshot primeiro')
        return row
    def receipt(self,kind,detail):
        self.q.db.execute('INSERT INTO local_receipts(at,kind,detail) VALUES(?,?,?)',(time.time(),kind,json.dumps(detail)))
        self.q.db.commit()
        save(self.state/'last-receipt.json',{'kind':kind,'detail':detail})
    def bootstrap(self,snapshot):
        data=json.loads(Path(snapshot).read_text());added=0
        with self.q.tx():
            if any(x['status'] in ('analyzing','dispatched') for x in data['jobs']):raise ValueError('Snapshot tem reserva ativa; aguarde o proprietário')
            for j in data['jobs']:
                canonical,kind,images=manager.canonical(j['url'])
                row=self.q.db.execute('SELECT * FROM jobs WHERE id=? OR url=?',(j['id'],canonical)).fetchone()
                if row:
                    if row['id']!=j['id'] or row['url']!=canonical:raise ValueError('Conflito de ID/URL; não renumerar')
                    if json.loads(row['images'])!=j['requested_images']:raise ValueError('Escopo mudou; requer reconciliação explícita')
                    if row['status']!=j['status'] and j['status']=='done' and row['status']!='done':raise ValueError('Conclusão remota nova; reconciliar antes de importar')
                    continue
                created=dt.datetime.fromisoformat(j['created_at']).timestamp()
                available=dt.datetime.fromisoformat(j.get('available_at') or j['created_at']).timestamp()
                ref=j.get('result_ref');report=(ROOT/ref).resolve() if ref else None
                if report and ROOT not in report.parents:raise ValueError('Referência fora do repo')
                self.q.db.execute('INSERT INTO jobs(id,url,kind,images,status,created,updated,available,attempts,occurrences,last_error,result,source) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)',
                    (j['id'],canonical,kind,json.dumps(j['requested_images']),j['status'],created,time.time(),available,j.get('attempts',0),j.get('occurrences',1),j.get('last_error'),str(report) if report and report.is_file() else None,'local_snapshot_import'))
                added+=1
        self.receipt('snapshot_import',{'sha256':sha(snapshot),'added':added,'scope':'local_database_not_cloud_sync'})
        return {'imported':added,'counts':self.status()['counts']}
    def status(self):
        snapshot=self.q.snapshot()
        return {'counts':dict(Counter(x['status'] for x in snapshot['jobs'])),'jobs':snapshot['jobs'],'database_scope':'local_only'}
    def bind(self,id,video):
        row=self.job(id)
        if row['status'] in ('done','dispatched','analyzing'):raise ValueError('Não alterar concluído/ativo')
        if row['kind'] in ('profile','post') or json.loads(row['images']):raise ValueError('Este pedido exige imagens de carrossel; vídeo não substitui índices')
        path=Path(video).expanduser().resolve(strict=True)
        if not path.is_file() or path.suffix.lower() not in {'.mp4','.mov','.mkv','.webm','.m4v','.avi'}:raise ValueError('Vídeo local inválido')
        self.q.db.execute('INSERT OR REPLACE INTO local_bindings VALUES(?,?)',(id,str(path)))
        self.q.db.execute('DELETE FROM local_runs WHERE job_id=?',(id,))
        self.q.db.commit()
        if row['status'] in ('blocked','retry_wait'):self.q.retry(id)
        return {'id':id,'bound':True,'note':'Associação manual de origem; conferir na revisão'}
    def preflight(self,vision,text):
        import video_lab
        diagnostic=video_lab.doctor();save(self.state/'doctor.json',diagnostic)
        if not all(diagnostic['executables'].values()):raise ValueError('Instale ffmpeg e ffprobe')
        if diagnostic.get('ollama_error'):raise ValueError('Ollama local indisponível; nenhuma reserva criada')
        names={m['name'] for m in diagnostic.get('models',[])}
        if not {vision,text}<=names:raise ValueError('Modelos ausentes; execute o instalador ou ollama pull')
        show=video_lab.api('/api/show',{'model':vision})
        if 'vision' not in show.get('capabilities',[]):raise ValueError('Modelo selecionado não declara visão')
        try:__import__('faster_whisper')
        except ImportError:raise ValueError('Instale requirements.txt na .venv')
    def download(self,job,folder):
        if job['kind']!='reel':raise ValueError('needs_user_input')
        log=folder/'download.log'
        args=[sys.executable,'-m','yt_dlp','--ignore-config','--no-playlist','--no-progress','--restrict-filenames',
            '--socket-timeout','20','--retries','1','--max-filesize','500M','--max-downloads','1',
            '-f','best[ext=mp4]/best','--print','after_move:filepath','-o',str(folder/'source.%(ext)s'),job['url']]
        with log.open('w') as stream:
            process=subprocess.Popen(args,stdout=stream,stderr=subprocess.STDOUT,pass_fds=(self.lock_fd,) if hasattr(self,'lock_fd') else (),start_new_session=True)
            self.wait(process,job,timeout=300)
        candidates=[p for p in folder.glob('source.*') if p.suffix in {'.mp4','.mov','.webm','.mkv'} and p.is_file()]
        if process.returncode not in (0,101) or len(candidates)!=1:raise ValueError('source_unavailable')
        return candidates[0]
    def wait(self,process,job,timeout):
        import video_lab
        deadline = time.monotonic() + timeout
        renew_at = time.monotonic() + 30
        try:
            while True:
                try:
                    return process.wait(timeout=min(5, max(.1, deadline - time.monotonic())))
                except subprocess.TimeoutExpired:
                    video_lab.check_resources(self.state)
                    now = time.monotonic()
                    if now >= deadline:
                        raise TimeoutError('Limite do processo local')
                    if now >= renew_at:
                        self.q.heartbeat(job['id'], job['token'])
                        renew_at = now + 30
        finally:
            if process.poll() is None:
                try:os.killpg(process.pid,signal.SIGTERM)
                except ProcessLookupError:pass
                try:process.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    try:os.killpg(process.pid,signal.SIGKILL)
                    except ProcessLookupError:pass
                    process.wait()
            if process.returncode:
                # A failed worker may have left ffmpeg descendants in its private process group.
                try:os.killpg(process.pid,signal.SIGKILL)
                except ProcessLookupError:pass
    def verified_run(self,id):
        row=self.q.db.execute('SELECT * FROM local_runs WHERE job_id=?',(id,)).fetchone()
        if not row:raise ValueError('Sem execução local')
        folder=Path(row['folder']).resolve()
        if self.state not in folder.parents:raise ValueError('Evidência fora do estado privado')
        result=json.loads((folder/'result.json').read_text())
        if result['status']!='awaiting_review':raise ValueError('Execução parcial; não aprovar')
        evidence=Path(result['directory']).resolve()
        if folder not in evidence.parents:raise ValueError('Pasta de evidência inválida')
        manifest=evidence/'manifest.json'
        if not row['manifest_sha']:
            # Worker commits its hash before exiting, allowing recovery after coordinator loss.
            if result.get('manifest_sha256')!=sha(manifest):raise ValueError('Resultado completo não ancorado')
            self.q.db.execute('UPDATE local_runs SET manifest_sha=? WHERE job_id=?',(sha(manifest),id));self.q.db.commit()
        elif sha(manifest)!=row['manifest_sha']:raise ValueError('Manifesto alterado')
        records=json.loads(manifest.read_text())['files']
        for entry in records:
            path=(evidence/entry['file']).resolve()
            if path.parent!=evidence or not path.is_file() or sha(path)!=entry['sha256']:raise ValueError('Evidência alterada')
        names={x['file'] for x in records}
        if not {'state.json','report.md','metadata.json'}<=names:raise ValueError('Manifesto incompleto')
        state=json.loads((evidence/'state.json').read_text())
        if state['status']!='awaiting_review' or not state['frames']:raise ValueError('Evidência visual ausente')
        if state.get('audio_status')=='asr_empty_inconclusive':raise ValueError('Áudio inconclusivo; corrigir transcrição antes da aprovação')
        return row,evidence
    def run(self,args):
        import video_lab
        self.preflight(args.vision,args.text)
        results=[]
        for _ in range(args.max_items):
            video_lab.check_resources(self.state)
            video_lab.check_runner(args.vision)
            job=self.q.claim('ollama-local-coordinator')
            if not job['claimed']:return {'results':results,'stop':job['reason']}
            id=job['id'];folder=self.state/'runs'/f'{id}-{uuid.uuid4().hex[:12]}'
            print(json.dumps({'event':'claimed','id':id,'url':job['url']},ensure_ascii=False),file=sys.stderr,flush=True)
            folder.mkdir(parents=True,mode=0o700)
            partial=folder/'partial.md'
            partial.write_text(f'# Item {id}: execução local\n\nOrigem: {job["url"]}\nEstado: coleta/análise em andamento; não concluído.\n')
            try:
                # Recover completed evidence after an interrupted coordinator without re-fetching media.
                prior=self.q.db.execute('SELECT * FROM local_runs WHERE job_id=?',(id,)).fetchone()
                if prior:
                    try:
                        old,_=self.verified_run(id)
                        if old['url']!=job['url'] or json.loads(old['images'])!=job['requested_images']:
                            raise ValueError('Escopo anterior difere')
                        self.q.fail(id,job['token'],'awaiting_human_review',False,str(Path(prior['folder'])/'result.json'))
                        results.append({'id':id,'status':'awaiting_review_reused'});continue
                    except (ValueError,FileNotFoundError,KeyError):pass
                self.q.start(id,job['token'])
                if job['kind'] in ('profile','post') or job['requested_images']:raise ValueError('needs_user_input')
                binding=self.q.db.execute('SELECT video FROM local_bindings WHERE job_id=?',(id,)).fetchone()
                if binding:video=Path(binding['video']).resolve(strict=True)
                elif args.download:video=self.download(job,folder)
                else:raise ValueError('needs_user_input')
                request={'id':id,'url':job['url'],'video':str(video),'vision':args.vision,'text':args.text,'whisper':args.whisper,
                    'allow_model_download':args.allow_model_download,'queue_db':str(self.q.path),'token':job['token'],'parent_pid':os.getpid()}
                save(folder/'request.json',request)
                self.q.db.execute('INSERT OR REPLACE INTO local_runs(job_id,url,images,folder) VALUES(?,?,?,?)',
                    (id,job['url'],json.dumps(job['requested_images']),str(folder)));self.q.db.commit()
                with (folder/'worker.log').open('w') as log:
                    process=subprocess.Popen([sys.executable,str(Path(__file__).with_name('queue_worker.py')),str(folder/'request.json')],stdout=log,stderr=subprocess.STDOUT,pass_fds=(self.lock_fd,) if hasattr(self,'lock_fd') else (),start_new_session=True)
                    self.wait(process,job,timeout=args.item_timeout)
                result=json.loads((folder/'result.json').read_text())
                if result.get('resource_limit'):
                    raise video_lab.ResourceLimit(result['error'])
                if process.returncode or result['status']!='awaiting_review':raise ValueError('analysis_failed')
                evidence=Path(result['directory']).resolve()
                if folder not in evidence.parents:raise ValueError('analysis_failed')
                digest=sha(evidence/'manifest.json')
                self.q.db.execute('UPDATE local_runs SET manifest_sha=? WHERE job_id=?',(digest,id));self.q.db.commit()
                self.verified_run(id)
                self.q.fail(id,job['token'],'awaiting_human_review',False,str(evidence/'report.md'))
                print(json.dumps({'event':'awaiting_review','id':id}),file=sys.stderr,flush=True)
                results.append({'id':id,'status':'awaiting_review','report':str(evidence/'report.md')})
            except (Exception,KeyboardInterrupt) as error:
                reason=str(error) if str(error) in {'needs_user_input','source_unavailable'} else 'analysis_failed'
                if isinstance(error, video_lab.ResourceLimit):
                    reason = 'resource_limit'
                partial.write_text(f'# Item {id}: parcial\n\nOrigem: {job["url"]}\nMotivo: {reason}. Detalhes privados em logs.\n')
                settled=self.q.fail(id,job['token'],reason,transient=reason in ('analysis_failed', 'resource_limit'),result=str(partial))
                results.append({'id':id,'status':settled['status'],'reason':reason})
                print(json.dumps({'event':settled['status'],'id':id,'reason':reason}),file=sys.stderr,flush=True)
                if isinstance(error, video_lab.ResourceLimit):
                    raise
                if isinstance(error,KeyboardInterrupt):break
        return {'results':results,'stop':'round_limit'}
    def review(self,id,report,note):
        run,evidence=self.verified_run(id);job=self.job(id)
        if job['status']!='blocked' or job['last_error']!='awaiting_human_review':raise ValueError('Item não está aguardando revisão')
        if job['url']!=run['url'] or job['images']!=run['images'] or job['focus_dirty']:raise ValueError('Escopo mudou desde a análise')
        text=Path(report).expanduser().read_text()
        if len(text.strip())<100 or unsafe(text) or len(note.strip())<15:raise ValueError('Exige relatório sanitizado e nota de revisão descritiva')
        target=Path(run['folder'])/'approved.md';target.write_text(text)
        with self.q.tx():
            self.q.db.execute('UPDATE jobs SET status="done",result=?,updated=?,last_error=NULL WHERE id=?',(str(target),time.time(),id))
            self.q.db.execute('UPDATE local_runs SET approved_sha=?,approved_report=? WHERE job_id=?',(sha(target),str(target),id))
            self.q.event(id,'local_review_approved',note)
        self.receipt('review',{'id':id,'report_sha256':sha(target),'note':note})
        return {'id':id,'status':'done','destinations':'not_delivered_yet'}
    def deliver(self,vault):
        vault=Path(vault).expanduser().resolve()
        if not vault.is_dir():raise ValueError('Destino Obsidian deve existir; informe o caminho real')
        copies=[]
        for row in self.q.db.execute('SELECT * FROM local_runs WHERE approved_sha IS NOT NULL').fetchall():
            self.verified_run(row['job_id']);source=Path(row['approved_report'])
            if sha(source)!=row['approved_sha']:raise ValueError('Relatório aprovado foi alterado')
            target=vault/f'Analise-local-{row["job_id"]}.md'
            if target.is_symlink():raise ValueError('Destino é link simbólico')
            if target.exists() and sha(target)!=row['approved_sha']:raise ValueError('Nota Obsidian existente difere; preservar e reconciliar')
            shutil.copyfile(source,target)
            if sha(target)!=row['approved_sha']:raise ValueError('Cópia Obsidian não confirmada')
            copy={'id':row['job_id'],'sha256':sha(target),'file':target.name}
            self.receipt('obsidian_file_verified',copy)
            copies.append(copy)
        self.receipt('obsidian_copy_verified',{'files':copies,'directory':str(vault)})
        return {'obsidian_verified':len(copies)}

    def publish(self):
        def git(*args):
            return subprocess.run(['git',*args],cwd=ROOT,check=True,capture_output=True,text=True,timeout=120).stdout.strip()
        if git('status','--porcelain'):raise ValueError('Repo tem alterações; preserve-as e publique depois')
        branch=git('branch','--show-current')
        if branch!='main':raise ValueError('Publicação prevista para main; não alterar branches automaticamente')
        remote=git('remote','get-url','origin')
        if remote not in {'https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia.git','git@github.com:AquinoDeveloper-code/ferramentas-de-trabalho-ia.git'}:
            raise ValueError('Origin não é o repositório autorizado')
        git('fetch','origin','main')
        git('merge-base','--is-ancestor','origin/main','HEAD')
        pending=self.state/'pending-publication.json'
        if git('rev-parse','HEAD')!=git('rev-parse','origin/main'):
            if not pending.is_file() or json.loads(pending.read_text()).get('sha')!=git('rev-parse','HEAD'):
                raise ValueError('Commits locais prévios: publique/reconcilie manualmente; não enviar junto')
            head=git('rev-parse','HEAD')
            git('push','origin','main')
            if git('ls-remote','origin','refs/heads/main').split()[0]!=head:raise ValueError('SHA remoto não confirmado')
            self.receipt('github_commit_verified',{'sha':head,'resumed':True})
            pending.unlink()
            return {'github_verified':True,'sha':head,'resumed':True}
        rows=self.q.db.execute('SELECT * FROM local_runs WHERE approved_sha IS NOT NULL').fetchall()
        if not rows:raise ValueError('Nenhum relatório local aprovado para publicar')
        base=ROOT/'docs/processing-queue/local-mac';base.mkdir(parents=True,exist_ok=True)
        reports=base/'resultados';reports.mkdir(exist_ok=True)
        files=[];published={}
        for row in rows:
            self.verified_run(row['job_id']);source=Path(row['approved_report'])
            if self.job(row['job_id'])['status']!='done' or sha(source)!=row['approved_sha'] or unsafe(source.read_text()):
                raise ValueError('Aprovação inválida')
            target=reports/f'{row["job_id"]:03d}.md'
            if target.is_symlink():raise ValueError('Destino público é link simbólico')
            target.write_text(source.read_text());files.append(str(target.relative_to(ROOT)))
            published[row['job_id']]=str(target.relative_to(ROOT))
        snapshot=self.q.snapshot()
        snapshot['scope']='local_mac_database; not_a_merge_into_cloud_sqlite'
        for job in snapshot['jobs']:
            if job['id'] in published:job['result_ref']=published[job['id']]
        save(base/'estado.json',snapshot)
        manager.write_public_table(snapshot,base/'FILA.md')
        (base/'README.md').write_text('# Resultados da fila local do Mac\n\nSnapshot da base local: não confirma atualização do SQLite Cloud. Relatórios foram aprovados por revisão explícita antes desta exportação. Mídia, transcrições integrais e logs ficam privados.\n')
        files += [str((base/x).relative_to(ROOT)) for x in ['estado.json','FILA.md','README.md']]
        audit=subprocess.run([sys.executable,'scripts/audit_journal.py','record','--title','Publicação da fila local do Mac',
            '--summary','Relatórios próprios aprovados na fila local, exportados sem mídia e sem dados operacionais privados.',
            '--decision','Publicar snapshot local separado; nenhuma fusão automática dos bancos Cloud e Mac.',
            '--artifact',str((base/'estado.json').relative_to(ROOT))],cwd=ROOT,check=True,capture_output=True,text=True)
        rid=audit.stdout.strip()
        files += ['auditoria/manifest.json','auditoria/registros/'+rid+'.md']
        git('add','--',*files)
        staged=set(git('diff','--cached','--name-only').splitlines())
        if not staged or not staged<=set(files):raise ValueError('Staging inesperado; revisar antes de continuar')
        git('commit','-m','Publica relatórios revisados e snapshot da fila local do Mac')
        head=git('rev-parse','HEAD')
        save(pending,{'sha':head,'files':files})
        # Failure preserves the local commit; never reset, force-push or discard results.
        git('push','origin','main')
        confirmed=git('ls-remote','origin','refs/heads/main').split()[0]
        if head!=confirmed:raise ValueError('SHA remoto divergente; publicação sem recibo confirmado')
        self.receipt('github_commit_verified',{'sha':head,'files':files})
        pending.unlink(missing_ok=True)
        return {'github_verified':True,'sha':head,'reports':len(rows)}

def main():
    from video_lab import LIGHT_MODEL
    os.umask(0o077)
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--state',default=str(DEFAULT))
    sub=parser.add_subparsers(dest='command',required=True)
    a=sub.add_parser('import');a.add_argument('--snapshot',default=str(ROOT/'docs/processing-queue/estado.json'))
    sub.add_parser('status')
    a=sub.add_parser('bind');a.add_argument('id',type=int);a.add_argument('video')
    a=sub.add_parser('run');a.add_argument('--max-items',type=int,default=19);a.add_argument('--download',action='store_true')
    a.add_argument('--vision',default=LIGHT_MODEL);a.add_argument('--text',default=LIGHT_MODEL);a.add_argument('--whisper',default='small')
    a.add_argument('--item-timeout',type=int,default=7200);a.add_argument('--allow-model-download',action='store_true')
    a=sub.add_parser('review');a.add_argument('id',type=int);a.add_argument('--report',required=True);a.add_argument('--note',required=True)
    a=sub.add_parser('deliver');a.add_argument('--vault',default=str(Path.home()/'Documents/Lucas/Consultoria/auditoria'))
    sub.add_parser('publish')
    a=sub.add_parser('retry');a.add_argument('id',type=int)
    args=parser.parse_args();q=LocalQueue(args.state)
    def interrupt(signum,frame):raise KeyboardInterrupt()
    signal.signal(signal.SIGTERM,interrupt)
    try:
        with q.lock():
            if args.command=='import':result=q.bootstrap(args.snapshot)
            elif args.command=='status':result=q.status()
            elif args.command=='bind':result=q.bind(args.id,args.video)
            elif args.command=='run':
                if not 1<=args.max_items<=100 or not 60<=args.item_timeout<=86400:raise ValueError('Limites inválidos')
                result=q.run(args)
            elif args.command=='review':result=q.review(args.id,args.report,args.note)
            elif args.command=='deliver':result=q.deliver(args.vault)
            elif args.command=='publish':result=q.publish()
            else:result=q.q.retry(args.id)
        print(json.dumps(result,ensure_ascii=False,indent=2));return 0
    except Exception as error:
        print(json.dumps({'error':str(error),'type':type(error).__name__},ensure_ascii=False),file=sys.stderr);return 1
if __name__=='__main__':raise SystemExit(main())
