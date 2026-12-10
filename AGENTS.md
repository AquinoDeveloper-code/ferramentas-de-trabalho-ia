# Fluxo de trabalho deste repositório

**Estado atual — 10/12/2026:** a automação “Processar fila de análises” foi pausada a pedido do usuário. Não reativar polling, encaminhar pendentes ou retomar análises sem novo pedido explícito. Preservar registros e relatórios. A coleta Radar open source às 06h é uma rotina separada; não foi desativada por esse pedido.

**Rodada manual autorizada:** o pedido “Conclua tudo que está pendente ou bloqueado” autoriza retomar os itens existentes em sequência, revisar relatórios e publicar resultados. Isso não reativa o agendamento do ChatGPT. O limite de quinze minutos descrito para acionamentos automáticos não limita esta execução manual solicitada até esgotar os itens.

Para novos links enviados pelo usuário: registre primeiro na fila persistente com tools/processing-queue/manager.py. Consulte docs/processing-queue/AGENTE_GESTOR.md. O usuário pediu um gestor exclusivo de fila, separado dos agentes de análise.

Não inicie mais de uma análise por vez nesse banco. Use reserva atômica, não somente mensagens entre agentes. Preserve os pedidos, deduplique tracking e mantenha foco em índices de carrossel. Em conflito de turno ou falha transitória, mantenha retry_wait; não afirme conclusão e não apague o pedido.

Banco privado neste Cloud: /workspace/.state/ferramentas-ia/queue.sqlite3. Se ausente, restaure não concluídos do snapshot docs/processing-queue/estado.json antes de adicionar. Nunca versione SQLite, leases, tokens de handoff, credenciais ou capturas pessoais.

O gestor organiza e encaminha, o analista reúne evidências e produz relatório, e o coordenador verifica e publica. Se o usuário solicitar apenas enfileirar, preserve os itens até encaminhamento autorizado. Não altere análises históricas para done apenas por existirem documentos parciais.

## Protocolo histórico de avanço (suspenso)

O usuário corrigiu o fluxo: a fila deve andar sem depender de novas mensagens. Quando uma análise for revisada/concluída ou bloqueada, encaminhe imediatamente o próximo elegível, um por vez. Não pare a rodada apenas porque processou um item. Leia docs/processing-queue/EXECUCAO_CONTINUA.md. O processador agendado verifica a fila a cada 10 minutos; a coleta do perfil às 06h é separada e só adiciona novidades. Bloqueios de um item não impedem os demais. A preferência atual de avanço automático substitui a antiga prática de um encaminhamento por mensagem/rodada.
