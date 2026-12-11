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
| `Pagguro-*` (15) | `src/pagguro/` (`pecas.jsx`, `imagens.jsx`, `cinetico.jsx`) | `npm run render:pagguro` | leva 4 em [[Vídeos produzidos]] |
| `Dica-*` | `src/dicas/` (`dados.json`) | `npm run render:dicas` (gera também o ZIP) | leva 5 em [[Vídeos produzidos]] |
| `Quiques` | `src/quiques.jsx` (só na branch `feat/reel-quiques-comparativo`) | `npm run render:quiques` | leva 1 |

- **Técnicas reutilizáveis** de [[16 Vocabulário de motion]] em `src/marketing/comum.jsx`: easing, mask reveal, split text, wipe e grain.
- **[[Tipografia cinética]]:** motor de batidas em `src/pagguro/cinetico.jsx`, com trilha própria de pulso de 0,4 s.
- **Imagens:** a mesma composição serve de imagem (`remotion still`) e de vídeo; a oferta 4:5 sai com `--height=1350`.
- **Pedidos da [[Central]]:** o agente cria composições em `src/pedidos/`, na branch `exec/central`.
- **Anúncio de produto com tela ilustrativa:** `src/pagguro/agenda.jsx` gera Story, vídeo e feed da mesma arte ([[L4-12 Agenda Pagguro (Story)]]).
- **Estilos já implementados:** [[09 Azul e branco]], [[10 Promocional vermelho e preto]], [[11 Um tema, quatro estilos]], [[12 Antes e depois]], [[27 Do storyboard ao motion de interface]], [[36 Tipográfico e geométrico]].
- **Trilhas:** os scripts `criar_audio*.py` geram os `.wav` de `public/`.
- **Render neste Mac:** ver [[Render com o Chrome instalado]].

## README original

![[tools/motion-remotion/README]]
