import importlib.util,json,tempfile,unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('sync_audit',Path(__file__).with_name('sync_auditoria_mac.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class DeliveryTests(unittest.TestCase):
 def test_preserves_previous_generated_and_manual_notes(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);source=root/'source';source.mkdir();(source/'note.md').write_text('v1')
   target=root/'target';target.mkdir();(target/'manual.md').write_text('manual')
   receipt=root/'private/receipt.json';m.sync(source,target,receipt)
   (source/'note.md').write_text('v2');m.sync(source,target,receipt)
   self.assertEqual((target/'manual.md').read_text(),'manual');self.assertEqual((target/'repo-ferramentas-ia/note.md').read_text(),'v2')
   self.assertEqual(len(list((target/'.historico').rglob('note.md'))),1);self.assertEqual(json.loads(receipt.read_text())['files'][0]['file'],'note.md')
 def test_in_place_does_not_recurse(self):
  with tempfile.TemporaryDirectory() as tmp:
   source=Path(tmp)/'audit';source.mkdir();(source/'note.md').write_text('same')
   m.sync(source,source,Path(tmp)/'receipt.json');self.assertFalse((source/'repo-ferramentas-ia').exists())
   with self.assertRaises(ValueError):m.sync(source,source/'child',Path(tmp)/'receipt.json')
 def test_rejects_destination_symlinks(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);src=root/'source';src.mkdir();(src/'note.md').write_text('new')
   outside=root/'outside';outside.mkdir();(outside/'note.md').write_text('private')
   target=root/'target';target.mkdir();(target/'repo-ferramentas-ia').symlink_to(outside,target_is_directory=True)
   with self.assertRaises(ValueError):m.sync(src,target,root/'receipt.json')
   self.assertEqual((outside/'note.md').read_text(),'private')
   (target/'repo-ferramentas-ia').unlink();(target/'repo-ferramentas-ia').mkdir();(target/'repo-ferramentas-ia/note.md').symlink_to(outside/'note.md')
   with self.assertRaises(ValueError):m.sync(src,target,root/'receipt.json')
   self.assertEqual((outside/'note.md').read_text(),'private')
 def test_parent_segments_cannot_place_target_inside_source(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);src=root/'source';src.mkdir();(src/'note.md').write_text('new');(root/'other').mkdir()
   with self.assertRaises(ValueError):m.sync(src,root/'other/../source/child',root/'receipt.json')
   self.assertFalse((src/'child').exists())
 def test_job_config_does_not_reinstall_itself(self):
  c=m.launch_config(Path('/Users/example/auditoria'),300,Path('/tmp/logs'))
  self.assertNotIn('--install-job',c['ProgramArguments']);self.assertEqual(c['StartInterval'],300)
  self.assertTrue(c['RunAtLoad']);self.assertEqual(len(c['WatchPaths']),2)
  with self.assertRaises(ValueError):m.launch_config(Path('/tmp/a'),0,Path('/tmp/logs'))
 def test_incomplete_journal_does_not_issue_receipt(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);src=root/'source';src.mkdir();(src/'manifest.json').write_text(json.dumps({'records':[{'file':'registros/missing.md','sha256':'wrong'}]}))
   receipt=root/'receipt.json'
   with self.assertRaises(ValueError):m.sync(src,root/'target',receipt)
   self.assertFalse(receipt.exists())
if __name__=='__main__':unittest.main()
