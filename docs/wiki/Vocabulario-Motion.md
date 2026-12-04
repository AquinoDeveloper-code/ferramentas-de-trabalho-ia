# Vocabulário de motion

[Início](Inicio.md) · [Guia completo e prompt](../guias/16-vocabulario-motion/README.md)

O estudo parte da legenda pública do Reel DggPeBNuHo_. O vídeo e o áudio não foram verificados. Os tempos abaixo são sugestões de aplicação própria, não medições da referência.

| Técnica | Aplicação | Atenção |
|---|---|---|
| Easing | Curva de entrada e saída | Definir duração e posição final |
| Motion blur | Amostragem temporal de movimento | Blur espacial não é equivalente |
| Pullback | Revelação por afastamento | Escala 2D não revela geometria |
| Parallax | Camadas com deslocamentos diferentes | Preencher bordas |
| Match cut | Corte com alinhamento de forma | Não exige morph |
| Track matte | Alpha/luminância controla outra camada | Diferente de texto atrás de pessoa |
| Wipe | Troca de cena por máscara móvel | Conferir início e fim |
| Mask reveal | Texto entra numa área recortada | Preservar descendentes e acentos |
| Split text | Unidades entram em sequência | Sincronia de voz requer timestamps |
| Glitch | Ruptura curta | Evitar flashes repetitivos |
| Grain | Textura fina | Revisar compressão e seed |
| Glow e som | Hierarquia visual e impacto | Manter texto e voz claros |

No projeto existente, configure textos em `tools/motion-remotion/src/config.js` e movimentos em `src/index.jsx`. Comece com duas técnicas numa cena de três segundos. Use frames, `interpolate`, `Easing` e `Sequence`; revise o MP4 depois da exportação.

Esta atualização é documental: não acrescenta os efeitos ao demo nem instala bibliotecas de renderização.
