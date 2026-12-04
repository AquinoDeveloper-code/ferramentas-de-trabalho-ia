// Lê docs/guias em tempo de build. GUIA.txt é a fonte do texto; README.md e PDF são cópias de formato.
import fs from 'node:fs';
import path from 'node:path';
import { guias as meta, funcionalidades, ESTADOS } from '../data/catalogo.js';

const ROOT = path.resolve(process.cwd(), '../..');
const DIR = path.join(ROOT, 'docs/guias');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const linkify = (s) => esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:)]/g, (u) => `<a href="${u}" rel="noopener">${u}</a>`);

// Títulos de seção são linhas numeradas sem minúsculas ("3. PASSO A PASSO NO MACBOOK").
const isHeading = (l) => /^\d+\.\s+\S/.test(l) && l === l.toUpperCase() && l.length < 90;

function parse(txt) {
  const lines = txt.replace(/\r/g, '').split('\n');
  const titulo = lines.shift().trim();
  const blocks = [];
  let par = [];
  const flush = () => { if (par.length) blocks.push({ t: 'p', html: linkify(par.join('\n')) }); par = []; };
  for (const l of lines) {
    if (isHeading(l.trim())) { flush(); blocks.push({ t: 'h', text: l.trim() }); }
    else if (!l.trim()) flush();
    else par.push(l);
  }
  flush();
  return { titulo, blocks };
}

let cache;
export function todosGuias() {
  if (cache) return cache;
  cache = fs.readdirSync(DIR).filter((d) => fs.statSync(path.join(DIR, d)).isDirectory()).sort().map((slug) => {
    const m = meta[slug];
    if (!m) throw new Error(`Guia sem metadados em src/data/catalogo.js: ${slug}`);
    const dir = path.join(DIR, slug);
    const files = fs.readdirSync(dir);
    const txt = fs.readFileSync(path.join(dir, 'GUIA.txt'), 'utf8');
    const { titulo, blocks } = parse(txt);
    const soLegenda = /(vídeo e (o )?áudio|áudio e vídeo)[^.]*não foram verificados|sem acesso confirmado ao vídeo|não foi possível acessar o fluxo do vídeo/i.test(txt);
    const data = (txt.match(/\b(\d{2}\/\d{2}\/\d{4})\b/) || [])[1] || null;
    const fontes = [...new Set(txt.match(/https?:\/\/[^\s<]+[^\s<.,;:)]/g) || [])].filter((u) => !/localhost/.test(u));
    const ler = (f) => ({ arquivo: f, texto: fs.readFileSync(path.join(dir, f), 'utf8').trim() });
    return {
      slug, numero: slug.slice(0, 2), titulo, blocks, ...m,
      estadoNome: ESTADOS[m.estado],
      evidencia: soLegenda ? 'Só legenda' : 'Vídeo analisado',
      data, fontes,
      prompts: files.filter((f) => /^PROMPT.*\.txt$/i.test(f)).map(ler),
      extras: files.filter((f) => /\.txt$/i.test(f) && !/^(GUIA|PROMPT)/i.test(f)).map(ler),
      pdfs: files.filter((f) => /\.pdf$/i.test(f)),
      jsons: files.filter((f) => /\.json$/i.test(f)),
      funcionalidade: funcionalidades.find((x) => x.id === m.f),
    };
  });
  return cache;
}

export const guiasDe = (fid) => todosGuias().filter((g) => g.f === fid);
export const guia = (slug) => todosGuias().find((g) => g.slug === slug);
export const dominio = (u) => new URL(u).hostname.replace(/^www\./, '');
