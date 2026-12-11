# Estado atual — 11/12/2026

[Entrada Orca](../../ORCA.md) · [JSON](orca.json) · [Decisões](../adr/README.md)

## Fonte operacional e contagens

Snapshot público: [estado da fila](../processing-queue/estado.json). **40 itens: 29 concluídos, 11 pendentes (30–40), zero bloqueados ou ativos** na exportação desta consolidação. O SQLite privado no Cloud é a fonte operacional; o JSON é um retrato, não uma API em tempo real. Há 55 grupos de estudos históricos em [catálogo](../guias/README.md), separados da fila operacional.

A [rodada manual](../processing-queue/CONCLUSAO_2026-12-11.md) encerrou os itens 1–29. Depois, a [coleta Radar](../processing-queue/coletas/2026-12-11.md) registrou seis URLs sem análise. A autorização da rodada encerrada não foi tratada como um daemon para processar esses novos itens.

## Execução e agendamentos

- Processar fila de análises no ChatGPT: **pausado** por pedido explícito; última alteração confirmada na conversa em 10/12. Não reativar sem pedido.
- Radar open source: coleta diária às 06h de Brasília, separada; coleta de 11/12 executada sem reservar itens ou lançar analistas.
- Job macOS: código LaunchAgent/Codex CLI entregue e teste com agente simulado realizado. Instalação e execução no Mac **não confirmadas**; consulta local prevista a cada 600 segundos somente após instalação.
- Cloud, GitHub, clone/Obsidian do Mac e SQLite local são camadas diferentes. Não há sincronização implementada dos bancos. O worker Mac importa snapshot uma vez; não consome mensagens desta conversa nem faz push automático.

## Entregas e limites

Relatórios públicos próprios, wiki, código de ferramentas locais e guias estão no repositório. As análises podem usar mídia, transcrição automática, frames e documentação pública; seus limites constam em cada relatório. A recuperação dos vídeos dos itens 9 e 11 resolveu os antigos bloqueios. Os focos 4 do item 22 e 6 do item 26 foram verificados nas mídias reais do carrossel.

O pedido de serviço para receber/analisar links foi registrado, mas escopo e implantação não foram confirmados. A menção “claude rc” ficou sem esclarecimento. Não existem, por esse motivo, serviço remoto, dashboard integrado ou configuração do Claude Remote Control entregues.

## Próximos passos possíveis

1. Se houver pedido de análise, processar 30–35 em sequência com gestor e analista separados; conferir evidências antes de concluir.
2. Confirmar no Mac o caminho do clone/cofre, instalação do job e estado do SQLite local, sem presumir que sejam iguais ao Cloud.
3. Definir serviço/integração Orca e sincronização entre filas antes de implementar ou publicar um backend.
4. Atualizar este estado e o JSON quando os fatos mudarem; preservar a história dos ADRs.

Novo pedido humano de 11/12/2026: item 36, https://www.instagram.com/reel/Dgyqud1MRo_/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 37, https://www.instagram.com/reel/DgzkkvcpUbS/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 38, https://www.instagram.com/reel/DgEK3zuiaOj/ , registrado sem análise.

Pedidos recuperados das capturas: itens 39 e 40, sem análise. [Pasta única proposta para o Mac](CENTRALIZACAO_MAC.md); preparo do clone entregue, migração não executada.
