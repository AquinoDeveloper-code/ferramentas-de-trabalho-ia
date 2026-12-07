---
tipo: ferramenta
pasta: tools/motion-remotion
tags: [ferramenta, area/ferramentas]
---
# Motion Remotion

> Vídeo vertical por código, renderizado em MP4. Índice em [[Ferramentas]].

| Composição | Código | Render | Vídeos |
|---|---|---|---|
| `MotionMVP` | `src/index.jsx`, `src/config.js` | `npm run render` | demo PULSO |
| `Nicho-*` (5) | `src/nichos.jsx`, `src/nichos.data.js` | `npm run render:nichos` | leva 2 em [[Vídeos produzidos]] |
| `Mkt-*` (6) | `src/marketing/` | `npm run render:marketing` | leva 3 em [[Vídeos produzidos]] |
| `Quiques` | `src/quiques.jsx` (só na branch `feat/reel-quiques-comparativo`) | `npm run render:quiques` | leva 1 |

- **Técnicas reutilizáveis** de [[16 Vocabulário de motion]] em `src/marketing/comum.jsx`: easing, mask reveal, split text, wipe e grain.
- **Estilos já implementados:** [[09 Azul e branco]], [[10 Promocional vermelho e preto]], [[11 Um tema, quatro estilos]], [[12 Antes e depois]], [[27 Do storyboard ao motion de interface]], [[36 Tipográfico e geométrico]].
- **Trilhas:** os scripts `criar_audio*.py` geram os `.wav` de `public/`.
- **Render neste Mac:** ver [[Render com o Chrome instalado]].

## README original

![[tools/motion-remotion/README]]
