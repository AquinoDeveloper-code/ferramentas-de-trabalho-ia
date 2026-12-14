import importlib.util
from pathlib import Path
import unittest
from unittest.mock import patch
import uuid

spec = importlib.util.spec_from_file_location('operator_client', Path(__file__).with_name('operator.py'))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class Tests(unittest.TestCase):
    def test_transport_rejects_insecure_and_credentials(self):
        for url in ['http://api.example.com', 'https://user:password@api.example.com',
                    'https://api.example.com/?token=value']:
            with self.assertRaises(ValueError):
                m.Client(url, 'mac', 'test-token')
        m.Client('http://127.0.0.1:3333', 'mac', 'test-token', True)

    def test_request_id_preserved_and_no_remote_command(self):
        client = m.Client('https://api.example.com', 'mac', 'test-token')
        identity = str(uuid.uuid4())
        with patch.object(client, 'call', return_value={'request': {'id': identity}}) as call:
            client.ask('$(touch /tmp/no)', request_id=identity)
        self.assertEqual(call.call_args.args[2]['id'], identity)
        self.assertEqual(call.call_args.args[2]['kind'], 'facts')
        self.assertEqual(call.call_args.args[2]['question'], '$(touch /tmp/no)')

    def test_wait_does_not_enqueue_again(self):
        client = m.Client('https://api.example.com', 'mac', 'test-token')
        with patch.object(client, 'result', return_value={'request': {'status': 'pending'}}) as get:
            self.assertEqual(client.wait(str(uuid.uuid4()), 0)['request']['status'], 'pending')
        self.assertEqual(get.call_count, 1)

    def test_lost_enqueue_receipt_preserves_request_identity(self):
        client = m.Client('https://api.example.com', 'mac', 'test-token')
        identity = str(uuid.uuid4())
        with patch.object(client, 'call', side_effect=RuntimeError('network unavailable')):
            with self.assertRaisesRegex(RuntimeError, identity):
                client.ask('Pergunta privada', request_id=identity)
        with self.assertRaises(ValueError):
            client.ask('x' * 8001)

    def test_redirect_never_forwards_authorization(self):
        self.assertIsNone(m.NoRedirect().redirect_request(None, None, 302, '', {}, 'https://other.example'))


if __name__ == '__main__':
    unittest.main()
