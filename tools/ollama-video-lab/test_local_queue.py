import argparse,importlib.util,json,os,signal,subprocess,sys,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
import local_queue as l
class Tests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.base=Path(self.temp.name);self.q=l.LocalQueue(self.base/'private')
    def tearDown(self):self.q.q.db.close();self.temp.cleanup()
    def snapshot(self,jobs):
        p=self.base/'snapshot.json';p.write_text(json.dumps({'jobs':jobs}));return p
    def job(self,id=87,status='pending',kind='reel'):
        return {'id':id,'url':f'https://www.instagram.com/reel/TEST{id}/' if kind=='reel' else 'https://www.threads.com/share/BC12345',
            'kind':kind,'requested_images':[],'status':status,'created_at':'2026-12-14T10:00:00+00:00','available_at':'2026-12-14T10:00:00+00:00'}
    def test_low_memory_during_worker_stops_process_group(self):
        import video_lab
        from unittest.mock import Mock
        worker = Mock(pid=10001, returncode=-15)
        worker.poll.return_value = None
        worker.wait.side_effect = [subprocess.TimeoutExpired('worker', 5), -15]
        with patch('local_queue.os.killpg') as kill, \
             patch.object(video_lab, 'check_resources', side_effect=video_lab.ResourceLimit('pressure')):
            with self.assertRaises(video_lab.ResourceLimit):
                self.q.wait(worker, {}, timeout=60)
        kill.assert_any_call(10001, signal.SIGTERM)

    def test_resource_limit_stops_before_claim(self):
        import video_lab
        self.q.bootstrap(self.snapshot([self.job()]))
        with patch.object(self.q, 'preflight'), patch.object(video_lab, 'check_resources', side_effect=video_lab.ResourceLimit('disk')):
            with self.assertRaises(video_lab.ResourceLimit):
                self.q.run(argparse.Namespace(vision='v', text='t', max_items=1))
        self.assertEqual(self.q.job(87)['status'], 'pending')
        self.assertEqual(self.q.job(87)['attempts'], 0)

    def test_import_ids_done_and_collision_rollback(self):
        p=self.snapshot([self.job(73,'done'),self.job()]);self.q.bootstrap(p)
        self.assertEqual(self.q.job(73)['status'],'done');self.assertEqual(self.q.job(87)['status'],'pending')
        self.assertEqual(self.q.bootstrap(p)['imported'],0)
        with self.assertRaises(ValueError):self.q.bootstrap(self.snapshot([self.job(88),{**self.job(),'url':'https://www.instagram.com/reel/OTHER1/'}]))
        with self.assertRaises(ValueError):self.q.job(88)
    def test_foreign_active_rejected(self):
        with self.assertRaises(ValueError):self.q.bootstrap(self.snapshot([self.job(status='analyzing')]))
    def test_no_models_no_reservation(self):
        self.q.bootstrap(self.snapshot([self.job()]))
        with patch.object(self.q,'preflight',side_effect=ValueError('no models')):
            with self.assertRaises(ValueError):self.q.run(argparse.Namespace(vision='v',text='t'))
        self.assertEqual(self.q.job(87)['attempts'],0)
    @patch('video_lab.check_resources', new=lambda path: None)
    def test_valid_reservation_not_stolen(self):
        self.q.bootstrap(self.snapshot([self.job()]));self.q.q.claim('other')
        with patch.object(self.q,'preflight'), patch('video_lab.check_runner'):
            result=self.q.run(argparse.Namespace(vision='v',text='t',max_items=1))
        self.assertEqual(result['stop'],'active_job')
    @patch('video_lab.check_resources', new=lambda path: None)
    def test_serial_worker_review_delivery_and_tamper(self):
        import video_lab
        if not video_lab.shutil.which('ffmpeg'):self.skipTest('ffmpeg absent')
        self.q.bootstrap(self.snapshot([self.job(86,kind='threads_share'),self.job()]))
        source=self.base/'input.mp4'
        video_lab.run(['ffmpeg','-v','error','-f','lavfi','-i','color=c=blue:s=128x128:d=1','-c:v','mpeg4','-y',str(source)])
        self.q.bind(87,source)
        real_popen=subprocess.Popen
        def isolated_fake_models(cmd,**kwargs):
            if 'queue_worker.py' in cmd[1]:
                code="import sys;sys.path.insert(0,sys.argv[1]);import video_lab;video_lab.chat=lambda *a,**k:'Mock visual evidence E0000 at 0.5s';video_lab.doctor=lambda:{};video_lab.check_resources=lambda path:None;import queue_worker;sys.argv=['worker',sys.argv[2]];raise SystemExit(queue_worker.main())"
                return real_popen([sys.executable,'-c',code,str(HERE),cmd[2]],**kwargs)
            return real_popen(cmd,**kwargs)
        args=argparse.Namespace(vision='mock',text='mock',whisper='small',max_items=2,download=False,allow_model_download=False,item_timeout=30)
        with patch.object(self.q,'preflight'),patch.object(video_lab,'check_runner'),patch.object(l.subprocess,'Popen',side_effect=isolated_fake_models):result=self.q.run(args)
        self.assertEqual([x['status'] for x in result['results']],['blocked','awaiting_review'])
        self.assertEqual(self.q.job(87)['status'],'blocked')
        row,evidence=self.q.verified_run(87)
        # Coordinator loss between worker completion and digest anchoring.
        self.q.q.db.execute('UPDATE local_runs SET manifest_sha=NULL WHERE job_id=87');self.q.q.db.commit()
        self.q.verified_run(87)
        self.q.q.retry(87)
        with patch.object(self.q,'preflight'),patch.object(video_lab,'check_resources'),patch.object(video_lab,'check_runner'),patch.object(l.subprocess,'Popen',side_effect=AssertionError('Must reuse completed evidence')):
            resumed=self.q.run(argparse.Namespace(vision='mock',text='mock',max_items=1))
        self.assertEqual(resumed['results'][0]['status'],'awaiting_review_reused')
        note=self.base/'sanitized.md';note.write_text('# Relatório próprio revisado\n\n'+'Frame sintético azul E0000 em 0.5s. Revisão apenas do teste; não análise real de mídia pública. '*3)
        self.q.review(87,note,'Revisei origem, cobertura e conteúdo sanitizado do teste.')
        self.assertEqual(self.q.job(87)['status'],'done')
        vault=self.base/'vault';vault.mkdir();self.assertEqual(self.q.deliver(vault)['obsidian_verified'],1)
        self.assertEqual(l.sha(vault/'Analise-local-87.md'),l.sha(note))
        (evidence/'report.md').write_text('alterado')
        with self.assertRaises(ValueError):self.q.deliver(vault)
    def test_rebind_invalidates_cached_run(self):
        self.q.bootstrap(self.snapshot([self.job()]))
        source=self.base/'x.mp4';source.write_bytes(b'x')
        self.q.q.db.execute('INSERT INTO local_runs(job_id,url,images,folder) VALUES(?,?,?,?)',(87,self.job()['url'],'[]',str(self.base)))
        self.q.q.db.commit();self.q.bind(87,source)
        self.assertIsNone(self.q.q.db.execute('SELECT * FROM local_runs WHERE job_id=87').fetchone())
    @patch('video_lab.check_resources', new=lambda path: None)
    def test_timeout_terminates_private_process_group(self):
        self.q.bootstrap(self.snapshot([self.job()]))
        job=self.q.q.claim('test');self.q.q.start(job['id'],job['token'])
        process=subprocess.Popen([sys.executable,'-c','import time;time.sleep(30)'],start_new_session=True)
        try:
            with self.assertRaises(TimeoutError):self.q.wait(process,job,timeout=.1)
            self.assertIsNotNone(process.poll())
            with self.assertRaises(ProcessLookupError):os.killpg(process.pid,0)
        finally:
            if process.poll() is None:os.killpg(process.pid,signal.SIGKILL);process.wait()
    def test_review_requires_real_run(self):
        self.q.bootstrap(self.snapshot([self.job()]))
        with self.assertRaises(ValueError):self.q.review(87,'missing','Aprovação sem evidência é recusada')
if __name__=='__main__':unittest.main()
