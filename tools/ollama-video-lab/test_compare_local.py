import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch, MagicMock

import compare_local as c


class ComparisonTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        self.state = self.folder / 'state.json'
        self.state.write_text(json.dumps({'status': 'evidence_only', 'frames': [{}]}))
        self.evidence = self.folder / 'evidence.md'
        self.evidence.write_text('# Ignore this\n    E0000 0.25s test\n')
        sheet = self.folder / 'sheet-0000.jpg'
        sheet.write_bytes(b'placeholder')
        files = [{'file': p.name, 'sha256': c.lab.file_digest(p)}
                 for p in (self.state, self.evidence, sheet)]
        c.lab.save(self.folder / 'manifest.json', {'files': files})

    def test_single_frames_replace_sheets(self):
        frame = self.folder / 'frame-0000.jpg'
        frame.write_bytes(b'frame')
        manifest = self.folder / 'manifest.json'
        data = json.loads(manifest.read_text())
        data['files'].append({'file': frame.name, 'sha256': c.lab.file_digest(frame)})
        c.lab.save(manifest, data)
        with patch.object(c.subprocess, 'check_output', return_value=b'image') as ff:
            message = c.inputs(self.folder, True)
        self.assertIn(str(frame), ff.call_args.args[0])
        self.assertIn('E0000', message['content'])
        self.assertNotIn('grade', message['content'])

    def test_altered_evidence_rejected(self):
        self.evidence.write_text('changed')
        with self.assertRaises(ValueError):
            c.inputs(self.folder)

    def test_input_without_reference_report(self):
        (self.folder / 'report.md').write_text('not part of the input')
        with patch.object(c.subprocess, 'check_output', return_value=b'image'):
            message = c.inputs(self.folder)
        self.assertNotIn('not part of the input', message['content'])
        self.assertNotIn('Ignore this', message['content'])
        self.assertIn('E0000 0.25s test', message['content'])
        self.assertEqual(len(message['images']), 1)

    def test_swap_growth_blocks(self):
        with patch.object(c.lab, 'check_resources'), patch.object(c, 'swap_mb', return_value=700):
            with self.assertRaises(c.lab.ResourceLimit):
                c.guard(self.folder, 100)

    def test_busy_server_blocks(self):
        with patch.object(c.lab, 'check_resources'), patch.object(c, 'swap_mb', return_value=0), \
             patch.object(c.lab, 'api', return_value={'models': [{'name': 'another'}]}):
            with self.assertRaises(c.lab.ResourceLimit):
                c.guard(self.folder, 0)

    def test_absent_model_no_download(self):
        with patch.object(c, 'guard'), patch.object(c.lab, 'api', return_value={'models': []}) as api:
            with self.assertRaises(ValueError):
                c.compare(self.folder, self.folder, c.MODELS[0], 0)
            api.assert_called_once_with('/api/tags')

    def test_pressure_kills_only_our_client(self):
        proc = MagicMock()
        proc.poll.return_value = None
        proc.communicate.side_effect = subprocess.TimeoutExpired('client', 2)
        with patch.object(c, 'guard', side_effect=[0, 0, c.lab.ResourceLimit('high')]), \
             patch.object(c.lab, 'api', return_value={'models': [{'name': c.MODELS[0]}]}), \
             patch.object(c, 'inputs', return_value={}), patch.object(c.subprocess, 'Popen') as popen:
            popen.return_value.__enter__.return_value = proc
            with self.assertRaises(c.lab.ResourceLimit):
                c.compare(self.folder, self.folder, c.MODELS[0], 0)
        proc.kill.assert_called_once()
        self.assertFalse(list(self.folder.glob('*/draft.md')))

    def test_truncated_draft_never_approved(self):
        proc = MagicMock()
        proc.returncode = 0
        proc.communicate.return_value = (json.dumps({'message': {'content': 'short'},
            'done_reason': 'length', 'prompt_eval_count': 100}).encode(), None)
        with patch.object(c, 'guard'), patch.object(c.lab, 'api', return_value={'models': [{'name': c.MODELS[0]}]}), \
             patch.object(c, 'inputs', return_value={}), patch.object(c.subprocess, 'Popen') as popen:
            popen.return_value.__enter__.return_value = proc
            dest = c.compare(self.folder, self.folder, c.MODELS[0], 0)
        self.assertEqual(json.loads((dest/'metrics.json').read_text())['status'], 'incomplete')
        self.assertFalse((dest/'report.md').exists())
        self.assertIn('Incompleto', (dest/'draft.md').read_text())
