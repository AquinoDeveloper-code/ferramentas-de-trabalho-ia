import concurrent.futures
import importlib.util
from pathlib import Path
import tempfile
import unittest
spec=importlib.util.spec_from_file_location('processing_queue',Path(__file__).with_name('manager.py'))
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)

class QueueTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.path=Path(self.tmp.name)/'queue.sqlite3';self.now=1000
        self.q=mod.Queue(self.path,clock=lambda:self.now)
    def tearDown(self):self.q.db.close();self.tmp.cleanup()
    def add(self,name='AbcDEfg1234'):return self.q.add('https://www.instagram.com/reel/'+name+'/')['id']
    def test_duplicate_tracking_and_slides(self):
        a=self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=6&token=tracking')
        b=self.q.add('https://instagram.com/p/AbcDEfg1234/?img_index=2')
        self.assertEqual(a['id'],b['id']);self.assertTrue(b['duplicate'])
        job=self.q.snapshot()['jobs'][0];self.assertEqual(job['requested_images'],[2,6]);self.assertNotIn('token',job['url'])
    def test_threads_share_tracking_dedup_and_restore(self):
        import json,subprocess,sys
        first=self.q.add('https://www.threads.com/share/BCRiwg0Za3?tracking=1')
        second=self.q.add('http://threads.com/share/BCRiwg0Za3/#ignored')
        self.assertEqual(first['id'],second['id']);self.assertTrue(second['duplicate'])
        job=self.q.snapshot()['jobs'][0]
        self.assertEqual(job['url'],'https://www.threads.com/share/BCRiwg0Za3')
        self.assertEqual(job['kind'],'threads_share');self.assertEqual(job['requested_images'],[])
        snapshot=Path(self.tmp.name)/'threads.json';snapshot.write_text(json.dumps(self.q.snapshot()))
        target=Path(self.tmp.name)/'threads-restored.sqlite3'
        run=subprocess.run([sys.executable,str(Path(__file__).with_name('manager.py')),'--db',str(target),'restore','--snapshot',str(snapshot)],capture_output=True,text=True)
        self.assertEqual(run.returncode,0,run.stderr)
        restored=mod.Queue(target)
        try:self.assertEqual(restored.snapshot()['jobs'][0]['url'],job['url'])
        finally:restored.db.close()
    def test_threads_rejects_other_paths_hosts_and_credentials(self):
        for url in ['https://www.threads.com.evil/share/BCRiwg0Za3',
                    'https://user:pass@www.threads.com/share/BCRiwg0Za3',
                    'https://www.threads.com/share/abc/extra',
                    'https://www.threads.com/@someone',
                    'https://www.threads.com:9999/share/BCRiwg0Za3']:
            with self.assertRaises(ValueError):mod.canonical(url)
    def test_durability_and_single_active(self):
        self.add();self.add('BBBBB678901')
        first=self.q.claim('one',60);self.assertTrue(first['claimed']);self.q.start(first['id'],first['token'])
        self.assertEqual(self.q.claim('two')['reason'],'active_job')
        other=mod.Queue(self.path,clock=lambda:self.now)
        self.assertEqual(len(other.snapshot()['jobs']),2);self.assertEqual(other.claim('three')['reason'],'active_job');other.db.close()
    def test_retry_backoff_and_duplicate_does_not_bypass(self):
        job=self.add();claim=self.q.claim('worker',60)
        self.q.fail(job,claim['token'],'turn_already_active')
        self.add();self.assertEqual(self.q.claim('worker')['reason'],'no_ready_job')
        self.now+=61;self.assertTrue(self.q.claim('worker')['claimed'])
    def test_stale_worker_cannot_finish_after_recovery(self):
        job=self.add();old=self.q.claim('worker',30);self.now+=31;self.q.snapshot()
        self.now+=61;new=self.q.claim('new',60)
        self.assertTrue(new['claimed'])
        with self.assertRaises(ValueError):self.q.start(job,old['token'])
        self.assertNotIn('token',self.q.snapshot()['jobs'][0])
    def test_completion_requires_artifact_and_new_focus_is_not_lost(self):
        job=self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=2')['id'];ticket=self.q.claim('worker')
        with self.assertRaises(ValueError):self.q.complete(job,ticket['token'],'missing')
        self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=6')
        report=Path(self.tmp.name)/'report.md';report.write_text('Report for old focus')
        self.assertEqual(self.q.complete(job,ticket['token'],report)['status'],'pending')
        next_ticket=self.q.claim('next');self.assertEqual(next_ticket['requested_images'],[2,6])
    def test_failure_limit_blocks_without_deletion(self):
        self.add()
        for _ in range(5):
            ticket=self.q.claim('worker',60);self.q.fail(ticket['id'],ticket['token'],'analysis_failed');self.now+=4000
        self.assertEqual(self.q.snapshot()['jobs'][0]['status'],'blocked');self.assertEqual(len(self.q.snapshot()['jobs']),1)
    def test_parallel_workers_only_one_claim(self):
        self.add();self.add('BBBBB678901')
        def worker(i):
            queue=mod.Queue(self.path,clock=lambda:1000)
            try:return queue.claim(str(i))['claimed']
            finally:queue.db.close()
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:results=list(pool.map(worker,range(5)))
        self.assertEqual(sum(results),1)
    def test_done_new_slide_reopens_and_monitor_does_not_schedule(self):
        job=self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=2')['id'];ticket=self.q.claim('worker')
        report=Path(self.tmp.name)/'report.md';report.write_text('Done')
        self.q.complete(job,ticket['token'],report)
        self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=6')
        self.assertEqual(self.q.snapshot()['jobs'][0]['status'],'pending')
        config=self.q.monitor('https://www.instagram.com/radaropensource/','America/Sao_Paulo',6)
        self.assertFalse(config['scheduled'])

    def test_restore_cli_preserves_focus_without_old_lease(self):
        import json,subprocess,sys
        self.q.add('https://www.instagram.com/p/AbcDEfg1234/?img_index=6')
        self.q.claim('old-worker')
        snapshot=Path(self.tmp.name)/'state.json';snapshot.write_text(json.dumps(self.q.snapshot()))
        target=Path(self.tmp.name)/'restored.sqlite3'
        proc=subprocess.run([sys.executable,str(Path(__file__).with_name('manager.py')),'--db',str(target),'restore','--snapshot',str(snapshot)],capture_output=True,text=True)
        self.assertEqual(proc.returncode,0,proc.stderr)
        restored=mod.Queue(target)
        try:
            job=restored.snapshot()['jobs'][0]
            self.assertEqual(job['status'],'pending');self.assertEqual(job['requested_images'],[6]);self.assertEqual(job['attempts'],0)
        finally:restored.db.close()

    def test_drain_three_jobs_without_new_message(self):
        for name in ['AAAAA123456','BBBBB123456','CCCCC123456']:self.add(name)
        ticket=self.q.claim('gestor');processed=[]
        while ticket['claimed']:
            self.q.start(ticket['id'],ticket['token'])
            report=Path(self.tmp.name)/('report-'+str(ticket['id'])+'.md');report.write_text('Reviewed result')
            result=self.q.advance(ticket['id'],ticket['token'],'gestor',result=report)
            processed.append(result['settled']['id']);ticket=result['next']
        self.assertEqual(len(processed),3)
        self.assertEqual(ticket['reason'],'no_ready_job')
        self.assertTrue(all(j['status']=='done' for j in self.q.snapshot()['jobs']))

    def test_blocked_item_does_not_stop_next(self):
        first=self.add();second=self.add('BBBBB123456');ticket=self.q.claim('gestor')
        report=Path(self.tmp.name)/'partial.md';report.write_text('Source unavailable; no invented content')
        result=self.q.advance(first,ticket['token'],'gestor',outcome='blocked',result=report,reason='source_unavailable')
        self.assertEqual(result['settled']['status'],'blocked');self.assertEqual(result['next']['id'],second)
        self.assertTrue(self.q.snapshot()['jobs'][0]['result_available'])

    def test_dispatch_lease_short_and_start_extends_analysis(self):
        self.add();ticket=self.q.claim('gestor');self.assertEqual(ticket['lease_until'],1180)
        self.now=1100;self.q.start(ticket['id'],ticket['token']);self.now=1190
        self.assertEqual(self.q.snapshot()['jobs'][0]['status'],'analyzing')
        self.assertEqual(self.q.snapshot()['jobs'][0]['lease_until'],mod.stamp(2000))

    def test_cli_advance_writes_private_handoff_without_token_stdout(self):
        import json,subprocess,sys
        real=mod.Queue(Path(self.tmp.name)/'real.sqlite3')
        try:
            real.add('https://www.instagram.com/reel/AAAAA123456/');real.add('https://www.instagram.com/reel/BBBBB123456/')
            old=real.claim('gestor');report=Path(self.tmp.name)/'done.md';report.write_text('Reviewed')
            handoff=Path(self.tmp.name)/'private'/'next.json'
            proc=subprocess.run([sys.executable,str(Path(__file__).with_name('manager.py')),'--db',str(real.path),'advance','--id',str(old['id']),'--token',old['token'],'--worker','gestor','--result',str(report),'--handoff',str(handoff)],text=True,capture_output=True)
            self.assertEqual(proc.returncode,0,proc.stderr)
            public=json.loads(proc.stdout);private=json.loads(handoff.read_text())
            self.assertTrue(private['claimed']);self.assertIn('token',private);self.assertNotIn('token',public['next'])
            self.assertEqual(handoff.stat().st_mode & 0o777,0o600)
        finally:real.db.close()

if __name__=='__main__':unittest.main()
