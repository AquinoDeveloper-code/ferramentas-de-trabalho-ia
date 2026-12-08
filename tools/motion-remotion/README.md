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

## Shorts dos nichos (guia 38)

Cinco composições de 20 segundos, uma por direção do [guia de nichos](../../docs/guias/38-nichos-canal-sem-rosto/README.md): gancho, quatro explicações com legenda e fecho com CTA. Os exemplos são fictícios. Vídeos prontos em [`examples/motion-remotion/nichos`](../../examples/motion-remotion/nichos/01-engenharia-fila.mp4). Textos em `src/nichos.data.js`, visuais em `src/nichos.jsx`, trilha em `criar_audio_nichos.py`.

```bash
npm run render:nichos
```

Se o render fechar com `Target closed`, use o Chrome instalado: `npm run render:nichos -- --chrome-mode=chrome-for-testing --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.

## Shorts de marketing, orgânico e comunidade

Seis composições de 18 segundos em `src/marketing/`, cada uma no estilo de um guia diferente. Vídeos prontos em [`examples/motion-remotion/marketing`](../../examples/motion-remotion/marketing/01-organico-nao-e-de-graca.mp4). Os exemplos são fictícios e não há números de resultado.

| Vídeo | Arquivo | Estilo aplicado |
|---|---|---|
| Tráfego orgânico não é de graça | `azul.jsx` | [09 · motion azul e branco](../../docs/guias/09-motion-azul-e-branco/README.md) |
| Seu perfil é uma vitrine | `promo.jsx` | [10 · motion promocional](../../docs/guias/10-motion-promocional/README.md) |
| Gancho, valor, convite | `tipo.jsx` | [36 · tipográfico e geométrico](../../docs/guias/36-motion-tipografico-geometrico/README.md) |
| Comunidade em 4 gestos | `interface.jsx` | [27 · storyboard e motion de interface](../../docs/guias/27-storyboard-motion-interface/README.md) |
| Mesmo post, outra conversa | `antesdepois.jsx` | [12 · antes e depois](../../docs/guias/12-antes-e-depois/README.md) |
| De desconhecido a membro | `linhas.jsx` | [11 · um tema, quatro estilos](../../docs/guias/11-um-tema-quatro-estilos/README.md) (linhas e pontos) |

As técnicas do [guia 16](../../docs/guias/16-vocabulario-motion/README.md) usadas (easing, mask reveal, split text, wipe, match cut, pullback, parallax e grain) ficam em `src/marketing/comum.jsx`. O vídeo de antes e depois usa a serifa Georgia do sistema.

```bash
npm run render:marketing
```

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

## Comerciais da Pagguro Tech

Quatro comerciais verticais de 24 s (`src/pagguro/`), no modelo de anúncio "número de exemplo → conta → dor → saída → chamada", com a identidade de https://paggurotech.github.io/ (cores, logo, Space Grotesk e Inter). Ângulos: dor, benefício, demonstração e prova com formas de contratar.

- Renderizar: `npm run render:pagguro` (saída em `output/pagguro/`; cópias prontas em `examples/motion-remotion/pagguro/`).
- Trilha: `python3 criar_audio_pagguro.py`.
- Todo texto de produto e todo número de prova vêm do site. Contas e telas ilustrativas levam o selo "Exemplo", "Ilustração" ou "Dados de demonstração".
- As fontes são carregadas do Google Fonts no render; sem rede, o vídeo sai na MotionSans.
- Guias usados: 10 (motion promocional), 15 e 32 (estrutura de comercial), 39 (briefing sem fato inventado) e 19 (da referência ao original).

## Dicas de marketing em três formatos (pacote de postagem)

Seis dicas (`src/dicas/dados.json`), cada uma em Reels (18 s), Stories (2 telas de 8 s, com espaço para sticker) e carrossel de feed (5 imagens 1080×1350). O conteúdo vem dos guias 02, 17, 19, 29, 31 e 33; cada dica usa a paleta de um guia de estilo (09, 10, 11, 12, 27 e 36).

- Renderizar e empacotar: `npm run render:dicas` (render em `output/dicas/`, pacote em `examples/dicas-2026-12/`).
- `montar_pacote_dicas.py` gera as legendas, o texto alternativo, as sugestões de sticker, o `calendario.csv` e o ZIP em `examples/pacotes/` (fora do Git).
- Para outra quinzena, troque as datas no início de `montar_pacote_dicas.py`.

Anúncios estáticos da Pagguro Tech (`src/pagguro/imagens.jsx`, também gerados por `npm run render:pagguro`): dois "projetos" em 1080×1920, com tela ilustrativa e números do site, e uma oferta 1080×1350 com a chamada do Diagnóstico Parcial gratuito. Seguem o guia 19 (estrutura da referência, conteúdo e visual próprios).
