---
tipo: decisao
data: 2026-12-08
tags: [decisao]
---
# Vault completo na branch em uso

- **Contexto:** As notas estavam espalhadas: a base em `feat/obsidian-vault`, a leva 5 em `feat/dicas-marketing-pacote` e os comerciais em `feat/comerciais-pagguro`.
- **Decisão:** A versão completa do vault fica na branch que está em checkout na pasta do repositório, hoje `feat/dicas-marketing-pacote`. As outras branches não recebem atualização de notas.
- **Por quê:** O Obsidian abre a pasta, não uma branch: só aparece o que está em checkout.
- **Consequências:** Trocar de branch na pasta principal muda o que o Obsidian mostra. A unificação está em [[Roadmap e backlog]].
- **Relacionado:** [[Vault na raiz do repositório]]

Índice: [[Decisões e arquitetura]]
