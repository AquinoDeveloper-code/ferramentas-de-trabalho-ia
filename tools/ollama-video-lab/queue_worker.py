#!/usr/bin/env python3
"""Isolated analyst process: private input JSON -> local video evidence."""
import argparse, contextlib, hashlib, io, json, os, signal, threading
from pathlib import Path
import video_lab as lab

def main():
    p=argparse.ArgumentParser();p.add_argument('request');a=p.parse_args()
    request=Path(a.request).resolve();data=json.loads(request.read_text())
    output=request.parent/'evidence';output.mkdir(mode=0o700,exist_ok=True)
    def renew():
        import local_queue
        q=local_queue.manager.Queue(data['queue_db'])
        while not stop.wait(30):
            try:
                if os.getppid()!=data['parent_pid']:raise RuntimeError('Coordenador ausente')
                q.heartbeat(data['id'],data['token'])
            except Exception:
                if os.getpgrp()==os.getpid():os.killpg(os.getpgrp(),signal.SIGTERM)
                else:os.kill(os.getpid(),signal.SIGTERM)
                return
        q.db.close()
    stop=threading.Event()
    if 'queue_db' in data:threading.Thread(target=renew,daemon=True).start()
    captured=io.StringIO()
    options=argparse.Namespace(video=data['video'],output=str(output),vision=data['vision'],text=data['text'],
        whisper=data['whisper'],interval=3,max_frames=60,allow_model_download=data.get('allow_model_download',False))
    try:
        with contextlib.redirect_stdout(captured):code=lab.analyze(options)
        result=json.loads(captured.getvalue().strip().splitlines()[-1])
    except Exception as error:
        code=1;result={'status':'partial_error','error':type(error).__name__+': '+str(error)}
    stop.set()
    if result.get('status')=='awaiting_review':
        manifest=Path(result['directory'])/'manifest.json'
        result['manifest_sha256']=hashlib.sha256(manifest.read_bytes()).hexdigest()
    result['exit_code']=code
    lab.save(request.parent/'result.json',result)
    return code
if __name__=='__main__':raise SystemExit(main())
