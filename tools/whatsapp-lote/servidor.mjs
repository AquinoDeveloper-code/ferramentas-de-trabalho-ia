// WhatsApp em lote: envia uma lista de mensagens que uma pessoa aprovou, uma de cada vez,
// com intervalo aleatório entre os envios e limite por dia. Escuta só em 127.0.0.1:
// quem expõe para fora (com senha) é o painel que chama esta API.
//
//   GET  /estado            conexão, QR Code (quando precisa conectar), lote atual e histórico
//   POST /lote  {itens:[{nome, telefone, mensagem, ref?}], aprovadoPor}   (ref: id de quem pediu, volta no histórico)
//   POST /parar             interrompe o lote; o que não saiu fica como "cancelado"
//   POST /limpar            apaga o histórico (não mexe no lote em andamento)
//   POST /reconectar        reinicia a conexão e gera um QR Code novo
//   GET  /respostas         o que cada contato do histórico respondeu depois do envio (só leitura)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import wweb from 'whatsapp-web.js';
import QRCode from 'qrcode';

const { Client, LocalAuth } = wweb;
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const PORTA = Number(process.env.WHATSAPP_LOTE_PORTA || 8781);
const DADOS = path.join(AQUI, 'dados');
const HIST = path.join(DADOS, 'historico.json');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Limites. Quanto mais devagar, menor o risco de o número ser bloqueado.
const MAX_LOTE = Number(process.env.WHATSAPP_MAX_LOTE || 20);
const MAX_DIA = Number(process.env.WHATSAPP_MAX_DIA || 30);
const INTERVALO_MIN = Number(process.env.WHATSAPP_INTERVALO_MIN || 120); // segundos
const INTERVALO_MAX = Number(process.env.WHATSAPP_INTERVALO_MAX || 300);
const MAX_TEXTO = 1500;

fs.mkdirSync(DADOS, { recursive: true, mode: 0o700 });
const lerHist = () => { try { return JSON.parse(fs.readFileSync(HIST, 'utf8')); } catch { return []; } };
const gravarHist = () => { fs.writeFileSync(HIST + '.tmp', JSON.stringify(historico, null, 2), { mode: 0o600 }); fs.renameSync(HIST + '.tmp', HIST); };
let historico = lerHist();
// Envio que estava na fila quando o processo caiu não vai mais sair sozinho.
historico.forEach((h) => { if (h.estado === 'na fila' || h.estado === 'enviando') h.estado = 'interrompido'; });
gravarHist();

// ── Conexão ─────────────────────────────────────────────────────────────────
const conexao = { estado: 'iniciando', qr: null, numero: null, nome: null, erro: null };
let cliente = null;
function conectar() {
cliente = new Client({
  authStrategy: new LocalAuth({ clientId: 'lote', dataPath: path.join(AQUI, '.wwebjs_auth') }),
  puppeteer: { headless: true, executablePath: CHROME, args: ['--no-sandbox'] },
});
cliente.on('qr', async (qr) => { console.log(new Date().toLocaleTimeString('pt-BR'), 'QR Code novo'); conexao.estado = 'qr'; conexao.qr = await QRCode.toDataURL(qr, { margin: 1, width: 320 }); });
cliente.on('loading_screen', (p, m) => console.log('carregando', p, m));
cliente.on('change_state', (e) => console.log('estado', e));
cliente.on('authenticated', () => { console.log('autenticado'); conexao.estado = 'autenticado'; conexao.qr = null; });
cliente.on('auth_failure', (m) => { conexao.estado = 'falhou'; conexao.erro = String(m); });
cliente.on('ready', () => {
  conexao.estado = 'conectado'; conexao.qr = null; conexao.erro = null;
  conexao.numero = cliente.info?.wid?.user || null; conexao.nome = cliente.info?.pushname || null;
  console.log(`WhatsApp conectado: ${conexao.nome || ''} (${conexao.numero || '?'})`);
});
cliente.on('disconnected', (motivo) => { conexao.estado = 'desconectado'; conexao.erro = String(motivo); pararLote('O WhatsApp desconectou.'); });
cliente.initialize().catch((e) => { conexao.estado = 'falhou'; conexao.erro = e.message; });
}
conectar();
// Recomeça a conexão do zero: sai um QR Code novo (a sessão salva, se houver, é mantida).
async function reconectar() {
  pararLote('A conexão foi reiniciada.');
  Object.assign(conexao, { estado: 'iniciando', qr: null, erro: null });
  try { await cliente.destroy(); } catch {}
  conectar();
}

// ── Lote ────────────────────────────────────────────────────────────────────
let lote = null; // { id, criado, aprovadoPor, itens: [ids], proximoEm, timer }
const hoje = () => new Date().toISOString().slice(0, 10);
const enviadosHoje = () => historico.filter((h) => h.estado === 'enviado' && (h.fim || '').slice(0, 10) === hoje()).length;
const espera = () => (INTERVALO_MIN + Math.random() * (INTERVALO_MAX - INTERVALO_MIN)) * 1000;
const dorme = (ms) => new Promise((ok) => setTimeout(ok, ms));
const limpa = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);

// Aceita "(11) 98765-4321", "+55 11 98765-4321", "5511987654321". Sem DDI, assume Brasil.
export function normalizarTelefone(t) {
  let d = String(t || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.length === 10 || d.length === 11) d = '55' + d;
  return d.length >= 12 && d.length <= 15 ? d : null;
}

function criarLote(itens, aprovadoPor) {
  if (conexao.estado !== 'conectado') return { erro: 'O WhatsApp não está conectado.' };
  if (lote) return { erro: 'Já há um lote em andamento. Pare ou espere terminar.' };
  if (!Array.isArray(itens) || !itens.length) return { erro: 'O lote está vazio.' };
  if (itens.length > MAX_LOTE) return { erro: `No máximo ${MAX_LOTE} mensagens por lote.` };
  const sobra = MAX_DIA - enviadosHoje();
  if (itens.length > sobra) return { erro: `Hoje ainda cabem ${Math.max(sobra, 0)} envios (limite de ${MAX_DIA} por dia).` };
  const vistos = new Set(); const prontos = [];
  for (const [i, it] of itens.entries()) {
    const tel = normalizarTelefone(it.telefone); const msg = limpa(it.mensagem, MAX_TEXTO); const nome = limpa(it.nome, 120);
    if (!tel) return { erro: `Linha ${i + 1}: telefone inválido.` };
    if (msg.length < 2) return { erro: `Linha ${i + 1}: mensagem vazia.` };
    if (vistos.has(tel)) return { erro: `Linha ${i + 1}: o número ${tel} aparece duas vezes.` };
    vistos.add(tel); prontos.push({ nome, telefone: tel, mensagem: msg, ref: limpa(it.ref, 80) || null });
  }
  const id = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  const quando = new Date().toISOString();
  const novos = prontos.map((p, i) => ({ id: `${id}-${i + 1}`, lote: id, quando, aprovadoPor: limpa(aprovadoPor, 60) || null, ...p, estado: 'na fila' }));
  historico.unshift(...novos); historico = historico.slice(0, 500); gravarHist();
  lote = { id, criado: quando, total: novos.length, proximoEm: null, parar: false };
  rodar(novos.map((n) => n.id)).catch((e) => console.error('Lote falhou:', e));
  return { ok: true, lote: id };
}

async function rodar(ids) {
  for (const [i, id] of ids.entries()) {
    if (!lote || lote.parar) break;
    const h = historico.find((x) => x.id === id); if (!h || h.estado !== 'na fila') continue;
    h.estado = 'enviando'; h.inicio = new Date().toISOString(); gravarHist();
    try {
      const wid = await cliente.getNumberId(h.telefone);
      if (!wid) { h.estado = 'sem whatsapp'; }
      else {
        // "digitando..." por alguns segundos, como uma pessoa. Se a conversa ainda não existe, só espera.
        const chat = await cliente.getChatById(wid._serialized).catch(() => null);
        await chat?.sendStateTyping().catch(() => {});
        await dorme(Math.min(2000 + h.mensagem.length * 40, 9000));
        await chat?.clearState().catch(() => {});
        await cliente.sendMessage(wid._serialized, h.mensagem);
        h.estado = 'enviado';
      }
    } catch (e) { h.estado = 'falhou'; h.erro = limpa(e.message, 200); }
    h.fim = new Date().toISOString(); gravarHist();
    if (i < ids.length - 1 && lote && !lote.parar) {
      const ms = espera(); lote.proximoEm = new Date(Date.now() + ms).toISOString();
      for (let t = 0; t < ms && lote && !lote.parar; t += 1000) await dorme(1000);
    }
  }
  pararLote();
}

function pararLote(motivo) {
  if (!lote) return;
  lote.parar = true;
  historico.forEach((h) => { if (h.lote === lote.id && h.estado === 'na fila') { h.estado = 'cancelado'; if (motivo) h.erro = motivo; } });
  gravarHist(); lote = null;
}

// Lê, sem marcar como lida, o que cada número do histórico mandou depois do envio.
async function respostas() {
  if (conexao.estado !== 'conectado') return { erro: 'WhatsApp não está conectado.' };
  const enviados = historico.filter((h) => h.estado === 'enviado');
  const saida = [];
  for (const h of enviados) {
    try {
      const wid = await cliente.getNumberId(h.telefone);
      if (!wid) continue;
      const chat = await cliente.getChatById(wid._serialized);
      const msgs = await chat.fetchMessages({ limit: 30 });
      const desde = Date.parse(h.fim || h.inicio || h.quando) / 1000;
      const conversa = msgs.filter((m) => m.timestamp >= desde - 5)
        .map((m) => ({ de: m.fromMe ? 'nós' : 'contato', quando: new Date(m.timestamp * 1000).toISOString(), tipo: m.type, texto: m.body }));
      if (conversa.some((m) => m.de === 'contato')) saida.push({ nome: h.nome, telefone: h.telefone, ref: h.ref, conversa });
    } catch (e) { saida.push({ nome: h.nome, telefone: h.telefone, erro: String(e.message || e) }); }
  }
  return { respostas: saida };
}

// ── API ─────────────────────────────────────────────────────────────────────
const json = (res, cod, v) => { res.writeHead(cod, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(v)); };
const corpo = (req) => new Promise((ok, erro) => { let b = ''; req.on('data', (c) => { b += c; if (b.length > 200000) req.destroy(); }); req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { erro(e); } }); });
const estado = () => ({
  conexao: { estado: conexao.estado, qr: conexao.qr, numero: conexao.numero, nome: conexao.nome, erro: conexao.erro },
  lote: lote && { id: lote.id, total: lote.total, proximoEm: lote.proximoEm },
  limites: { porLote: MAX_LOTE, porDia: MAX_DIA, enviadosHoje: enviadosHoje(), intervalo: [INTERVALO_MIN, INTERVALO_MAX] },
  historico: historico.slice(0, 200),
});

http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && req.url === '/estado') return json(res, 200, estado());
    if (req.method === 'GET' && req.url === '/respostas') return json(res, 200, await respostas());
    if (req.method === 'POST' && req.url === '/lote') { const b = await corpo(req); const r = criarLote(b.itens, b.aprovadoPor); return json(res, r.erro ? 400 : 200, { ...r, ...estado() }); }
    if (req.method === 'POST' && req.url === '/reconectar') { await reconectar(); return json(res, 200, estado()); }
    if (req.method === 'POST' && req.url === '/parar') { pararLote('Parado por quem aprovou.'); return json(res, 200, estado()); }
    if (req.method === 'POST' && req.url === '/limpar') { historico = historico.filter((h) => lote && h.lote === lote.id); gravarHist(); return json(res, 200, estado()); }
    json(res, 404, { erro: 'Não encontrado' });
  } catch { json(res, 400, { erro: 'Pedido inválido.' }); }
}).listen(PORTA, '127.0.0.1', () => console.log(`WhatsApp em lote em http://127.0.0.1:${PORTA}`));

const sair = async () => { pararLote('O serviço foi desligado.'); try { await cliente.destroy(); } catch {} process.exit(0); };
process.on('SIGINT', sair); process.on('SIGTERM', sair);
