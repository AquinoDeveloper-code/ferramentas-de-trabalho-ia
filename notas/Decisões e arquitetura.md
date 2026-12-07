---
tipo: indice
area: decisoes
tags: [indice, area/decisoes, decisao]
atualizado: 2026-12-07
---
# Decisões e arquitetura

Voltar para [[Home]]. Arquitetura descrita pelo próprio repositório: [[docs/wiki/Arquitetura|Arquitetura e integração]] e [[docs/wiki/Estado|Estado e limitações]].

## Decisões registradas

| Data | Decisão | Por quê |
|---|---|---|
| 2026-12-04 | Renderizar o Remotion com o Chrome instalado (`--chrome-mode=chrome-for-testing --browser-executable=…`) | O navegador headless baixado pelo Remotion fecha com `Target closed` neste Mac |
| 2026-12-04 | Não copiar frases, música nem imagens das referências | Regra do [[docs/guias/19-referencia-video-original/README\|guia 19]] |
| 2026-12-06 | MP4 prontos ficam em `examples/motion-remotion/`; `output/` é ignorado | `output/` é descartável e sobrescrito a cada render |
| 2026-12-06 | Sem números ou cases inventados; exemplos fictícios marcados na tela | Pedido do [[docs/guias/38-nichos-canal-sem-rosto/README\|guia 38]] e dos briefings |
| 2026-12-07 | `.senha`, `*.pid`, `apps/estudio/dados/` e os gerados do portal entram no `.gitignore` | Um `git add -A` chegou a incluir esses arquivos num commit local, desfeito antes de qualquer push |
| 2026-12-07 | O vault do Obsidian é a raiz do repositório; notas novas em `notas/` | Permite ligar guias, ferramentas e vídeos sem mover nada |
| 2026-12-07 | `workspace` e cache do Obsidian ficam fora do Git; `app.json`, plugins nativos, modelos e favoritos são versionados | O layout de janelas é de cada máquina; o resto é configuração do projeto |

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
