import datetime as dt
import sqlite3
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase

from queue_diff import diff, read_local


class Comparison(TestCase):
    now = dt.datetime(2026, 1, 1, tzinfo=dt.timezone.utc)
    row = dict(id=1, status='pending', url='https://www.instagram.com/p/Test01/')

    def compare(self, rows):
        return diff([self.row], dict(generated_at='test', jobs=rows), self.now)

    def test_ids_are_not_identity(self):
        done = dict(self.row, id=9, status='done', result_available=True)
        other = dict(self.row, url='https://www.instagram.com/reel/Test02/')
        self.assertEqual(self.compare([done, other])['comparisons'],
                         {'export_has_result': 1, 'export_only': 1})
        self.assertEqual(self.compare([other])['comparisons'], {'export_only': 1, 'local_only': 1})

    def test_new_slide_is_a_different_request(self):
        done = dict(self.row, status='done', result_available=True,
                    url=self.row['url']+'?img_index=2')
        self.assertEqual(self.compare([done])['comparisons'], {'different_focus': 1})
        with self.assertRaises(ValueError):
            self.compare([done, self.row])

    def test_read_does_not_recover_expired_job(self):
        with TemporaryDirectory() as temp:
            path = Path(temp)/'local.sqlite3'
            db = sqlite3.connect(path)
            db.execute('CREATE TABLE jobs(id,url,images,status,lease_until)')
            db.execute("INSERT INTO jobs VALUES(1,?,'[]','analyzing',1)", (self.row['url'],))
            db.commit()
            db.close()
            result = diff(read_local(path), dict(generated_at='test', jobs=[]), self.now)
            self.assertTrue(result['items'][0]['local_lease_elapsed'])
            self.assertEqual(read_local(path)[0]['status'], 'analyzing')
