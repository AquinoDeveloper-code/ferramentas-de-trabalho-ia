---
tipo: moc
tags: [moc]
atualizado: 2026-12-07
---
# Ferramentas de trabalho IA — Home

Único ponto de entrada do vault. O repositório inteiro é o vault; as notas de organização ficam em `notas/` e os arquivos originais continuam onde estavam.

## Áreas

| Área | O que tem | Nota |
|---|---|---|
| Guias | 43 estudos, uma nota legível por guia | [[Guias]] |
| Ferramentas e engines | Remotion, editor de capas, NPC Memory Lab e engines citadas nos guias | [[Ferramentas]] |
| App | Estúdio de pedidos e portal | [[Estúdio]] · [[Portal]] |
| Vídeos produzidos | 12 vídeos em 3 levas, com player | [[Vídeos produzidos]] |
| Decisões e arquitetura | Por que as coisas estão como estão, e o mapa de branches | [[Decisões e arquitetura]] |
| Roadmap e backlog | O que falta, em checklists | [[Roadmap e backlog]] |

## Arquivos do repositório

Ficam fora do grafo de propósito; abra pelo explorador de arquivos ou pelo seletor rápido.

- Raiz: `README.md`, `ROADMAP.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`.
- Wiki do repositório: `docs/wiki/` (a página `Inicio.md` é a entrada da wiki no GitHub; no Obsidian a entrada é esta nota).
- Prompts: `docs/prompts/`.

## Como trabalhar aqui

- **Nota nova:** nasce em `notas/`. Use os modelos em `notas/_modelos` (comando "Inserir modelo").
- **Guia novo:** crie a nota em `notas/guias/` com o nome "NN Nome" e acrescente a linha em [[Guias]].
- **Vídeo novo:** crie a nota em `notas/videos/` e acrescente a linha em [[Vídeos produzidos]].
- **Decisão nova:** crie a nota em `notas/decisoes/` e acrescente a linha em [[Decisões e arquitetura]].
- **Tags em uso:** `#moc`, `#indice`, `#guia/…`, `#ferramenta`, `#video/leva-N`, `#decisao`, `#app`, `#estado/…`, `#revisar`.
- **Não mover:** `docs/`, `tools/`, `examples/` e `apps/` são lidos por scripts e pelo portal; renomear pelo Obsidian quebra esses caminhos.
