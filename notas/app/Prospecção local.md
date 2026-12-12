---
tipo: app
area: prospeccao
tags: [app, area/app]
atualizado: 2026-12-12
---
# Prospecção local

Voltar para [[Home]]. App separado para preparar a abordagem de leads do Instagram e do LinkedIn com agentes que rodam no Ollama deste Mac. O código está no ramo `feat/prospeccao-ollama`, em `apps/prospeccao`, numa worktree à parte (`../ferramentas-de-trabalho-ia-prospeccao`); não foi enviado ao GitHub.

## Agentes

| Etapa | Modelo | O que faz |
|---|---|---|
| Leitor | `qwen3:14b` (com prints: `gemma3:12b`) | Tira os dados públicos do texto colado, dos prints e do site |
| Cofre | `bge-m3` | Busca nos hubs e nas decisões os trechos que combinam com o lead |
| Pontuador | `qwen3:14b` | Dá a nota de 1 a 5 em cada critério; a soma e a prioridade saem do código |
| Redator | `qwen3:14b` | Escreve dor, oferta, mensagens, follow-ups e prévia; no LinkedIn também o convite |
| Ensaio | `gemma3:12b` | Faz o papel do dono do negócio e diz se responderia |
| Conferente e revisão | código + os mesmos | Confere as regras e reescreve uma vez se a nota ficar baixa |

## Como funciona

- Abre com dois cliques em `apps/prospeccao/iniciar.command` e roda em `http://127.0.0.1:4330`, só neste Mac.
- O app não abre Instagram nem LinkedIn: usa o texto ou o print que você colar. Sites públicos ele lê.
- Os leads ficam só na memória do app, seguindo [[Leads só na planilha do usuário]]. A saída é a linha para colar na planilha.
- A configuração da empresa fica fora do Git, em `Consultoria/prospeccao/agentes/perfil.json`. O repositório leva só o exemplo genérico.
- Cada lead leva de 4 a 5 minutos neste Mac.

## Descobrir e mandar com um clique (12/12)

- **Descobrir:** o app abre a busca do Google no navegador. Na página de resultados, o favorito **Mandar para a Prospecção** manda a lista para a triagem dos agentes, com nota de encaixe de 0 a 10.
- **Mandar um perfil:** o mesmo favorito, clicado num perfil do Instagram ou do LinkedIn, manda o texto da tela para o app e a análise começa sozinha.
- **Primeira mensagem:** é montada em código, com apresentação, observação, hipótese e pergunta no fim.
- **Orca:** o painel "Prospecção" está em `apps/prospeccao/orca-plugin`, aguardando a aprovação da instalação. A automação "Prospecção: follow-ups do dia" roda de segunda a sexta às 9h e só lê a planilha.

## Ligações

- Decisão: ADR-0022 (LinkedIn como canal e agentes locais), em `Consultoria/decisoes`.
- O [[Central|Prospector da Central]] continua existindo: ele usa o Claude com o Chrome e grava na planilha.
- Regras: [[Regras de marca da Pagguro Tech]] · [[Sem números inventados]]
