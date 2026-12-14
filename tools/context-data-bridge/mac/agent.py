#!/usr/bin/env python3
"""Outbound HTTPS context and verification agent. No inbound server or remote shell."""
import argparse
import datetime as dt
import fcntl
import hashlib
import importlib.util
import json
import os
from pathlib import Path, PurePosixPath
import platform
import plistlib
import re
import sqlite3
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

MAX_PAYLOAD = 256 * 1024
MAX_ANSWER = 64 * 1024
MAX_FILES = 20
LEASE_SECONDS = 600
ROOT = Path(__file__).resolve().parents[3]
TOKEN_ENV = 'CONTEXT_BRIDGE_DEVICE_TOKEN'
SECRET = re.compile(r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-[A-Za-z0-9_-]{30,}|eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,})\b')
ASSIGNMENT = re.compile(r'["\']?(?:password|api[_-]?key|service[_-]?role|access[_-]?token)["\']?\s*[:=]\s*["\'][^"\'\n]{8,}["\']', re.I)


def now():
    return dt.datetime.now(dt.timezone.utc).isoformat()


def encoded(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode('utf-8')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def no_links(path):
    for part in [path, *path.parents]:
        if part.is_symlink():
            raise ValueError('Symlink não permitido neste caminho.')


def outside(path, roots):
    for root in roots:
        if root and (path == root or root in path.parents):
            raise ValueError('Estado/credencial privada precisa ficar fora do repo e do cofre.')


def private_file(path, content):
    no_links(path.absolute())
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    temporary = path.with_name('.' + path.name + '-' + str(uuid.uuid4()))
    with open(temporary, 'x', encoding='utf-8', opener=lambda p, flags: os.open(p, flags, 0o600)) as out:
        out.write(content)
    os.replace(temporary, path)


def safe_content(text):
    if SECRET.search(text) or ASSIGNMENT.search(text):
        raise ValueError('Padrão de credencial detectado; conteúdo não enviado.')


def default_state():
    if platform.system() == 'Darwin':
        return Path.home() / 'Library/Application Support/FerramentasIA/context-data-bridge'
    return Path.home() / '.local/state/ferramentas-ia/context-data-bridge'


def validate_config(config, state):
    if not isinstance(config, dict):
        raise ValueError('Configuração deve ser objeto.')
    u = urllib.parse.urlparse(config.get('api_url', ''))
    if u.scheme != 'https' or not u.hostname or u.username or u.password or u.port not in (None, 443) or u.query or u.fragment or u.path not in ('', '/'):
        raise ValueError('api_url precisa ser origem HTTPS, sem credenciais, query ou caminho.')
    host = u.hostname.lower()
    config['api_url'] = 'https://' + ('[' + host + ']' if ':' in host else host)
    if not isinstance(config.get('device_id'), str) or not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]{0,63}', config['device_id']):
        raise ValueError('device_id inválido.')
    roots = []
    for key in ['workspace', 'vault']:
        if config.get(key):
            path = Path(config[key]).expanduser().resolve(strict=True)
            if not path.is_dir():
                raise ValueError('Raiz configurada deve ser diretório existente.')
            config[key] = str(path)
            roots.append(path)
    if not config.get('workspace'):
        raise ValueError('workspace obrigatório.')
    outside(state, roots)
    for parent in [state, *state.parents]:
        git = parent / '.git'
        if git.is_file() or (git / 'HEAD').exists() or (parent / '.obsidian').is_dir():
            raise ValueError('Estado privado não pode ficar em repo/cofre.')
    files = config.get('files', [])
    if not isinstance(files, list) or len(files) > MAX_FILES:
        raise ValueError('Allowlist deve ter até20 arquivos.')
    if not isinstance(config.get('allow_codex_ask', False), bool):
        raise ValueError('allow_codex_ask deve ser booleano.')
    interval = config.get('interval_seconds', 60)
    if not isinstance(interval, int) or isinstance(interval, bool) or interval < 30:
        raise ValueError('Intervalo mínimo30segundos.')
    env_name = config.get('token_env', TOKEN_ENV)
    if not isinstance(env_name, str) or not re.fullmatch(r'[A-Z][A-Z0-9_]{2,63}', env_name):
        raise ValueError('Nome de variável do token inválido.')
    if config.get('token_env_file'):
        path = Path(config['token_env_file']).expanduser().absolute()
        no_links(path)
        outside(path.resolve(), roots)
    return config


class APIError(RuntimeError):
    def __init__(self, status, code='http_error'):
        self.status = status
        self.code = code
        super().__init__(f'API falhou: HTTP{status} ({code}); conteúdo privado omitido.')


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class HTTPSClient:
    def __init__(self, config, environ=None, opener=None):
        self.config = config
        self.environ = os.environ if environ is None else environ
        self.opener = opener or urllib.request.build_opener(NoRedirect())

    def token(self):
        name = self.config.get('token_env', TOKEN_ENV)
        token = self.environ.get(name)
        if not token and self.config.get('token_env_file'):
            path = Path(self.config['token_env_file']).expanduser().absolute()
            no_links(path)
            if path.stat().st_mode & 0o077:
                raise ValueError('Arquivo do token deve ter modo0600.')
            for line in path.read_text().splitlines():
                if not line.strip() or line.lstrip().startswith('#'):
                    continue
                key, separator, value = line.partition('=')
                if separator and key.strip() == name:
                    token = value.strip().strip('"').strip("'")
        if not token or not re.fullmatch(r'[A-Za-z0-9_-]{32,512}', token):
            raise ValueError('Token do dispositivo ausente ou formato inválido.')
        return token

    def call(self, method, path, body=None):
        prefix = '/v1/devices/' + self.config['device_id'] + '/'
        if not path.startswith(prefix) or '..' in path or any(c in path for c in '?%#'):
            raise ValueError('Rota local inválida.')
        data = encoded(body) if body is not None else None
        if data and len(data) > MAX_PAYLOAD:
            raise ValueError('Payload excede256KiB.')
        request = urllib.request.Request(self.config['api_url'].rstrip('/') + path, data=data,
                                        method=method, headers={'Authorization': 'Bearer ' + self.token(),
                                        'Content-Type': 'application/json', 'Accept': 'application/json'})
        try:
            with self.opener.open(request, timeout=30) as response:
                raw = response.read(MAX_PAYLOAD + 1)
                if len(raw) > MAX_PAYLOAD:
                    raise APIError(502, 'response_too_large')
                result = json.loads(raw)
                if not isinstance(result, dict):
                    raise APIError(502, 'response_not_object')
                return result
        except urllib.error.HTTPError as exc:
            # Never forward response bodies or bearer values into logs.
            raise APIError(exc.code, 'redirect_refused' if 300 <= exc.code < 400 else 'http_error') from None
        except (urllib.error.URLError, TimeoutError) as exc:
            raise APIError(0, 'network_unavailable') from None


class Agent:
    def __init__(self, state, client_factory=HTTPSClient, bridge_factory=None):
        original = Path(state).expanduser().absolute()
        no_links(original)
        self.state = original.resolve()
        self.config_path = self.state / 'config.json'
        self.client_factory = client_factory
        self.bridge_factory = bridge_factory
        self._db = None

    def config(self):
        no_links(self.config_path)
        config = validate_config(json.loads(self.config_path.read_text()), self.state)
        self.check_binding(config)
        return config

    def check_binding(self, config, create=False):
        path = self.state / 'installation.json'
        no_links(path)
        wanted = {key: config[key] for key in ['api_url', 'device_id']}
        if path.exists():
            if json.loads(path.read_text()) != wanted:
                raise ValueError('Estado pertence a outra origem/dispositivo; use novo diretório privado.')
        elif not create:
            raise ValueError('Instalação sem vínculo de origem; execute init em novo estado privado.')
        else:
            if any((self.state / name).exists() for name in ['config.json', 'agent.sqlite3', 'receipts.json']):
                raise ValueError('Estado legado sem vínculo; preserve e use novo diretório privado.')
            private_file(path, json.dumps(wanted, ensure_ascii=False, indent=2) + '\n')

    def prepare(self, config):
        validate_config(config, self.state)
        self.state.mkdir(parents=True, exist_ok=True, mode=0o700)
        os.chmod(self.state, 0o700)
        for name in ['agent.sqlite3', 'agent.lock', 'receipts.json', 'receipts.md']:
            no_links(self.state / name)

    def init(self, config):
        config = validate_config(dict(config), self.state)
        self.prepare(config)
        self.check_binding(config, create=True)
        private_file(self.config_path, json.dumps(config, ensure_ascii=False, indent=2) + '\n')
        return {'configured': True, 'file_allowlist_count': len(config.get('files', [])),
                'allow_codex_ask': config.get('allow_codex_ask', False), 'mac_installed': False}

    @property
    def db(self):
        if self._db is None:
            self.prepare(self.config())
            self._db = sqlite3.connect(self.state / 'agent.sqlite3', timeout=15)
            self._db.row_factory = sqlite3.Row
            self._db.executescript('''
            CREATE TABLE IF NOT EXISTS outbox(id TEXT PRIMARY KEY, kind TEXT, path TEXT, body TEXT, policy TEXT);
            CREATE TABLE IF NOT EXISTS dead_letters(id TEXT PRIMARY KEY, kind TEXT, path TEXT,
              body TEXT, reason TEXT, quarantined_at TEXT);
            CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, fingerprint TEXT, state TEXT,
              answer TEXT, observed_at TEXT);
            CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, at TEXT, kind TEXT, detail TEXT);
            ''')
            if 'policy' not in {row[1] for row in self._db.execute('PRAGMA table_info(outbox)')}:
                self._db.execute('ALTER TABLE outbox ADD COLUMN policy TEXT')
                self._db.commit()
            os.chmod(self.state / 'agent.sqlite3', 0o600)
        return self._db

    def event(self, kind, **detail):
        self.db.execute('INSERT INTO events(at,kind,detail) VALUES(?,?,?)',
                        (now(), kind, json.dumps(detail, ensure_ascii=False)))
        self.db.commit()
        rows = [dict(r) for r in self.db.execute('SELECT at,kind,detail FROM events ORDER BY id')]
        private_file(self.state / 'receipts.json', json.dumps(rows, ensure_ascii=False, indent=2) + '\n')
        md = '# Recibos locais do canal de contexto\n\nMetadados; não comprovam aplicativo aberto ou estado atual sem nova observação.\n'
        for row in rows:
            md += '\n- ' + row['at'] + ' ' + row['kind'] + ': ' + row['detail'] + '\n'
        private_file(self.state / 'receipts.md', md)

    def bridge(self, config):
        if self.bridge_factory:
            return self.bridge_factory(config)
        path = ROOT / 'tools/mac-agent-bridge/bridge.py'
        spec = importlib.util.spec_from_file_location('local_mac_bridge', path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        bridge = module.Bridge(self.state / 'chat')
        bridge.init(config['workspace'], config.get('vault'))
        # Do not put inventory of unrelated vaults/absolute paths into remote prompts.
        original_facts = bridge.facts
        bridge.facts = lambda: self.minimize_facts(original_facts())
        return bridge

    @staticmethod
    def minimize_facts(facts):
        result = {key: facts.get(key) for key in ['observed_at', 'system', 'codex_available', 'git']}
        if isinstance(facts.get('configured_vault'), dict):
            result['configured_vault'] = {k: facts['configured_vault'].get(k)
                                           for k in ['exists', 'obsidian_directory']}
        receipt = facts.get('audit_receipt')
        if isinstance(receipt, dict):
            result['audit_receipt'] = {k: receipt.get(k) for k in ['synced_at', 'source_git', 'file_count']}
            result['audit_receipt']['historical_only_not_revalidated'] = True
        result['limits'] = 'Observação local; recibo histórico não comprova app aberto ou arquivos atuais.'
        return result

    def snapshot(self, config, bridge):
        files = []
        names = set()
        for item in config.get('files', []):
            if not isinstance(item, dict) or set(item) != {'root', 'path'} or item['root'] not in ('workspace', 'vault'):
                raise ValueError('Entrada da allowlist inválida.')
            rel = item['path']
            if not isinstance(rel, str) or any(c in rel for c in '\\:%') or any(ord(c) < 32 or ord(c) == 127 for c in rel):
                raise ValueError('Caminho relativo inválido.')
            if any(part in ('', '.', '..') for part in rel.split('/')):
                raise ValueError('Segmento de caminho vazio ou relativo não permitido.')
            parsed = PurePosixPath(rel)
            if parsed.is_absolute() or '..' in parsed.parts or not parsed.parts or any(p.startswith('.') for p in parsed.parts):
                raise ValueError('Caminho oculto, absoluto ou traversal não permitido.')
            if parsed.suffix.lower() not in ('.md', '.json'):
                raise ValueError('Somente Markdown/JSON explícitos podem ser enviados.')
            if not config.get(item['root']):
                raise ValueError('Raiz da allowlist não configurada.')
            root = Path(config[item['root']])
            path = root.joinpath(*parsed.parts)
            no_links(path.absolute())
            if path.resolve().parent != root and root not in path.resolve().parents:
                raise ValueError('Arquivo fora da raiz.')
            if not path.is_file() or path.stat().st_size > MAX_PAYLOAD:
                raise ValueError('Arquivo ausente, não regular ou grande demais.')
            content = path.read_bytes().decode('utf-8')
            safe_content(content)
            name = item['root'] + '/' + str(parsed)
            if name in names:
                raise ValueError('Arquivo repetido na allowlist.')
            names.add(name)
            files.append({'path': name, 'sha256': digest(content.encode('utf-8')), 'content': content})
        files.sort(key=lambda value: value['path'])
        manifest = [{'path': f['path'], 'sha256': f['sha256']} for f in files]
        facts = self.minimize_facts(bridge.facts())
        snapshot = {'snapshot_id': str(uuid.uuid4()), 'observed_at': now(), 'files': files,
                    'manifest_sha256': digest(encoded(manifest)), 'facts': facts}
        payload = encoded(snapshot)
        if len(payload) > MAX_PAYLOAD:
            raise ValueError('Contexto completo excede256KiB.')
        safe_content(payload.decode('utf-8'))
        return snapshot

    def queue(self, ident, kind, path, body):
        policy = self.policy_hash() if kind == 'context' else None
        self.db.execute('INSERT INTO outbox VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET path=excluded.path,body=excluded.body,policy=excluded.policy',
                        (ident, kind, path, encoded(body).decode('utf-8'), policy))
        self.db.commit()

    def policy_hash(self):
        config = self.config()
        return digest(encoded({key: config.get(key) for key in ['workspace', 'vault', 'files']}))

    def quarantine(self, row, reason):
        self.db.execute('INSERT OR REPLACE INTO dead_letters VALUES(?,?,?,?,?,?)',
                        (row['id'], row['kind'], row['path'], row['body'], reason, now()))
        self.db.execute('DELETE FROM outbox WHERE id=?', (row['id'],))
        self.db.commit()
        self.event('delivery_quarantined', item_id=row['id'], item_kind=row['kind'], reason=reason)

    @staticmethod
    def valid_receipt(kind, ident, body, receipt):
        if not isinstance(receipt, dict):
            return False
        stamp = receipt.get('received_at' if kind == 'context' else 'answered_at')
        try:
            parsed = dt.datetime.fromisoformat(stamp.replace('Z', '+00:00'))
            if parsed.tzinfo is None:
                return False
        except (ValueError, AttributeError):
            return False
        if kind == 'context':
            return receipt.get('stored') is True and receipt.get('snapshot_id') == ident and receipt.get('manifest_sha256') == body['manifest_sha256']
        return receipt.get('accepted') is True and receipt.get('id') == ident

    def flush(self, client):
        delivered = set()
        for row in list(self.db.execute('SELECT * FROM outbox ORDER BY rowid')):
            body = json.loads(row['body'])
            if row['kind'] == 'context' and row['policy'] != self.policy_hash():
                self.quarantine(row, 'allowlist_or_root_changed')
                continue
            try:
                receipt = client.call('PUT' if row['kind'] == 'context' else 'POST', row['path'], body)
            except APIError as exc:
                if row['kind'] == 'result' and exc.status == 409:
                    self.db.execute('DELETE FROM outbox WHERE id=?', (row['id'],))
                    self.db.commit()
                    self.event('result_lease_conflict', request_id=row['id'])
                    continue
                if row['kind'] == 'context' and exc.status in (400, 409, 413, 415, 422):
                    self.quarantine(row, 'context_http_' + str(exc.status))
                    continue
                self.event('delivery_failed', item_id=row['id'], status=exc.status, code=exc.code)
                raise
            if not self.valid_receipt(row['kind'], row['id'], body, receipt):
                self.event('delivery_failed', item_id=row['id'], code='invalid_receipt')
                raise APIError(502, 'invalid_receipt')
            self.db.execute('DELETE FROM outbox WHERE id=?', (row['id'],))
            self.db.commit()
            delivered.add(row['id'])
            keep = ['stored', 'replayed', 'snapshot_id', 'manifest_sha256', 'received_at',
                    'answered_at', 'request_id', 'id', 'state']
            filtered = {key: receipt[key] for key in keep if key in receipt and
                        isinstance(receipt[key], (str, bool, int)) and len(str(receipt[key])) < 200}
            self.event('context_delivered' if row['kind'] == 'context' else 'result_delivered',
                       item_id=row['id'], receipt=filtered)
        return delivered

    def answer(self, request, config, bridge):
        ident = request.get('id')
        if not isinstance(ident, str):
            raise ValueError('ID de pedido inválido.')
        uuid.UUID(ident)
        kind, session = request.get('kind'), request.get('session')
        if kind not in ('facts', 'ask') or not isinstance(session, str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,64}', session):
            raise ValueError('Tipo/sessão inválidos.')
        question = request.get('question', '')
        if not isinstance(question, str) or len(question) > 20000:
            raise ValueError('Pergunta inválida.')
        fingerprint = digest(encoded({'kind': kind, 'session': session, 'question': question}))
        old = self.db.execute('SELECT * FROM jobs WHERE id=?', (ident,)).fetchone()
        if old and old['fingerprint'] != fingerprint:
            return {'ok': False, 'engine': 'local_policy', 'error_code': 'request_id_conflict'}, now()
        if old and old['answer']:
            return json.loads(old['answer']), old['observed_at']
        self.db.execute('INSERT OR IGNORE INTO jobs VALUES(?,?,?,?,?)', (ident, fingerprint, 'claimed', None, None))
        self.db.commit()
        if old and old['state'] == 'executing':
            answer = {'ok': False, 'engine': 'local_policy', 'error_code': 'execution_interrupted_unknown_outcome'}
        else:
            expiry = dt.datetime.fromisoformat(request['lease_until'].replace('Z', '+00:00'))
            if expiry.tzinfo is None or (expiry - dt.datetime.now(dt.timezone.utc)).total_seconds() < (240 if kind == 'ask' else 45):
                answer = {'ok': False, 'engine': 'local_policy', 'error_code': 'lease_too_short'}
            else:
                self.db.execute('UPDATE jobs SET state=? WHERE id=?', ('executing', ident))
                self.db.commit()
                facts = self.minimize_facts(bridge.facts())
                try:
                    if kind == 'facts':
                        answer = {'ok': True, 'engine': 'local_facts', 'facts': facts}
                    elif not config.get('allow_codex_ask', False):
                        answer = {'ok': False, 'engine': 'local_policy', 'error_code': 'codex_ask_disabled',
                                  'text': 'Perguntas ao Codex remoto exigem opt-in local; inventário disponível.', 'facts': facts}
                    else:
                        result = bridge.request({'action': 'ask', 'session': session, 'question': question,
                                                 'engine': 'codex', 'request_id': 'cloud_' + ident})
                        answer = {'ok': True, 'engine': 'codex_read_only', 'text': result['answer']}
                    safe_content(encoded(answer).decode('utf-8'))
                    if len(encoded(answer)) > MAX_ANSWER:
                        answer = {'ok': False, 'engine': 'local_policy', 'error_code': 'answer_too_large'}
                except (ValueError, RuntimeError, OSError, subprocess.TimeoutExpired):
                    answer = {'ok': False, 'engine': 'local_policy', 'error_code': 'agent_failed_or_sensitive_answer'}
        observed = now()
        self.db.execute('UPDATE jobs SET state=?,answer=?,observed_at=? WHERE id=?',
                        ('answered', encoded(answer).decode('utf-8'), observed, ident))
        self.db.commit()
        return answer, observed

    def once(self):
        config = self.config()
        self.prepare(config)
        with (self.state / 'agent.lock').open('a') as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                return {'skipped': 'local_agent_busy'}
            client = self.client_factory(config)
            self.flush(client)
            bridge = self.bridge(config)
            snapshot = self.snapshot(config, bridge)
            route = '/v1/devices/' + config['device_id']
            self.queue(snapshot['snapshot_id'], 'context', route + '/context', snapshot)
            if snapshot['snapshot_id'] not in self.flush(client):
                return {'synced': False, 'claimed': False, 'context_rejected': True}
            claim = client.call('POST', route + '/claim', {'lease_seconds': LEASE_SECONDS})
            if not claim.get('claimed'):
                self.event('poll_completed', claimed=False)
                return {'synced': True, 'claimed': False}
            request = claim['request']
            if not isinstance(request, dict) or not isinstance(request.get('lease_token'), str) or not 1 <= len(request['lease_token']) <= 512:
                raise ValueError('Token de lease ausente ou inválido.')
            answer, observed = self.answer(request, config, bridge)
            self.queue(request['id'], 'result', route + '/requests/' + request['id'] + '/result',
                       {'lease_token': request['lease_token'], 'answer': answer, 'observed_at': observed})
            self.flush(client)
            return {'synced': True, 'claimed': True, 'request_id': request['id'], 'answer_ok': answer['ok']}

    def status(self):
        config = self.config()
        return {'device_id': config['device_id'], 'endpoint': config['api_url'],
                'file_allowlist_count': len(config.get('files', [])),
                'allow_codex_ask': config.get('allow_codex_ask', False),
                'pending_deliveries': self.db.execute('SELECT count(*) FROM outbox').fetchone()[0],
                'quarantined_deliveries': self.db.execute('SELECT count(*) FROM dead_letters').fetchone()[0],
                'receipts_file': str(self.state / 'receipts.json'), 'connection_verified_now': False}


def launch_config(state, interval, logs):
    if interval < 30:
        raise ValueError('Intervalo mínimo30segundos.')
    return {'Label': 'com.aquino.consultoria.context-data-bridge',
            'ProgramArguments': [sys.executable, str(Path(__file__).resolve()), '--state', str(state), 'once'],
            'RunAtLoad': True, 'StartInterval': interval,
            'StandardOutPath': str(logs / 'poller.log'), 'StandardErrorPath': str(logs / 'poller-error.log')}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--state', type=Path, default=default_state())
    sub = parser.add_subparsers(dest='command', required=True)
    init = sub.add_parser('init')
    init.add_argument('--endpoint', required=True); init.add_argument('--device-id', required=True)
    init.add_argument('--workspace', required=True); init.add_argument('--vault')
    init.add_argument('--allow-file', action='append', default=[])
    init.add_argument('--token-env-file'); init.add_argument('--allow-codex-ask', action='store_true')
    sub.add_parser('once'); sub.add_parser('status'); sub.add_parser('install-job'); sub.add_parser('remove-job')
    run = sub.add_parser('run'); run.add_argument('--max-cycles', type=int)
    args = parser.parse_args()
    agent = Agent(args.state)
    if args.command == 'init':
        result = agent.init({'api_url': args.endpoint, 'device_id': args.device_id, 'workspace': args.workspace,
                             'vault': args.vault, 'files': [{'root': 'workspace', 'path': p} for p in args.allow_file],
                             'token_env': TOKEN_ENV, 'token_env_file': args.token_env_file,
                             'allow_codex_ask': args.allow_codex_ask, 'interval_seconds': 60})
    elif args.command in ('install-job', 'remove-job'):
        if platform.system() != 'Darwin':
            raise ValueError('Instalação do job precisa ser executada no Mac.')
        config = agent.config()
        plist = Path.home() / 'Library/LaunchAgents/com.aquino.consultoria.context-data-bridge.plist'
        no_links(plist.absolute())
        domain = 'gui/' + str(os.getuid())
        subprocess.run(['launchctl', 'bootout', domain, str(plist)], capture_output=True)
        if args.command == 'remove-job':
            plist.unlink(missing_ok=True)
            result = {'removed': True, 'private_state_preserved': True}
        else:
            logs = agent.state / 'logs'
            no_links(logs); logs.mkdir(exist_ok=True, mode=0o700)
            plist.parent.mkdir(parents=True, exist_ok=True)
            with open(plist, 'wb') as out:
                plistlib.dump(launch_config(agent.state, config.get('interval_seconds', 60), logs), out)
            subprocess.run(['launchctl', 'bootstrap', domain, str(plist)], check=True)
            result = {'installed': True, 'delivery_requires_receipt': True}
    elif args.command == 'run':
        cycles = 0
        while args.max_cycles is None or cycles < args.max_cycles:
            try:
                print(json.dumps(agent.once(), ensure_ascii=False), flush=True)
            except (ValueError, RuntimeError, OSError) as exc:
                print(json.dumps({'ok': False, 'error_type': type(exc).__name__}), file=sys.stderr, flush=True)
            cycles += 1
            if args.max_cycles is None or cycles < args.max_cycles:
                time.sleep(agent.config().get('interval_seconds', 60))
        return
    else:
        result = agent.once() if args.command == 'once' else agent.status()
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, RuntimeError, OSError, KeyError) as error:
        print('Falha controlada: ' + type(error).__name__ + '. Confira configuração/credencial privada; nada confirmado.', file=sys.stderr)
        sys.exit(1)
