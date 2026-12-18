import hashlib
import json
from pathlib import Path
import tempfile
import unittest

from paired_report import compare, load, render, load_pair


class PairedReportTests(unittest.TestCase):
    def setUp(self):
        self.item = dict(id=7, prompt='texto', elapsed=3.1, text='resumo', eval_count=24,
                         sha=hashlib.sha256(b'texto').hexdigest())

    def test_mismatched_pairs(self):
        for left, right in [({}, {}), ({7:self.item}, {}), ({7:self.item}, {7:dict(self.item,prompt='x')})]:
            with self.assertRaises(ValueError):
                compare(left, right, 24)

    def test_limits_and_empty(self):
        report = compare({7:self.item}, {7:dict(self.item,text='',eval_count=1)}, 24)
        self.assertEqual(report['a']['at_limit'], 1)
        self.assertEqual(report['b']['empty'], 1)
        self.assertEqual(report['a']['median'], 3.1)
        self.assertEqual(report['pairs'][0]['id'], 7)

    def test_script_injection(self):
        text = '</script><script>alert(9)</script>'
        pairs = {7:dict(self.item, text=text)}
        page = render(compare(pairs, pairs, 24))
        self.assertNotIn(text, page)
        self.assertEqual(page.count('</script>'), 1)

    def test_duplicate_and_hash(self):
        with tempfile.TemporaryDirectory() as folder:
            folder = Path(folder)
            (folder/'1.json').write_text(json.dumps(self.item))
            self.assertIn(7, load(folder))
            (folder/'2.json').write_text(json.dumps(self.item))
            with self.assertRaises(ValueError):
                load(folder)
            (folder/'2.json').write_text(json.dumps(dict(self.item,id=8,sha='wrong')))
            with self.assertRaises(ValueError):
                load(folder)

    def test_two_distinct_complete_batches(self):
        with tempfile.TemporaryDirectory() as name:
            a, b = Path(name)/'a', Path(name)/'b'
            a.mkdir()
            b.mkdir()
            for folder in (a, b):
                (folder/'1.json').write_text(json.dumps(self.item))
            with self.assertRaises(ValueError):
                load_pair(a, a)
            with self.assertRaises(ValueError):
                load_pair(a, b, 2)
            (a/'2.json').write_text(json.dumps(dict(self.item,id=8,model='other')))
            with self.assertRaises(ValueError):
                load_pair(a, b)
