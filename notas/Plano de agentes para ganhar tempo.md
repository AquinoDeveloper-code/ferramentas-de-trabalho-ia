---
tipo: plano
estado: proposta
criado: 2026-12-14
tags: [plano, agentes]
---
# Plano de agentes para ganhar tempo

> Pedido do Lucas em 14/12/2026: aplicar o conceito do Reel de @jonathanmarquesz (https://instagram.com/p/Dg6aT5ZM58A/) aos agentes, para ganhar tempo. A ideia central: cada modelo tem um papel fixo, um faz e outro confere, o contexto mora em arquivos, o que se repete vira skill e o trabalho pesado roda de madrugada.

Ligações: [[Roadmap e backlog]] · [[Auditoria de ponta a ponta]] · [[44 Reel de sistema para consultório]]

## Onde estamos hoje

| Peça do conceito | O que já existe | O que falta |
|---|---|---|
| Orquestrar | Sessão principal do Claude Code, Orca (`orca`), subagentes | Regra clara de quando dividir o pedido |
| Executar | Subagentes, workers do Orca, Codex e Gemini CLI instalados | Usar mais de um executor em paralelo de propósito |
| Revisar | Agente auditor-pagguro confere entregas | Revisão por um **segundo modelo** antes de entregar |
| Modelos abertos | Ollama com qwen3:14b, gemma3:12b, gemma3:4b, bge-m3 | Mandar para eles o volume e o dado sensível |
| Contexto que não se perde | Cofre no Obsidian, memória do Claude, registros de auditoria | Ponto único de entrada por tarefa |
| Skills em .md | instagram-pagguro e 5 agentes da Pagguro | Transformar o trabalho repetido em skill |
| Madrugada | Tarefas agendadas disponíveis, uma em uso (supabase-keepalive) | Fila noturna de trabalho útil |
| Sempre ligado e remoto | Mac, Remote Control do app | tmux e Tailscale não estão instalados |

## A estrutura proposta

### 1. Um papel fixo por modelo

| Papel | Quem | Para quê |
|---|---|---|
| Orquestrador | Claude Code, sessão principal | Recebe o pedido, divide em partes, decide quem faz, junta o resultado |
| Executor de código e mídia | Subagentes do Claude e workers do Orca | Partes independentes em paralelo, cada uma no seu worktree |
| Segundo executor | Codex | Tarefa longa que pode correr sozinha, sem disputar a sessão principal |
| Revisor | Modelo diferente de quem fez: Codex ou Gemini CLI para código, qwen3:14b local para texto | Conferir antes de chegar ao Lucas |
| Volume e dado sensível | Ollama local (qwen3:14b, gemma3) e bge-m3 para busca | Leads, dados de pacientes, triagem em lote: nada sai do Mac |
| Registro | organizador-pagguro e auditor-pagguro | Gravar no cofre e conferir o que foi feito |

Regra: **quem fez não revisa.** Toda entrega passa por um modelo diferente antes de chegar ao Lucas.

Limites que continuam valendo:
- Os agentes dos projetos (bots, hotel) seguem Gemini como principal e Ollama de reserva. Este plano trata do **seu ambiente de trabalho**, não do LLM de cada projeto.
- No Hotel dos Agentes, o trabalho é dos agentes do hotel. O Claude Code não executa nem revisa tarefa de lá.
- Nada é postado, agendado ou enviado sem a ordem do Lucas, peça por peça.

### 2. O caminho de um pedido

1. **Entrada:** o Lucas pede no chat, do Mac ou pelo celular com o Remote Control.
2. **Divisão:** o orquestrador separa as partes independentes, como no Reel de consultório: telas, voz, trilha e edição.
3. **Execução em paralelo:** cada parte vai para um subagente ou worker, com um resumo curto e o arquivo-alvo.
4. **Revisão cruzada:** outro modelo confere. Para vídeo, confere quadros e regras do guia; para código, testes e diff; para texto, as regras de marca e os números sem fonte.
5. **Entrega:** prévia ao Lucas, que aprova ou pede ajuste.
6. **Registro:** organizador e auditor gravam no cofre e na auditoria.

### 3. O que vira skill, o que vai para o cofre, o que vira memória

| Vai para | Quando | Exemplo |
|---|---|---|
| **Skill (.md com passos)** | Mesmo processo repetido 3 vezes ou mais | Produzir Reel de consultório, registrar entrega, preparar prospecção do dia |
| **Nota no cofre** | Conhecimento ou decisão que se consulta | Regras de marca, guia 44, decisões |
| **Memória do Claude** | Preferência de como trabalhar | "Nada é postado sem ordem" |

Primeiras skills candidatas, pelo que mais se repetiu:
- `reel-consultorio`: falas → `render.sh` → conferência de quadros → nota no cofre. Hoje são cerca de 40 passos manuais.
- `registrar-entrega`: nota de vídeo, linha em Vídeos produzidos, registro de auditoria.
- `liberar-disco`: o disco encheu duas vezes em 13/12 e parou o render.
- `prospeccao-do-dia`: leads novos → ensaio com Ollama → mensagens para revisão.

### 4. Fila da madrugada

Tarefas agendadas entre 1h e 6h, todas sem publicar nada:

| Tarefa | O que entrega de manhã |
|---|---|
| Limpar temporários e conferir disco | Aviso se houver menos de 10 GB livres |
| Renderizar a fila aprovada | Reels prontos com prévia, como trocar a voz dos 3 de consultório |
| Coletar Insights do @paggurotech | Planilha atualizada e os 3 posts que mais funcionaram |
| Auditoria do dia anterior | Lista do que ficou divergente ou em aberto |
| Ensaio de prospecção com Ollama | Mensagens prontas para o Lucas revisar |

### 5. Sempre ligado e acesso de fora

- **Agora:** Mac ligado com "manter acordado" durante a fila, e Remote Control para acompanhar e aprovar do celular.
- **Depois, se precisar:** tmux para sessões de terminal que não caem e Tailscale para acessar o Mac de fora. Só vale se o Remote Control não bastar.

## Fases

| Fase | O que entra | Ganho esperado | Esforço |
|---|---|---|---|
| 0. Medir | Anotar quanto tempo levam hoje um Reel, uma prospecção e um registro | Base para comparar | 1 dia de anotação |
| 1. Skills | `reel-consultorio`, `registrar-entrega`, `liberar-disco` | Reel de horas para minutos de acompanhamento | 1 sessão |
| 2. Revisão cruzada | Regra "quem fez não revisa" e revisor por tipo de entrega | Menos idas e voltas com o Lucas | 1 sessão |
| 3. Madrugada | As 5 tarefas da fila, uma por vez, começando pela do disco | Trabalho pronto ao acordar | 1 sessão por tarefa |
| 4. Paralelo de verdade | Pedidos grandes divididos em workers do Orca e Codex por padrão | Várias entregas ao mesmo tempo | 1 sessão |
| 5. Remoto | tmux e Tailscale, se o Remote Control não bastar | Trabalhar fora do Mac | Opcional |

## Decisões que são do Lucas

1. Quem revisa código: Codex ou Gemini CLI?
2. Quais tarefas entram na madrugada, e em que ordem?
3. Instalar tmux e Tailscale agora ou só se o Remote Control não bastar?
4. Começar pela Fase 1 com a skill `reel-consultorio`?

## Estado

Proposta. Nada foi instalado, agendado ou alterado.
