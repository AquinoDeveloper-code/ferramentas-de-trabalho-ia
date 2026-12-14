---
tipo: moc
tags: [moc]
atualizado: 2026-12-11
---
# Ferramentas de trabalho IA — Home

Único ponto de entrada do vault. O repositório inteiro é o vault; as notas de organização ficam em `notas/` e os arquivos originais continuam onde estavam.

## Áreas

| Área | O que tem | Nota |
|---|---|---|
| Guias | 43 estudos, uma nota legível por guia | [[Guias]] |
| Ferramentas e engines | Remotion, editor de capas, NPC Memory Lab, a skill do Instagram, o [[Site do vault]] (este vault na web, com senha), a técnica de [[Tipografia cinética]] e engines citadas nos guias | [[Ferramentas]] |
| App | Central (em uso), Estúdio de pedidos e portal | [[Central]] · [[Estúdio]] · [[Portal]] |
| Pagguro Tech | Contexto operacional, filas, acesso externo e sessões no Orca | [[Contexto do hub Pagguro Tech]] · [[Sessões da Pagguro Tech]] |
| Vídeos produzidos | 5 levas (28 peças com nota) e 1 corte de gravação, com player | [[Vídeos produzidos]] |
| Referências | 7 posts analisados e o que se aprendeu de cada um | [[Referências]] |
| Hubs | Nichos que a Pagguro pode atacar, com público, dores, ângulos e kit de peças | [[Hubs]] |
| Prospecção | Arquivo dos cinco leads anteriores a 09/12/2026. Lead novo vai só para a planilha do Lucas e não entra no vault | [[Prospecção]] · [[Leads só na planilha do usuário]] |
| Decisões e arquitetura | Por que as coisas estão como estão, e o mapa de branches | [[Decisões e arquitetura]] |
| Roadmap e backlog | O que falta, em checklists | [[Roadmap e backlog]] |

## Onde está tudo isto

O vault completo está na branch `feat/dicas-marketing-pacote`, que é a que está em checkout nesta pasta. O mapa das outras branches fica em [[Decisões e arquitetura]].

## Arquivos do repositório

Ficam fora do grafo de propósito; abra pelo explorador de arquivos ou pelo seletor rápido.

- Raiz: `README.md`, `ROADMAP.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`.
- Wiki do repositório: `docs/wiki/` (a página `Inicio.md` é a entrada da wiki no GitHub; no Obsidian a entrada é esta nota).
- Prompts: `docs/prompts/`.

## Como trabalhar aqui

- **Nota nova:** nasce em `notas/`. Use os modelos em `notas/_modelos` (comando "Inserir modelo").
- **Guia novo:** crie a nota em `notas/guias/` com o nome "NN Nome" e acrescente a linha em [[Guias]].
- **Vídeo novo:** crie a nota em `notas/videos/` e acrescente a linha em [[Vídeos produzidos]].
- **Referência nova:** crie a nota em `notas/referencias/` com o nome "Referência Marca" e acrescente a linha em [[Referências]].
- **Decisão nova:** crie a nota em `notas/decisoes/` e acrescente a linha em [[Decisões e arquitetura]].
- **Tags em uso:** `#moc`, `#indice`, `#guia/…`, `#ferramenta`, `#video/leva-N`, `#video/corte`, `#referencia`, `#tecnica`, `#decisao`, `#app`, `#estado/…`, `#revisar`.
- **Não mover:** `docs/`, `tools/`, `examples/` e `apps/` são lidos por scripts e pelo portal; renomear pelo Obsidian quebra esses caminhos.

## Auditoria

[[Auditoria do hub Pagguro Tech]]
