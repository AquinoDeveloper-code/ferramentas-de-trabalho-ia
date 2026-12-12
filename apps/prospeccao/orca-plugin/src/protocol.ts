// Contrato entre o painel e o worker. O worker conversa com o app local (apps/prospeccao/server.mjs).
export {}

export interface Trabalho {
  id: string
  tipo?: string
  estado: string
  empresa?: string
  canal?: string
  prioridade?: string
  nota?: number
}

export interface Detalhe {
  id: string
  estado: string
  erro?: string | null
  etapas: { nome: string; estado: string; resumo?: string; modelo?: string; ms?: number }[]
  empresa?: string
  prioridade?: string
  nota?: number
  convite?: string
  mensagem?: string
  followup1?: string
  followup2?: string
  dor?: string
  ensaio?: string
  candidatos?: { empresa: string; url: string; encaixe?: number; motivo?: string }[]
}

declare module 'orca' {
  interface PluginRequests {
    'prospec.estado': { output: { ok: boolean; endereco: string; resumo: string } }
    'prospec.lista': { output: { trabalhos: Trabalho[] } }
    'prospec.detalhe': { input: { id: string }; output: Detalhe }
    'prospec.analisar': { input: { canal: string; link: string; texto: string; site: string }; output: { id?: string; erro?: string } }
  }
  interface PluginPanelEvents {
    'prospec.mudou': { id: string; estado: string }
  }
}
