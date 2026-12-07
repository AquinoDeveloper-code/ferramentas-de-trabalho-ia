---
tipo: indice
area: decisoes
tags: [indice, area/decisoes]
atualizado: 2026-12-07
---
# Decisões e arquitetura

Voltar para [[Home]]. A arquitetura descrita pelo próprio repositório está em `docs/wiki/Arquitetura.md` e `docs/wiki/Estado.md`.

## Decisões registradas

| Data | Decisão |
|---|---|
| 2026-12-04 | [[Render com o Chrome instalado]] |
| 2026-12-04 | [[Não copiar a referência]] |
| 2026-12-06 | [[MP4 prontos em examples]] |
| 2026-12-06 | [[Sem números inventados]] |
| 2026-12-07 | [[Segredos e runtime fora do Git]] |
| 2026-12-07 | [[Vault na raiz do repositório]] |
| 2026-12-07 | [[Uma nota legível por guia]] |

## Mapa de branches (07/12/2026, nada enviado ao GitHub)

| Branch | O que tem | Situação |
|---|---|---|
| `main` | Guias até o 43 | igual ao GitHub |
| `feat/portal-fase-1` | Portal estático, proposta de plataforma, executor | local |
| `feat/reel-quiques-comparativo` | Leva 1 (quiques) | local, parte da branch do portal |
| `feat/app-plug-and-play` | Portal + quiques + [[Estúdio]] | local |
| `exec/estudio`, `exec/telas` | Worktrees onde o Estúdio e o executor rodam pedidos | locais, não mexer à mão |
| `feat/shorts-nichos-canal` | Leva 2 | local |
| `feat/shorts-marketing-comunidade` | Leva 2 + leva 3 + `.gitignore` | local |
| `feat/obsidian-vault` | Tudo da anterior + `main` atual + este vault | local |

O Estúdio, o portal e a leva 1 ainda não estão juntos com as levas 2 e 3 em nenhuma branch. A integração está em [[Roadmap e backlog]].
