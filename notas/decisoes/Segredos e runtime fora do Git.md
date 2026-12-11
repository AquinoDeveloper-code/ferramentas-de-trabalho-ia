---
tipo: decisao
data: 2026-12-07
tags: [decisao]
---
# Segredos e runtime fora do Git

- **Contexto:** Um `git add -A` chegou a incluir `apps/estudio/.senha` e pastas geradas num commit local, desfeito antes de qualquer push.
- **Decisão:** `.senha`, `*.pid`, `apps/estudio/dados/` e os gerados do portal entram no `.gitignore`; commits usam caminhos explícitos.
- **Consequências:** Vale só nas branches que têm esse `.gitignore`. Em 10/12/2026 a mesma regra passou a cobrir o [[Site do vault]]: `tools/vault-site/.senha`, `.sal`, `.projeto`, `.tunnel`, `.cache/` e `dist/` ficam fora do Git, e o build do site confere se nenhum segredo da máquina saiu no que é publicado.
- **Relacionado:** [[Estúdio]] · [[Portal]]

Índice: [[Decisões e arquitetura]]
