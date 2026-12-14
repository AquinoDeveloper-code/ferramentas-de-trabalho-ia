// Central: uma interface só para pedir, assistir/aprovar, consultar os guias e ver o catálogo de tudo o que foi criado.
// Sem dependências. Os pedidos ficam em fila (dados/pedidos.json) e só rodam com a senha (ver executor.mjs).
// Variáveis: PORT (padrão 8765), CENTRAL_VIDEOS_EXTRA (pastas extras de MP4, separadas por ":").
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { executar, parar, execucao, conferirSenha, SAIDAS } from './executor.mjs';
import { prospectar, pararProspeccao, prospeccao, limparHistorico } from './prospector.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(AQUI, '..', '..');
const PORT = Number(process.env.PORT || 8765);
const WHATSAPP_PORTA = Number(process.env.WHATSAPP_LOTE_PORTA || 8781);
const DADOS = path.join(AQUI, 'dados');
// A última raiz é a pasta onde o executor grava os pedidos prontos (worktree da branch exec/central).
const RAIZES = [path.join(REPO, 'examples'), ...(process.env.CENTRAL_VIDEOS_EXTRA || '').split(':').filter(Boolean).map((p) => path.resolve(p)), SAIDAS];
const GRUPOS = { 'dicas-reels': 'Dicas · Reels', 'dicas-stories': 'Dicas · Stories', 'dicas-feed': 'Dicas · Feed', pedidos: 'Pedidos', pagguro: 'Paggurotech', cortes: 'Cortes', marketing: 'Marketing e comunidade', nichos: 'Nichos de canal sem rosto', 'motion-remotion': 'Motion', serve: 'Motion', examples: 'Outros' };
const MAX_PEDIDOS = 300;
const ipDe = (req) => String(req.headers['cf-connecting-ip'] || req.socket.remoteAddress || '?');
const mudarPedido = (id, campos) => { const ps = ler('pedidos.json', []); const p = ps.find((x) => x.id === id); if (p) { Object.assign(p, campos); gravar('pedidos.json', ps); } };
fs.mkdirSync(DADOS, { recursive: true });

const ler = (nome, padrao) => { try { return JSON.parse(fs.readFileSync(path.join(DADOS, nome), 'utf8')); } catch { return padrao; } };
const gravar = (nome, v) => { const a = path.join(DADOS, nome); fs.writeFileSync(a + '.tmp', JSON.stringify(v, null, 2)); fs.renameSync(a + '.tmp', a); };
const txt = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);

function titulo(arquivo) {
  const t = path.basename(arquivo).replace(/\.(mp4|png)$/, '').replace(/^\d+[-_]/, '').replace(/[-_]+/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Data de criação: a do primeiro commit que adicionou o arquivo (a data do disco muda a cada troca de branch).
// Arquivo ainda sem commit usa a data do disco. Só leitura do histórico; refeito no máximo uma vez por minuto.
let datas = { em: 0, mapa: new Map() };
function criadoEm(arquivo) {
  if (Date.now() - datas.em > 60000) {
    const mapa = new Map();
    try {
      const saida = execFileSync('git', ['-c', 'core.quotepath=false', 'log', '--diff-filter=A', '--name-only', '--format=%x00%aI', '--', 'examples'], { cwd: REPO, encoding: 'utf8', maxBuffer: 32 * 1048576 });
      for (const bloco of saida.split('\0')) {
        const [data, ...arqs] = bloco.split('\n').map((l) => l.trim()).filter(Boolean);
        arqs.forEach((a) => mapa.set(a, data)); // o log vem do mais novo para o mais antigo: fica a primeira vez
      }
    } catch { /* sem git: fica a data do disco */ }
    datas = { em: Date.now(), mapa };
  }
  const git = datas.mapa.get(path.relative(REPO, arquivo).split(path.sep).join('/'));
  if (git) return { criado: git, fonte: 'commit' };
  const st = fs.statSync(arquivo);
  return { criado: new Date(Math.min(st.birthtimeMs || st.mtimeMs, st.mtimeMs)).toISOString(), fonte: 'arquivo' };
}

function videos() {
  const vistos = new Set(); const lista = []; const feitos = ler('pedidos.json', []);
  RAIZES.forEach((raiz, i) => {
    const anda = (dir) => {
      let itens = []; try { itens = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
      for (const it of itens.sort((a, b) => a.name.localeCompare(b.name))) {
        const p = path.join(dir, it.name);
        if (it.isDirectory()) anda(p);
        else if (/\.(mp4|png)$/.test(it.name) && it.name !== 'mvp.mp4') {
          const imagem = it.name.endsWith('.png');
          let pasta = path.basename(path.dirname(p));
          const chave = pasta + '/' + it.name;
          let nome = titulo(it.name);
          // Pacotes de dicas: examples/dicas-AAAA-MM/<formato>/<data>_<n>-<tema>/arquivo.mp4
          const partes = path.relative(raiz, p).split(path.sep);
          if (partes[0].startsWith('dicas-')) {
            nome = titulo(pasta.replace(/^[\d-]+_/, '') + '.mp4') + (partes[1] === 'stories' ? ' · ' + titulo(it.name).toLowerCase() : imagem ? ' · imagem ' + Number(it.name.slice(0, 2)) : '') + ' (' + pasta.slice(8, 10) + '/' + pasta.slice(5, 7) + ')';
            pasta = 'dicas-' + partes[1];
          }
          if (raiz === SAIDAS) { pasta = 'pedidos'; nome = feitos.find((x) => it.name.startsWith(x.id))?.tema || nome; }
          if (vistos.has(chave)) continue; vistos.add(chave);
          const rel = path.relative(raiz, p).split(path.sep).map(encodeURIComponent).join('/');
          lista.push({ id: chave, tipo: imagem ? 'imagem' : 'video', titulo: nome, grupo: GRUPOS[pasta] || pasta, url: `/v/${i}/${rel}`, mb: +(fs.statSync(p).size / 1048576).toFixed(1), ...criadoEm(p) });
        }
      }
    };
    anda(raiz);
  });
  const ordem = ['Pedidos', 'Dicas · Reels', 'Dicas · Stories', 'Dicas · Feed', 'Paggurotech', 'Cortes', 'Marketing e comunidade', 'Nichos de canal sem rosto', 'Motion'];
  return lista.sort((a, b) => (ordem.indexOf(a.grupo) + 99) % 99 - (ordem.indexOf(b.grupo) + 99) % 99);
}

const PACOTES = path.join(REPO, 'examples', 'pacotes');
function pacotes() {
  try { return fs.readdirSync(PACOTES).filter((f) => /^[\w.-]+\.zip$/.test(f)).map((f) => ({ nome: f, url: '/pacotes/' + f, mb: +(fs.statSync(path.join(PACOTES, f)).size / 1048576).toFixed(1) })); } catch { return []; }
}

function guias() {
  const dir = path.join(REPO, 'notas', 'guias'); let arqs = [];
  try { arqs = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort(); } catch { return []; }
  return arqs.map((f) => {
    const c = fs.readFileSync(path.join(dir, f), 'utf8');
    const campo = (k) => (c.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1]?.trim() || '';
    const resumo = (c.match(/^>\s*(.+)$/m) || [])[1] || '';
    return { numero: Number(campo('numero')), nome: f.replace(/\.md$/, ''), area: campo('area'), pasta: campo('pasta'), resumo: resumo.slice(0, 240) };
  });
}

function servirArquivo(req, res, arq, tipo) {
  let st; try { st = fs.statSync(arq); } catch { res.writeHead(404).end('Não encontrado'); return; }
  const h = { 'content-type': tipo, 'accept-ranges': 'bytes', 'cache-control': tipo.startsWith('video') ? 'public, max-age=300' : 'no-store' };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (m && (m[1] || m[2])) {
    let ini = m[1] ? Number(m[1]) : st.size - Number(m[2]); let fim = m[1] && m[2] ? Number(m[2]) : st.size - 1;
    ini = Math.max(0, ini); fim = Math.min(fim, st.size - 1);
    if (ini > fim) { res.writeHead(416, { 'content-range': `bytes */${st.size}` }).end(); return; }
    res.writeHead(206, { ...h, 'content-range': `bytes ${ini}-${fim}/${st.size}`, 'content-length': fim - ini + 1 });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(arq, { start: ini, end: fim }).pipe(res);
  }
  res.writeHead(200, { ...h, 'content-length': st.size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(arq).pipe(res);
}

const json = (res, cod, v) => { res.writeHead(cod, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(v)); };
function corpo(req, max = 16384) {
  return new Promise((ok, erro) => {
    let b = ''; req.on('data', (c) => { b += c; if (b.length > max) { erro(new Error('grande')); req.destroy(); } });
    req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { erro(e); } });
  });
}
let escritas = [];
const podeEscrever = () => { const agora = Date.now(); escritas = escritas.filter((t) => agora - t < 60000); if (escritas.length >= 30) return false; escritas.push(agora); return true; };

// Pedido que ficou como "rodando" quando o servidor caiu não está mais rodando.
{ const ps = ler('pedidos.json', []); if (ps.some((p) => p.estado === 'rodando')) { ps.forEach((p) => { if (p.estado === 'rodando') p.estado = 'interrompido'; }); gravar('pedidos.json', ps); } }

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'); const rota = url.pathname;
  try {
    if (req.method === 'GET' && rota === '/') return servirArquivo(req, res, path.join(AQUI, 'index.html'), 'text/html; charset=utf-8');
    if ((req.method === 'GET' || req.method === 'HEAD') && rota.startsWith('/v/')) {
      const [, , i, ...resto] = rota.split('/'); const raiz = RAIZES[Number(i)];
      if (!raiz) return json(res, 404, { erro: 'Não encontrado' });
      const arq = path.resolve(raiz, resto.map(decodeURIComponent).join('/'));
      if (!arq.startsWith(raiz + path.sep) || !/\.(mp4|png)$/.test(arq)) return json(res, 404, { erro: 'Não encontrado' });
      // ?baixar=nome.mp4 faz o navegador salvar o arquivo em vez de abrir.
      const baixar = url.searchParams.get('baixar');
      if (baixar !== null) res.setHeader('content-disposition', `attachment; filename="${/^[\w.-]+\.(mp4|png)$/.test(baixar) ? baixar : path.basename(arq)}"`);
      return servirArquivo(req, res, arq, arq.endsWith('.png') ? 'image/png' : 'video/mp4');
    }
    // A rota /prospeccao.csv foi removida em 11/12/2026 a pedido do Lucas: entregava os leads sem senha.
    if ((req.method === 'GET' || req.method === 'HEAD') && rota.startsWith('/pacotes/')) {
      const nome = path.basename(rota);
      if (!/^[\w.-]+\.zip$/.test(nome)) return json(res, 404, { erro: 'Não encontrado' });
      res.setHeader('content-disposition', `attachment; filename="${nome}"`);
      return servirArquivo(req, res, path.join(PACOTES, nome), 'application/zip');
    }
    if (req.method === 'GET' && rota === '/api/estado')
      return json(res, 200, { videos: videos(), pacotes: pacotes(), guias: guias(), pedidos: ler('pedidos.json', []), feedback: ler('feedback.json', {}), execucao: execucao(), prospeccao: { configurada: prospeccao().configurada } });
    // Executar e parar pedem a senha em toda chamada: não há sessão nem cookie.
    if (req.method === 'POST' && (rota === '/api/executar' || rota === '/api/parar')) {
      const b = await corpo(req);
      const negado = conferirSenha(ipDe(req), b.senha);
      if (negado) return json(res, 401, { erro: negado });
      if (rota === '/api/parar') { const erro = parar(); return erro ? json(res, 409, { erro }) : json(res, 200, { ok: true }); }
      const p = ler('pedidos.json', []).find((x) => x.id === txt(b.id, 40));
      if (!p) return json(res, 404, { erro: 'Pedido não encontrado.' });
      const erro = executar(p, (campos) => mudarPedido(p.id, campos));
      return erro ? json(res, 409, { erro }) : json(res, 200, { ok: true });
    }
    // Prospecção: o link dispara um agente que usa o Chrome deste Mac e escreve na planilha; por isso pede a senha.
    // A fila tem nome e resumo de leads, então até para ver é preciso a senha (a Central pode estar atrás de um tunnel).
    if (req.method === 'POST' && ['/api/prospectar', '/api/prospectar/parar', '/api/prospectar/estado', '/api/prospectar/limpar'].includes(rota)) {
      const b = await corpo(req);
      const negado = conferirSenha(ipDe(req), b.senha);
      if (negado) return json(res, 401, { erro: negado });
      if (rota === '/api/prospectar/limpar') limparHistorico();
      if (rota === '/api/prospectar/estado' || rota === '/api/prospectar/limpar') return json(res, 200, { prospeccao: prospeccao() });
      if (rota === '/api/prospectar/parar') { const erro = pararProspeccao(txt(b.id, 40)); return erro ? json(res, 409, { erro }) : json(res, 200, { prospeccao: prospeccao() }); }
      const r = prospectar(txt(b.link, 400));
      return r.erro ? json(res, 400, { erro: r.erro }) : json(res, 200, { prospeccao: prospeccao() });
    }
    // WhatsApp em lote: o serviço tools/whatsapp-lote escuta só em 127.0.0.1; a Central repassa, sempre com a senha.
    // Até o estado pede senha: mostra o QR Code (que conectaria o número) e o histórico com telefones.
    if (req.method === 'POST' && ['/api/whatsapp/estado', '/api/whatsapp/lote', '/api/whatsapp/parar', '/api/whatsapp/limpar', '/api/whatsapp/reconectar'].includes(rota)) {
      const b = await corpo(req, 120000);
      const negado = conferirSenha(ipDe(req), b.senha);
      if (negado) return json(res, 401, { erro: negado });
      const destino = rota.replace('/api/whatsapp', '');
      try {
        const r = await fetch(`http://127.0.0.1:${WHATSAPP_PORTA}${destino}`, destino === '/estado' ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ itens: b.itens, aprovadoPor: 'Central' }) });
        return json(res, r.status, await r.json());
      } catch { return json(res, 503, { erro: 'O serviço de WhatsApp não está ligado. Rode: npm start em tools/whatsapp-lote.' }); }
    }
    if (req.method === 'POST' && (rota === '/api/pedidos' || rota === '/api/feedback')) {
      if (!podeEscrever()) return json(res, 429, { erro: 'Muitos envios. Espere um minuto.' });
      const b = await corpo(req);
      if (rota === '/api/pedidos') {
        const tema = txt(b.tema, 300);
        if (tema.length < 3) return json(res, 400, { erro: 'Diga sobre o que é o pedido.' });
        const pedidos = ler('pedidos.json', []);
        if (pedidos.length >= MAX_PEDIDOS) return json(res, 400, { erro: 'Fila cheia.' });
        const p = { id: new Date().toISOString().replace(/\D/g, '').slice(0, 14) + '-' + Math.random().toString(16).slice(2, 6), quando: new Date().toISOString(), estado: 'na fila',
          tipo: txt(b.tipo, 40), tema, estilo: txt(b.estilo, 120), duracao: txt(b.duracao, 20), formato: txt(b.formato, 60), cta: txt(b.cta, 120),
          referencia: txt(b.referencia, 500), detalhes: txt(b.detalhes, 2000), refazer: txt(b.refazer, 200), prompt: txt(b.prompt, 6000) };
        pedidos.unshift(p); gravar('pedidos.json', pedidos);
        return json(res, 200, { pedido: p });
      }
      const id = txt(b.id, 200);
      if (!videos().some((v) => v.id === id)) return json(res, 400, { erro: 'Vídeo desconhecido.' });
      const fb = ler('feedback.json', {});
      const estado = ['aprovado', 'refazer'].includes(b.estado) ? b.estado : null;
      if (!estado && !txt(b.nota, 1)) delete fb[id]; else fb[id] = { estado, nota: txt(b.nota, 1000), quando: new Date().toISOString() };
      gravar('feedback.json', fb);
      return json(res, 200, { feedback: fb });
    }
    json(res, 404, { erro: 'Não encontrado' });
  } catch (e) { json(res, 400, { erro: 'Pedido inválido.' }); }
}).listen(PORT, '0.0.0.0', () => console.log(`Central em http://localhost:${PORT} · vídeos: ${RAIZES.join(', ')}`));
