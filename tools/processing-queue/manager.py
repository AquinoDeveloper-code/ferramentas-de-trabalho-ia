#!/usr/bin/env python3
"""Fila durável de URLs; um único encaminhamento ativo por banco SQLite."""
import argparse
from contextlib import contextmanager
import datetime as dt
import json
import os
from pathlib import Path
import re
import secrets
import sqlite3
import time
from urllib.parse import urlparse, parse_qs

ACTIVE = ('dispatched', 'analyzing')
MAX_ATTEMPTS = 5
DISPATCH_LEASE = 180
ANALYSIS_LEASE = 900


def canonical(raw):
    u = urlparse(raw.strip())
    if u.scheme in ('http', 'https') and u.hostname in ('threads.com', 'www.threads.com') and not u.username and not u.password:
        parts = [x for x in u.path.split('/') if x]
        if u.port not in (None, 80, 443) or len(parts) != 2 or parts[0] != 'share' or not re.fullmatch(r'[A-Za-z0-9_-]{5,64}', parts[1]):
            raise ValueError('Informe link público threads.com/share/ID sem porta personalizada')
        return 'https://www.threads.com/share/' + parts[1], 'threads_share', []
    if u.scheme not in ('http', 'https') or u.hostname not in ('instagram.com', 'www.instagram.com') or u.username or u.password:
        raise ValueError('Use URL pública instagram.com ou threads.com/share/ID sem credenciais')
    parts = [x for x in u.path.split('/') if x]
    images = []
    if len(parts) == 2 and parts[0] in ('reel', 'p') and re.fullmatch(r'[A-Za-z0-9_-]{5,32}', parts[1]):
        kind = 'reel' if parts[0] == 'reel' else 'post'
        path = '/'.join(parts)
        if 'img_index' in parse_qs(u.query):
            n = int(parse_qs(u.query)['img_index'][0])
            if not 1 <= n <= 50:
                raise ValueError('img_index fora do intervalo 1–50')
            images = [n]
    elif len(parts) == 1 and re.fullmatch(r'[A-Za-z0-9_.]{1,30}', parts[0]) and parts[0] not in ('accounts', 'explore', 'direct', 'reel', 'p'):
        kind = 'profile'
        path = parts[0].lower()
    else:
        raise ValueError('Informe Reel, post ou perfil do Instagram')
    return 'https://www.instagram.com/' + path + '/', kind, images


def stamp(value):
    return dt.datetime.fromtimestamp(value, dt.timezone.utc).isoformat() if value else None


class Queue:
    def __init__(self, path, clock=time.time):
        self.path = Path(path).expanduser().resolve()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.clock = clock
        self.db = sqlite3.connect(self.path, timeout=15)
        self.db.row_factory = sqlite3.Row
        self.db.execute('PRAGMA journal_mode=WAL')
        self.db.executescript('''
CREATE TABLE IF NOT EXISTS jobs(
 id INTEGER PRIMARY KEY, url TEXT NOT NULL UNIQUE, kind TEXT NOT NULL,
 images TEXT NOT NULL DEFAULT '[]', status TEXT NOT NULL DEFAULT 'pending'
 CHECK(status IN ('pending','dispatched','analyzing','retry_wait','blocked','done')),
 priority INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0,
 created REAL NOT NULL, updated REAL NOT NULL, available REAL NOT NULL,
 lease_until REAL, token TEXT, worker TEXT, source TEXT, last_error TEXT,
 result TEXT, occurrences INTEGER NOT NULL DEFAULT 1, focus_dirty INTEGER NOT NULL DEFAULT 0);
CREATE UNIQUE INDEX IF NOT EXISTS one_active ON jobs((1)) WHERE status IN ('dispatched','analyzing');
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, job_id INTEGER, at REAL NOT NULL, action TEXT NOT NULL, detail TEXT);
CREATE TABLE IF NOT EXISTS monitors(url TEXT PRIMARY KEY, timezone TEXT NOT NULL, hour INTEGER NOT NULL, automation_id TEXT, updated REAL NOT NULL);
''')
        if 'focus_dirty' not in {r[1] for r in self.db.execute('PRAGMA table_info(jobs)')}:
            self.db.execute('ALTER TABLE jobs ADD COLUMN focus_dirty INTEGER NOT NULL DEFAULT 0')
            self.db.commit()

    @contextmanager
    def tx(self):
        self.db.execute('BEGIN IMMEDIATE')
        try:
            yield
            self.db.commit()
        except BaseException:
            self.db.rollback()
            raise

    def event(self, job_id, action, detail=''):
        self.db.execute('INSERT INTO events(job_id,at,action,detail) VALUES(?,?,?,?)', (job_id,self.clock(),action,detail))

    def add(self, raw, source='', priority=0):
        url, kind, images = canonical(raw)
        now = self.clock()
        with self.tx():
            row = self.db.execute('SELECT * FROM jobs WHERE url=?',(url,)).fetchone()
            if row:
                merged = sorted(set(json.loads(row['images'])) | set(images))
                new_focus = merged != json.loads(row['images'])
                # A completed report does not silently cover a newly requested slide.
                reopen = new_focus and row['status']=='done'
                state = 'pending' if reopen else row['status']
                dirty = 1 if new_focus and row['status'] in ACTIVE else row['focus_dirty']
                self.db.execute('UPDATE jobs SET images=?,occurrences=occurrences+1,updated=?,status=?,available=?,result=CASE WHEN ? THEN NULL ELSE result END,focus_dirty=?,attempts=CASE WHEN ? THEN 0 ELSE attempts END WHERE id=?',
                                (json.dumps(merged),now,state,now if reopen else row['available'],reopen,dirty,reopen,row['id']))
                self.event(row['id'],'deduplicated','new image focus' if new_focus else '')
                job_id = row['id']
                duplicate = True
            else:
                cur = self.db.execute('INSERT INTO jobs(url,kind,images,priority,created,updated,available,source) VALUES(?,?,?,?,?,?,?,?)',
                                      (url,kind,json.dumps(images),priority,now,now,now,source))
                job_id = cur.lastrowid
                self.event(job_id,'enqueued')
                duplicate = False
        return {'id':job_id,'duplicate':duplicate,'url':url,'requested_images':images}

    def recover(self):
        now = self.clock()
        rows = self.db.execute("SELECT * FROM jobs WHERE status IN ('dispatched','analyzing') AND lease_until<=?",(now,)).fetchall()
        for r in rows:
            state = 'blocked' if r['attempts'] >= MAX_ATTEMPTS else 'retry_wait'
            delay = min(3600,60*2**max(0,r['attempts']-1))
            self.db.execute('UPDATE jobs SET status=?,available=?,updated=?,token=NULL,lease_until=NULL,worker=NULL,last_error=? WHERE id=?',
                            (state,now+delay,now,'lease_expired',r['id']))
            self.event(r['id'],'lease_expired',state)

    def claim(self, worker, lease_seconds=DISPATCH_LEASE):
        if not worker.strip() or not 30 <= lease_seconds <= 86400:
            raise ValueError('Worker obrigatório e lease entre 30 e 86400 s')
        with self.tx():
            self.recover()
            active = self.db.execute("SELECT id,status FROM jobs WHERE status IN ('dispatched','analyzing')").fetchone()
            if active:
                return {'claimed':False,'reason':'active_job','active_id':active['id']}
            row = self.db.execute("SELECT * FROM jobs WHERE status IN ('pending','retry_wait') AND available<=? ORDER BY priority DESC,created,id LIMIT 1",(self.clock(),)).fetchone()
            if not row:
                return {'claimed':False,'reason':'no_ready_job'}
            now = self.clock()
            token = secrets.token_urlsafe(24)
            self.db.execute("UPDATE jobs SET status='dispatched',attempts=attempts+1,worker=?,token=?,lease_until=?,updated=? WHERE id=?",
                            (worker,token,now+lease_seconds,now,row['id']))
            self.event(row['id'],'dispatched',worker)
            result = dict(self.db.execute('SELECT * FROM jobs WHERE id=?',(row['id'],)).fetchone())
            result['claimed'] = True
            result['requested_images'] = json.loads(result.pop('images'))
            return result

    def owned(self, job_id, token):
        row = self.db.execute('SELECT * FROM jobs WHERE id=?',(job_id,)).fetchone()
        if not row or row['status'] not in ACTIVE or not token or row['token']!=token or row['lease_until'] <= self.clock():
            raise ValueError('Lease expirado, item não ativo ou token de outro trabalhador')
        return row

    def start(self, job_id, token):
        with self.tx():
            self.owned(job_id,token)
            self.db.execute("UPDATE jobs SET status='analyzing',updated=?,lease_until=? WHERE id=?",(self.clock(),self.clock()+ANALYSIS_LEASE,job_id))
            self.event(job_id,'analysis_started')
        return {'id':job_id,'status':'analyzing'}

    def heartbeat(self, job_id, token, seconds=ANALYSIS_LEASE):
        if not 30 <= seconds <= 86400:
            raise ValueError('Lease entre 30 e 86400 s')
        with self.tx():
            self.owned(job_id,token)
            self.db.execute('UPDATE jobs SET lease_until=?,updated=? WHERE id=?',(self.clock()+seconds,self.clock(),job_id))
        return {'id':job_id,'renewed':True}

    def fail(self, job_id, token, reason, transient=True, result=None):
        if reason not in ('turn_already_active','network_unavailable','lease_expired','analysis_failed','needs_user_input','source_unavailable','awaiting_human_review'):
            raise ValueError('Use um código de erro reconhecido, sem credenciais ou conteúdo privado')
        artifact = None
        if result:
            artifact = Path(result).expanduser().resolve()
            if not artifact.is_file() or artifact.stat().st_size==0:
                raise ValueError('Relatório parcial deve existir e não estar vazio')
        with self.tx():
            row = self.owned(job_id,token)
            state = 'retry_wait' if transient and row['attempts']<MAX_ATTEMPTS else 'blocked'
            delay = min(3600,60*2**max(0,row['attempts']-1))
            self.db.execute('UPDATE jobs SET status=?,available=?,updated=?,token=NULL,worker=NULL,lease_until=NULL,last_error=?,result=COALESCE(?,result) WHERE id=?',
                            (state,self.clock()+delay,self.clock(),reason,str(artifact) if artifact else None,job_id))
            self.event(job_id,'failed',reason+':'+state)
        return {'id':job_id,'status':state,'retry_delay_seconds':delay if state=='retry_wait' else None}

    def complete(self, job_id, token, result):
        artifact = Path(result).expanduser().resolve()
        if not artifact.is_file() or artifact.stat().st_size==0:
            raise ValueError('Conclusão exige um arquivo de resultado real e não vazio')
        with self.tx():
            row = self.owned(job_id,token)
            state = 'pending' if row['focus_dirty'] else 'done'
            self.db.execute("UPDATE jobs SET status=?,result=?,updated=?,available=?,token=NULL,worker=NULL,lease_until=NULL,last_error=NULL,focus_dirty=0,attempts=CASE WHEN ? THEN 0 ELSE attempts END WHERE id=?",(state,str(artifact),self.clock(),self.clock(),row['focus_dirty'],job_id))
            self.event(job_id,'followup_required' if row['focus_dirty'] else 'completed',str(artifact))
        return {'id':job_id,'status':state}

    def advance(self, job_id, token, worker, outcome='done', result=None, reason=None):
        """Finalize one job and immediately reserve the next eligible job."""
        if outcome=='done':
            if not result:
                raise ValueError('Conclusão exige relatório')
            settled=self.complete(job_id,token,result)
        elif outcome in ('retry','blocked'):
            settled=self.fail(job_id,token,reason,transient=outcome=='retry',result=result)
        else:
            raise ValueError('Resultado da rodada inválido')
        # A concurrent runner may win this reservation. claim handles it safely.
        return {'settled':settled,'next':self.claim(worker)}

    def retry(self, job_id):
        with self.tx():
            row = self.db.execute('SELECT status FROM jobs WHERE id=?',(job_id,)).fetchone()
            if not row or row['status'] not in ('blocked','retry_wait'):
                raise ValueError('Retentativa manual só para bloqueado ou aguardando nova tentativa')
            self.db.execute("UPDATE jobs SET status='pending',available=?,updated=?,attempts=0 WHERE id=?",(self.clock(),self.clock(),job_id))
            self.event(job_id,'manual_retry')
        return {'id':job_id,'status':'pending'}

    def snapshot(self):
        with self.tx():
            self.recover()
            rows = self.db.execute('SELECT * FROM jobs ORDER BY priority DESC,created,id').fetchall()
            jobs = []
            for r in rows:
                jobs.append({'id':r['id'],'url':r['url'],'kind':r['kind'],'requested_images':json.loads(r['images']),
                             'status':r['status'],'attempts':r['attempts'],'occurrences':r['occurrences'],
                             'created_at':stamp(r['created']),'updated_at':stamp(r['updated']),
                             'available_at':stamp(r['available']),'lease_until':stamp(r['lease_until']),
                             'last_error':r['last_error'],'result_available':bool(r['result']),
                             'result_ref':self.public_result_ref(r['result'])})
            monitors = [{'url':r['url'],'timezone':r['timezone'],'hour':r['hour'],'scheduled':bool(r['automation_id'])} for r in self.db.execute('SELECT url,timezone,hour,automation_id FROM monitors')]
        return {'generated_at':stamp(self.clock()),'single_active_limit':1,'jobs':jobs,'monitors':monitors}

    @staticmethod
    def public_result_ref(result):
        if not result:
            return None
        try:
            file=Path(result).resolve()
            return str(file.relative_to(Path(__file__).resolve().parents[2])) if file.is_file() else None
        except ValueError:
            return None

    def monitor(self, raw, timezone, hour, automation_id=None):
        from zoneinfo import ZoneInfo
        url,kind,_ = canonical(raw)
        ZoneInfo(timezone)
        if kind!='profile' or not 0<=hour<=23:
            raise ValueError('Monitor exige perfil e hora 0–23')
        with self.tx():
            self.db.execute('INSERT INTO monitors VALUES(?,?,?,?,?) ON CONFLICT(url) DO UPDATE SET timezone=excluded.timezone,hour=excluded.hour,automation_id=excluded.automation_id,updated=excluded.updated',
                            (url,timezone,hour,automation_id,self.clock()))
        return {'url':url,'timezone':timezone,'hour':hour,'automation_id':automation_id,'scheduled':bool(automation_id)}


def write_public_table(snapshot, target):
    from collections import Counter
    target=Path(target);target.parent.mkdir(parents=True,exist_ok=True)
    counts=Counter(j['status'] for j in snapshot['jobs'])
    labels={'pending':'Pendente','dispatched':'Encaminhado','analyzing':'Em análise','retry_wait':'Nova tentativa agendada','blocked':'Bloqueado','done':'Concluído'}
    from zoneinfo import ZoneInfo
    local=dt.datetime.fromisoformat(snapshot['generated_at']).astimezone(ZoneInfo('America/Sao_Paulo')).strftime('%d/%m/%Y %H:%M')
    lines=['# Estado da fila', '', 'Atualização: '+local+' (Brasília)', '',
           ' · '.join(labels.get(state,state)+': '+str(n) for state,n in sorted(counts.items())), '',
           '| ID | Pedido | Imagens solicitadas | Estado | Resultado |', '|---|---|---|---|---|']
    repo=Path(__file__).resolve().parents[2]
    for job in snapshot['jobs']:
        url=job['url']
        if job['requested_images']:
            url+='?img_index='+str(job['requested_images'][0])
        result='—'
        if job.get('result_ref'):
            href=os.path.relpath(repo/job['result_ref'],target.parent)
            result='[Relatório]('+href+')'
        lines.append('| '+str(job['id'])+' | [Abrir fonte]('+url+') | '+(', '.join(map(str,job['requested_images'])) or '—')+' | '+labels.get(job['status'],job['status'])+' | '+result+' |')
    lines+=['', 'Somente um item ativo por banco. blocked não é concluído; retry_wait preserva a tentativa. Este arquivo é um snapshot, não painel em tempo real.']
    target.write_text('\n'.join(lines)+'\n')


def main():
    p=argparse.ArgumentParser(description=__doc__)
    default=os.environ.get('IA_QUEUE_DB',str(Path.home()/'.local/state/ferramentas-ia/queue.sqlite3'))
    p.add_argument('--db',default=default)
    sub=p.add_subparsers(dest='action',required=True)
    a=sub.add_parser('add');a.add_argument('urls',nargs='+');a.add_argument('--source',default='manual');a.add_argument('--priority',type=int,default=0)
    a=sub.add_parser('claim');a.add_argument('--worker',required=True);a.add_argument('--lease-seconds',type=int,default=DISPATCH_LEASE)
    for name in ('start','heartbeat','fail','complete'):
        a=sub.add_parser(name);a.add_argument('--id',type=int,required=True);a.add_argument('--token',required=True)
        if name=='heartbeat':a.add_argument('--seconds',type=int,default=ANALYSIS_LEASE)
        if name=='fail':a.add_argument('--reason',required=True);a.add_argument('--permanent',action='store_true');a.add_argument('--result')
        if name=='complete':a.add_argument('--result',required=True)
    a=sub.add_parser('advance');a.add_argument('--id',type=int,required=True);a.add_argument('--token',required=True);a.add_argument('--worker',required=True);a.add_argument('--outcome',choices=['done','retry','blocked'],default='done');a.add_argument('--result');a.add_argument('--reason');a.add_argument('--handoff')
    a=sub.add_parser('retry');a.add_argument('--id',type=int,required=True)
    a=sub.add_parser('list');a.add_argument('--export',help='Snapshot sanitizado JSON');a.add_argument('--markdown',help='Tabela pública derivada do mesmo snapshot')
    a=sub.add_parser('restore');a.add_argument('--snapshot',required=True)
    a=sub.add_parser('monitor');a.add_argument('url');a.add_argument('--timezone',required=True);a.add_argument('--hour',type=int,default=6);a.add_argument('--automation-id')
    args=p.parse_args();q=Queue(args.db)
    try:
        if args.action=='add':result=[q.add(u,args.source,args.priority) for u in args.urls]
        elif args.action=='claim':result=q.claim(args.worker,args.lease_seconds)
        elif args.action=='start':result=q.start(args.id,args.token)
        elif args.action=='heartbeat':result=q.heartbeat(args.id,args.token,args.seconds)
        elif args.action=='fail':result=q.fail(args.id,args.token,args.reason,not args.permanent,args.result)
        elif args.action=='complete':result=q.complete(args.id,args.token,args.result)
        elif args.action=='advance':
            result=q.advance(args.id,args.token,args.worker,args.outcome,args.result,args.reason)
            if args.handoff:
                import tempfile
                target=Path(args.handoff).expanduser();target.parent.mkdir(parents=True,exist_ok=True,mode=0o700)
                with tempfile.NamedTemporaryFile('w',dir=target.parent,delete=False,encoding='utf-8') as f:
                    json.dump(result['next'],f,ensure_ascii=False,indent=2);temporary=f.name
                os.replace(temporary,target)
                result['next'].pop('token',None)
                result['handoff']=str(target)
        elif args.action=='retry':result=q.retry(args.id)
        elif args.action=='restore':
            snapshot=json.loads(Path(args.snapshot).read_text())
            result=[]
            for job in snapshot['jobs']:
                if job['status']=='done':
                    continue
                added=q.add(job['url'],'restored_snapshot')
                for index in job.get('requested_images',[]):
                    q.add(job['url']+'?img_index='+str(index),'restored_snapshot')
                result.append(added)
        elif args.action=='monitor':result=q.monitor(args.url,args.timezone,args.hour,args.automation_id)
        else:
            result=q.snapshot()
            if args.export:
                path=Path(args.export);path.parent.mkdir(parents=True,exist_ok=True)
                path.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
            if args.markdown:
                write_public_table(result,args.markdown)
        print(json.dumps(result,ensure_ascii=False,indent=2));return 0
    finally:q.db.close()


if __name__=='__main__':
    try:raise SystemExit(main())
    except (ValueError,sqlite3.Error) as exc:raise SystemExit('Fila: '+str(exc))
