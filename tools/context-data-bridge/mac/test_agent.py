import datetime as dt
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
import urllib.error
import uuid
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('mac_context_agent', Path(__file__).with_name('agent.py'))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class FakeBridge:
    def __init__(self):
        self.calls = 0

    def facts(self):
        return {'observed_at': m.now(), 'system': 'Darwin', 'codex_available': True,
                'config': {'workspace': '/Users/private/person/repo'},
                'vaults': [{'path': '/Users/private/other-vault'}],
                'configured_vault': {'path': '/Users/private/vault', 'exists': True, 'obsidian_directory': True},
                'git': {'commit': 'abc123', 'status': ''}}

    def request(self, req):
        self.calls += 1
        return {'answer': 'Resposta somente leitura: commit abc123.'}


class FakeAPI:
    def __init__(self, kind=None):
        self.calls = []
        self.fail_context = 0
        self.fail_result = 0
        self.result_conflict = 0
        self.answered = False
        self.request = {'id': str(uuid.uuid4()), 'kind': kind or 'facts', 'session': 'obsidian',
                        'question': 'Qual o commit?', 'lease_token': str(uuid.uuid4()),
                        'lease_until': (dt.datetime.now(dt.timezone.utc) + dt.timedelta(seconds=600)).isoformat()}
        self.has_request = kind is not None

    def call(self, method, path, body=None):
        body = json.loads(json.dumps(body))
        self.calls.append((method, path, body))
        if path.endswith('/context'):
            if self.fail_context:
                self.fail_context -= 1
                raise m.APIError(0, 'network_unavailable')
            return {'stored': True, 'snapshot_id': body['snapshot_id'],
                    'manifest_sha256': body['manifest_sha256'], 'received_at': m.now()}
        if path.endswith('/claim'):
            return {'claimed': True, 'request': dict(self.request)} if self.has_request and not self.answered else {'claimed': False}
        if path.endswith('/result'):
            if self.fail_result:
                self.fail_result -= 1
                raise m.APIError(0, 'network_unavailable')
            if self.result_conflict:
                self.result_conflict -= 1
                raise m.APIError(409, 'lease_conflict')
            self.answered = True
            return {'accepted': True, 'id': self.request['id'], 'answered_at': m.now(), 'replayed': False}
        raise AssertionError(path)


class AgentTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.workspace = self.root / 'workspace'
        self.workspace.mkdir()
        self.vault = self.root / 'vault'
        self.vault.mkdir()
        self.state = self.root / 'private'
        self.api = FakeAPI()
        self.bridge = FakeBridge()
        self.config = {'api_url': 'https://bridge.example.workers.dev', 'device_id': 'mac-test',
                       'workspace': str(self.workspace), 'vault': str(self.vault), 'files': [],
                       'interval_seconds': 60, 'allow_codex_ask': False}
        self.agent = self.make_agent()
        self.agent.init(self.config)

    def make_agent(self):
        return m.Agent(self.state, client_factory=lambda config: self.api,
                       bridge_factory=lambda config: self.bridge)

    def tearDown(self):
        if self.agent._db:
            self.agent._db.close()
        self.temp.cleanup()

    def update(self, **values):
        self.config.update(values)
        self.agent.init(self.config)

    def test_empty_allowlist_and_minimized_facts(self):
        result = self.agent.once()
        self.assertEqual(result, {'synced': True, 'claimed': False})
        snapshot = self.api.calls[0][2]
        self.assertEqual(snapshot['files'], [])
        self.assertNotIn('private', json.dumps(snapshot))
        self.assertNotIn('vaults', snapshot['facts'])
        self.assertEqual(snapshot['manifest_sha256'], m.digest(b'[]'))
        self.assertTrue((self.state / 'receipts.md').exists())
        self.assertEqual((self.state / 'receipts.md').stat().st_mode & 0o777, 0o600)

    def test_unicode_crlf_and_manifest_hash(self):
        (self.workspace / 'á.md').write_bytes('Olá\r\n'.encode())
        (self.workspace / 'a.json').write_text('{"ok":true}')
        self.update(files=[{'root': 'workspace', 'path': 'á.md'}, {'root': 'workspace', 'path': 'a.json'}])
        self.agent.once()
        snapshot = self.api.calls[0][2]
        self.assertEqual(snapshot['files'][1]['content'], 'Olá\r\n')
        self.assertEqual(snapshot['files'][1]['sha256'], m.digest('Olá\r\n'.encode()))
        manifest = [{'path': row['path'], 'sha256': row['sha256']} for row in snapshot['files']]
        self.assertEqual(snapshot['manifest_sha256'], m.digest(m.encoded(manifest)))

    def test_paths_symlinks_and_secret_patterns_block_before_network(self):
        (self.workspace / 'private.md').write_text('token: "placeholder"')
        target = self.root / 'outside.md'
        target.write_text('private')
        (self.workspace / 'link.md').symlink_to(target)
        for path in ['../outside.md', '/absolute.md', '.hidden.md', 'file.sqlite3', 'link.md',
                     'a//b.md', './a.md', 'a:b.md', 'a%20b.md', 'line\nbreak.md']:
            self.update(files=[{'root': 'workspace', 'path': path}])
            with self.assertRaises(ValueError):
                self.agent.once()
        self.assertEqual(self.api.calls, [])
        (self.workspace / 'credential.md').write_text('api_key: "a-credential-that-should-not-leave"')
        self.update(files=[{'root': 'workspace', 'path': 'credential.md'}])
        with self.assertRaises(ValueError):
            self.agent.once()
        self.assertEqual(self.api.calls, [])

    def test_private_state_rejected_before_any_files_created(self):
        for parent in [self.workspace, self.vault]:
            state = parent / 'state'
            with self.assertRaises(ValueError):
                m.Agent(state).init(self.config)
            self.assertFalse(state.exists())

    def test_installation_is_bound_to_origin_and_device(self):
        self.api.fail_context = 1
        with self.assertRaises(m.APIError):
            self.agent.once()
        original = self.agent.config_path.read_text()
        for change in [{'api_url': 'https://other.example.workers.dev'}, {'device_id': 'another-mac'}]:
            with self.assertRaises(ValueError):
                self.agent.init(dict(self.config, **change))
            self.assertEqual(self.agent.config_path.read_text(), original)
        # Manual editing cannot move a durable outbox to a different origin either.
        self.agent.config_path.write_text(json.dumps(dict(self.config, api_url='https://other.example')))
        self.api.calls.clear()
        with self.assertRaises(ValueError):
            self.agent.once()
        self.assertEqual(self.api.calls, [])
        self.agent.config_path.write_text(original)
        self.assertTrue(self.agent.once()['synced'])

    def test_https_origin_and_interval_validation(self):
        for endpoint in ['http://example.com', 'https://user:pass@example.com',
                         'https://example.com/path', 'https://example.com:444', 'https://example.com?token=x']:
            with self.assertRaises(ValueError):
                self.update(api_url=endpoint)
        self.config['api_url'] = 'https://bridge.example.workers.dev'
        for device_id in ['_mac', '-mac']:
            with self.assertRaises(ValueError):
                self.update(device_id=device_id)
        self.config['device_id'] = 'mac-test'
        with self.assertRaises(ValueError):
            self.update(interval_seconds=1)

    def test_context_retry_reuses_same_snapshot_id(self):
        self.api.fail_context = 1
        with self.assertRaises(m.APIError):
            self.agent.once()
        pending = self.agent.db.execute('select body from outbox').fetchone()[0]
        original = json.loads(pending)
        self.agent.once()
        self.assertEqual(self.api.calls[0][2], self.api.calls[1][2])
        self.assertEqual(self.api.calls[1][2]['snapshot_id'], original['snapshot_id'])

    def test_invalid_receipt_is_not_delivery(self):
        original = self.api.call
        def invalid(method, path, body=None):
            if path.endswith('/context'):
                return {}
            return original(method, path, body)
        self.api.call = invalid
        with self.assertRaises(m.APIError) as caught:
            self.agent.once()
        self.assertEqual(caught.exception.code, 'invalid_receipt')
        self.assertEqual(self.agent.db.execute('select count(*) from outbox').fetchone()[0], 1)
        self.assertEqual(self.agent.db.execute("select count(*) from events where kind='context_delivered'").fetchone()[0], 0)

    def test_invalid_context_is_quarantined_and_can_recover(self):
        original = self.api.call
        rejected = [True]
        def reject_once(method, path, body=None):
            if path.endswith('/context') and rejected[0]:
                rejected[0] = False
                raise m.APIError(400, 'invalid_context')
            return original(method, path, body)
        self.api.call = reject_once
        self.assertEqual(self.agent.once(), {'synced': False, 'claimed': False, 'context_rejected': True})
        self.assertEqual(self.agent.db.execute('select count(*) from dead_letters').fetchone()[0], 1)
        self.assertTrue(self.agent.once()['synced'])

    def test_revoked_allowlist_cancels_pending_context(self):
        (self.workspace / 'public.md').write_text('Old permitted text')
        self.update(files=[{'root': 'workspace', 'path': 'public.md'}])
        self.api.fail_context = 1
        with self.assertRaises(m.APIError):
            self.agent.once()
        self.api.calls.clear()
        self.update(files=[])
        self.agent.once()
        self.assertTrue(all(not c[2]['files'] for c in self.api.calls if c[1].endswith('/context')))
        self.assertEqual(self.agent.db.execute('select reason from dead_letters').fetchone()[0], 'allowlist_or_root_changed')

    def test_ask_disabled_by_default(self):
        self.api.has_request = True
        self.api.request['kind'] = 'ask'
        result = self.agent.once()
        self.assertFalse(result['answer_ok'])
        self.assertEqual(self.bridge.calls, 0)
        answer = next(c[2]['answer'] for c in self.api.calls if c[1].endswith('/result'))
        self.assertEqual(answer['error_code'], 'codex_ask_disabled')
        self.assertEqual(answer['engine'], 'local_policy')

    def test_ready_result_retry_never_calls_codex_twice(self):
        self.update(allow_codex_ask=True)
        self.api.has_request = True
        self.api.request['kind'] = 'ask'
        self.api.fail_result = 1
        with self.assertRaises(m.APIError):
            self.agent.once()
        self.assertEqual(self.bridge.calls, 1)
        results = [c[2] for c in self.api.calls if c[1].endswith('/result')]
        self.agent.once()
        results += [c[2] for c in self.api.calls if c[1].endswith('/result')][1:]
        self.assertEqual(self.bridge.calls, 1)
        self.assertEqual(results[0], results[1])

    def test_expired_result_can_be_reclaimed_without_reexecution(self):
        self.update(allow_codex_ask=True)
        self.api.has_request = True
        self.api.request['kind'] = 'ask'
        self.api.result_conflict = 1
        self.agent.once()
        old = [c[2] for c in self.api.calls if c[1].endswith('/result')][0]
        self.api.request['lease_token'] = str(uuid.uuid4())
        self.agent.once()
        new = [c[2] for c in self.api.calls if c[1].endswith('/result')][1]
        self.assertEqual(self.bridge.calls, 1)
        self.assertNotEqual(old['lease_token'], new['lease_token'])
        self.assertEqual(old['observed_at'], new['observed_at'])
        self.assertEqual(old['answer'], new['answer'])

    def test_interrupted_execution_is_not_blindly_repeated(self):
        self.update(allow_codex_ask=True)
        req = self.api.request
        req['kind'] = 'ask'
        self.api.has_request = True
        fingerprint = m.digest(m.encoded({key: req[key] for key in ['kind', 'session', 'question']}))
        self.agent.db.execute('insert into jobs values(?,?,?,?,?)', (req['id'], fingerprint, 'executing', None, None))
        self.agent.db.commit()
        self.agent.once()
        self.assertEqual(self.bridge.calls, 0)
        result = [c[2] for c in self.api.calls if c[1].endswith('/result')][0]
        self.assertEqual(result['answer']['error_code'], 'execution_interrupted_unknown_outcome')

    def test_short_lease_does_not_run_model(self):
        self.update(allow_codex_ask=True)
        self.api.has_request = True
        self.api.request['kind'] = 'ask'
        self.api.request['lease_until'] = m.now()
        self.agent.once()
        self.assertEqual(self.bridge.calls, 0)
        result = [c[2] for c in self.api.calls if c[1].endswith('/result')][0]
        self.assertEqual(result['answer']['error_code'], 'lease_too_short')

    def test_token_file_private_and_not_shell(self):
        token_file = self.root / 'device.env'
        token_file.write_text(m.TOKEN_ENV + '=' + 'x' * 40 + '\n')
        token_file.chmod(0o644)
        config = dict(self.config, token_env_file=str(token_file))
        client = m.HTTPSClient(config, environ={})
        with self.assertRaises(ValueError):
            client.token()
        token_file.chmod(0o600)
        self.assertEqual(client.token(), 'x' * 40)
        token_file.write_text(m.TOKEN_ENV + '=$(touch /tmp/unwanted)\n')
        with self.assertRaises(ValueError):
            client.token()

    def test_launch_configuration_does_not_install_recursively_or_store_token(self):
        cfg = m.launch_config(self.state, 60, self.state / 'logs')
        self.assertEqual(cfg['ProgramArguments'][-1], 'once')
        self.assertNotIn('install-job', cfg['ProgramArguments'])
        self.assertNotIn('EnvironmentVariables', cfg)
        with self.assertRaises(ValueError):
            m.launch_config(self.state, 1, self.state)


class HTTPSClientTests(unittest.TestCase):
    def test_authentication_is_in_header_and_redirect_is_refused(self):
        config = {'api_url': 'https://bridge.example.workers.dev', 'device_id': 'mac-test'}
        opener = unittest.mock.Mock()
        opener.open.side_effect = urllib.error.HTTPError('https://bridge.example.workers.dev', 302, 'redirect', {}, None)
        client = m.HTTPSClient(config, environ={m.TOKEN_ENV: 'x' * 40}, opener=opener)
        with self.assertRaises(m.APIError) as caught:
            client.call('POST', '/v1/devices/mac-test/claim', {'lease_seconds': 600})
        self.assertEqual(caught.exception.status, 302)
        request = opener.open.call_args.args[0]
        self.assertEqual(request.get_header('Authorization'), 'Bearer ' + 'x' * 40)
        self.assertNotIn('x' * 40, request.full_url)
        self.assertEqual(opener.open.call_args.kwargs['timeout'], 30)
        self.assertIsNone(m.NoRedirect().redirect_request(None, None, 302, '', {}, 'https://other.example'))

    def test_unauthorized_response_is_controlled(self):
        opener = unittest.mock.Mock()
        opener.open.side_effect = urllib.error.HTTPError('https://bridge.example', 401, 'wrong', {}, None)
        client = m.HTTPSClient({'api_url': 'https://bridge.example', 'device_id': 'mac-test'}, environ={m.TOKEN_ENV: 'x' * 40}, opener=opener)
        with self.assertRaises(m.APIError) as caught:
            client.call('POST', '/v1/devices/mac-test/claim', {})
        self.assertNotIn('x' * 40, str(caught.exception))

    def test_client_refuses_route_for_another_device(self):
        opener = unittest.mock.Mock()
        client = m.HTTPSClient({'api_url': 'https://bridge.example', 'device_id': 'mac-test'}, environ={m.TOKEN_ENV: 'x' * 40}, opener=opener)
        with self.assertRaises(ValueError):
            client.call('POST', '/v1/devices/another/claim', {})
        opener.open.assert_not_called()


if __name__ == '__main__':
    unittest.main()
