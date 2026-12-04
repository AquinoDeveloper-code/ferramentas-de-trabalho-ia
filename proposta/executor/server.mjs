// Executor local: serve as telas da proposta e roda o Claude Code headless a pedido da página.
// Uso: node proposta/executor/server.mjs   (variáveis: PORT, EXEC_TOKEN, CLAUDE_BIN, EXEC_TIMEOUT_MIN)
//
// Segurança: toda rota /api exige o token; uma execução por vez; o Claude roda numa worktree
// separada (branch exec/telas), nunca no checkout principal, e sem permissão para push.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';

const AQUI = import.meta.dirname;
const PROPOSTA = path.resolve(AQUI, '..');
const REPO = path.resolve(PROPOSTA, '..');
const WORKTREE = path.resolve(REPO, '..', path.basename(REPO) + '-exec');
const BRANCH = 'exec/telas';
const HIST = path.join(AQUI, 'historico');
const PORT = Number(process.env.PORT || 4323);
const CLAUDE = process.env.CLAUDE_BIN || 'claude';
const TIMEOUT_MS = Number(process.env.EXEC_TIMEOUT_MIN || 30) * 60_000;
const MAX_PROMPT = 20_000;

fs.mkdirSync(HIST, { recursive: true });

// Token: variável de ambiente ou arquivo .token (criado na primeira vez, fora do Git).
const TOKEN_FILE = path.join(AQUI, '.token');
let TOKEN = process.env.EXEC_TOKEN;
if (!TOKEN) {
  if (!fs.existsSync(TOKEN_FILE)) fs.writeFileSync(TOKEN_FILE, crypto.randomBytes(18).toString('base64url') + '\n', { mode: 0o600 });
  TOKEN = fs.readFileSync(TOKEN_FILE, 'utf8').trim();
}

// O que o Claude pode fazer sem perguntar. Edições de arquivo são aceitas; no shell, só isto.
const PERMITIDO = [
  'Bash(npm install)', 'Bash(npm ci)', 'Bash(npm run build)', 'Bash(npm run sync)',
  'Bash(node scripts/check.cjs)', 'Bash(git status:*)', 'Bash(git diff:*)', 'Bash(git log:*)', 'Bash(ls:*)',
];
const NEGADO = ['Bash(git push:*)', 'Bash(git remote:*)', 'Bash(gh:*)', 'WebFetch', 'WebSearch'];

const git = (args, cwd = REPO) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

function prepararWorktree() {
  if (!fs.existsSync(WORKTREE)) {
    const existe = git(['branch', '--list', BRANCH]) !== '';
    git(existe ? ['worktree', 'add', WORKTREE, BRANCH] : ['worktree', 'add', '-b', BRANCH, WORKTREE, 'HEAD']);
  }
  return git(['rev-parse', '--abbrev-ref', 'HEAD'], WORKTREE);
}

const indice = () => fs.existsSync(path.join(HIST, 'indice.jsonl'))
  ? fs.readFileSync(path.join(HIST, 'indice.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];

let atual = null; // { id, inicio, prompt, linhas: [], estado, proc, ... }
const memoria = new Map(); // execuções desta sessão do servidor, com as linhas de saída

function registrar(e, linha) {
  e.linhas.push(linha);
  fs.appendFileSync(path.join(HIST, e.id + '.log'), linha + '\n');
}

// Traduz o stream-json do Claude Code em linhas legíveis.
function interpretar(e, ev) {
  if (ev.type === 'system' && ev.subtype === 'init') registrar(e, `▸ sessão iniciada (${ev.model || 'modelo padrão'})`);
  else if (ev.type === 'assistant') {
    for (const c of ev.message?.content || []) {
      if (c.type === 'text' && c.text.trim()) registrar(e, c.text.trim());
      if (c.type === 'text' && /Failed to authenticate|OAuth session expired/.test(c.text))
        registrar(e, '▸ O Claude Code deste Mac está sem login. No terminal do Mac, rode `claude` e depois `/login`; em seguida tente de novo.');
      if (c.type === 'tool_use') {
        const i = c.input || {};
        const alvo = i.file_path || i.command || i.pattern || i.path || i.description || '';
        registrar(e, `▸ ${c.name} ${String(alvo).replace(WORKTREE + '/', '').slice(0, 160)}`);
      }
    }
  } else if (ev.type === 'user') {
    for (const c of ev.message?.content || []) if (c.type === 'tool_result' && c.is_error) {
      const t = typeof c.content === 'string' ? c.content : (c.content || []).map((x) => x.text || '').join(' ');
      registrar(e, `  ✗ ${t.slice(0, 300)}`);
    }
  } else if (ev.type === 'result') {
    e.resultado = { erro: !!ev.is_error, turnos: ev.num_turns, custoUSD: ev.total_cost_usd, duracaoMs: ev.duration_ms };
    registrar(e, `▸ fim: ${ev.is_error ? 'com erro' : 'ok'} · ${ev.num_turns ?? '?'} turnos · ${Math.round((ev.duration_ms || 0) / 1000)} s` +
      (ev.total_cost_usd != null ? ` · US$ ${ev.total_cost_usd.toFixed(3)}` : ''));
  }
}

function iniciar(prompt) {
  const id = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14) + '-' + crypto.randomBytes(2).toString('hex');
  const e = { id, inicio: new Date().toISOString(), prompt, linhas: [], estado: 'rodando' };
  atual = e; memoria.set(id, e);
  fs.writeFileSync(path.join(HIST, id + '.prompt.txt'), prompt);
  try {
    e.branch = prepararWorktree();
    registrar(e, `▸ worktree ${WORKTREE} · branch ${e.branch}`);
  } catch (err) { return encerrar(e, 'falhou', 'Não consegui preparar a worktree: ' + err.message); }

  const args = ['-p', prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'acceptEdits',
    '--allowedTools', ...PERMITIDO, '--disallowedTools', ...NEGADO];
  // Ambiente como o de um terminal comum: sem as variáveis de outra sessão do Claude que tenha iniciado o servidor.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDE|ANTHROPIC)/.test(k)));
  const proc = spawn(CLAUDE, args, { cwd: WORKTREE, env, stdio: ['ignore', 'pipe', 'pipe'] });
  e.proc = proc;
  let buf = '';
  proc.stdout.on('data', (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const l = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!l.trim()) continue;
      try { interpretar(e, JSON.parse(l)); } catch { registrar(e, l.slice(0, 500)); }
    }
  });
  proc.stderr.on('data', (d) => registrar(e, '  ' + String(d).trim().slice(0, 500)));
  const timer = setTimeout(() => { registrar(e, `▸ tempo limite de ${TIMEOUT_MS / 60000} min atingido`); e.parada = 'timeout'; proc.kill('SIGTERM'); }, TIMEOUT_MS);
  proc.on('error', (err) => { clearTimeout(timer); encerrar(e, 'falhou', 'Não consegui iniciar o Claude Code: ' + err.message); });
  proc.on('close', (code) => {
    clearTimeout(timer);
    if (e.estado !== 'rodando') return;
    const estado = e.parada ? 'interrompida' : (code === 0 && !e.resultado?.erro ? 'concluida' : 'falhou');
    encerrar(e, estado, code === 0 ? null : `Claude Code saiu com código ${code}`);
  });
  return e;
}

function encerrar(e, estado, msg) {
  if (msg) registrar(e, '▸ ' + msg);
  // Guarda o que mudou num commit local da branch de execução, para o histórico ficar rastreável.
  try {
    if (fs.existsSync(WORKTREE) && git(['status', '--porcelain'], WORKTREE)) {
      git(['add', '-A'], WORKTREE);
      git(['-c', 'user.name=Executor de telas', '-c', 'user.email=executor@localhost', 'commit', '-q', '-m',
        `exec ${e.id}: ${e.prompt.split('\n').find((l) => l.trim())?.slice(0, 60) || 'pedido'}`], WORKTREE);
      e.commit = git(['rev-parse', '--short', 'HEAD'], WORKTREE);
      e.arquivos = git(['show', '--stat', '--format=', 'HEAD'], WORKTREE).split('\n').slice(0, -1).map((l) => l.trim());
      registrar(e, `▸ alterações salvas no commit ${e.commit} da branch ${e.branch} (${e.arquivos.length} arquivos)`);
    } else if (estado === 'concluida') registrar(e, '▸ nenhum arquivo alterado');
  } catch (err) { registrar(e, '▸ não consegui commitar: ' + err.message.slice(0, 300)); }
  e.estado = estado; e.fim = new Date().toISOString(); delete e.proc;
  const { linhas, ...resumo } = e;
  fs.appendFileSync(path.join(HIST, 'indice.jsonl'), JSON.stringify({ ...resumo, prompt: e.prompt.slice(0, 300) }) + '\n');
  if (atual === e) atual = null;
  return e;
}

// ---------- HTTP ----------
const TIPOS = { '.html': 'text/html; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' };
const json = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(obj)); };

function autorizado(req) {
  const t = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const a = Buffer.from(t), b = Buffer.from(TOKEN);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const corpo = (req) => new Promise((ok, erro) => {
  let s = '';
  req.on('data', (d) => { s += d; if (s.length > MAX_PROMPT * 4) { erro(new Error('grande demais')); req.destroy(); } });
  req.on('end', () => { try { ok(JSON.parse(s || '{}')); } catch (e) { erro(e); } });
});

const publico = (e) => ({ id: e.id, estado: e.estado, inicio: e.inicio, fim: e.fim, branch: e.branch, commit: e.commit, arquivos: e.arquivos, resultado: e.resultado });

const servidor = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/api/')) {
    if (!autorizado(req)) { await new Promise((r) => setTimeout(r, 800)); return json(res, 401, { erro: 'Senha incorreta.' }); }
    if (req.method === 'GET' && u.pathname === '/api/estado')
      return json(res, 200, { repo: REPO, worktree: WORKTREE, branch: BRANCH, rodando: atual ? publico(atual) : null });
    if (req.method === 'GET' && u.pathname === '/api/execucoes')
      return json(res, 200, { rodando: atual ? publico(atual) : null, historico: indice().reverse().slice(0, 50) });
    if (req.method === 'POST' && u.pathname === '/api/executar') {
      if (atual) return json(res, 409, { erro: 'Já existe uma execução em andamento.', id: atual.id });
      let b; try { b = await corpo(req); } catch { return json(res, 400, { erro: 'Pedido inválido.' }); }
      const prompt = String(b.prompt || '').trim();
      if (!prompt) return json(res, 400, { erro: 'O pedido está vazio.' });
      if (prompt.length > MAX_PROMPT) return json(res, 413, { erro: `O pedido passa de ${MAX_PROMPT} caracteres.` });
      return json(res, 202, publico(iniciar(prompt)));
    }
    if (req.method === 'POST' && u.pathname === '/api/parar') {
      if (!atual?.proc) return json(res, 409, { erro: 'Nada em execução.' });
      atual.parada = 'usuario'; registrar(atual, '▸ interrompida a pedido'); atual.proc.kill('SIGTERM');
      return json(res, 200, { ok: true });
    }
    const m = u.pathname.match(/^\/api\/execucoes\/([\w-]+)$/);
    if (req.method === 'GET' && m) {
      const e = memoria.get(m[1]);
      const desde = Number(u.searchParams.get('desde') || 0);
      if (e) return json(res, 200, { ...publico(e), linhas: e.linhas.slice(desde), total: e.linhas.length });
      const h = indice().find((x) => x.id === m[1]);
      const log = path.join(HIST, m[1] + '.log');
      if (!h || !fs.existsSync(log)) return json(res, 404, { erro: 'Execução não encontrada.' });
      const linhas = fs.readFileSync(log, 'utf8').split('\n').filter(Boolean);
      return json(res, 200, { ...h, linhas: linhas.slice(desde), total: linhas.length });
    }
    return json(res, 404, { erro: 'Rota não encontrada.' });
  }
  // Arquivos estáticos: só os documentos da proposta, nunca a pasta do executor.
  const nome = u.pathname === '/' ? 'telas.html' : decodeURIComponent(u.pathname.slice(1));
  const arq = path.join(PROPOSTA, nome);
  if (nome.includes('/') || nome.startsWith('.') || !TIPOS[path.extname(nome)] || !fs.existsSync(arq)) { res.writeHead(404); return res.end('Não encontrado'); }
  res.writeHead(200, { 'content-type': TIPOS[path.extname(nome)], 'cache-control': 'no-store' });
  fs.createReadStream(arq).pipe(res);
});

servidor.listen(PORT, '0.0.0.0', () => console.log(`Executor em http://0.0.0.0:${PORT} · repo ${REPO} · worktree ${WORKTREE}`));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { atual?.proc?.kill('SIGTERM'); process.exit(0); });
