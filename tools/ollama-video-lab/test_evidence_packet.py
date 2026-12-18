import importlib.util,json,tempfile,unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('packet',Path(__file__).with_name('evidence_packet.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Tests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.p=Path(self.tmp.name)
  (self.p/'video-meta.json').write_text(json.dumps({'format':{'duration':'12.0'},'streams':[{'codec_type':'video','width':720,'height':1280},{'codec_type':'audio'}]}))
  (self.p/'transcricao.json').write_text(json.dumps([{'start':0,'end':2,'text':'Olá ação "teste". '*400},{'start':2,'end':10,'text':'fim'}]))
  (self.p/'contato.png').write_bytes(b'synthetic fixture')
 def tearDown(self):self.tmp.cleanup()
 def build(self):return m.build(self.p,83,'https://www.instagram.com/reel/Dg58x3IhlRh/?tracking=x',2000)
 def test_chunks_lossless_and_bounded(self):
  x=self.build();out=Path(x['folder']);rows=[]
  for file in sorted(out.glob('transcript-*.json')):
   self.assertLessEqual(file.stat().st_size,2000);rows+=json.loads(file.read_text())['segments']
  original=json.loads((self.p/'transcricao.json').read_text())
  self.assertEqual(''.join(r['text'] for r in rows),''.join(r['text'] for r in original))
  overview=json.loads((out/'overview.json').read_text());self.assertEqual(overview['source'],'https://www.instagram.com/reel/Dg58x3IhlRh/');self.assertEqual(overview['audio_status'],'automatic_transcript')
 def test_reuse_and_tamper(self):
  a=self.build();self.assertFalse(a['cache_hit']);self.assertTrue(self.build()['cache_hit'])
  (Path(a['folder'])/'overview.json').write_text('{}')
  with self.assertRaises(ValueError):self.build()
 def test_input_change_invalidates_and_preserves_previous(self):
  a=self.build();(self.p/'contato.png').write_bytes(b'new fixture');b=self.build()
  self.assertNotEqual(a['key'],b['key']);self.assertTrue(Path(a['folder']).exists())
 def test_empty_asr_is_inconclusive(self):
  (self.p/'transcricao.json').write_text('[]');out=Path(self.build()['folder'])
  self.assertEqual(json.loads((out/'overview.json').read_text())['audio_status'],'asr_empty_inconclusive')
 def test_source_and_output_symlinks_refused(self):
  (self.p/'transcricao.json').unlink();(self.p/'transcricao.json').symlink_to(self.p/'video-meta.json')
  with self.assertRaises(ValueError):self.build()
 def test_browser_html_is_never_in_prompt(self):
  (self.p/'browser.html').write_text('SECRET_BROWSER_SENTINEL'*1000);out=Path(self.build()['folder'])
  for file in out.iterdir():self.assertNotIn('SECRET_BROWSER_SENTINEL',file.read_text())
 def test_invalid_timestamps_refused(self):
  (self.p/'transcricao.json').write_text(json.dumps([{'start':5,'end':2,'text':'bad'}]))
  with self.assertRaises(ValueError):self.build()
 def test_nested_and_other_media_invalidate_cache(self):
  (self.p/'frames').mkdir();asset=self.p/'frames'/'four.webp';asset.write_bytes(b'nested')
  (self.p/'voice.m4a').write_bytes(b'audio')
  a=self.build();info=json.loads((Path(a['folder'])/'overview.json').read_text())
  self.assertTrue({'frames/four.webp','voice.m4a'}<={r['file'] for r in info['assets']})
  asset.write_bytes(b'changed');self.assertNotEqual(a['key'],self.build()['key'])
 def test_empty_or_truncated_manifest_cannot_bypass_integrity(self):
  a=self.build();folder=Path(a['folder']);path=folder/'packet-manifest.json';data=json.loads(path.read_text());data['files']=[];path.write_text(json.dumps(data));(folder/'overview.json').write_text('{}')
  with self.assertRaises(ValueError):self.build()
 def test_nested_source_symlink_refused(self):
  (self.p/'nested').mkdir();(self.p/'nested'/'frame.png').symlink_to(self.p/'contato.png')
  with self.assertRaises(ValueError):self.build()
if __name__=='__main__':unittest.main()
