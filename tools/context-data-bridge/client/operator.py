#!/usr/bin/env python3
"""Operator CLI: read context or enqueue questions through the HTTPS bridge."""
import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class Client:
    def __init__(self, url, device, token, allow_local_http=False):
        p = urllib.parse.urlsplit(url)
        local = allow_local_http and p.scheme == 'http' and p.hostname in ('127.0.0.1', 'localhost')
        if (p.scheme != 'https' and not local) or not p.hostname or p.username or p.password or p.query or p.fragment or p.path not in ('', '/'):
            raise ValueError('Use URL HTTPS sem credenciais, query ou fragmento.')
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]{0,63}', device):
            raise ValueError('device_id inválido.')
        if not token or '\n' in token or '\r' in token:
            raise ValueError('Defina CONTEXT_OPERATOR_TOKEN em ambiente privado.')
        self.base = url.rstrip('/') + '/v1/devices/' + device
        self.token = token
        self.opener = urllib.request.build_opener(NoRedirect())

    def call(self, method, suffix, data=None):
        body = None if data is None else json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()
        request = urllib.request.Request(self.base + suffix, data=body, method=method,
                                         headers={'Authorization': 'Bearer ' + self.token,
                                                  'Content-Type': 'application/json'})
        try:
            with self.opener.open(request, timeout=20) as response:
                raw = response.read(1024 * 1024 + 1)
                if len(raw) > 1024 * 1024:
                    raise ValueError('Resposta excedeu1MiB.')
                return json.loads(raw)
        except urllib.error.HTTPError as exc:
            raise RuntimeError('API recusou consulta: HTTP ' + str(exc.code)) from None
        except urllib.error.URLError:
            raise RuntimeError('Não foi possível conectar à API; nenhuma resposta local confirmada.') from None

    def context(self):
        return self.call('GET', '/context')

    def result(self, request_id):
        return self.call('GET', '/requests/' + str(uuid.UUID(request_id)))

    def ask(self, question, session='obsidian', kind='facts', request_id=None):
        if not question.strip() or len(question) > 8000:
            raise ValueError('Pergunta vazia ou grande demais.')
        if not re.fullmatch(r'[A-Za-z0-9_-]{1,64}', session) or kind not in ('facts', 'ask'):
            raise ValueError('Sessão ou tipo inválido.')
        identity = str(uuid.UUID(request_id)) if request_id else str(uuid.uuid4())
        try:
            response = self.call('POST', '/requests', {'id': identity, 'kind': kind,
                                                      'session': session, 'question': question})
            if response.get('request', {}).get('id') != identity:
                raise RuntimeError('Recibo sem identificador correspondente.')
            return response
        except (RuntimeError, ValueError) as exc:
            raise RuntimeError(str(exc) + '; request_id=' + identity +
                               '. Consulte result ou repita com o mesmoID; não gere outra consulta.') from None

    def wait(self, request_id, seconds, interval=2):
        if not 0 <= seconds <= 300:
            raise ValueError('Espera deve ser de0a300segundos.')
        deadline = time.monotonic() + seconds
        while True:
            response = self.result(request_id)
            if response.get('request', {}).get('status') == 'answered' or time.monotonic() >= deadline:
                return response
            time.sleep(min(interval, max(0, deadline - time.monotonic())))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default=os.environ.get('CONTEXT_BRIDGE_URL'))
    parser.add_argument('--device', default=os.environ.get('CONTEXT_DEVICE_ID', 'mac-consultoria'))
    parser.add_argument('--allow-local-http', action='store_true', help='Somente testes emlocalhost.')
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('context')
    ask = sub.add_parser('ask')
    ask.add_argument('question'); ask.add_argument('--kind', choices=['facts', 'ask'], default='facts')
    ask.add_argument('--session', default='obsidian'); ask.add_argument('--request-id')
    ask.add_argument('--wait', type=int, default=0)
    result = sub.add_parser('result'); result.add_argument('request_id'); result.add_argument('--wait', type=int, default=0)
    args = parser.parse_args()
    if hasattr(args, 'wait') and not 0 <= args.wait <= 300:
        parser.error('--wait deve ser de0a300segundos.')
    if not args.url:
        parser.error('Configure --url ou CONTEXT_BRIDGE_URL.')
    client = Client(args.url, args.device, os.environ.get('CONTEXT_OPERATOR_TOKEN', ''), args.allow_local_http)
    if args.command == 'context':
        answer = client.context()
    elif args.command == 'result':
        answer = client.wait(args.request_id, args.wait)
    else:
        identity = str(uuid.UUID(args.request_id)) if args.request_id else str(uuid.uuid4())
        print('request_id=' + identity, file=sys.stderr, flush=True)
        answer = client.ask(args.question, args.session, args.kind, identity)
        if args.wait:
            identity = answer.get('request', {}).get('id') or answer.get('id')
            if not identity:
                raise RuntimeError('Recibo sem identificador; não reenviar com novoID.')
            answer = client.wait(identity, args.wait)
    print(json.dumps(answer, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, RuntimeError) as exc:
        print('Erro: ' + str(exc), file=sys.stderr)
        sys.exit(1)
