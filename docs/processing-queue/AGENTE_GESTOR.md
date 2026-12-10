# Agente gestor da fila

**Estado atual — 10/12/2026:** a automação “Processar fila de análises” foi pausada a pedido do usuário. Não reativar polling, encaminhar pendentes ou retomar análises sem novo pedido explícito. Preservar registros e relatórios. A coleta Radar open source às 06h é uma rotina separada; não foi desativada por esse pedido.

Responsabilidade exclusiva: receber, registrar, deduplicar, priorizar e encaminhar pedidos. Não analisar mídia, escrever conclusões sobre conteúdo, instalar ferramentas ou publicar no GitHub. Um agente de análise separado produz os resultados; o coordenador publica após validar.

## Estado durável

- CLI: `tools/processing-queue/manager.py`.
- Banco deste ambiente: `/workspace/.state/ferramentas-ia/queue.sqlite3`, fora do Git.
- Snapshot público sanitizado: `docs/processing-queue/estado.json`.
- Handoffs e tokens: `/workspace/.state/ferramentas-ia/handoffs/`, fora do Git.
- Monitoramento confirmado: @radaropensource às 06h, America/Sao_Paulo. A agenda é uma automação do ChatGPT; o banco apenas registra sua configuração. A CLI não cria agendamentos.

## Protocolo de cada rodada

1. Reconciliar URLs humanas novas que tenham chegado entre acionamentos; ignorar corpos de automação e referências históricas já analisadas. Persistir cada URL recebida com `add` antes de tentar acessar conteúdo. Tracking é descartado; índices de imagens são preservados e reunidos. O mesmo endereço não gera múltiplos itens por ter sido repetido numa captura.
2. Se o banco tiver sido perdido, usar `restore --snapshot docs/processing-queue/estado.json` para recuperar pedidos não concluídos. Não copiar leases/tokens antigos para uma execução nova. Restore não sobrescreve estados atuais nem reabre automaticamente itens concluídos.
3. Consultar `list`. Só pode existir um item `dispatched` ou `analyzing` por banco. A restrição SQLite e a transação fazem a reserva, não uma checagem informal em memória.
4. Executar `claim --worker gestor-fila`. Persistir a saída em handoff privado e enviar esse handoff a um agente de análise. Se retornar active_job, não lançar outro analista.
5. O analista assume com `start --id N --token TOKEN`; renova por `heartbeat` se necessário. O gestor só acompanha estado. Não imprimir tokens em respostas, snapshots ou arquivos públicos.
6. Em `turn already active`, registrar `fail --reason turn_already_active`. O pedido fica em retry_wait, com intervalo crescente, até cinco tentativas automáticas; depois bloqueado para revisão. Não repetir incessantemente e não apagar.
7. Em conteúdo não acessível, registrar bloqueio ou resultado parcial com impedimento explícito; não marcar análise completa só por haver legenda ou prévia. Conclusão exige arquivo real, não vazio, e revisão do escopo solicitado.
8. Após revisar o relatório do analista, o coordenador usa `advance` para concluir/bloquear e reservar o próximo elegível imediatamente. `complete` isolado só encerra o item, não é a rotina de drenagem. Um novo índice de imagem recebido durante a execução exige seguimento; a CLI não o perde ao concluir o foco anterior.
9. Exportar snapshot após mudanças, sem tokens, donos de lease ou IDs internos de agenda. Atualizar README da fila e informar pendências. Publicação no GitHub é trabalho do coordenador e não altera estados para done por si só.

## Monitoramento do perfil

A rodada diária consulta somente material público disponível. Confirmar URLs de posts antes de adicionar. Deduplicar com a mesma CLI. Se Instagram bloquear ou não expuser o feed, registrar o impedimento; não declarar que não há novidades. Posts fixados ou ordem do feed não devem ser presumidos cronologia completa.

Quando acionado pelo processador, o gestor pode encaminhar vários itens por rodada, SEMPRE em sequência e respeitando a reserva de apenas um ativo. O coletor das 06h somente registra novidades; o processador a cada 10 minutos faz os encaminhamentos. Conclusão ou bloqueio libera encaminhamento imediato do próximo; não espere nova mensagem. O gestor não analisa conteúdo dentro do próprio papel. Não envia comentários ou DMs. A rotina está confirmada para 06h de Brasília; mudança de fuso depende de instrução do usuário.

## Limites

Este protocolo reduz duplicações e preserva pedidos recebidos. Não corrige o servidor do Codex nem intercepta mensagens que a plataforma não entregou ao agente. O agente colaborativo desta sessão não é um daemon; a rotina agendada é o mecanismo que desperta novas rodadas. A fila não chama sozinha uma API de modelo: o coordenador/agente faz o encaminhamento real.

## Continuidade e recuperação

Siga [EXECUCAO_CONTINUA.md](EXECUCAO_CONTINUA.md). O processador agendado checa a fila a cada 10 minutos e drena os elegíveis sem parar no primeiro. A coleta às 06h não disputa o papel de análise. Reserva não iniciada vence após 180 s por padrão; `start` estende para 900 s. Analistas renovam a reserva a cada 5 minutos durante trabalho longo. Nunca tome uma reserva válida de outro trabalhador. Se atingir15min de rodada, termine o item atual e não reserve outro; o próximo acionamento retoma os restantes.
