---
tipo: indice
area: ferramentas
tags: [indice, area/ferramentas]
atualizado: 2026-12-07
---
# Ferramentas e engines

Voltar para [[Home]]. Guias relacionados em [[Guias]].

## Ferramentas do repositório

| Ferramenta | Pasta | Para quê | Documento |
|---|---|---|---|
| Motion Remotion | `tools/motion-remotion` | Vídeo vertical por código, renderizado em MP4 | [[tools/motion-remotion/README\|README]] |
| Editor de capas | `tools/editor-de-capas` | Capa com foto, texto e profundidade, exporta PNG | [[tools/editor-de-capas/README\|README]] |
| NPC Memory Lab | `tools/npc-memory-lab` | Simular memória e relações de NPCs | [[tools/npc-memory-lab/README\|README]] |

## Motion Remotion: o que existe nesta branch

| Composição | Código | Render | Vídeos |
|---|---|---|---|
| `MotionMVP` | `src/index.jsx`, `src/config.js` | `npm run render` | demo PULSO |
| `Nicho-*` (5) | `src/nichos.jsx`, `src/nichos.data.js` | `npm run render:nichos` | leva 2 em [[Vídeos produzidos]] |
| `Mkt-*` (6) | `src/marketing/` | `npm run render:marketing` | leva 3 em [[Vídeos produzidos]] |
| `Quiques` | `src/quiques.jsx` (só na branch `feat/reel-quiques-comparativo`) | `npm run render:quiques` | leva 1 |

- Técnicas reutilizáveis do [[docs/guias/16-vocabulario-motion/README|guia 16]] estão em `src/marketing/comum.jsx`: easing, mask reveal, split text, wipe e grain.
- Trilhas: scripts `criar_audio*.py` geram os `.wav` de `public/`.
- Neste Mac o navegador headless do Remotion fecha sozinho; o render funciona com o Chrome instalado. Ver [[Decisões e arquitetura]].

## Engines do Estúdio

O [[Estúdio]] deixa escolher a engine do pedido: Motion com Remotion, capa ou imagem, edição com FFmpeg, roteiro pelos guias, código do repo, ou Automático.

## Engines e projetos externos citados nos guias

Nenhum está instalado ou integrado por este repositório; os guias são estudos.

| Engine ou projeto | Guia |
|---|---|
| FFmpeg | [[docs/guias/18-ffmpeg-compatibilidade/README\|18]] (vigente) · [[docs/guias/05-ffmpeg/README\|05]] (histórico) |
| Três.js com Remotion | [[docs/guias/24-curtas-three-remotion/README\|24]] |
| OpenMotion | [[docs/guias/30-openmotion/README\|30]] |
| OpenCut | [[docs/guias/28-opencut-editor/README\|28]] |
| MoneyPrinterTurbo | [[docs/guias/40-moneyprinterturbo/README\|40]] |
| Open Higgsfield e ComfyUI | [[docs/guias/06-open-higgsfield/README\|06]] |
| Skill Watch (análise de vídeo) | [[docs/guias/13-watch-analise-de-video/README\|13]] |
| Skills da Anthropic e Find Skills | [[docs/guias/21-skills-anthropic/README\|21]] · [[docs/guias/43-find-skills/README\|43]] |
