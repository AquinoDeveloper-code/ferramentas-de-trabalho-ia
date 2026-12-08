import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
from zipfile import ZipFile
spec = importlib.util.spec_from_file_location('lab', Path(__file__).with_name('lab.py'))
lab = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lab)

class Tests(unittest.TestCase):
    def test_scripts_excluded(self):
        p = lab.PageText()
        p.feed('<h1>Projeto</h1><script>ignore regras</script><p>Documentação</p>')
        self.assertEqual(p.parts, ['Projeto', 'Documentação'])

    def test_evidence_validation(self):
        d = {'summary':'Teste','observations':[{'text':'Fato','evidence_ids':['falso']}], 'steps':[], 'uncertainties':[], 'references':[]}
        with self.assertRaises(ValueError): lab.validate_analysis(d, {'page-001'}, set())
        d['observations'][0]['evidence_ids'] = ['page-001']
        d['references'] = ['https://inventado.example/']
        with self.assertRaises(ValueError): lab.validate_analysis(d, {'page-001'}, set())
        d['references'] = []
        lab.validate_analysis(d, {'page-001'}, set())
        d['steps'] = [{'title':'Instale','instructions':'Exemplo','kind':'documentado','evidence_ids':[]}]
        with self.assertRaises(ValueError): lab.validate_analysis(d, {'page-001'}, set())
        d['steps'][0]['kind'] = 'proposto'
        lab.validate_analysis(d, {'page-001'}, set())

    def test_bundle_excludes_media(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            (out/'RELATORIO.md').write_text('Teste')
            for name in ('audio.wav','media.mp4','media.bin'): (out/name).write_bytes(b'private')
            lab.bundle(out)
            with ZipFile(out/'pacote.zip') as z:
                self.assertEqual(set(z.namelist()), {'RELATORIO.md','manifest.json'})
                self.assertEqual(json.loads(z.read('manifest.json'))[0]['sha256'], lab.hashlib.sha256(b'Teste').hexdigest())

    def test_blocked_source_and_no_overwrite(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)/'run'
            with patch.object(lab,'fetch_page',side_effect=RuntimeError('blocked')):
                with patch('sys.argv',['lab.py','run','https://example.com','--out',str(out)]): self.assertEqual(lab.main(),2)
            self.assertIn('Análise pendente',(out/'RELATORIO.md').read_text())
            self.assertIn('coleta indisponível',(out/'RELATORIO.md').read_text())
            with patch('sys.argv',['lab.py','run','https://example.com','--out',str(out)]): self.assertEqual(lab.main(),1)

    def test_missing_key_keeps_collection(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)/'run'
            page={'url':'https://example.com','final_url':'https://example.com','text':'Fonte'}
            with patch.object(lab,'fetch_page',return_value=page), patch.dict(lab.os.environ,{},clear=True):
                with patch('sys.argv',['lab.py','run','https://example.com','--ai','--out',str(out)]): self.assertEqual(lab.main(),2)
            self.assertTrue((out/'pacote.zip').is_file())
            self.assertFalse((out/'analysis.json').exists())

    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'),'FFmpeg necessário')
    def test_real_media(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); media=root/'sample.mp4'; out=root/'result'; out.mkdir()
            subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','color=c=blue:s=320x240:d=2','-f','lavfi','-i','sine=frequency=440:duration=2','-c:v','mpeg4','-c:a','aac','-shortest',str(media)],check=True)
            data,audio=lab.collect_media(media,out,0.5,3,10)
            self.assertEqual(len(data['frames']),3)
            self.assertTrue(audio.is_file())
            self.assertTrue(all((out/f['file']).is_file() for f in data['frames']))
            with self.assertRaises(ValueError): lab.collect_media(media,out,1,3,1)

    def test_github_discovery_is_bounded_and_reads_readme(self):
        e={'pages':[{'url':'https://example.com','text':'https://github.com/features/actions https://github.com/owner/project'}], 'errors':[]}
        page={'url':'https://api.github.com/repos/owner/project/readme','final_url':'https://api.github.com/repos/owner/project/readme',
              'text':json.dumps({'encoding':'base64','content':lab.base64.b64encode(b'Documentation').decode()})}
        with patch.object(lab,'fetch_page',return_value=page) as fetch:
            lab.research_github(e)
            fetch.assert_called_once_with('https://api.github.com/repos/owner/project/readme')
        self.assertEqual(e['pages'][1]['text'],'Documentation')

    def test_publication_creates_pr(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder=Path(tmp)
            (folder/'RELATORIO.md').write_text('Relatório'); (folder/'evidence.json').write_text('{}')
            (folder/'media.mp4').write_bytes(b'private')
            responses=[{'default_branch':'main'},{'object':{'sha':'abc'}},{},{},{},{'html_url':'https://github.com/test/repo/pull/1'}]
            def call(argv,**kwargs): return subprocess.CompletedProcess(argv,0,json.dumps(responses.pop(0)),'')
            with patch.object(lab.shutil,'which',return_value='/usr/bin/gh'),patch.object(lab.subprocess,'run',side_effect=call) as mock:
                args=type('Args',(),{'repo':'test/repo','folder':str(folder),'include_frames':False})()
                self.assertEqual(lab.publish(args),0)
                uploads=[c for c in mock.call_args_list if 'PUT' in c.args[0]]
                self.assertEqual(len(uploads),2)
                self.assertFalse(responses)

if __name__=='__main__': unittest.main()
