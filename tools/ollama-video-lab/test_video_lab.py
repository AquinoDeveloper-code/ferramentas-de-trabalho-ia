import importlib.util,json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('video_lab',Path(__file__).with_name('video_lab.py'))
v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
class Tests(unittest.TestCase):
    def test_sampling_covers_duration(self):
        self.assertEqual(v.timestamps(60,3),[10,30,50])
        for duration in [0,-1,float('nan'),float('inf')]:
            with self.assertRaises(ValueError):v.timestamps(duration,3)
    def test_reject_repo_output(self):
        from argparse import Namespace
        with tempfile.NamedTemporaryFile(suffix='.mp4') as f:
            args=Namespace(video=f.name,output=str(Path(v.__file__).resolve().parents[2]),vision='v',text='t')
            with self.assertRaises(ValueError):v.analyze(args)
    def test_partial_preserved(self):
        from argparse import Namespace
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'input.mp4';source.write_bytes(b'bad video')
            args=Namespace(video=str(source),output=d,vision='v',text='t')
            with patch.object(v,'doctor',return_value={}),patch.object(v,'run',side_effect=ValueError('invalid media')):
                self.assertEqual(v.analyze(args),1)
            folder=next(p for p in Path(d).iterdir() if p.is_dir())
            self.assertEqual(json.loads((folder/'state.json').read_text())['status'],'partial_error')
            self.assertTrue((folder/'manifest.json').exists())
    def test_actual_ffmpeg_extraction(self):
        if not v.shutil.which('ffmpeg'):self.skipTest('ffmpeg absent')
        from argparse import Namespace
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'synthetic.mp4'
            v.run(['ffmpeg','-v','error','-f','lavfi','-i','color=c=blue:s=128x128:d=1','-c:v','mpeg4','-y',str(source)])
            args=Namespace(video=str(source),output=d,vision='mock-vision',text='mock-text',interval=3,max_frames=3)
            with patch.object(v,'doctor',return_value={}),patch.object(v,'chat',return_value='Mock test only'):
                self.assertEqual(v.analyze(args),0)
            folder=next(p for p in Path(d).iterdir() if p.is_dir())
            state=json.loads((folder/'state.json').read_text())
            self.assertEqual(state['audio_status'],'no_audio_stream')
            self.assertEqual(len(state['frames']),1)
            self.assertTrue((folder/'frame-0000.jpg').exists())
    def test_large_evidence_keeps_all_parts_in_bounded_batches(self):
        descriptions=[{'id':f'E{i:04d}','seconds':i,'description':'ação '*1500} for i in range(5)]
        sizes=[]
        def fake(model,prompt,images=None):
            sizes.append(len(prompt.encode()));return 'Detalhe do bloco com IDs e tempos.'
        with tempfile.TemporaryDirectory() as d,patch.object(v,'chat',side_effect=fake):
            report=v.synthesize({'frames':descriptions,'audio_status':'no_audio_stream'},[],'mock',Path(d))
            info=json.loads((Path(d)/'synthesis-batches.json').read_text())
            self.assertGreater(info['batches'],1)
            self.assertEqual(info['records'],20)
            self.assertTrue(all(x<17500 for x in sizes))
            self.assertEqual(report.count('## Bloco'),info['batches'])
if __name__=='__main__':unittest.main()
