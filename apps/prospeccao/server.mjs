// Prospecção com agentes locais (Ollama). Servidor HTTP só com a biblioteca padrão do Node.
// - Escuta em 127.0.0.1 (este computador). Para abrir na rede, defina PROSPEC_HOST e PROSPEC_SENHA juntos.
// - Uma análise por vez (o Ollama usa a mesma GPU); as outras esperam numa fila de até 10.
// - Sem "pasta_analises" no perfil, os leads ficam só na memória do processo e somem ao fechar o app.
//   Com ela, cada análise vira um arquivo JSON nessa pasta (escolha uma pasta privada, fora do Git),
//   e o painel guarda a situação de cada lead (novo, aprovado, descartado, na planilha).
//   O resultado sai como texto para copiar e como linha para colar na planilha de quem usa.
// Configuração: perfil.json (fora do Git; modelo em perfil.exemplo.json) ou o caminho em PROSPEC_PERFIL.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { modelos, disponivel } from './ollama.mjs';
import { Contexto } from './contexto.mjs';
import { analisar, reescrever, linhaPlanilha, canalDoLink, triar } from './agentes.mjs';

const AQUI = import.meta.dirname;
const PORTA = Number(process.env.PROSPEC_PORTA || 4330);
const HOST = process.env.PROSPEC_HOST || '127.0.0.1';
const SENHA = process.env.PROSPEC_SENHA || '';
const LOCAL = ['127.0.0.1', '::1', 'localhost'].includes(HOST);
if (!LOCAL && SENHA.length < 16) { console.error('PROSPEC_HOST fora deste computador exige PROSPEC_SENHA com 16 caracteres ou mais.'); process.exit(1); }

const ARQ_PERFIL = process.env.PROSPEC_PERFIL || (fs.existsSync(path.join(AQUI, 'perfil.json')) ? path.join(AQUI, 'perfil.json') : path.join(AQUI, 'perfil.exemplo.json'));
const DADOS = path.join(AQUI, 'dados');

let perfil, contexto;
function carregarPerfil() {
  perfil = JSON.parse(fs.readFileSync(ARQ_PERFIL, 'utf8'));
  const base = path.dirname(fs.realpathSync(ARQ_PERFIL));
  const abs = (p) => (p.startsWith('~') || path.isAbsolute(p) ? p : path.join(base, p));
  contexto = new Contexto({
    sempre: (perfil.contexto?.sempre || []).map(abs),
    busca: (perfil.contexto?.busca || []).map(abs),
    modeloEmbed: perfil.modelos.embed,
    cache: path.join(DADOS, 'indice-contexto.json'),
  });
  return contexto.indexar();
}

// ---------- análises guardadas (opcional: perfil.pasta_analises) ----------
const SITUACOES = ['novo', 'aprovado', 'descartado', 'na_planilha'];
const pastaAnalises = () => {
  const p = perfil?.pasta_analises?.replace(/^~(?=\/)/, process.env.HOME || '');
  if (!p) return null;
  fs.mkdirSync(p, { recursive: true, mode: 0o700 });
  return p;
};
const memoria = new Map(); // usado quando não há pasta
const idValido = (id) => /^[\w-]{6,60}$/.test(id);
function gravarLead(reg) {
  const p = pastaAnalises();
  if (!p) return memoria.set(reg.id, reg);
  fs.writeFileSync(path.join(p, reg.id + '.json'), JSON.stringify(reg, null, 2), { mode: 0o600 });
}
function lerLeads() {
  const p = pastaAnalises();
  if (!p) return [...memoria.values()];
  return fs.readdirSync(p).filter((f) => f.endsWith('.json')).map((f) => { try { return JSON.parse(fs.readFileSync(path.join(p, f), 'utf8')); } catch { return null; } }).filter(Boolean);
}
function lerLead(id) {
  if (!idValido(id)) return null;
  const p = pastaAnalises();
  if (!p) return memoria.get(id) || null;
  const f = path.join(p, id + '.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}

// ---------- fila de trabalhos (só em memória) ----------
const trabalhos = new Map();

// Perfis que já estão na planilha (cópia local indicada em perfil.planilha_copia), para a triagem marcar "já conhecido".
function conhecidos() {
  const set = new Set();
  const arq = perfil.planilha_copia?.replace(/^~(?=\/)/, process.env.HOME || '');
  if (!arq || !fs.existsSync(arq)) return set;
  try {
    const d = JSON.parse(fs.readFileSync(arq, 'utf8'));
    for (const l of d.leads || d) {
      const ig = String(l.instagram || '').trim().replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').split(/[/?\s]/)[0].toLowerCase();
      if (ig) set.add('ig:' + ig);
      const m = String(l.site_ou_link || '').match(/linkedin\.com\/((?:company|in)\/[^/?\s]+)/i);
      if (m) set.add('li:' + m[1].toLowerCase());
    }
  } catch {}
  return set;
}
const fila = [];
let atual = null;
const hoje = () => new Date().toLocaleDateString('pt-BR');

function novoTrabalho(entrada, tipo = 'analise') {
  const id = new Date().toISOString().replace(/\D/g, '').slice(0, 14) + '-' + crypto.randomBytes(2).toString('hex');
  const t = { id, tipo, criado: Date.now(), estado: 'na fila', entrada: tipo === 'triagem' ? { nicho: entrada.nicho, itens: entrada.itens.length } : tipo === 'reescrita' ? { lead: entrada.lead, empresa: entrada.empresa } : { link: entrada.link, canal: entrada.canal, temTexto: !!entrada.texto, imagens: entrada.imagens?.length || 0 }, etapas: [], resultado: null, erro: null, ctl: new AbortController(), _entrada: entrada };
  trabalhos.set(id, t);
  fila.push(t);
  // guarda só os 30 mais recentes
  for (const k of [...trabalhos.keys()].slice(0, Math.max(0, trabalhos.size - 30))) if (trabalhos.get(k) !== atual && !fila.includes(trabalhos.get(k))) trabalhos.delete(k);
  rodar();
  return t;
}

async function rodar() {
  if (atual || !fila.length) return;
  atual = fila.shift();
  const t = atual;
  t.estado = 'rodando';
  t.inicio = Date.now();
  const etapa = async (id, nome, fn) => {
    const e = { id, nome, estado: 'rodando', inicio: Date.now() };
    t.etapas.push(e);
    try {
      const out = await fn();
      e.estado = 'ok';
      if (typeof out === 'string') e.resumo = out;
      else if (out) Object.assign(e, { resumo: out.resumo, modelo: out.modelo, ms: out.ms });
      e.ms ??= Date.now() - e.inicio;
      return out ?? true;
    } catch (err) {
      e.estado = 'erro';
      e.resumo = err.message;
      throw err;
    }
  };
  try {
    let r;
    if (t.tipo === 'triagem') r = await triar({ itens: t._entrada.itens, nicho: t._entrada.nicho, perfil, conhecidos: conhecidos(), sinal: t.ctl.signal, etapa });
    else if (t.tipo === 'reescrita') {
      const reg = lerLead(t._entrada.lead);
      if (!reg) throw new Error('lead não encontrado');
      r = await reescrever({ r: reg.resultado, perfil, contexto, sinal: t.ctl.signal, etapa });
      r.linha = linhaPlanilha(r, perfil, new Date(reg.analisado || Date.now()).toLocaleDateString('pt-BR'));
      const atualizado = lerLead(t._entrada.lead) || reg; // a situação pode ter mudado na tela enquanto rodava
      gravarLead({ ...atualizado, resultado: r, reescrito: Date.now() });
    } else {
      r = await analisar({ entrada: t._entrada, perfil, contexto, sinal: t.ctl.signal, etapa });
      r.linha = r.lead ? linhaPlanilha(r, perfil, hoje()) : '';
    }
    t.resultado = r;
    t.estado = 'pronto';
    if (t.tipo === 'analise' && r.lead) gravarLead({ id: t.id, criado: t.criado, analisado: Date.now(), situacao: 'novo', conferir: t._entrada.conferir || [], resultado: r });
  } catch (err) {
    t.estado = t.ctl.signal.aborted ? 'parado' : 'erro';
    t.erro = err.message;
  } finally {
    t.fim = Date.now();
    delete t._entrada; // o texto colado e os prints saem da memória assim que a análise termina
    atual = null;
    rodar();
  }
}

const publico = (t) => ({ id: t.id, tipo: t.tipo, criado: t.criado, inicio: t.inicio, fim: t.fim, estado: t.estado, entrada: t.entrada, etapas: t.etapas, resultado: t.resultado, erro: t.erro, posicao: fila.indexOf(t) + 1 || null });

// ---------- HTTP ----------
const sessoes = new Set();
const cookie = (req) => Object.fromEntries((req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p[0]));
const autorizado = (req) => !SENHA || sessoes.has(cookie(req).prospec);
const json = (res, code, obj, extra = {}) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra }); res.end(JSON.stringify(obj)); };

function corpo(req, limite) {
  return new Promise((ok, falha) => {
    let n = 0; const partes = [];
    req.on('data', (c) => { n += c.length; if (n > limite) { falha(new Error('grande demais')); req.destroy(); } else partes.push(c); });
    req.on('end', () => { try { ok(JSON.parse(Buffer.concat(partes).toString('utf8') || '{}')); } catch { falha(new Error('JSON inválido')); } });
    req.on('error', falha);
  });
}

const tentativas = new Map();
const srv = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const rota = url.pathname;
  res.setHeader('x-content-type-options', 'nosniff');
  res.setHeader('referrer-policy', 'no-referrer');

  if (req.method === 'POST') {
    const origem = req.headers.origin;
    if (origem && new URL(origem).host !== req.headers.host) return json(res, 403, { erro: 'origem não permitida' });
  }

  if (rota === '/entrar' && req.method === 'POST') {
    const ip = req.socket.remoteAddress;
    const n = (tentativas.get(ip) || 0) + 1;
    tentativas.set(ip, n); setTimeout(() => tentativas.set(ip, Math.max(0, (tentativas.get(ip) || 1) - 1)), 600_000);
    if (n > 8) return json(res, 429, { erro: 'muitas tentativas, espere 10 minutos' });
    const b = await corpo(req, 2000).catch(() => ({}));
    const a = Buffer.from(String(b.senha || '')), s = Buffer.from(SENHA);
    if (!SENHA || (a.length === s.length && crypto.timingSafeEqual(a, s))) {
      const tok = crypto.randomBytes(24).toString('base64url');
      sessoes.add(tok);
      return json(res, 200, { ok: true }, { 'set-cookie': `prospec=${tok}; HttpOnly; SameSite=Strict; Path=/${req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''}` });
    }
    return json(res, 401, { erro: 'senha errada' });
  }

  if (rota === '/' || rota === '/index.html' || rota === '/painel') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'content-security-policy': "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'" });
    return res.end(fs.readFileSync(path.join(AQUI, 'index.html')));
  }

  if (!rota.startsWith('/api/')) return json(res, 404, { erro: 'não encontrado' });
  if (!autorizado(req)) return json(res, 401, { erro: 'entre com a senha', senha: true });

  try {
    if (rota === '/api/estado' && req.method === 'GET') {
      const lista = await modelos();
      const usados = [...new Set(Object.values(perfil.modelos))];
      return json(res, 200, {
        ollama: !!lista, perfil: path.basename(ARQ_PERFIL), exemplo: ARQ_PERFIL.endsWith('perfil.exemplo.json'), empresa: perfil.empresa,
        modelos: Object.fromEntries(Object.entries(perfil.modelos).map(([papel, nome]) => [papel, { nome, ok: disponivel(lista, nome) }])),
        faltando: usados.filter((n) => !disponivel(lista, n)), contexto: contexto.resumo(), canais: Object.keys(perfil.canais || {}),
        fila: fila.length, rodando: atual?.id || null,
      });
    }
    if (rota === '/api/trabalhos' && req.method === 'GET') return json(res, 200, { trabalhos: [...trabalhos.values()].reverse().map((t) => ({ id: t.id, tipo: t.tipo, estado: t.estado, criado: t.criado, lead: t.entrada.lead, empresa: t.tipo === 'triagem' ? `Triagem: ${t.entrada.nicho || 'busca'} (${t.entrada.itens} resultados)` : t.tipo === 'reescrita' ? `Reescrevendo: ${t.entrada.empresa || 'lead'}` : t.resultado?.lead?.empresa || t.entrada.link || '(texto colado)', canal: t.resultado?.canal || t.entrada.canal, prioridade: t.resultado?.prioridade, nota: t.resultado?.nota })) });
    const m = rota.match(/^\/api\/trabalhos\/([\w-]+)$/);
    if (m && req.method === 'GET') { const t = trabalhos.get(m[1]); return t ? json(res, 200, publico(t)) : json(res, 404, { erro: 'não existe (o app foi reiniciado?)' }); }
    const p = rota.match(/^\/api\/trabalhos\/([\w-]+)\/parar$/);
    if (p && req.method === 'POST') {
      const t = trabalhos.get(p[1]);
      if (!t) return json(res, 404, { erro: 'não existe' });
      const i = fila.indexOf(t);
      if (i >= 0) { fila.splice(i, 1); t.estado = 'parado'; delete t._entrada; }
      else t.ctl.abort();
      return json(res, 200, { ok: true });
    }
    if (rota === '/api/analisar' && req.method === 'POST') {
      const b = await corpo(req, 30 * 1024 * 1024);
      const link = String(b.link || '').trim().slice(0, 500);
      const texto = String(b.texto || '').slice(0, 20000);
      const imagens = (Array.isArray(b.imagens) ? b.imagens : []).filter((d) => typeof d === 'string' && /^data:image\/(png|jpe?g|webp);base64,/.test(d)).slice(0, 4);
      if (link && !/^https?:\/\//i.test(link)) return json(res, 400, { erro: 'o link precisa começar com http:// ou https://' });
      if (!link && !texto && !imagens.length) return json(res, 400, { erro: 'mande o link, o texto do perfil ou um print' });
      if ((canalDoLink(link) && !texto && !imagens.length)) return json(res, 400, { erro: 'Instagram e LinkedIn não são lidos automaticamente: cole o texto do perfil ou mande um print.' });
      if (fila.length >= 10) return json(res, 429, { erro: 'fila cheia (10)' });
      const canal = ['instagram', 'linkedin'].includes(b.canal) ? b.canal : canalDoLink(link) || 'instagram';
      const site = /^https?:\/\//i.test(String(b.site || '')) ? String(b.site).slice(0, 500) : '';
      const conferir = (Array.isArray(b.conferir) ? b.conferir : []).slice(0, 10).map((x) => String(x).slice(0, 300));
      const t = novoTrabalho({ link, texto, imagens, canal, site, conferir });
      return json(res, 200, { id: t.id });
    }
    if (rota === '/api/candidatos' && req.method === 'POST') {
      const b = await corpo(req, 2 * 1024 * 1024);
      const itens = (Array.isArray(b.itens) ? b.itens : []).slice(0, 80).map((x) => ({ url: String(x?.url || '').slice(0, 600), titulo: String(x?.titulo || '').slice(0, 300), trecho: String(x?.trecho || '').slice(0, 800) }));
      if (!itens.length) return json(res, 400, { erro: 'nenhum resultado de busca recebido' });
      if (fila.length >= 10) return json(res, 429, { erro: 'fila cheia (10)' });
      const t = novoTrabalho({ itens, nicho: String(b.nicho || '').slice(0, 200) }, 'triagem');
      return json(res, 200, { id: t.id });
    }
    if (rota === '/api/leads' && req.method === 'GET') {
      const leads = lerLeads().sort((a, b) => (b.analisado || 0) - (a.analisado || 0));
      return json(res, 200, { guardados: !!pastaAnalises(), colunas: perfil.colunas_planilha || [], leads });
    }
    const mr = rota.match(/^\/api\/leads\/([\w-]+)\/reescrever$/);
    if (mr && req.method === 'POST') {
      const reg = lerLead(mr[1]);
      if (!reg) return json(res, 404, { erro: 'lead não encontrado' });
      if (!reg.resultado?.texto?.primeira_mensagem) return json(res, 400, { erro: 'este lead não tem mensagem para reescrever' });
      const ja = [...trabalhos.values()].find((t) => t.tipo === 'reescrita' && t.entrada.lead === reg.id && ['na fila', 'rodando'].includes(t.estado));
      if (ja) return json(res, 200, { id: ja.id, ja: true });
      if (fila.length >= 10) return json(res, 429, { erro: 'fila cheia (10)' });
      const t = novoTrabalho({ lead: reg.id, empresa: reg.resultado.lead?.empresa || '' }, 'reescrita');
      return json(res, 200, { id: t.id });
    }
    const ml = rota.match(/^\/api\/leads\/([\w-]+)$/);
    if (ml && req.method === 'POST') {
      const reg = lerLead(ml[1]);
      if (!reg) return json(res, 404, { erro: 'lead não encontrado' });
      const b = await corpo(req, 200 * 1024);
      if (b.situacao !== undefined) {
        if (!SITUACOES.includes(b.situacao)) return json(res, 400, { erro: 'situação inválida' });
        reg.situacao = b.situacao;
      }
      if (b.texto && typeof b.texto === 'object') {
        reg.resultado.texto ||= {};
        for (const k of ['primeira_mensagem', 'followup_1', 'followup_2', 'nota_conexao']) if (typeof b.texto[k] === 'string') reg.resultado.texto[k] = b.texto[k].slice(0, 4000);
        reg.editado = Date.now();
      }
      reg.resultado.linha = linhaPlanilha(reg.resultado, perfil, new Date(reg.analisado || Date.now()).toLocaleDateString('pt-BR'));
      gravarLead(reg);
      return json(res, 200, reg);
    }
    if (rota === '/api/reindexar' && req.method === 'POST') { await carregarPerfil(); return json(res, 200, { contexto: contexto.resumo() }); }
    return json(res, 404, { erro: 'rota não encontrada' });
  } catch (e) {
    return json(res, 500, { erro: e.message });
  }
});

// O índice do cofre é montado em segundo plano; o app já abre enquanto isso.
carregarPerfil().then(() => console.log(`Cofre: ${JSON.stringify(contexto.resumo())}`));
srv.listen(PORTA, HOST, () => {
  console.log(`Prospecção local em http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORTA}`);
  console.log(`Perfil: ${ARQ_PERFIL}`);
});
