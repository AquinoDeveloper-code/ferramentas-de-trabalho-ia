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

if __name__=='__main__':unittest.main()
