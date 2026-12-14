#!/usr/bin/env python3
"""Opt-in integration test against disposable PostgreSQL; requires Docker.

No host ports, mounts or persistent database. Never points at Supabase production.
"""
import concurrent.futures
import json
from pathlib import Path
import subprocess
import time
import uuid

ROOT = Path(__file__).resolve().parents[1]


def run():
    name = 'context-bridge-pg-' + uuid.uuid4().hex[:12]
    checks = []

    def command(args, **kwargs):
        return subprocess.run(args, check=True, capture_output=True, text=True, **kwargs).stdout

    def sql(text):
        return command(['docker', 'exec', '-i', name, 'psql', '-X', '-v', 'ON_ERROR_STOP=1',
                        '-U', 'postgres', '-At'], input=text).strip()

    def scalar(text):
        return sql(text).splitlines()[-1]

    def literal(value):
        return "'" + value.replace("'", "''") + "'"

    def rpc(name_, *args):
        return json.loads(scalar('SET ROLE service_role; SELECT public.' + name_ + '(' + ','.join(args) + ');'))

    try:
        command(['docker', 'run', '--rm', '--detach', '--name', name, '--network', 'none',
                 '--env', 'POSTGRES_HOST_AUTH_METHOD=trust', '--tmpfs', '/var/lib/postgresql/data',
                 'postgres:16-alpine'])
        for _ in range(60):
            ready = subprocess.run(['docker', 'exec', name, 'pg_isready', '-U', 'postgres'],
                                   capture_output=True)
            if ready.returncode == 0:
                break
            time.sleep(0.5)
        else:
            raise RuntimeError('PostgreSQL temporário não ficou pronto.')
        sql('CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE service_role NOLOGIN;')
        sql((ROOT / 'cloud/supabase/001_context_bridge.sql').read_text())
        checks.append('migration_applied')
        for role in ['anon', 'authenticated', 'service_role']:
            assert scalar("SELECT has_table_privilege(" + literal(role) + ", 'public.context_bridge_contexts', 'SELECT');") == 'f'
        assert scalar("SELECT has_function_privilege('anon', 'public.context_bridge_claim(text,integer)', 'EXECUTE');") == 'f'
        assert scalar("SELECT has_function_privilege('service_role', 'public.context_bridge_claim(text,integer)', 'EXECUTE');") == 't'
        checks.append('direct_access_denied_rpc_grants_verified')
        device = literal('mac-test')
        identity = str(uuid.uuid4())
        sid = literal(identity) + '::uuid'
        snapshot = {'snapshot_id': str(uuid.uuid4()), 'observed_at': '2026-01-01T00:00:00Z',
                    'manifest_sha256': 'a' * 64, 'files': [], 'facts': {'system': 'test'}}
        body = literal(json.dumps(snapshot)) + '::jsonb'
        first = rpc('context_bridge_put_context', device, body)
        assert first['ok'] and not first['replayed']
        replay = rpc('context_bridge_put_context', device, body)
        assert replay['replayed'] and replay['received_at'] == first['received_at']
        snapshot['facts'] = {'changed': True}
        conflict = rpc('context_bridge_put_context', device, literal(json.dumps(snapshot)) + '::jsonb')
        assert conflict['error'] == 'idempotency_conflict'
        checks.append('snapshot_idempotency_and_conflict')
        first = rpc('context_bridge_enqueue', device, sid, "'facts'", "'obsidian'", "'Inventário'")
        assert first['ok']
        assert rpc('context_bridge_enqueue', device, sid, "'facts'", "'obsidian'", "'Inventário'")['replayed']
        assert rpc('context_bridge_enqueue', device, sid, "'facts'", "'obsidian'", "'Outro'")['error'] == 'idempotency_conflict'
        checks.append('request_idempotency_and_conflict')
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            claims = list(pool.map(lambda _: rpc('context_bridge_claim', device, '600'), range(5)))
        winners = [c for c in claims if c.get('claimed')]
        assert len(winners) == 1
        old = winners[0]['request']['lease_token']
        checks.append('five_concurrent_claims_one_winner')
        sql('UPDATE public.context_bridge_requests SET lease_until=clock_timestamp()-interval \'1 second\' WHERE device_id=' + device + ';')
        fresh = rpc('context_bridge_claim', device, '600')['request']['lease_token']
        assert fresh != old
        answer = "'{\"ok\":true,\"engine\":\"facts\"}'::jsonb"
        observed = "'2026-01-01T00:00:00Z'::timestamptz"
        assert rpc('context_bridge_reply', device, sid, literal(old), answer, observed)['error'] == 'lease_conflict'
        accepted = rpc('context_bridge_reply', device, sid, literal(fresh), answer, observed)
        assert accepted['accepted']
        assert rpc('context_bridge_reply', device, sid, literal(fresh), answer, observed)['replayed']
        changed = rpc('context_bridge_reply', device, sid, literal(fresh), "'{\"ok\":false}'::jsonb", observed)
        assert changed['error'] == 'idempotency_conflict'
        result = rpc('context_bridge_get_request', device, sid)['request']
        assert result['status'] == 'answered' and 'lease_token' not in result
        assert rpc('context_bridge_get_request', "'another-device'", sid)['found'] is False
        checks.append('expired_owner_rejected_result_replayed_device_isolated')
        events = scalar("SELECT count(*) FROM public.context_bridge_events;")
        assert int(events) >= 5
        print(json.dumps({'ok': True, 'checks': checks, 'postgres': '16-alpine',
                          'environment': 'disposable_local_no_ports_no_production'}, indent=2))
    finally:
        subprocess.run(['docker', 'rm', '-f', name], capture_output=True)


if __name__ == '__main__':
    run()
