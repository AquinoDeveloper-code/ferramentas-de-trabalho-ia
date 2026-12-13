# Lista de processamento

**Estado atual — 10/12/2026:** a automação “Processar fila de análises” foi pausada a pedido do usuário. Não reativar polling, encaminhar pendentes ou retomar análises sem novo pedido explícito. Preservar registros e relatórios. A coleta Radar open source às 06h é uma rotina separada; não foi desativada por esse pedido.

[Catálogo](../../README.md) · [Gestor](AGENTE_GESTOR.md) · [Como executar](../../tools/processing-queue/README.md) · [Estado registrado](estado.json)

Pedidos recuperados das capturas e URLs recebidas em 09/12/2026. Um Reel repetido foi deduplicado; o post foi confirmado com zero em `DgY0sVDkbhc`.

Acompanhe o estado e os resultados em **[FILA.md](FILA.md)**, gerado pela CLI a partir do mesmo snapshot JSON.

A lista registra os pedidos recuperados; o JSON tem o estado na hora de sua exportação. Não é dashboard atualizado em tempo real. O banco privado é a fonte operacional. As 55 análises históricas do catálogo continuam separadas e não foram importadas como tarefas novas.

## Rotinas confirmadas

**Processamento:** automático pausado; o fluxo abaixo é referência para uma execução solicitada explicitamente. Um único analista ativo por banco. [Protocolo contínuo](EXECUCAO_CONTINUA.md).

**Coleta:** @radaropensource às **06h, America/Sao_Paulo**, na automação Radar open source do ChatGPT. Primeira execução prevista após esta configuração: 10/12/2026 às 06h de Brasília. A análise inicial do perfil é um pedido; a checagem recorrente é outra função, com deduplicação de novas URLs.

Gestor → reserva de um item → agente de análise → revisão → conclusão/bloqueio → próximo elegível na mesma rodada. Não depende de nova mensagem do usuário. Em erro de turno, conservar o pedido em retry_wait. Em acesso bloqueado ou falta de informação, registrar o impedimento. Nenhuma análise deve ser marcada concluída apenas por ter sido encaminhada.

A fila ajuda a organizar as execuções; não corrige o serviço do Codex e não recebe mensagens que falharam antes de serem entregues ao agente. O agente colaborativo não permanece rodando após a sessão; a automação agenda novas rodadas.

## Job no Mac

Em 10/12/2026 foi solicitado agendamento local com Codex CLI. [Instalação e limites](../../tools/processing-queue/macos/README.md). Não foi instalado remotamente; a automação do ChatGPT permanece pausada.

## Conclusão atual

[Retomada manual concluída em 11/12/2026](CONCLUSAO_2026-12-11.md): 29 itens analisados, sem pendentes ou bloqueados no Cloud. [Notas no Obsidian](../wiki/Obsidian.md).

## Coleta de 11/12/2026

O [Radar confirmou seis URLs recém-descobertas](coletas/2026-12-11.md), registradas como itens 30–35 pendentes, sem iniciar análises. Os 29 resultados anteriores foram preservados. Processador automático continua pausado.

## Continuidade para agentes

[Entrada Orca](../../ORCA.md) · [Contexto atual](../context/ESTADO_ATUAL.md) · [ADRs](../adr/README.md) · [Dados estruturados](../context/orca.json)

## Rodada manual posterior

[Nova conclusão até41](CONCLUSAO_ATE_41.md): todos os41itens analisados e revisados, sem pendentes no Cloud. [Verification Store](../../tools/verification-store/README.md) e [esteira](../agents/README.md) documentam registro e evolução do processo.

## Canal e regra de auditoria

Lote44–47 do Radar concluído;49registros totais,45concluídos e42/43/48/49pendentes. [Índice do canal](../channels/radaropensource.md). [Diário e recibos por destino](../../auditoria/README.md). Nenhum job pausado foi reativado.

## Compartilhamentos Threads

A CLI agora registra `threads.com/share/ID` como `threads_share`, sem analisar ou resolver o destino automaticamente. [Escopo e limites](../../tools/processing-queue/README.md) · [ADR-0011](../adr/0011-threads-compartilhamento-fila.md). Novo item74pendente, fora da autorização69–73.
