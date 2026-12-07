---
tipo: decisao
data: 2026-12-07
tags: [decisao]
---
# Segredos e runtime fora do Git

- **Contexto:** Um `git add -A` chegou a incluir `apps/estudio/.senha` e pastas geradas num commit local, desfeito antes de qualquer push.
- **Decisão:** `.senha`, `*.pid`, `apps/estudio/dados/` e os gerados do portal entram no `.gitignore`; commits usam caminhos explícitos.
- **Consequências:** Vale só nas branches que têm esse `.gitignore`.
- **Relacionado:** [[Estúdio]] · [[Portal]]

Índice: [[Decisões e arquitetura]]
