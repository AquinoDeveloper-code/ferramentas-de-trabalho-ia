**Retomada manual atual — itens103–130:** o usuário autorizou seguir todos os28itens aguardando conclusão com baixo custo e muita qualidade. Reutilizar evidências válidas, processamento mecânico local, contextos curtos e revisão independente; um ativo por banco, publicação incremental, sem reativar agenda. Esta autorização substitui o limite123da rodada anterior e não abrange links futuros.

# Fluxo de trabalho deste repositório

**Autorização manual atual — fechar a lista77–123:** o usuário solicitou “Continue com os pendentes até fechar a lista”. Concluir a lista existente, acrescida dos novos links118–123 e do pedido “Continue”, de forma serial nesta execução, sem parar no antigo limite de15min. Reutilizar77pronto (retomado e concluído com lease válida), avançar78em diante, analisar posts93/108/117com mídia/carrossel reais e registrar bloqueios comprovados sem simular conclusão. Um ativo por banco, revisão antes de done e publicação incremental. Não reativa agenda nem concede autorização automática sobre links futuros.

**Rodada manual69–73 autorizada:** rodada concluída: carrosséis69/71com2/2 e7/7imagens e Reels70/72/73analisados. Total74itens,73concluídos e novoThreads74pendente, sem ativos/bloqueados. Lease73expirada recuperada pelaCLI; não reativa agenda nem abrange futuros links.

**Rodada manual60–68 autorizada em13/12/2026:** rodada encerrada: nove Reels revisados,68concluídos no total e novo69pendente. Interrupção no67recuperada por CLI antes de análise real. Nota Obsidian preparada sem recibo local. Não reativa agenda nem abrange futuros links.

**Rodada manual57–59 autorizada:** usuário solicitou análises detalhadas e publicação no repo e Obsidian. Rodada encerrada:57–59 revisados,59concluídos e zero pendentes. Nota completa para Obsidian preparada, sem recibo de cópia local. Entrega ao Mac exige recibo local; não reativa agenda nem autoriza futuros links.

**Rodada manual autorizada — 12/12/2026:** o usuário solicitou executar os pendentes42,43,48–56. Rodada encerrada: todos os11itens revisados,56concluídos e zero pendentes no fechamento. Nove Reels com mídia real e dois perfis com escopo inicial delimitado; esta autorização não reativa a agenda nem abrange futuros pedidos.

**Regra permanente de auditoria — 11/12/2026:** cada novo pedido recebido, decisão relevante, implementação, validação, erro e entrega desta colaboração deve ter síntese sanitizada em `auditoria/registros/*.md`, com manifesto por `python3 scripts/audit_journal.py record ...`. Nunca publicar conversa bruta, credenciais ou dados pessoais. Conferir com `check`. Atualizar contexto/ADRs quando o contrato mudar. Ferramentas e propostas de ferramentas autorizadas devem ter código/documentos no repo; publicar após revisão e confirmar SHA remoto. Destino Obsidian/Mac: `~/Documents/Lucas/Consultoria/auditoria`; Hub: https://pagguro-hub.firebaseapp.com/ . Só marcar entrega a cada destino com recibo próprio. Sem acesso ao Mac/Hub, registrar pendência, preparar artefatos e não declarar sincronização. Auditor separado revisa mudanças estruturais. Essa regra não reativa jobs pausados.

**Estado atual — 10/12/2026:** a automação “Processar fila de análises” foi pausada a pedido do usuário. Não reativar polling, encaminhar pendentes ou retomar análises sem novo pedido explícito. Preservar registros e relatórios. A coleta Radar open source às 06h é uma rotina separada; não foi desativada por esse pedido.

**Nova rodada manual autorizada — 11/12/2026:** a rodada “Rode os vídeos pendentes”/“Continue” concluiu os itens 30–41. Não a perpetue como autorização automática sobre futuros links. Agenda permanece pausada. Use Verification Store para proveniência quando aplicável e regenere o contexto após mudanças.

**Histórico anterior — 11/12/2026:** a rodada manual até o item 29 foi concluída. Depois, o Radar coletou 30–35 como pendentes sem autorização de análise nesse acionamento. Consulte [ORCA.md](ORCA.md) e [estado atual](docs/context/ESTADO_ATUAL.md) antes de agir. Não perpetue a autorização da rodada encerrada como polling ou autorização automática de novos candidatos. Ao mudar snapshot/catálogo/decisões, regenere `python3 scripts/orca_context.py` e confira `--check`.

Para novos links enviados pelo usuário: registre primeiro na fila persistente com tools/processing-queue/manager.py. Consulte docs/processing-queue/AGENTE_GESTOR.md. O usuário pediu um gestor exclusivo de fila, separado dos agentes de análise.

Não inicie mais de uma análise por vez nesse banco. Use reserva atômica, não somente mensagens entre agentes. Preserve os pedidos, deduplique tracking e mantenha foco em índices de carrossel. Em conflito de turno ou falha transitória, mantenha retry_wait; não afirme conclusão e não apague o pedido.

Banco privado neste Cloud: /workspace/.state/ferramentas-ia/queue.sqlite3. Se ausente, restaure não concluídos do snapshot docs/processing-queue/estado.json antes de adicionar. Nunca versione SQLite, leases, tokens de handoff, credenciais ou capturas pessoais.

O gestor organiza e encaminha, o analista reúne evidências e produz relatório, e o coordenador verifica e publica. Se o usuário solicitar apenas enfileirar, preserve os itens até encaminhamento autorizado. Não altere análises históricas para done apenas por existirem documentos parciais.

## Protocolo histórico de avanço (suspenso)

O usuário corrigiu o fluxo: a fila deve andar sem depender de novas mensagens. Quando uma análise for revisada/concluída ou bloqueada, encaminhe imediatamente o próximo elegível, um por vez. Não pare a rodada apenas porque processou um item. Leia docs/processing-queue/EXECUCAO_CONTINUA.md. O processador agendado verifica a fila a cada 10 minutos; a coleta do perfil às 06h é separada e só adiciona novidades. Bloqueios de um item não impedem os demais. A preferência atual de avanço automático substitui a antiga prática de um encaminhamento por mensagem/rodada.

Links `threads.com/share/ID` agora podem ser registrados como `threads_share`; não inferir destino ou conteúdo nem iniciar análise por mero registro. Outros caminhos Threads não são suportados.
