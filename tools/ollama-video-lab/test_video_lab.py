import importlib.util,json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('video_lab',Path(__file__).with_name('video_lab.py'))
v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
class Tests(unittest.TestCase):
    def test_cli_defaults_to_light_profile(self):
        with patch.object(v.sys, 'argv', ['lab', 'analyze', 'example.mp4']), patch.object(v, 'analyze') as analyze, patch.object(v.os, 'umask'):
            v.main()
            args = analyze.call_args.args[0]
            self.assertEqual((args.vision, args.text, args.whisper), ('gemma3:4b', 'gemma3:4b', 'small'))
            self.assertFalse(args.allow_model_download)

    def test_other_model_blocks_inference(self):
        with patch.object(v.platform, 'system', return_value='Darwin'), patch.object(v, 'check_resources'), \
             patch.object(v, 'api', return_value={'models': [{'name': 'other'}]}) as api:
            with self.assertRaises(v.ResourceLimit):
                v.chat(v.LIGHT_MODEL, 'test')
            api.assert_called_once_with('/api/ps')

    def test_evidence_only_has_no_ollama_request(self):
        from argparse import Namespace
        if not v.shutil.which('ffmpeg'):
            self.skipTest('ffmpeg absent')
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / 'synthetic.mp4'
            v.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=red:s=128x128:d=1',
                   '-c:v', 'mpeg4', '-y', str(source)])
            args = Namespace(video=str(source), output=temp, vision='v', text='t',
                             interval=3, max_frames=1, evidence_only=True)
            with patch.object(v, 'check_resources'), patch.object(v, 'read_screen', return_value='unavailable'), \
                 patch.object(v, 'api', side_effect=AssertionError('unexpected model call')):
                self.assertEqual(v.analyze(args), 0)
            folder = next(p for p in Path(temp).iterdir() if p.is_dir())
            self.assertTrue((folder / 'evidence.md').is_file())
            self.assertFalse((folder / 'report.md').exists())
            self.assertEqual(json.loads((folder / 'state.json').read_text())['status'], 'evidence_only')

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
            with patch.object(v,'check_resources'),patch.object(v,'doctor',return_value={}),patch.object(v,'run',side_effect=ValueError('invalid media')):
                self.assertEqual(v.analyze(args),1)
            folder=next(p for p in Path(d).iterdir() if p.is_dir())
            self.assertEqual(json.loads((folder/'state.json').read_text())['status'],'partial_error')
            self.assertTrue((folder/'manifest.json').exists())
    @patch.object(v, 'check_resources', new=lambda path: None)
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

    def test_preflight_checks_memory_and_disk(self):
        from types import SimpleNamespace
        with patch.object(v.platform, 'system', return_value='Darwin'), patch.object(v.shutil, 'disk_usage') as usage:
            usage.return_value = SimpleNamespace(free=1024**3)
            with self.assertRaises(v.ResourceLimit):
                v.check_resources(Path.home())
            usage.return_value = SimpleNamespace(free=25 * 1024**3)
            with patch.object(v, 'run', return_value='2'):
                with self.assertRaises(v.ResourceLimit):
                    v.check_resources(Path.home())

    def test_screen_error_keeps_alignment(self):
        frames = [{'file': str(i)} for i in range(3)]
        with patch.object(v.platform, 'system', return_value='Darwin'), patch.object(v.shutil, 'which', return_value='swift'), patch.object(v, 'run', return_value='[[],null,["sample"]]'):
            self.assertEqual(v.read_screen(frames, Path('.')), 'partial_error')
        self.assertEqual(frames[0]['ocr'], [])
        self.assertTrue(frames[1]['ocr_error'])
        self.assertEqual(frames[2]['ocr'], ['sample'])

    def test_pcm_is_decoded_without_pyav(self):
        import wave
        try:
            import numpy
        except ImportError:
            self.skipTest('numpy installed with faster-whisper')
        with tempfile.TemporaryDirectory() as temp:
            audio = Path(temp) / 'mono.wav'
            with wave.open(str(audio), 'wb') as stream:
                stream.setparams((1, 2, 16000, 0, 'NONE', 'not compressed'))
                stream.writeframes(bytes([0, 128, 0, 0, 0, 64]))
            self.assertEqual(v.pcm_samples(audio).tolist(), [-1.0, 0.0, 0.5])

    def test_joint_limit_falls_back_preserving_samples(self):
        from argparse import Namespace
        if not v.shutil.which('ffmpeg'):
            self.skipTest('ffmpeg absent')
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / 'synthetic.mp4'
            v.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'color=c=blue:s=128x128:d=1',
                   '-c:v', 'mpeg4', '-y', str(source)])
            args = Namespace(video=str(source), output=temp, vision=v.LIGHT_MODEL,
                             text=v.LIGHT_MODEL, interval=3, max_frames=3)
            responses = [v.ContextLimit('context'), 'visual', 'summary']
            with patch.object(v, 'check_resources'), patch.object(v, 'doctor', return_value={}), \
                 patch.object(v, 'read_screen', return_value='unavailable'), \
                 patch.object(v, 'chat', side_effect=responses):
                self.assertEqual(v.analyze(args), 0)
            folder = next(p for p in Path(temp).iterdir() if p.is_dir())
            state = json.loads((folder / 'state.json').read_text())
            self.assertEqual(state['fallback'], 'joint_context_limit')
            self.assertEqual(state['frames'][0]['description'], 'visual')
            self.assertEqual(state['status'], 'awaiting_review')

    @patch.object(v, 'check_resources', new=lambda path: None)
    def test_joint_inference_uses_all_frames_and_audio(self):
        frames = [{'id': f'E{i}', 'seconds': i, 'file': f'{i}.jpg'} for i in range(12)]
        with tempfile.TemporaryDirectory() as temp, patch.object(v, 'read_screen', return_value='unavailable'), patch.object(v, 'contact_sheets', return_value=['a','b']), patch.object(v, 'chat', return_value='report') as chat:
            result = v.visual_report({'frames': frames, 'vision_model': v.LIGHT_MODEL},
                                     [{'id': 'A0', 'start': 1, 'text': 'sample'}], Path(temp))
            self.assertEqual(result, 'report')
            chat.assert_called_once()
            self.assertIn('E11 11s', chat.call_args.args[1])
            self.assertIn('A0 1.00s sample', chat.call_args.args[1])

if __name__=='__main__':unittest.main()
