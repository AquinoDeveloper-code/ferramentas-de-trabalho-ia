// Base de conhecimento dos agentes: notas em Markdown (por exemplo, um cofre do Obsidian).
// - "sempre": arquivos lidos inteiros em toda análise (regras da empresa, método de contato).
// - "busca": arquivos ou pastas divididos em trechos, indexados com um modelo de embeddings do Ollama;
//   para cada lead entram só os trechos mais parecidos com o segmento e os sinais dele.
// O índice fica em dados/indice-contexto.json (fora do Git) e é refeito só para arquivos que mudaram.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { embed } from './ollama.mjs';

const MAX_TRECHO = 1400;
const IGNORAR = /(^|\/)(\.obsidian|\.git|node_modules|\.trash)(\/|$)/;

const expandir = (p) => p.replace(/^~(?=\/|$)/, process.env.HOME || '');

function listar(alvo) {
  const p = expandir(alvo);
  if (!fs.existsSync(p)) return [];
  const st = fs.statSync(p);
  if (st.isFile()) return p.endsWith('.md') ? [p] : [];
  const out = [];
  for (const nome of fs.readdirSync(p)) {
    const f = path.join(p, nome);
    if (IGNORAR.test(f)) continue;
    out.push(...listar(f));
  }
  return out;
}

const semFrontmatter = (t) => t.replace(/^---\n[\s\S]*?\n---\n/, '');

function trechos(arquivo, texto) {
  const titulo = path.basename(arquivo, '.md');
  const blocos = semFrontmatter(texto).split(/\n(?=#{1,3} )/);
  const out = [];
  for (const b of blocos) {
    let resto = b.trim();
    while (resto.length) {
      let corte = resto.length <= MAX_TRECHO ? resto.length : resto.lastIndexOf('\n', MAX_TRECHO);
      if (corte < MAX_TRECHO / 3) corte = MAX_TRECHO;
      const pedaco = resto.slice(0, corte).trim();
      if (pedaco.length > 40) out.push({ fonte: titulo, texto: pedaco });
      resto = resto.slice(corte).trim();
    }
  }
  return out;
}

const cos = (a, b) => {
  let s = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { s += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return s / (Math.sqrt(na * nb) || 1);
};

export class Contexto {
  constructor({ sempre = [], busca = [], modeloEmbed, cache }) {
    this.sempreArqs = sempre.flatMap(listar);
    this.buscaArqs = busca.flatMap(listar);
    this.modeloEmbed = modeloEmbed;
    this.cache = cache;
    this.itens = [];
    this.pronto = false;
    this.erro = null;
  }

  textoSempre() {
    return this.sempreArqs.map((f) => `### ${path.basename(f, '.md')}\n${semFrontmatter(fs.readFileSync(f, 'utf8')).trim()}`).join('\n\n');
  }

  async indexar() {
    try {
      const antigo = fs.existsSync(this.cache) ? JSON.parse(fs.readFileSync(this.cache, 'utf8')) : {};
      if (antigo.modelo !== this.modeloEmbed) antigo.arquivos = {};
      const arquivos = {};
      for (const f of this.buscaArqs) {
        const texto = fs.readFileSync(f, 'utf8');
        const hash = crypto.createHash('sha1').update(texto).digest('hex');
        const velho = antigo.arquivos?.[f];
        if (velho?.hash === hash) { arquivos[f] = velho; continue; }
        const ts = trechos(f, texto);
        const vetores = [];
        for (let i = 0; i < ts.length; i += 16) vetores.push(...(await embed(this.modeloEmbed, ts.slice(i, i + 16).map((t) => `${t.fonte}\n${t.texto}`))));
        arquivos[f] = { hash, trechos: ts.map((t, i) => ({ ...t, v: vetores[i] })) };
      }
      fs.mkdirSync(path.dirname(this.cache), { recursive: true });
      fs.writeFileSync(this.cache, JSON.stringify({ modelo: this.modeloEmbed, arquivos }));
      this.itens = Object.values(arquivos).flatMap((a) => a.trechos);
      this.pronto = true;
      this.erro = null;
    } catch (e) {
      this.erro = e.message;
    }
    return this;
  }

  async buscar(consulta, k = 6, sinal) {
    if (!this.pronto || !this.itens.length) return [];
    const [q] = await embed(this.modeloEmbed, [consulta], sinal);
    return this.itens
      .map((t) => ({ fonte: t.fonte, texto: t.texto, nota: cos(q, t.v) }))
      .sort((a, b) => b.nota - a.nota)
      .slice(0, k);
  }

  resumo() {
    return { sempre: this.sempreArqs.length, arquivos: this.buscaArqs.length, trechos: this.itens.length, pronto: this.pronto, erro: this.erro };
  }
}
