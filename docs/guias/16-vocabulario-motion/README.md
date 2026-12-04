# Vocabulário de motion

Base: legenda pública do Reel; o vídeo e o áudio não foram verificados. Parâmetros e storyboard abaixo são propostas próprias.

```text
VOCABULÁRIO DE MOTION — DO PEDIDO GENÉRICO À ANIMAÇÃO CONTROLADA
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DggPeBNuHo_/

1. BASE DA ANÁLISE

A legenda pública de victorbianchini.ia descreve doze grupos de técnicas de animação. Esta é uma explicação própria a partir dessa legenda; não é uma transcrição do áudio. Não foi possível acessar o fluxo do vídeo para verificar os exemplos quadro a quadro. Não foi identificado um projeto-fonte específico do autor.

O princípio é transformar “deixe mais bonito” em instruções observáveis: o que move, de onde parte, quanto dura, qual curva usa e como termina. Os números a seguir são sugestões próprias para testar, não parâmetros extraídos do Reel.

2. AS DOZE TÉCNICAS E COMO APLICAR

1) Easing: controla a evolução do movimento no tempo. Para uma entrada de título, teste 18 frames a 30 fps, deslocamento Y de 48 para 0 px e curva cubic-bezier(0.22,1,0.36,1). Linear continua útil em movimento constante; a escolha depende da intenção.

2) Motion blur: integra amostras do movimento durante a exposição. Comece com obturador equivalente a 180 graus: a 30 fps, aproximadamente 1/60 s. Exige renderização com amostras temporais ou recurso específico. CSS filter: blur cria desfoque espacial e não equivale ao efeito físico de velocidade.

3) Pullback: afasta a câmera para revelar o contexto. Em composição 2D, simule escala de 1.35 para 1.0 durante 45 frames e mantenha o ponto focal. Isso não revela geometria escondida. Um afastamento 3D real requer cena e câmera 3D.

4) Parallax: camadas respondem com deslocamentos diferentes. Defina movimento base de 80 px e fatores 0.35, 0.70 e 1.25: deslocamentos de 28, 56 e 100 px. São intensidades relativas de projeto, não distâncias físicas. Amplie as bordas das camadas para não expor áreas vazias.

5) Match cut: preserve posição, tamanho ou direção de uma forma ao trocar de cena. Exemplo: círculo de uma interface alinhado a um disco na cena seguinte. Faça o corte no frame em que centros e raios coincidem; pode ser um corte seco, sem morph.

6) Track matte: a luminância ou o alpha de uma camada controla a visibilidade de outra. Para imagem dentro de letras, use texto como máscara e vídeo como preenchimento. Alpha matte e luma matte são mecanismos diferentes. Para texto atrás de pessoa, a composição é outra: fundo, texto e pessoa recortada por cima.

7) Wipe: uma máscara em movimento substitui uma cena pela seguinte. Teste 12 frames da esquerda para a direita; a cena seguinte deve já estar posicionada. Não confunda com mover todo o conteúdo para fora.

8) Glitch: introduza ruptura curta em uma virada. Teste 3 frames com pequenos deslocamentos de canais e depois restaure a imagem. Evite flashes rápidos e repetitivos. O efeito deve ter início e fim definidos, sem aleatoriedade variável entre exportações.

9) Mask reveal: revele uma palavra por trás de uma região recortada. Container com overflow hidden e texto subindo de 110% para 0 em 16 frames. Compense descendentes das letras e margens para não cortar o texto final.

10) Split text: anime unidades de texto separadas. Em título sem voz, teste atraso de 3 frames entre palavras. Com narração, use tempos reais de alinhamento e revisão humana. Um stagger arbitrário não garante sincronização com fala ou música. Preserve palavras, acentos e ordem de leitura.

11) Grain: aplique textura fina de baixa opacidade após a composição. Comece com 3% de opacidade e confira o MP4 comprimido: ruído aumenta o bitrate necessário. Use seed fixa e variação temporal determinística para renders reproduzíveis.

12) Glow e som: brilho e áudio são dois recursos complementares. Use halo discreto em um ponto focal, evitando estourar texto branco. Coloque o transiente de um SFX no frame de impacto e ajuste volume para não encobrir a voz. Use áudio próprio ou licenciado.

3. PASSO A PASSO NO PROJETO EXISTENTE

1. Extraia a coleção e entre em tools/motion-remotion. Execute npm ci e npm run studio. O projeto exige Node/npm e dependências; não basta abrir o JSX no navegador.
2. Duplique a composição antes de editar. Abra src/config.js para os textos e cores; src/index.jsx para movimento e duração. O demo existente não ganhou esses doze efeitos automaticamente.
3. Defina 1080 x 1920, 30 fps e 15 segundos, ou mantenha os parâmetros reais da composição. Converta segundos em frames com round(segundos * fps).
4. Escolha duas ou três técnicas por cena, associadas à mensagem. Não empilhe as doze em cada título.
5. Para movimento, derive tudo de useCurrentFrame e useVideoConfig. Use interpolate com extrapolação limitada e Easing.bezier; para mola, use spring com parâmetros explícitos. Não use Date.now, temporizadores ou Math.random no render.
6. Use Sequence para trechos e tempos locais; confirme se o frame da animação é local ou global. Mantenha os estados iniciais e finais previsíveis.
7. Faça um teste de 3 segundos. Confira leitura no celular, limites de máscara, bordas do parallax e continuidade do corte.
8. Adicione acabamento e áudio por último. Motion blur e efeitos externos podem exigir dependências e processamento adicionais: confira a documentação e a licença da versão escolhida.
9. Execute npm run render. O demo configurado exporta em output/mvp.mp4. Se criar nova composição, ajuste também o comando de renderização para seu ID.
10. Assista ao MP4 completo com som. A prévia pode ter desempenho diferente do arquivo final.

4. STORYBOARD ORIGINAL DE 15 SEGUNDOS

0–3 s: “IDEIAS EM MOVIMENTO”, com entrada por máscara e easing.
3–6 s: pullback 2D revela um painel próprio; três camadas com parallax suave.
6–9 s: círculo do painel casa com a forma da próxima cena em match cut.
9–12 s: “CLAREZA. RITMO. INTENÇÃO.” entra por palavras; use timestamps se houver voz.
12–15 s: wipe revela assinatura própria e chamada final. Glow discreto e SFX único, com grão opcional de baixa intensidade.

5. CHECKLIST DE REVISÃO

O texto continua legível sem pausar? A mudança conduz o olhar? As máscaras preservam acentos e descendentes? O primeiro e o último frame de cada transição fazem sentido? O som acompanha o impacto? A saída é determinística? Os assets e a música têm licença adequada?

6. PROMPT ORIGINAL

No projeto Remotion aberto, crie uma nova composição vertical de 15 s, 1080x1920, 30 fps, sem alterar a composição existente. Use textos e gráficos próprios. Proponha primeiro um storyboard com frames de início e fim. Anime títulos com easing cubic-bezier(0.22,1,0.36,1), entrada por máscara de 16–18 frames e atraso de 3 frames entre palavras quando não houver voz. Use um pullback 2D de escala 1.35 a 1.0 e parallax discreto em três camadas, sem bordas vazias. Inclua um match cut por forma e um wipe de 12 frames. Use no máximo três técnicas por cena. Derive tudo do frame, sem timers ou aleatoriedade não determinística. Não simule motion blur com simples blur espacial. Deixe grain, glow e áudio opcionais e documente dependências adicionais. Preserve a legibilidade e entregue o código, o comando de render e as limitações verificadas. Não afirme ter exportado se não executar e conferir o arquivo final.

7. FONTES PARA IMPLEMENTAÇÃO

Referência conceitual: legenda pública do Reel acima, consultada em 04/12/2026.
Remotion, animação: https://www.remotion.dev/docs/animating-properties
Remotion, interpolate: https://www.remotion.dev/docs/interpolate
Remotion, Sequence: https://www.remotion.dev/docs/sequence
Remotion, aleatoriedade determinística: https://www.remotion.dev/docs/random
CSS, cubic-bezier: https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/cubic-bezier
CSS, máscaras: https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image

ESTADO: guia e prompt de aplicação. Não é novo motor de animação nem implementação dos doze efeitos. Nenhum vídeo, áudio ou frame do autor está incluído.

```
