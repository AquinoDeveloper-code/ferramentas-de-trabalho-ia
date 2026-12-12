// Cliente mínimo da API local do Ollama (http://127.0.0.1:11434), só com a biblioteca padrão do Node.
// chat() pede resposta em JSON validado por um JSON Schema (campo "format" do Ollama) e devolve o objeto.
const BASE = (process.env.OLLAMA_HOST || 'http://127.0.0.1:11434').replace(/\/$/, '');

async function post(rota, corpo, sinal, timeoutMs = 600_000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(new Error('tempo esgotado no Ollama')), timeoutMs);
  const parar = () => ctl.abort(new Error('interrompido'));
  sinal?.addEventListener('abort', parar);
  try {
    const r = await fetch(BASE + rota, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo), signal: ctl.signal });
    const txt = await r.text();
    if (!r.ok) throw new Error(`Ollama ${r.status}: ${txt.slice(0, 300)}`);
    return JSON.parse(txt);
  } finally {
    clearTimeout(t);
    sinal?.removeEventListener('abort', parar);
  }
}

export async function modelos() {
  try {
    const r = await fetch(BASE + '/api/tags', { signal: AbortSignal.timeout(3000) });
    const j = await r.json();
    return (j.models || []).map((m) => m.name);
  } catch {
    return null; // Ollama desligado
  }
}

export function disponivel(lista, nome) {
  if (!lista) return false;
  const n = nome.includes(':') ? nome : nome + ':latest';
  return lista.includes(n) || lista.includes(nome);
}

// mensagens: [{role, content, images?: [base64 sem prefixo]}]
export async function chat({ modelo, sistema, mensagens, schema, temperatura = 0.4, sinal }) {
  const corpo = {
    model: modelo,
    messages: [{ role: 'system', content: sistema }, ...mensagens],
    stream: false,
    format: schema,
    options: { temperature: temperatura, num_ctx: 16384 },
    keep_alive: '10m',
  };
  // Modelos com raciocínio (qwen3 etc.) respondem mais rápido e em JSON limpo sem a etapa de "pensar".
  if (/qwen3|deepseek-r1|gpt-oss/i.test(modelo)) corpo.think = false;
  const t0 = Date.now();
  const r = await post('/api/chat', corpo, sinal);
  let conteudo = r.message?.content || '';
  conteudo = conteudo.replace(/^```(?:json)?\s*|\s*```$/g, '').trim();
  let obj;
  try { obj = JSON.parse(conteudo); } catch { throw new Error(`${modelo} não devolveu JSON válido: ${conteudo.slice(0, 200)}`); }
  return { obj, ms: Date.now() - t0, modelo };
}

export async function embed(modelo, textos, sinal) {
  const r = await post('/api/embed', { model: modelo, input: textos, keep_alive: '10m' }, sinal, 300_000);
  return r.embeddings;
}
