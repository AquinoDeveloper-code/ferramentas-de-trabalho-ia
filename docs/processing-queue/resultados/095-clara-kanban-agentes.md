# 095 — Clara: Kanban no repositório para agentes de código

Fonte: https://www.instagram.com/reel/Dg-TZnLhAd1/

## Resultado

O Reel apresenta Clara, um sistema de gestão de tarefas para equipes que usam agentes de programação. O diferencial anunciado é manter o quadro em arquivos Markdown no próprio repositório e permitir que pessoas e agentes usem o mesmo estado, por terminal, interface web e MCP. O vídeo mostra uma apresentação documental e cartões promocionais, sem uma execução completa de tarefa, criação de branch ou pull request observável.

## Evidência examinada e sequência

Foram lidos integralmente os sete segmentos de transcrição automática e examinados a prancha de nove quadros com tempos e os três detalhes ampliados. O vídeo tem 24,598 segundos, 720 × 1280 e faixa de áudio.

- 0–4,6 s: a narração promete que o agente de código pode pegar tarefas do Kanban sozinho. Em 2,733 s aparece a página Clara, com “Your coding agents write the code” e tabela de capacidades.
- 4,6–11,04 s: a fala descreve tarefas em Markdown dentro do repositório, sem servidor. Em 5,466 s a tabela informa que a pasta `.clara/` guarda tickets em Markdown e histórico append-only, ambos mesclados pelo Git. Em 8,199 s começa a transição para cartões explicativos.
- 10,932–13,666 s: os cartões anunciam planejar épicos e tarefas com IA, colocar agentes para programar e abrir PRs e criar um segundo cérebro em grafo do projeto. Selos dizem open source, sem conta e execução local.
- 11,04–18,24 s: a narração descreve abrir tarefas pelo terminal, agentes obterem cards por MCP e criarem branch para programar. Em 16,399 s retorna a tabela, não uma gravação de terminal executando esses passos.
- 18,24–21 s: o ASR produz uma frase gramaticalmente incerta sobre entregar código para revisão. Não é possível tratar a redação automática como citação exata. Em 19,132 s a página legível descreve agentes que reivindicam tickets, trabalham em Git worktrees próprios e entregam trabalho para revisão; isso sustenta o sentido geral, sem comprovar execução.
- 21–23,36 s: pedido para comentar “Kanban” e receber link por direct; o quadro de 21,865 s contém essa chamada. Nenhum comentário ou mensagem foi enviado.

## O que a página exibida declara

O detalhe inicial permite ler uma tabela com uma pasta de quadro, 102 operações compartilhadas entre CLI, quadro web, MCP, REST e biblioteca TypeScript, 19 ferramentas MCP para encontrar a próxima tarefa pronta, reivindicá-la, ler contexto, perguntar e entregar. São números da documentação mostrada, não inventário conferido no código atual.

A tabela também declara um grafo ligando notas, tickets, sprints, pessoas, etiquetas, documentos e arquivos de código; cinco tipos de notas automáticas; sete agentes configuráveis por um comando, com adaptador personalizado; e sete importadores: Jira, Linear, GitHub issues, Trello, Beads, Backlog.md e Vibe Kanban. Esses itens indicam escopo anunciado, sem teste de interoperabilidade nesta análise.

O detalhe final identifica Clara e o slogan “Jira tracks work. Clara ships it.” A descrição apresenta memória e guardrails para código escrito com IA, quadro em Markdown, CLI ou web para pessoas e MCP para agentes. A menção explícita a Git worktrees é mais específica que a simplificação “criam a branch” da narração. O papel do Clara é organizar contexto, reivindicação e entrega; o material não prova que qualquer agente conectado programe corretamente ou abra PRs automaticamente sem configuração.

A página exibida contém badges npm v1.1.0, licença Apache-2.0, Node 22+, MCP 19 tools e ausência de telemetria. A licença é uma declaração visual do material, não uma confirmação independente do arquivo LICENSE. O nome Clara e TypeScript estão legíveis, mas o proprietário e a URL exata do repositório não estão identificáveis nos quadros examinados. Não foi atribuída URL por semelhança de nome nem feita consulta pública a um endereço adivinhado.

“Sem servidor” significa, no contexto anunciado, ausência de serviço central de persistência/conta: a própria tabela diz que o quadro web escuta apenas em 127.0.0.1. Há portanto componente local atendendo a interface. “Roda local” e “sem conta” não demonstram que o agente/modelo usado pela equipe opere offline ou sem credenciais; esse aspecto depende da integração e não é explicado no Reel.

A moldura mostra cerca de 1,0 mil estrelas e o cartão 1.040. São elementos editoriais capturados no vídeo, não contagem atual verificada.

## Aplicação possível e limites

A proposta pode servir a projetos que desejam versionar tarefas junto do código, fornecer contexto comum aos agentes e revisar suas entregas. Uma avaliação útil seria criar uma tarefa reversível em repositório de teste, observar reivindicação exclusiva, isolamento em worktree e entrega para revisão, incluindo como o sistema resolve duas tentativas concorrentes. Isso é sugestão de avaliação; concorrência, bloqueios e qualidade da entrega não foram testados.

Não houve instalação, conta, configuração MCP, criação de branch/worktree, alteração de código nem abertura de PR. A análise usa mídia e ASR já coletados; não foram repetidos coleta ou reconhecimento de fala. A amostragem visual não equivale à inspeção de cada quadro. O pacote registra vínculo da fonte fornecido pelo operador sujeito a revisão; o conteúdo é coerente com a apresentação Clara, sem prova técnica adicional da origem. Mídia e transcrição brutas permanecem privadas.
