# Fluxo de trabalho deste repositório

Para novos links enviados pelo usuário: registre primeiro na fila persistente com tools/processing-queue/manager.py. Consulte docs/processing-queue/AGENTE_GESTOR.md. O usuário pediu um gestor exclusivo de fila, separado dos agentes de análise.

Não inicie mais de uma análise por vez nesse banco. Use reserva atômica, não somente mensagens entre agentes. Preserve os pedidos, deduplique tracking e mantenha foco em índices de carrossel. Em conflito de turno ou falha transitória, mantenha retry_wait; não afirme conclusão e não apague o pedido.

Banco privado neste Cloud: /workspace/.state/ferramentas-ia/queue.sqlite3. Se ausente, restaure não concluídos do snapshot docs/processing-queue/estado.json antes de adicionar. Nunca versione SQLite, leases, tokens de handoff, credenciais ou capturas pessoais.

O gestor organiza e encaminha, o analista reúne evidências e produz relatório, e o coordenador verifica e publica. Se o usuário solicitar apenas enfileirar, preserve os itens até encaminhamento autorizado. Não altere análises históricas para done apenas por existirem documentos parciais.
