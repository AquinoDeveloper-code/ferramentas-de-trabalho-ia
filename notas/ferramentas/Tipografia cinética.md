---
tipo: tecnica
pasta: tools/motion-remotion/src/pagguro/cinetico.jsx
tags: [ferramenta, area/ferramentas, tecnica]
---
# Tipografia cinética

> Vídeo feito só de texto: uma ideia por batida, poucas palavras, corte seco no pulso da trilha. Índice em [[Ferramentas]].

- **Onde está:** `tools/motion-remotion/src/pagguro/cinetico.jsx`, dentro do [[Motion Remotion]].
- **De onde veio a estrutura:** [[Referência Squad (Waz)]].
- **Vídeos feitos:** [[L4-08 Cinético da rotina]] · [[L4-09 Cinético de crescer sem inchar]] · [[L4-10 Cinético da prova]] · [[L4-15 Repita o que funcionou (Reel)]].
- **Leituras próximas:** [[16 Vocabulário de motion]] e [[36 Tipográfico e geométrico]].

## Como funciona

O vídeo é uma lista de **batidas**. Cada batida tem:

| Campo | O que é |
|---|---|
| `d` | Duração em quadros, sempre múltiplo de 12 (um pulso de 0,4 s a 30 fps) |
| `tema` | `escuro` (padrão), `frio` (a dor) ou `claro` (a virada) |
| `linhas` | Até três linhas de texto, cada uma com tamanho `p`, `m` ou `g` |
| `lista`, `check` | Lista que acumula e ganha vistos |
| `vidro` | Cartão translúcido com um dado |
| `obj` | Apoio visual: `cartoes`, `anel`, `marca` ou `logos` |
| `nota` | Linha pequena fixa, usada para ressalvas |
| `cta` | Cartão final com a chamada e o botão |

A trilha `public/trilha-pagguro-cinetico.wav` sai de `criar_audio_pagguro.py` com o mesmo pulso de 0,4 s, então todo corte cai numa batida.

## Receita de roteiro

1. Dor em duas ou três batidas curtas (tema `frio`).
2. Virada em uma batida de fundo `claro`.
3. O que a solução faz, uma ideia por batida.
4. Benefícios em lista com vistos.
5. Chamada parada por cerca de 6 s.

## Para fazer um vídeo novo

1. Escrever um roteiro novo (uma lista de batidas) em `cinetico.jsx` e registrar em `cineticos` com `id` e nome de arquivo.
2. Conferir que a soma das durações cabe na trilha (27 s).
3. Renderizar com `npm run render:pagguro` ou só a composição nova.
4. Conferir quadros na escala cheia, não só em miniatura.

## Cuidados

- **Desfoque zerado:** `filter: blur(0px)` em texto com brilho e inclinação fazia sumir uma palavra no render em tamanho real. O filtro agora vira `none` quando a animação termina.
- **Cores presas à marca:** os três temas usam a paleta da Pagguro Tech. Para outra marca, é preciso trocar a paleta em `TEMAS`; hoje isso não é um parâmetro.
- **Ressalvas:** números reais pedem a `nota` na tela ([[Regras de marca da Pagguro Tech]]).
- **Som:** os três vídeos ainda não foram ouvidos; a pendência está em [[Roadmap e backlog]].
