# Lista de processamento

[Catálogo](../../README.md) · [Gestor](AGENTE_GESTOR.md) · [Como executar](../../tools/processing-queue/README.md) · [Estado registrado](estado.json)

Pedidos recuperados das capturas e URLs recebidas em 09/12/2026. Um Reel repetido foi deduplicado; o post foi confirmado com zero em `DgY0sVDkbhc`.

| ID | Pedido | Foco | Situação no snapshot desta entrega |
|---|---|---|---|
| 1 | [Reel DgubCiEBJUt](https://www.instagram.com/reel/DgubCiEBJUt/) | Transcrever/analisar | [Análise documental concluída](resultados/001-alto-esforco.md) |
| 2 | [Reel DgscXLIAUWS](https://www.instagram.com/reel/DgscXLIAUWS/) | Transcrever/analisar | [Análise documental concluída](resultados/002-davinci-grade.md) |
| 3 | [Post DgY0sVDkbhc](https://www.instagram.com/p/DgY0sVDkbhc/?img_index=6) | Imagem 6 e contexto | [Análise documental concluída](resultados/003-manychat-imagem6.md) |
| 4 | [Perfil radaropensource](https://www.instagram.com/radaropensource/) | Análise inicial do perfil e suas publicações acessíveis | Pendente |
| 5 | [Reel DgsST1TOBcO](https://www.instagram.com/reel/DgsST1TOBcO/) | Transcrever/analisar | Pendente |
| 6 | [Post DgdqDpZEUZY](https://www.instagram.com/p/DgdqDpZEUZY/?img_index=4) | Imagem 4 e contexto | Pendente |

A tabela registra os pedidos recuperados; o JSON tem o estado na hora de sua exportação. Não é dashboard atualizado em tempo real. O banco privado é a fonte operacional. As 55 análises históricas do catálogo continuam separadas e não foram importadas como tarefas novas.

## Rotina confirmada

@radaropensource às **06h, America/Sao_Paulo**, na automação Radar open source do ChatGPT. Primeira execução prevista após esta configuração: 10/12/2026 às 06h de Brasília. A análise inicial do perfil é um pedido; a checagem recorrente é outra função, com deduplicação de novas URLs.

Gestor → reserva de um item → agente de análise → revisão → conclusão. Em erro de turno, conservar o pedido em retry_wait. Em acesso bloqueado ou falta de informação, registrar o impedimento. Nenhuma análise deve ser marcada concluída apenas por ter sido encaminhada.

A fila ajuda a organizar as execuções; não corrige o serviço do Codex e não recebe mensagens que falharam antes de serem entregues ao agente. O agente colaborativo não permanece rodando após a sessão; a automação agenda novas rodadas.
