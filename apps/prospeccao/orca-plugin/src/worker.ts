// Worker do painel: fala com o app local de prospecção por HTTP em 127.0.0.1 e avisa o painel
// quando uma análise muda de estado. Não guarda lead: tudo vem do app, que mantém só em memória.
import type { OrcaWorkerApi } from 'orca/worker'
import type { Detalhe, Trabalho } from './protocol'

async function base(orca: OrcaWorkerApi): Promise<string> {
  const v = await orca.settings.get('endereco')
  const s = typeof v === 'string' && v ? v : 'http://127.0.0.1:4330'
  return s.replace(/\/$/, '')
}

async function api(orca: OrcaWorkerApi, rota: string, corpo?: unknown): Promise<any> {
  const r = await fetch((await base(orca)) + rota, {
    method: corpo ? 'POST' : 'GET',
    headers: { 'content-type': 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined,
    signal: AbortSignal.timeout(10_000)
  })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(j.erro || `HTTP ${r.status}`), { code: 'app_erro' })
  return j
}

const vigiando = new Map<string, string>()
let timer: ReturnType<typeof setTimeout> | null = null

function vigiar(orca: OrcaWorkerApi, id: string): void {
  vigiando.set(id, '')
  if (timer) return
  const passo = async (): Promise<void> => {
    for (const [tid, antes] of vigiando) {
      try {
        const t = await api(orca, `/api/trabalhos/${tid}`)
        const chave = `${t.estado}:${t.etapas?.length ?? 0}`
        if (chave !== antes) { vigiando.set(tid, chave); orca.panels.post('prospec.mudou', { id: tid, estado: t.estado }) }
        if (!['na fila', 'rodando'].includes(t.estado)) {
          vigiando.delete(tid)
          if (t.estado === 'pronto') void orca.notifications.show({ title: 'Prospecção', body: `${t.resultado?.lead?.empresa || 'Lead'} pronto` }).catch(() => {})
        }
      } catch { vigiando.delete(tid) }
    }
    timer = vigiando.size ? setTimeout(passo, 3000) : null
  }
  timer = setTimeout(passo, 1500)
}

export default function activate(orca: OrcaWorkerApi): void {
  orca.panels.handle('prospec.estado', async () => {
    const endereco = await base(orca)
    try {
      const s = await api(orca, '/api/estado')
      const faltando = s.faltando?.length ? ` · falta baixar ${s.faltando.join(', ')}` : ''
      return { ok: !!s.ollama, endereco, resumo: `${s.empresa} · Ollama ${s.ollama ? 'ligado' : 'desligado'} · cofre ${s.contexto?.trechos ?? 0} trechos${faltando}` }
    } catch {
      return { ok: false, endereco, resumo: 'O app não está aberto. Rode apps/prospeccao/iniciar.command.' }
    }
  })

  orca.panels.handle('prospec.lista', async () => {
    const j = await api(orca, '/api/trabalhos')
    for (const t of j.trabalhos as Trabalho[]) if (['na fila', 'rodando'].includes(t.estado)) vigiar(orca, t.id)
    return { trabalhos: j.trabalhos }
  })

  orca.panels.handle('prospec.detalhe', async ({ id }): Promise<Detalhe> => {
    const t = await api(orca, `/api/trabalhos/${encodeURIComponent(id)}`)
    const r = t.resultado || {}
    const x = r.texto || {}
    const e = (r.ensaios || []).find((v: any) => v.versao === r.versao_escolhida)
    return {
      id: t.id, estado: t.estado, erro: t.erro,
      etapas: (t.etapas || []).map((s: any) => ({ nome: s.nome, estado: s.estado, resumo: s.resumo, modelo: s.modelo, ms: s.ms })),
      empresa: r.lead?.empresa, prioridade: r.prioridade, nota: r.nota,
      convite: x.nota_conexao, mensagem: x.primeira_mensagem, followup1: x.followup_1, followup2: x.followup_2, dor: x.dor_provavel,
      ensaio: e ? `${e.responderia} · ${e.nota}/10 · ${e.resposta_provavel || ''}` : undefined,
      candidatos: (r.candidatos || []).map((c: any) => ({ empresa: c.empresa || c.titulo || c.url, url: c.url, encaixe: c.encaixe, motivo: c.motivo }))
    }
  })

  orca.panels.handle('prospec.analisar', async (input) => {
    try {
      const j = await api(orca, '/api/analisar', input)
      vigiar(orca, j.id)
      return { id: j.id }
    } catch (e: any) {
      return { erro: e.message }
    }
  })
}
