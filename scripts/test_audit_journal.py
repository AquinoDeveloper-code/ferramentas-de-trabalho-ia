import importlib.util,json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('audit_journal',Path(__file__).with_name('audit_journal.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class JournalTests(unittest.TestCase):
 def test_rejects_rewriting_old_history(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);base=root/'auditoria'
   with patch.object(m,'ROOT',root),patch.object(m,'BASE',base),patch.object(m,'MANIFEST',base/'manifest.json'):
    argv=['audit_journal.py','record','--title','Teste','--summary','Pedido recebido','--decision','Decisão registrada']
    with patch('sys.argv',argv):m.main()
    initial=(base/'manifest.json').read_text();next((base/'registros').glob('*.md')).write_text('alteração retroativa')
    with patch('sys.argv',argv),self.assertRaises(ValueError):m.main()
    self.assertEqual((base/'manifest.json').read_text(),initial)
 def test_artifact_hash_and_manifest_check(self):
  with tempfile.TemporaryDirectory() as tmp:
   root=Path(tmp);base=root/'auditoria';(root/'proof.md').write_text('evidência')
   with patch.object(m,'ROOT',root),patch.object(m,'BASE',base),patch.object(m,'MANIFEST',base/'manifest.json'):
    with patch('sys.argv',['audit_journal.py','record','--title','Teste','--summary','Pedido','--decision','Feito','--artifact','proof.md']):m.main()
    self.assertIn(m.sha(root/'proof.md'),next((base/'registros').glob('*.md')).read_text())
    with patch('sys.argv',['audit_journal.py','check']):m.main()
if __name__=='__main__':unittest.main()
