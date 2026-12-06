// Render do Remotion para os pedidos do Estúdio. É o único comando de render liberado ao agente.
//   node apps/estudio/render.mjs still <Composicao> <frame>   -> PNG de prévia (metade do tamanho)
//   node apps/estudio/render.mjs video <Composicao>           -> MP4 final em <pedido>/saida/video.mp4
//   node apps/estudio/render.mjs imagem <Composicao> <frame>  -> PNG final, tamanho cheio, em <pedido>/saida/imagem.png
// A pasta do pedido vem da variável ESTUDIO_PEDIDO; sem ela, usa tools/motion-remotion/output.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const PROJETO = path.resolve(import.meta.dirname, '../../tools/motion-remotion');
const PEDIDO = process.env.ESTUDIO_PEDIDO || path.join(PROJETO, 'output');
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [modo, comp, frame] = process.argv.slice(2);

if (!['still', 'video', 'imagem'].includes(modo) || !/^[A-Za-z][A-Za-z0-9-]{0,60}$/.test(comp || '') || (modo !== 'video' && !/^\d{1,5}$/.test(frame || ''))) {
  console.error('Uso: render.mjs still <Composicao> <frame> | render.mjs video <Composicao> | render.mjs imagem <Composicao> <frame>');
  process.exit(2);
}
// O render do Remotion só fecha bem aqui com o Chrome instalado (ver README do motion-remotion).
const chrome = fs.existsSync(CHROME) ? ['--chrome-mode=chrome-for-testing', `--browser-executable=${CHROME}`] : [];
const saida = modo === 'still' ? path.join(PEDIDO, 'previas', `${comp}-${frame}.png`) : path.join(PEDIDO, 'saida', modo === 'imagem' ? 'imagem.png' : 'video.mp4');
fs.mkdirSync(path.dirname(saida), { recursive: true });
const args = modo !== 'video'
  ? ['remotion', 'still', 'src/index.jsx', comp, saida, `--frame=${frame}`, ...(modo === 'still' ? ['--scale=0.5'] : []), ...chrome]
  : ['remotion', 'render', 'src/index.jsx', comp, saida, '--codec=h264', '--pixel-format=yuv420p', '--log=error', ...chrome];
const r = spawnSync('npx', args, { cwd: PROJETO, encoding: 'utf8', timeout: 15 * 60_000 });
const txt = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-25).join('\n');
if (r.status !== 0 || !fs.existsSync(saida)) { console.error(txt || 'Render falhou.'); process.exit(1); }
console.log(`${modo === 'still' ? 'Prévia' : modo === 'imagem' ? 'Imagem' : 'Vídeo'} em ${saida} (${fs.statSync(saida).size} bytes)`);
