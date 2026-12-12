// Painel "Prospecção" no Orca. Conversa com o app local pelo worker (src/worker.ts).
// As mensagens aparecem em blocos de código para copiar; nada é enviado a ninguém daqui.
import {
  atom, Badge, Button, Callout, Card, CodeView, Collapsible, EmptyState, host, KeyValue, List, ListItem,
  plugin, read, Row, Select, set, Spinner, Stack, Text, Textarea, Input, type PanelContext
} from 'orca'
import type { Detalhe, Trabalho } from './protocol'

const estado = atom<{ ok: boolean; endereco: string; resumo: string } | null>(null)
const lista = atom<Trabalho[]>([])
const aberto = atom<Detalhe | null>(null)
const canal = atom('canal', 'instagram')
const link = atom('link', '')
const texto = atom('texto', '')
const site = atom('site', '')
const erro = atom<string>('')
const enviando = atom(false)

async function recarregar(): Promise<void> {
  set(estado, await plugin.request('prospec.estado'))
  try { set(lista, (await plugin.request('prospec.lista')).trabalhos) } catch { set(lista, []) }
  const a = read(aberto)
  if (a) await abrir(a.id)
}

async function abrir(id: string): Promise<void> {
  try { set(aberto, await plugin.request('prospec.detalhe', { id })) } catch (e: any) { set(erro, e.message) }
}

async function analisar(): Promise<void> {
  set(erro, '')
  set(enviando, true)
  const r = await plugin.request('prospec.analisar', { canal: read(canal), link: read(link).trim(), texto: read(texto), site: read(site).trim() })
  set(enviando, false)
  if (r.erro) { set(erro, r.erro); return }
  set(link, ''); set(texto, ''); set(site, '')
  if (r.id) await abrir(r.id)
  await recarregar()
}

export function setup(ctx: PanelContext): void {
  ctx.subscriptions.push(plugin.on('prospec.mudou', () => { void recarregar() }))
  void recarregar()
}

const tom = (p?: string) => (p === 'A' ? 'success' : p === 'B' ? 'warning' : 'neutral') as const

function Detalhes({ d }: { d: Detalhe }) {
  const rodando = ['na fila', 'rodando'].includes(d.estado)
  return (
    <Card title={d.empresa || 'Análise'} description={d.estado}>
      <Stack gap="sm">
        {d.prioridade ? <Row gap="xs"><Badge tone={tom(d.prioridade)}>{`${d.prioridade} · ${d.nota}/20`}</Badge>{d.ensaio ? <Text muted size="xs">{`Ensaio: ${d.ensaio}`}</Text> : null}</Row> : null}
        {rodando ? <Spinner label="Os agentes estão trabalhando" /> : null}
        <KeyValue items={d.etapas.map((e) => ({ label: `${e.estado === 'ok' ? '✓' : e.estado === 'erro' ? '✕' : '…'} ${e.nome}`, value: e.resumo || '' }))} />
        {d.erro ? <Callout tone="danger">{d.erro}</Callout> : null}
        {d.convite ? <CodeView label="Convite de conexão" code={d.convite} wrap /> : null}
        {d.mensagem ? <CodeView label="Primeira mensagem" code={d.mensagem} wrap /> : null}
        {d.followup1 ? <Collapsible title="Follow-ups"><Stack gap="xs"><CodeView label="D+3" code={d.followup1} wrap />{d.followup2 ? <CodeView label="D+7 a D+10" code={d.followup2} wrap /> : null}</Stack></Collapsible> : null}
        {d.dor ? <Text size="sm">{`Dor provável: ${d.dor}`}</Text> : null}
        {d.candidatos?.length ? (
          <List label="Possíveis clientes">
            {d.candidatos.map((c) => (
              <ListItem title={`${c.encaixe ?? '-'}/10 · ${c.empresa}`} description={c.motivo || c.url} icon="link" onPress={() => { void host.shell.openExternal({ url: c.url }) }} />
            ))}
          </List>
        ) : null}
      </Stack>
    </Card>
  )
}

export default function Panel() {
  const s = read(estado)
  const ts = read(lista)
  const d = read(aberto)
  return (
    <Stack gap="md">
      <Row justify="between">
        <Text weight="semibold">Prospecção local</Text>
        <Row gap="xs">
          <Button size="sm" variant="ghost" icon="refresh" onPress={recarregar}>Atualizar</Button>
          <Button size="sm" variant="ghost" icon="open-external" onPress={() => { if (s) void host.shell.openExternal({ url: s.endereco }) }}>App</Button>
        </Row>
      </Row>
      {s ? <Callout tone={s.ok ? 'success' : 'warning'}>{s.resumo}</Callout> : <Spinner label="Conectando" />}

      <Card title="Novo lead" description="Cole o texto do perfil (ou use o botão Mandar para a Prospecção no navegador).">
        <Stack gap="sm">
          <Select label="Canal" value={read(canal)} options={[{ value: 'instagram', label: 'Instagram' }, { value: 'linkedin', label: 'LinkedIn' }]} onChange={(v) => set(canal, v)} />
          <Input label="Link do perfil" placeholder="https://www.instagram.com/empresa/" value={read(link)} onChange={(v) => set(link, v)} />
          <Textarea label="Texto do perfil" rows={5} value={read(texto)} onChange={(v) => set(texto, v)} />
          <Input label="Site (opcional)" value={read(site)} onChange={(v) => set(site, v)} />
          {read(erro) ? <Callout tone="danger">{read(erro)}</Callout> : null}
          <Button tone="accent" disabled={read(enviando) || !s?.ok} onPress={analisar}>Analisar lead</Button>
        </Stack>
      </Card>

      {d ? <Detalhes d={d} /> : null}

      {ts.length ? (
        <List label="Desta sessão do app">
          {ts.map((t) => (
            <ListItem title={`${t.prioridade ? `${t.prioridade} ${t.nota} · ` : ''}${t.empresa || t.id}`} description={`${t.canal || ''} · ${t.estado}`} current={d?.id === t.id} onPress={() => abrir(t.id)} />
          ))}
        </List>
      ) : <EmptyState title="Nenhuma análise ainda" description="Os leads ficam só na memória do app e somem quando ele fecha." />}
    </Stack>
  )
}
