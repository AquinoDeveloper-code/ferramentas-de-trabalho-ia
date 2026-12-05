# Motion Remotion

[Wiki inicial](../../README.md) · [Vídeo pronto](../../examples/motion-remotion/mvp.mp4)

MVP de 15 segundos, vertical 1080 × 1920 a 30 fps, para a marca fictícia PULSO. Cinco cenas com tipografia, formas e trilha sintetizada original. O MP4 entregue foi renderizado e decodificado, com H.264 e áudio AAC.

## Executar

Instale Node.js LTS compatível com as dependências do projeto e execute:

```bash
npm ci
npm run studio
```

O Studio informa a URL local. Depois de revisar, encerre a prévia e rode:

```bash
npm run render
```

A exportação vai para `output/mvp.mp4`; uma exportação seguinte pode substituí-la.

## Reel de quiques (comparativo)

Segunda composição, `Quiques`: 12 segundos, três trilhas (só anúncios, só conteúdo, os dois juntos) com uma bolinha quicando rumo à meta, uma frase explicando cada trilha e fecho com conclusão ([vídeo pronto](../../examples/motion-remotion/quiques.mp4)). Textos, cores e alturas ficam em `src/quiques.data.json`; a trilha é regerada com `python3 criar_audio_quiques.py`.

```bash
npm run render:quiques
```

Se o render fechar com `Target closed`, use o Chrome instalado: acrescente `-- --chrome-mode=chrome-for-testing --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.

## Personalizar

| Arquivo | Responsabilidade |
|---|---|
| `src/config.js` | Marca, mensagens e paleta |
| `src/index.jsx` | Cenas, formas, animações, duração e composição |
| `src/style.css` | Estilo global |
| `public/trilha.wav` | Áudio sintetizado para a demonstração |
| `criar_audio.py` | Regerar a trilha, usando Python padrão |
| `public/MotionSans.ttf` | DejaVu Sans Bold, licença em `FONT-LICENSE.txt` |

Frases maiores podem exigir ajuste de fonte e enquadramento. Mudar 15 para 20 segundos exige adaptar a composição **e** o áudio, não apenas a configuração de texto. Preserve uma cópia antes de personalizar.

## Limites

Não é um formulário de geração de vídeos nem editor automático de gravações. O trabalho é feito em código ou com um agente. Os guias de novos estilos são propostas; não estão todos implementados neste projeto.

Remotion, React e demais dependências mantêm suas próprias licenças. Consulte os termos do [Remotion](https://www.remotion.dev/license) antes de uso comercial.
