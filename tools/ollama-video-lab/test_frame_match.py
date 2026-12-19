import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import Mock, patch

import frame_match as m


class FrameTests(unittest.TestCase):
    def test_boundaries_gaps_and_unmatched(self):
        frames = [{'seconds': t} for t in [0, 1, 2, 4]]
        speech = [dict(id='a', start=0, end=1), dict(id='b', start=1, end=2),
                  dict(id='c', start=2.1, end=3)]
        self.assertEqual(m.align(frames, speech), ([['a'], ['b'], [], []], ['c']))

    def test_overlapping_speech(self):
        speech = [dict(id=str(i), start=i, end=4) for i in range(2)]
        self.assertEqual(m.align([{'seconds': 2}], speech), ([['0', '1']], []))

    def test_no_transcript(self):
        self.assertEqual(m.align([{'seconds': 1}], []), ([[]], []))

    def test_bad_timestamp(self):
        with self.assertRaises(ValueError):
            m.align([{'seconds': float('nan')}], [])

    def test_visual_input_excludes_transcript_and_ocr(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            frame = folder/'frame-0000.jpg'
            frame.write_bytes(b'photo')
            (folder/'manifest.json').write_text('{}')
            state = dict(audio_status='automatic_transcript',
                         frames=[dict(id='E0000', seconds=2, ocr=['ocr-test'])])
            speech = [dict(id='A0000', start=1, end=3, text='audio-test')]
            infer = Mock(return_value=('observação', dict(status='draft', seconds=1)))
            with patch.object(m, 'read_package', return_value=(state, speech, [frame])):
                out = m.timeline(folder, folder, 'local', 0, infer)
            message = infer.call_args.args[0]
            self.assertEqual(len(message['images']), 1)
            self.assertNotIn('audio-test', message['content'])
            self.assertNotIn('ocr-test', message['content'])
            result = json.loads((out/'timeline.json').read_text())
            self.assertEqual(result['frames'][0]['speech'], ['A0000'])
            self.assertIn('audio-test', (out/'timeline.md').read_text())
            self.assertFalse((out/'report.md').exists())

class NativeTests(unittest.TestCase):
    def test_only_fills_gaps_and_bounds_reads(self):
        from native_match import points
        speech = [dict(id=str(i), start=i, end=i+1) for i in range(4)]
        frames = [{'seconds': 1}, {'seconds': 2.9}]
        self.assertEqual(points(frames, speech), [0.5, 1, 2.9, 3.5])
        self.assertEqual(points(frames, speech, 1), [0.5, 1, 2.9])
        self.assertEqual(points(frames, [], 0), [1, 2.9])
        with self.assertRaises(ValueError):
            points(frames, speech, 21)

    def test_single_extra_can_cover_two_intervals(self):
        from native_match import points
        speech = [dict(id='a', start=2, end=4), dict(id='b', start=3, end=4)]
        self.assertEqual(points([{'seconds': 1}], speech), [1, 3])

    def test_clips_speech_to_video(self):
        from native_match import points
        speech = [dict(id='a', start=2, end=6), dict(id='b', start=4, end=5)]
        self.assertEqual(points([{'seconds': 1}], speech, duration=3), [1, 2.5])
