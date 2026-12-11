# Estado atual — 11/12/2026

[Entrada Orca](../../ORCA.md) · [JSON](orca.json) · [Decisões](../adr/README.md)

## Fonte operacional e contagens

Snapshot público: [estado da fila](../processing-queue/estado.json). **43 itens: 41 concluídos, 2 pendentes (42–43), zero bloqueados ou ativos** na exportação desta consolidação. O SQLite privado no Cloud é a fonte operacional; o JSON é um retrato, não uma API em tempo real. Há 55 grupos de estudos históricos em [catálogo](../guias/README.md), separados da fila operacional.

A [rodada manual](../processing-queue/CONCLUSAO_2026-12-11.md) encerrou os itens 1–29. Depois, a [coleta Radar](../processing-queue/coletas/2026-12-11.md) registrou seis URLs sem análise. Uma nova autorização “Rode os vídeos pendentes” e o pedido “Continue” executaram depois os itens 30–41; não houve reativação do daemon.

## Execução e agendamentos

- Processar fila de análises no ChatGPT: **pausado** por pedido explícito; última alteração confirmada na conversa em 10/12. Não reativar sem pedido.
- Radar open source: coleta diária às 06h de Brasília, separada; coleta de 11/12 executada sem reservar itens ou lançar analistas.
- Job macOS: código LaunchAgent/Codex CLI entregue e teste com agente simulado realizado. Instalação e execução no Mac **não confirmadas**; consulta local prevista a cada 600 segundos somente após instalação.
- Cloud, GitHub, clone/Obsidian do Mac e SQLite local são camadas diferentes. Não há sincronização implementada dos bancos. O worker Mac importa snapshot uma vez; não consome mensagens desta conversa nem faz push automático.

## Entregas e limites

Relatórios públicos próprios, wiki, código de ferramentas locais e guias estão no repositório. As análises podem usar mídia, transcrição automática, frames e documentação pública; seus limites constam em cada relatório. A recuperação dos vídeos dos itens 9 e 11 resolveu os antigos bloqueios. Os focos 4 do item 22 e 6 do item 26 foram verificados nas mídias reais do carrossel.

O pedido de serviço para receber/analisar links foi registrado, mas escopo e implantação não foram confirmados. A menção “claude rc” ficou sem esclarecimento. Não existem, por esse motivo, serviço remoto, dashboard integrado ou configuração do Claude Remote Control entregues.

## Próximos passos possíveis

1. Registrar futuros links e seguir sua autorização de análise; a rodada atual terminou até41.
2. Confirmar no Mac o caminho do clone/cofre, instalação do job e estado do SQLite local, sem presumir que sejam iguais ao Cloud.
3. Definir serviço/integração Orca e sincronização entre filas antes de implementar ou publicar um backend.
4. Atualizar este estado e o JSON quando os fatos mudarem; preservar a história dos ADRs.

Novo pedido humano de 11/12/2026: item 36, https://www.instagram.com/reel/Dgyqud1MRo_/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 37, https://www.instagram.com/reel/DgzkkvcpUbS/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 38, https://www.instagram.com/reel/DgEK3zuiaOj/ , registrado sem análise.

Pedidos recuperados das capturas: itens 39 e 40, inicialmente sem análise e agora concluídos nesta rodada. [Pasta única proposta para o Mac](CENTRALIZACAO_MAC.md); preparo do clone entregue, migração não executada.

## Rodada e ferramenta de verificação

Os itens 30–41 foram analisados e revisados nesta continuação. O item 35 tem escopo audiovisual concluído e verificação da origem técnica ainda parcial; o item 39 também não teve domínio/licença da biblioteca confirmados. Esses limites constam dos relatórios, sem inventar instalador ou URL.

[Verification Store](../../tools/verification-store/README.md) está utilizável neste Cloud. O banco privado contém 41 análises indexadas e uma coleta de teste independente, que não equivale a análise revisada. [Resumo sanitizado](verificacoes-resumo.json). O registro é separado da fila operacional.

[Esteira de seis papéis](../agents/README.md): contratos definidos, núcleo de registro/revisão/exportação implementado. Publicador Git e sincronização Obsidian não são autônomos na ferramenta; nesta colaboração o coordenador publica após validar. Instalação no Mac e leitura do Orca não foram confirmadas.

Após a rodada encerrada, novo link humano registrado como42: https://www.instagram.com/reel/DgxnS6CtoTX/ . Não analisado; agenda continua pausada.

Novo link humano: item43, https://www.instagram.com/reel/Dg0Z1rVhDCC/ , registrado sem análise.
