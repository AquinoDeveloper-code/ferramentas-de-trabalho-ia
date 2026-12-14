---
tipo: contexto
tema: pagguro
atualizado: 2026-12-11
---

# Contexto do hub Pagguro Tech

Para retomar no Orca, abra o projeto `ferramentas-de-trabalho-ia` e comece por esta nota. As conversas com Claude Code e Codex estão em [[Sessões da Pagguro Tech]]. O [snapshot estruturado](../docs/pagguro-hub/estado.json) registra a verificação de 11/12/2026.

## Serviços

| Componente | Estado observado |
|---|---|
| Obsidian e Claude | Aplicativos em execução no Mac. A pasta do projeto no Orca é o vault em uso. [[Home]] é a entrada. |
| [[Central]] | Porta 8765 respondeu com HTTP 200. O Claude Code executa pedidos na worktree `exec/central`. |
| Firebase Hosting | Projeto `pagguro-vault`. [web.app](https://pagguro-vault.web.app/) e [firebaseapp.com](https://pagguro-vault.firebaseapp.com/) responderam com HTTP 200. `tools/vault-site/firebase.json` define o hosting do vault cifrado. |
| Estúdio e servidor cifrado local | Portas 4323 e 4331 sem resposta durante a verificação. |
| Acesso externo à Central | Cloudflare Quick Tunnel ativo para a porta 8765. Acesso externo e autenticação ainda precisam de validação. Ver [[Acesso externo à Central da Pagguro]]. |

## Filas

- **Análises recebidas.** O snapshot do GitHub de 10/12 às 19h32 (Brasília) registra 25 itens, com 20 concluídos, o 21 encaminhado e os itens 22 a 25 pendentes. O item 22 pede a imagem 4 do carrossel. Os itens 23 a 25 são Reels. `e2b9f31` resolveu os bloqueios de mídia dos itens 9 e 11. `21c26d2` publicou as análises documentais de 13 a 20. A automação agendada consta como pausada nas instruções da `main`. [Fila publicada](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/21c26d2741badc56da904aeaded9d3e620a79219/docs/processing-queue/FILA.md)
- **Produção da Central.** Catálogo com 120 entradas e nenhuma execução ativa. “Atendimento ao cliente personalizado com IA e gerenciamento via app” (`20261208170243-fb03`) aguardava na fila. “Um cavalo com dor no Pé” (`20261208122206-a30a`) estava concluído, com MP4 em `examples/pedidos/20261208122206-a30a.mp4` no commit `053f276` da worktree de execução.

## Git e continuidade

A referência remota `origin/main` foi atualizada para `21c26d2`. A branch local `feat/dicas-marketing-pacote`, em `9da4641` durante a verificação, tinha 35 commits exclusivos e a remota tinha 29. O checkout continha alterações em Remotion, notas, cortes e dois MP4 novos do vídeo de criativos. O deploy do vault foi verificado separadamente pelo HTTPS do Firebase.

O usuário confirmou que precisa operar fora da rede local. Usar a Central como entrada para o catálogo, os pedidos e a navegação do vault é a proposta de integração. O [[Roadmap e backlog]] lista o trabalho aberto.
