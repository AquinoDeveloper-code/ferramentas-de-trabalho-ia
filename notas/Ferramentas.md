---
tipo: indice
area: ferramentas
tags: [indice, area/ferramentas]
atualizado: 2026-12-11
---
# Ferramentas e engines

Voltar para [[Home]]. Guias relacionados em [[Guias]].

## Ferramentas do repositório

| Ferramenta | Pasta | Para quê |
|---|---|---|
| [[Motion Remotion]] | `tools/motion-remotion` | Vídeo vertical por código, renderizado em MP4 |
| [[Editor de capas]] | `tools/editor-de-capas` | Capa com foto, texto e profundidade, exporta PNG |
| [[NPC Memory Lab]] | `tools/npc-memory-lab` | Simular memória e relações de NPCs |
| [[Instagram Pagguro]] | `tools/instagram-pagguro` | Skill do Claude: agenda, publicação e Insights do @paggurotech |
| [[WhatsApp em lote]] | `tools/whatsapp-lote` | Envia lotes de WhatsApp aprovados na Central, com intervalo e limite por dia |
| [[Site do vault]] | `tools/vault-site` | Publica este vault na web, só leitura e com senha, pelo Firebase Hosting |

## Técnicas reutilizáveis

| Técnica | Onde está | Para quê |
|---|---|---|
| [[Tipografia cinética]] | `tools/motion-remotion/src/pagguro/cinetico.jsx` | Vídeo só de texto, uma ideia por batida, no pulso da trilha |

## Edição de gravação

Corte de vídeo gravado é feito com FFmpeg e faster-whisper, sem ferramenta própria no repositório. O passo a passo usado está em [[C-01 Corte de 30 s da nutricionista]].

## Engines do Estúdio

O [[Estúdio]] deixa escolher a engine do pedido: Motion com Remotion, capa ou imagem, edição com FFmpeg, roteiro pelos guias, código do repo, ou Automático. A [[Central]] executa só vídeo animado e capa, pelo [[Motion Remotion]].

## Engines e projetos externos citados nos guias

Nenhum está instalado ou integrado por este repositório; os guias são estudos.

| Engine ou projeto | Guia |
|---|---|
| FFmpeg | [[18 FFmpeg compatibilidade (vigente)]] · [[05 FFmpeg novidades (histórico)]] |
| three.js com Remotion | [[24 Curta 2D em cenário 3D]] |
| OpenMotion | [[30 Referência para projeto editável (OpenMotion)]] |
| OpenCut | [[28 OpenCut]] |
| MoneyPrinterTurbo | [[40 MoneyPrinterTurbo]] |
| Open Higgsfield e ComfyUI | [[06 Clipes e imagens (Open Higgsfield)]] |
| Skill Watch (análise de vídeo) | [[13 Analisar vídeo (Watch)]] |
| Skills da Anthropic e Find Skills | [[21 Skills oficiais da Anthropic]] · [[43 Find Skills]] |
