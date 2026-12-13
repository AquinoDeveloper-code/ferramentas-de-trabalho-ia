import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import subprocess

spec = importlib.util.spec_from_file_location('bridge', Path(__file__).with_name('bridge.py'))
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)


class BridgeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.workspace = self.root / 'repo'
        self.workspace.mkdir()
        self.agent = b.Bridge(self.root / 'private')
        self.agent.init(self.workspace, self.workspace)

    def tearDown(self):
        self.agent.db.close()
        self.temp.cleanup()

    def req(self, **changes):
        data = dict(action='ask', session='obsidian', question='Onde está o cofre?',
                    engine='facts', request_id='one')
        data.update(changes)
        return data

    def test_retry_is_idempotent_and_conflicting_id_rejected(self):
        first = self.agent.request(self.req())
        self.assertEqual(first, self.agent.request(self.req()))
        self.assertEqual(len(self.agent.history('obsidian')), 2)
        markdown = (self.root / 'private/conversas/obsidian.md').read_text()
        self.assertEqual(markdown.count('## user'), 1)
        self.assertIn('Onde está o cofre?', markdown)
        with self.assertRaises(ValueError):
            self.agent.request(self.req(question='outro texto'))

    def test_failure_does_not_create_success_history(self):
        with patch.object(self.agent, 'answer', side_effect=RuntimeError('failed')):
            with self.assertRaises(RuntimeError):
                self.agent.request(self.req())
        self.assertEqual(self.agent.history('obsidian'), [])
        self.assertEqual(self.agent.db.execute('select count(*) from receipts').fetchone()[0], 0)

    def test_sessions_persist_and_pin_is_explicit(self):
        self.agent.request(self.req())
        self.agent.request(dict(action='pin', session='obsidian', pinned=False))
        other = b.Bridge(self.root / 'private')
        try:
            self.assertEqual(len(other.history('obsidian')), 2)
            self.assertEqual(other.request(dict(action='sessions'))[0]['pinned'], 0)
            self.assertEqual(other.history('mac'), [])
        finally:
            other.db.close()

    def test_facts_only_reports_configured_vault(self):
        with patch.object(b.Path, 'home', return_value=self.root / 'fake-home'):
            facts = self.agent.facts()
        self.assertFalse(facts['obsidian_config_available'])
        self.assertTrue(facts['configured_vault']['exists'])
        self.assertFalse(facts['configured_vault']['obsidian_directory'])
        self.assertIsNone(facts['audit_receipt'])

    def test_codex_read_only_and_history_are_passed_without_shell(self):
        self.agent.request(self.req())
        real_facts = self.agent.facts()
        with patch.object(self.agent, 'facts', return_value=real_facts), \
             patch.object(b.shutil, 'which', return_value='/fake/codex'), \
             patch.object(b.subprocess, 'run', return_value=subprocess.CompletedProcess([], 0, 'Resposta real', '')) as run:
            self.agent.request(self.req(request_id='two', engine='codex', question='Confirme $(touch /tmp/no)'))
        args, kwargs = run.call_args
        self.assertIn('read-only', args[0])
        self.assertEqual(args[0][1:3], ['-a', 'never'])
        self.assertIn('--ignore-user-config', args[0])
        self.assertNotIn('shell', kwargs)
        self.assertIn('Onde está o cofre?', kwargs['input'])
        self.assertIn('$(touch /tmp/no)', kwargs['input'])
        self.assertNotIn('$(touch /tmp/no)', ' '.join(args[0]))

    def test_ssh_quote_and_stdin_transport(self):
        a = type('Args', (), dict(host='lucas@mac.local', remote_script='/repo with space/bridge.py',
                                 remote_state='/private path', state=None))()
        with patch.object(b.subprocess, 'run', return_value=subprocess.CompletedProcess([], 0, '{"ok":true}', '')) as run:
            result = b.send(a, self.req(question='`unsafe` $(x)'))
        args, kwargs = run.call_args
        self.assertTrue(result['ok'])
        self.assertIn("'/repo with space/bridge.py'", args[0][-1])
        self.assertNotIn('unsafe', args[0][-1])
        self.assertEqual(json.loads(kwargs['input'])['question'], '`unsafe` $(x)')
        a.host = '-oProxyCommand=evil'
        with self.assertRaises(ValueError):
            b.send(a, self.req())

    def test_bad_session_and_private_state_in_repo_rejected(self):
        with self.assertRaises(ValueError):
            self.agent.history('../secrets')
        with self.assertRaises(ValueError):
            self.agent.init(self.root)

    def test_rejected_init_creates_no_private_files(self):
        state = self.workspace / 'state'
        agent = b.Bridge(state)
        with self.assertRaises(ValueError):
            agent.init(self.workspace)
        self.assertFalse(state.exists())
        vault = self.root / 'vault'
        vault.mkdir()
        state = vault / 'state'
        with self.assertRaises(ValueError):
            b.Bridge(state).init(self.workspace, vault)
        self.assertFalse(state.exists())
        (self.workspace / '.git').mkdir()
        (self.workspace / '.git/HEAD').write_text('ref: refs/heads/main')
        with self.assertRaises(ValueError):
            b.Bridge(self.workspace / 'state').request(dict(action='sessions'))
        self.assertFalse((self.workspace / 'state').exists())

    def test_malformed_requests_are_rejected(self):
        for req in [[], None, {'action': 'ask', 'session': None},
                    {'action': 'pin', 'pinned': None},
                    self.req(question=None), self.req(question=3)]:
            with self.assertRaises(ValueError):
                self.agent.request(req)


if __name__ == '__main__':
    unittest.main()
