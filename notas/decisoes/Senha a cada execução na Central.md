---
tipo: decisao
data: 2026-12-08
tags: [decisao]
---
# Senha a cada execução na Central

- **Contexto:** A Central só enfileirava pedidos. Ligar a execução a um endereço público permitiria que qualquer pessoa com o link gastasse o plano do Claude Code.
- **Decisão:** A senha é pedida em toda execução e para parar uma execução; não é guardada no navegador. Oito erros em dez minutos bloqueiam.
- **Por quê:** Pedido de Lucas em 08/12/2026: "Liga ela, mas sempre peça uma senha para rodar".
- **Consequências:** A senha fica em `apps/central/.senha`, fora do Git. Roda um pedido por vez, numa worktree à parte, sem push e sem web.
- **Relacionado:** [[Central]] · [[Segredos e runtime fora do Git]]

Índice: [[Decisões e arquitetura]]
