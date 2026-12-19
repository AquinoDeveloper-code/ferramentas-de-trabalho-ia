"""Compare a public export with local queue records without claiming jobs."""
import argparse
from collections import Counter
import datetime as dt
import json
from pathlib import Path
import sqlite3
from contextlib import closing

from local_queue import manager


def by_url(rows):
    result = {}
    for row in rows:
        url, _, focus = manager.canonical(row['url'])
        images = set(row.get('requested_images', [])) | set(focus)
        if url in result:
            raise ValueError('URL canônica duplicada na mesma fila')
        result[url] = dict(row, requested_images=sorted(images))
    return result


def diff(local, snapshot, now):
    """Compare by URL and focus. Numeric IDs belong to their respective stores."""
    left = by_url(local)
    right = by_url(snapshot['jobs'])
    items = []
    for url in sorted(left.keys() | right.keys()):
        a, b = left.get(url, {}), right.get(url, {})
        if not a:
            state = 'export_only'
        elif not b:
            state = 'local_only'
        elif a['requested_images'] != b['requested_images']:
            state = 'different_focus'
        elif a['status'] == b['status']:
            state = 'same_status'
        elif b['status'] == 'done' and b.get('result_available'):
            state = 'export_has_result'
        else:
            state = 'different_status'
        item = dict(local_id=a.get('id'), export_id=b.get('id'), comparison=state,
                    local_status=a.get('status'), export_status=b.get('status'))
        for job, side in ((a, 'local'), (b, 'export')):
            if job.get('status') in manager.ACTIVE and job.get('lease_until') is not None:
                end = job['lease_until']
                if isinstance(end, str):
                    end = dt.datetime.fromisoformat(end.replace('Z', '+00:00')).timestamp()
                item[side + '_lease_elapsed'] = end <= now.timestamp()
        items.append(item)
    return dict(exported_at=snapshot['generated_at'], checked_at=now.isoformat(),
                local_counts=Counter(r['status'] for r in left.values()),
                export_counts=Counter(r['status'] for r in right.values()),
                comparisons=Counter(i['comparison'] for i in items), items=items)


def read_local(path):
    # Queue.snapshot() would recover expired leases, so use a read-only connection.
    uri = path.resolve(strict=True).as_uri() + '?mode=ro'
    with closing(sqlite3.connect(uri, uri=True)) as db:
        db.row_factory = sqlite3.Row
        rows = db.execute('SELECT id,url,images,status,lease_until FROM jobs')
        return [dict(r, requested_images=json.loads(r['images'])) for r in rows]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('database', type=Path)
    parser.add_argument('snapshot', type=Path)
    args = parser.parse_args()
    print(json.dumps(diff(read_local(args.database), json.loads(args.snapshot.read_text()),
                          dt.datetime.now(dt.timezone.utc)), indent=2))
