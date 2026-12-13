import importlib.util,json,tempfile,unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('verification_store',Path(__file__).with_name('verify.py'));v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
class VerificationTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.s=v.Store(self.root/'store');self.rid,self.folder=self.s.create('https://www.instagram.com/p/DgtaUBBJdSL/?img_index=6');self.report=self.folder/'RELATORIO.md';self.report.write_text('Relatório próprio de teste com limitações verificáveis. '*5);self.s.finish(self.rid,{'test':True})
 def tearDown(self):self.s.db.close();self.tmp.cleanup()
 def approve(self):self.s.review(self.rid,'approved','Escopo público e limitações conferidos no teste.',self.report)
 def test_focus_preserved_and_no_automatic_review(self):
  row=self.s.get(self.rid);self.assertEqual(json.loads(row['focus']),[6]);self.assertEqual(row['state'],'awaiting_review')
  with self.assertRaises(ValueError):v.export_public(self.s,self.rid,self.root/'out')
 def test_tampered_evidence_rejected(self):
  self.report.write_text('Alterado');self.assertEqual(self.s.integrity(self.rid),['RELATORIO.md'])
  with self.assertRaises(ValueError):self.approve()
 def test_chain_detects_event_tamper(self):
  self.s.audit();self.s.db.execute("UPDATE events SET data='{}' WHERE seq=1");self.s.db.commit()
  with self.assertRaises(ValueError):self.s.audit()
 def test_export_only_public_files_and_claim_invalidates_review(self):
  self.approve();v.add_claim(self.s,self.rid,'proposed','Um piloto próprio ainda não executado.',['RELATORIO.md'])
  with self.assertRaises(ValueError):v.export_public(self.s,self.rid,self.root/'out')
  self.approve();v.export_public(self.s,self.rid,self.root/'out')
  self.assertEqual(sorted(p.name for p in (self.root/'out').iterdir()),['RELATORIO.md','verification.json'])
  payload=json.loads((self.root/'out/verification.json').read_text());self.assertNotIn('folder',payload);self.s.audit()
 def test_external_report_not_accepted(self):
  outside=self.root/'outside.md';outside.write_text('Outro relatório. '*20)
  with self.assertRaises(ValueError):self.s.review(self.rid,'approved','Revisão fora das evidências testada.',outside)
if __name__=='__main__':unittest.main()
