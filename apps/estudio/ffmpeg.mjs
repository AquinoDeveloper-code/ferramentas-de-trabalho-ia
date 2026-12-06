// FFmpeg para os pedidos do Estúdio, preso à pasta do pedido. É o único jeito liberado ao agente de editar mídia.
//   node apps/estudio/ffmpeg.mjs -i referencia.mp4 -t 5 -vf scale=720:-2 saida/corte.mp4
// Roda com a pasta do pedido (ESTUDIO_PEDIDO) como diretório atual; só aceita caminhos relativos a ela.
import { spawnSync } from 'node:child_process';

const PEDIDO = process.env.ESTUDIO_PEDIDO;
const args = process.argv.slice(2);
if (!PEDIDO) { console.error('Sem pasta de pedido (ESTUDIO_PEDIDO).'); process.exit(2); }
// Nada de caminho absoluto, de subir de pasta, de endereço de rede ou de til, nem dentro de filtros.
const ruim = args.find((a) => /(^|[=:'"\s,;\[])[\/~]/.test(a) || a.includes('..') || /[a-z][a-z0-9+.-]*:\/\//i.test(a) || /^(concat|subfile|pipe|fd|data|crypto|tee):/i.test(a));
if (!args.length || ruim) { console.error(`Argumento recusado: ${ruim || '(vazio)'}. Use só caminhos relativos à pasta do pedido, como referencia.mp4 e saida/video.mp4.`); process.exit(2); }
const r = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', '-y', '-v', 'error', '-protocol_whitelist', 'file', ...args], { cwd: PEDIDO, encoding: 'utf8', timeout: 15 * 60_000 });
const txt = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-25).join('\n');
if (r.status !== 0) { console.error(txt || 'FFmpeg falhou.'); process.exit(1); }
console.log(txt || 'ok');
