---
tipo: moc
tags: [moc]
atualizado: 2026-12-07
---
# Ferramentas de trabalho IA — Home

Ponto de entrada do vault. Este repositório inteiro é o vault; as notas de organização ficam em `notas/` e apontam para os arquivos originais, que continuam onde estavam.

## Áreas

| Área | O que tem | Nota |
|---|---|---|
| Guias | 43 estudos com PDF, TXT e prompt | [[Guias]] |
| Ferramentas e engines | Remotion, editor de capas, NPC Memory Lab e as engines citadas nos guias | [[Ferramentas]] |
| Estúdio | App de pedidos que roda o Claude Code neste Mac | [[Estúdio]] |
| Vídeos produzidos | 12 vídeos em 3 levas, com link para cada MP4 | [[Vídeos produzidos]] |
| Decisões e arquitetura | Por que as coisas estão como estão, e o mapa de branches | [[Decisões e arquitetura]] |
| Roadmap e backlog | O que falta, em checklists | [[Roadmap e backlog]] |

## Atalhos do repositório

- [[README]] · [[ROADMAP]] · [[CHANGELOG]] · [[RELEASE_NOTES]]
- Wiki: [[docs/wiki/Inicio|Início]] · [[docs/wiki/Estado|Estado e limitações]] · [[docs/wiki/Arquitetura|Arquitetura]] · [[docs/wiki/Publicacao|Publicação]]
- Prompts: [[docs/prompts/README|biblioteca de prompts]]

## Como trabalhar aqui

- **Nota nova:** nasce em `notas/`. Use os modelos em `notas/_modelos` (comando "Inserir modelo").
- **Vídeo novo:** crie uma nota com o modelo [[Novo vídeo]] e acrescente a linha em [[Vídeos produzidos]].
- **Decisão nova:** modelo [[Decisão]], com link em [[Decisões e arquitetura]].
- **Tags em uso:** `#moc`, `#indice`, `#area/…`, `#estado/…`, `#video/leva-N`, `#decisao`, `#revisar`.
- **Não mover:** `docs/`, `tools/`, `examples/` e `apps/` são lidos por scripts e pelo portal; renomear pelo Obsidian quebra esses caminhos.
