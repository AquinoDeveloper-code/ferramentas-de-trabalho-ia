// Copia para public/ o que o portal serve sem transformar: PDFs, TXT e JSON dos guias,
// as duas ferramentas de navegador e o vídeo de exemplo. A fonte continua em docs/, tools/ e examples/.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const pub = path.resolve(import.meta.dirname, '../public');

function copy(from, to, filter = () => true) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true, filter: (src) => fs.statSync(src).isDirectory() || filter(src) });
}

copy(path.join(root, 'docs/guias'), path.join(pub, 'arquivos'), (f) => /\.(pdf|txt|json)$/i.test(f));
const web = (f) => /\.(html|js|css)$/i.test(f);
copy(path.join(root, 'tools/editor-de-capas'), path.join(pub, 'tools/editor-de-capas'), web);
copy(path.join(root, 'tools/npc-memory-lab'), path.join(pub, 'tools/npc-memory-lab'), web);
copy(path.join(root, 'examples/motion-remotion'), path.join(pub, 'exemplos/motion-remotion'));
console.log('Arquivos sincronizados em public/.');
