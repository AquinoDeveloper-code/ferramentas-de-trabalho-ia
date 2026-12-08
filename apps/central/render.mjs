// Render do Remotion para os pedidos da Central. É o único comando de render liberado ao agente.
//   node apps/central/render.mjs still <Composicao> <frame>   -> PNG de prévia (metade do tamanho)
//   node apps/central/render.mjs video <Composicao>           -> MP4 final em examples/pedidos/<pedido>.mp4
//   node apps/central/render.mjs imagem <Composicao> <frame>  -> PNG final em examples/pedidos/<pedido>.png
// O nome do arquivo vem da variável CENTRAL_PEDIDO, definida pelo servidor; o agente não escolhe caminho de saída.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const RAIZ = path.resolve(import.meta.dirname, '../..');
const PROJETO = path.join(RAIZ, 'tools/motion-remotion');
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pedido = /^[\w-]{1,80}$/.test(process.env.CENTRAL_PEDIDO || '') ? process.env.CENTRAL_PEDIDO : 'avulso';
const [modo, comp, frame] = process.argv.slice(2);

if (!['still', 'video', 'imagem'].includes(modo) || !/^[A-Za-z][A-Za-z0-9-]{0,60}$/.test(comp || '') || (modo !== 'video' && !/^\d{1,5}$/.test(frame || ''))) {
  console.error('Uso: render.mjs still <Composicao> <frame> | render.mjs video <Composicao> | render.mjs imagem <Composicao> <frame>');
  process.exit(2);
}
// O render do Remotion só fecha bem aqui com o Chrome instalado.
const chrome = fs.existsSync(CHROME) ? ['--chrome-mode=chrome-for-testing', `--browser-executable=${CHROME}`] : [];
const saida = modo === 'still' ? path.join(PROJETO, 'output', 'previas', `${comp}-${frame}.png`) : path.join(RAIZ, 'examples', 'pedidos', pedido + (modo === 'imagem' ? '.png' : '.mp4'));
fs.mkdirSync(path.dirname(saida), { recursive: true });
const args = modo !== 'video'
  ? ['remotion', 'still', 'src/index.jsx', comp, saida, `--frame=${frame}`, ...(modo === 'still' ? ['--scale=0.5'] : []), '--log=error', ...chrome]
  : ['remotion', 'render', 'src/index.jsx', comp, saida, '--codec=h264', '--pixel-format=yuv420p', '--log=error', ...chrome];
const r = spawnSync('npx', args, { cwd: PROJETO, encoding: 'utf8', timeout: 15 * 60_000 });
const txt = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-25).join('\n');
if (r.status !== 0 || !fs.existsSync(saida)) { console.error(txt || 'Render falhou.'); process.exit(1); }
console.log(`${modo === 'still' ? 'Prévia' : modo === 'imagem' ? 'Imagem' : 'Vídeo'} em ${saida} (${fs.statSync(saida).size} bytes)`);
