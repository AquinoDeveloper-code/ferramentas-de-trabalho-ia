---
tipo: indice
area: decisoes
tags: [indice, area/decisoes]
atualizado: 2026-12-11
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
| 2026-12-07 | [[Regras de marca da Pagguro Tech]] |
| 2026-12-07 | [[Corte só entre frases e sem duplicar legenda]] |
| 2026-12-08 | [[Senha a cada execução na Central]] |
| 2026-12-08 | [[Vault completo na branch em uso]] |
| 2026-12-09 | [[Leads só na planilha do usuário]] |
| 2026-12-11 | [[Auditoria de ponta a ponta]] |
| 2026-12-10 | [[Site do vault cifrado no navegador]] |
| 2026-12-11 | [[Acesso externo à Central da Pagguro]] |

## Mapa histórico de branches em 08/12/2026

Para a comparação verificada em 11/12/2026 com o GitHub, consulte [[Contexto do hub Pagguro Tech]].

**Em uso: `feat/dicas-marketing-pacote`.** É a branch em checkout na pasta do repositório, a que o Obsidian mostra e a que a [[Central]] serve. Tem o vault completo ([[Vault completo na branch em uso]]).

| Branch | O que tem | Situação |
|---|---|---|
| `main` | Guias até o 43 | igual ao GitHub; já contida na branch em uso |
| `feat/shorts-nichos-canal` | Leva 2 | contida na branch em uso |
| `feat/shorts-marketing-comunidade` | Leva 2 + leva 3 + `.gitignore` | contida na branch em uso |
| `feat/obsidian-vault` | Anterior + `main` + primeira versão do vault | contida na branch em uso |
| `feat/central` | Anterior + primeira versão da [[Central]] | contida na branch em uso |
| `feat/dicas-marketing-pacote` | Tudo acima + comerciais da Pagguro Tech (leva 4) + dicas (leva 5) + catálogo e executor da Central + vault completo | **em uso**, local |
| `feat/comerciais-pagguro` | Central inicial + leva 4, sem a leva 5 e com o vault antigo | local; os mesmos commits da leva 4 já estão na branch em uso |
| `feat/portal-fase-1` | Portal estático, proposta de plataforma, executor | local, **fora** da branch em uso |
| `feat/reel-quiques-comparativo` | Leva 1 (quiques) | local, **fora** da branch em uso |
| `feat/app-plug-and-play` | Portal + quiques + [[Estúdio]] | local, **fora** da branch em uso |
| `exec/central` | Worktree onde a Central roda os pedidos; tem o resultado do primeiro pedido | local, não mexer à mão |
| `exec/estudio`, `exec/telas` | Worktrees onde o Estúdio e o executor antigo rodam pedidos | locais, não mexer à mão |

O [[Estúdio]], o [[Portal]] e a leva 1 continuam fora da branch em uso. A integração está em [[Roadmap e backlog]].
