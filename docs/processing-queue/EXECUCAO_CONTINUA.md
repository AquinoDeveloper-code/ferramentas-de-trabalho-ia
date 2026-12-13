# Execução contínua da fila

**Estado atual — 10/12/2026:** a automação “Processar fila de análises” foi pausada a pedido do usuário. Não reativar polling, encaminhar pendentes ou retomar análises sem novo pedido explícito. Preservar registros e relatórios. A coleta Radar open source às 06h é uma rotina separada; não foi desativada por esse pedido.

O protocolo abaixo documenta o fluxo anterior. A automação **Processar fila de análises**, antes configurada a cada dez minutos, está pausada. A rotina **Radar open source** permanece às **06h** e somente coleta URLs novas; não disputa a reserva de análise.

## Uma rodada real

0. Antes da consulta, confira URLs novas em mensagens humanas recentes da conversa, inclusive as que ficaram entre acionamentos automáticos. Ignore corpos de automação e exemplos citados em instruções. Registre o que ainda não está no banco; não reimporte análises históricas documentadas nem reabra done. Se o histórico recente não estiver disponível à rodada, declare esse limite.
1. Abra o banco privado `/workspace/.state/ferramentas-ia/queue.sqlite3`. Restaure pendências do snapshot se estiver ausente. Consulte a fila; a própria CLI recupera leases vencidos.
2. Se houver `dispatched` ou `analyzing` com reserva válida, não crie outro analista. Se existir relatório pronto deixado por esse trabalhador, o coordenador pode revisá-lo e encerrar usando o token privado correspondente; nunca invente o token ou tome a reserva de um agente ainda trabalhando.
3. Gestor faz `claim` e entrega o handoff privado a UM analista. O analista executa `start`, reúne evidências e devolve relatório. Coordenador revisa se o foco pedido foi atendido.
4. Conclusão: use `advance --outcome done --result ARQUIVO --worker gestor-fila --handoff CAMINHO_PRIVADO`, com ID/token atuais. O comando conclui e reserva imediatamente o próximo elegível. Envie o novo handoff ao analista. Repita sem esperar mensagem.
5. Bloqueio: preserve relatório parcial e use `advance --outcome blocked --reason source_unavailable --result PARCIAL ...`. Falha transitória usa `--outcome retry` e código pertinente. O item não é apagado; o próximo elegível segue. Um bloqueio não deve parar a fila toda.
6. Se `next.claimed` for false, leia reason: `active_job` significa que outro coordenador ganhou a reserva; `no_ready_job` significa vazio, somente bloqueados ou retentativas ainda fora do horário. Pare sem forçar concorrência. Não prometa conclusão de bloqueados.
7. Execute `list --export docs/processing-queue/estado.json --markdown docs/processing-queue/FILA.md` a partir da raiz para atualizar JSON e tabela juntos. Atualize snapshot/tabela e publique resultados próprios após revisão. Não publique banco, token, capturas privadas ou mídia externa. Falha de publicação é separada de falha de análise; preserve o relatório e registre o impedimento de sincronização.

## Limite de rodada e reservas

- Uma reserva por banco, imposta por SQLite.
- Reserva inicial de encaminhamento: **180 segundos** por padrão.
- Ao iniciar, prazo da análise: **900 segundos**, renovável com heartbeat. Em trabalho longo, renove a cada 5 minutos.
- Uma rodada trabalha até esgotar elegíveis, ou até cerca de 15 minutos. Ao chegar ao limite, termine/registe o item atual e use `complete`/`fail` sem reservar outro; o próximo acionamento busca o restante.
- Retentativa usa backoff. Se não está no horário, não durma bloqueando a conversa: o próximo acionamento verifica de novo. Após cinco tentativas, bloqueie para revisão, sem apagar.
- Relatórios prontos de uma sessão interrompida são evidências reutilizáveis após revisar o escopo. Não repita coleta apenas porque a publicação no GitHub falhou.

## O que é e o que não é automático

A agenda é uma automação real do ChatGPT. A CLI implementa estados, recuperação e reserva, mas não chama uma API de IA sozinha. O coordenador da rodada orquestra gestor e analista. Isso não é um daemon no Mac nem corrige o servidor do Codex. Acesso ao Cloud, Instagram e conectores ainda pode falhar; nesses casos o estado e o impedimento ficam preservados.

**Critério de sucesso:** uma rodada com três jobs elegíveis não retorna depois de apenas um por decisão de projeto. Conclusão ou bloqueio deve levar ao próximo, e fila vazia deve encerrar sem criar trabalho falso.
