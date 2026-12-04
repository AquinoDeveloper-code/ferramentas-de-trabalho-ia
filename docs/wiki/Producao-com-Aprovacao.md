# Produção semanal com aprovação

[Início](Inicio.md) · [Guia completo](../guias/17-producao-semanal-agentes/README.md)

A referência DgfoDpDhlwZ apresenta uma oferta de equipe de agentes. O estudo se baseia na legenda pública; não verifica o áudio, a equipe privada ou o tempo de instalação anunciado.

## Fluxo proposto

Briefing → fontes → roteiro → assets/voz → render → revisão → aprovação da versão → agendamento → publicação → confirmação.

Uma função por etapa pode bastar. Múltiplos agentes não substituem contratos, persistência e tratamento de erros.

| Componente | Estado nesta coleção |
|---|---|
| Render Remotion | Demo local disponível |
| Pesquisa, TTS e alinhamento | Guias; integração pendente |
| Aprovação por versão/hash | Proposta de arquitetura |
| Fila e agendamento | Não implementados |
| Conectores Instagram/TikTok/YouTube | Não conectados |

A aprovação proposta inclui hash do vídeo, texto, conta de destino e horário. Mudanças invalidam o registro. Cada plataforma tem estado próprio; um timeout exige conciliação antes de retentar, para evitar duplicatas.

Comece com um único vídeo e publicação manual. Só amplie para sete itens e conectores oficiais após validar qualidade, custos e permissões da conta. Agendar não é confirmar publicação; o histórico deve preservar a diferença.

O guia inclui fontes oficiais, nove responsabilidades sugeridas e um prompt de planejamento. Não redistribui a equipe anunciada.
