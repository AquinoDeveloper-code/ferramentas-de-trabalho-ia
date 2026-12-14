#!/usr/bin/env python3
"""Real TLS/Worker/Mac/operator roundtrip. Storage is explicitly test-only fake.

Requires Node and openssl. Creates a temporary trusted test certificate; never
disables certificate verification or contacts a production account/model.
"""
import importlib.util
import json
import os
from pathlib import Path
import secrets
import subprocess
import tempfile
import uuid

ROOT = Path(__file__).resolve().parents[1]


def module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    value = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(value)
    return value


def run():
    operator = module('https_operator', ROOT / 'client/operator.py')
    mac = module('https_mac_agent', ROOT / 'mac/agent.py')
    with tempfile.TemporaryDirectory(prefix='context-https-test-') as directory:
        temp = Path(directory)
        key, cert = temp / 'key.pem', temp / 'cert.pem'
        subprocess.run(['openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
                        '-keyout', str(key), '-out', str(cert), '-days', '1', '-subj', '/CN=localhost',
                        '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1'],
                       check=True, capture_output=True)
        env = os.environ.copy()
        env['TEST_OPERATOR_TOKEN'] = secrets.token_urlsafe(32)
        env['TEST_DEVICE_TOKEN'] = secrets.token_urlsafe(32)
        server = subprocess.Popen(['node', str(ROOT / 'tests/https_fixture.mjs'), str(key), str(cert)],
                                  env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        old_cert = os.environ.get('SSL_CERT_FILE')
        old_device = os.environ.get(mac.TOKEN_ENV)
        try:
            ready = server.stdout.readline()
            if not ready:
                raise RuntimeError('Fixture HTTPS não iniciou: ' + server.stderr.read()[:500])
            port = json.loads(ready)['port']
            origin = f'https://127.0.0.1:{port}'
            # Agent intentionally allows only production443; test-only factory
            # keeps its persisted origin on443 and maps requests to fixtureport.
            os.environ['SSL_CERT_FILE'] = str(cert)
            os.environ[mac.TOKEN_ENV] = env['TEST_DEVICE_TOKEN']
            workspace = temp / 'workspace'
            (workspace / 'docs').mkdir(parents=True)
            (workspace / 'docs/contexto.md').write_text('# Contexto\nTeste de consulta auditada.\n')
            (workspace / 'docs/🧪.json').write_text('{"teste":"acentuação"}\n')

            class LocalTransport(mac.HTTPSClient):
                def __init__(self, config):
                    super().__init__({**config, 'api_url': origin})

            agent = mac.Agent(temp / 'private', client_factory=LocalTransport)
            agent.init({'api_url': 'https://127.0.0.1', 'device_id': 'mac-test',
                        'workspace': str(workspace), 'vault': None,
                        'files': [{'root': 'workspace', 'path': 'docs/contexto.md'},
                                  {'root': 'workspace', 'path': 'docs/🧪.json'}],
                        'allow_codex_ask': False, 'interval_seconds': 60})
            client = operator.Client(origin, 'mac-test', env['TEST_OPERATOR_TOKEN'])
            identity = str(uuid.uuid4())
            first = client.ask('Qual é o estado verificado?', request_id=identity)
            assert first['request']['id'] == identity
            cycle = agent.once()
            result = client.result(identity)['request']
            assert cycle['claimed'] and result['status'] == 'answered'
            assert result['answer']['ok'] and result['answer']['engine'] == 'local_facts'
            assert 'lease_token' not in result
            context = client.context()
            assert len(context['snapshot']['files']) == 2
            assert context['freshness']['stale'] is False
            assert 'received_at' in context['receipt']
            assert client.ask('Qual é o estado verificado?', request_id=identity)['replayed']
            assert not agent.once()['claimed']
            ask_id = str(uuid.uuid4())
            client.ask('Leia tudo no computador', kind='ask', request_id=ask_id)
            agent.once()
            declined = client.result(ask_id)['request']['answer']
            assert declined['ok'] is False and declined['error_code'] == 'codex_ask_disabled'
            denied = operator.Client(origin, 'mac-test', 'incorrect-token-' + 'x' * 32)
            try:
                denied.context()
            except RuntimeError as exc:
                assert '401' in str(exc)
            else:
                raise AssertionError('Token inválido aceito')
            print(json.dumps({'ok': True, 'checks': ['tls_certificate_verified', 'operator_enqueue',
                'mac_upload_unicode_hashes', 'claim_and_answer', 'operator_receives_no_lease_token',
                'freshness_and_receipt', 'request_replay_no_duplicate', 'codex_default_declined', 'invalid_token_rejected'],
                'storage': 'test_only_in_memory_supabase_fixture', 'mac_host': 'local_simulation_not_users_mac'}, indent=2))
            if agent._db is not None:
                agent._db.close()
        finally:
            if old_cert is None:
                os.environ.pop('SSL_CERT_FILE', None)
            else:
                os.environ['SSL_CERT_FILE'] = old_cert
            if old_device is None:
                os.environ.pop(mac.TOKEN_ENV, None)
            else:
                os.environ[mac.TOKEN_ENV] = old_device
            server.terminate()
            try:
                server.wait(timeout=5)
            except subprocess.TimeoutExpired:
                server.kill(); server.wait()


if __name__ == '__main__':
    run()
