# Premiere: giro e motion blur

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
PREMIERE — GIRO COM SOMBRA E ZOOM COM MOTION BLUR
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgigzBXqGJu/

1. EVIDÊNCIAS

Foi acessado o vídeo de lzedicoes, com duração aproximada de 42,69 segundos. Foram analisados áudio por transcrição automática e frames amostrados a um por segundo ao longo do vídeo. Isso não equivale a inspeção de cada quadro. A transcrição automática tem erros possíveis e não está sendo republicada integralmente.

Resumo do tutorial: a primeira parte apresenta giro de imagem com Basic 3D e Drop Shadow; a segunda mostra zoom usando Transform numa Adjustment Layer, interpolação temporal e Shutter Angle 225 com a opção de herdar o obturador desativada. Os valores de posição, escala e sombra abaixo são sugestões próprias quando não explicitamente identificados como observados.

Não houve execução no Adobe Premiere nesta entrega. O guia não inclui o vídeo, as imagens usadas pelo autor, presets comerciais ou arquivos do projeto original.

2. PREPARAÇÃO

Crie uma cópia da sequência e importe uma imagem ou vídeo próprio. Para um teste vertical, uma proposta é 1080×1920 a 30 fps. Use o fps real do seu material/projeto quando houver motivo para preservá-lo.

Crie uma cena de três segundos para testar. Mantenha espaço de margem para movimento e sombra. Um arquivo com transparência permite que a sombra acompanhe o recorte; numa imagem opaca, ela acompanha a área opaca, que pode ser um retângulo.

Os nomes e a organização dos efeitos variam por versão e idioma. Procure pelos nomes em inglês se a busca traduzida não encontrar. Não instale plugin só por não reconhecer um controle antes de conferir a documentação da versão.

3. EFEITO UM — GIRO COM BASIC 3D

1) Selecione o clipe que deve girar. Localize Basic 3D e aplique ao clipe.
2) Em Effect Controls, identifique Swivel, Tilt e os demais controles disponíveis.
3) Ative keyframes no parâmetro de giro desejado. Swivel produz mudança em torno do eixo vertical; teste Tilt separadamente para entender o outro eixo.
4) Como ponto de partida próprio, use Swivel de -8° para 8° ao longo de um segundo. Inverta sinais se quiser direção oposta. Esses valores não são uma medição do projeto do autor.
5) Confira começo, meio e fim. Evite ângulos que deixem o cartão quase de lado ou cortem informações essenciais.
6) Ajuste a interpolação e o ritmo conforme a intenção. Uma animação de entrada pode desacelerar; uma oscilação contínua exige continuidade nos extremos.

O efeito transforma visualmente um plano; não cria um modelo volumétrico completo ou revela partes que a imagem nunca teve. Para espessura, geometria e câmera 3D reais, use um projeto apropriado, como o fluxo three.js/Remotion documentado na coleção.

4. SOMBRA

Aplique Drop Shadow e teste a ordem em relação ao Basic 3D. Como experiência própria, comece com opacidade moderada, distância pequena e suavidade baixa, revendo o resultado no tamanho final. Não há configuração universal que reproduza o mesmo contorno para todo asset.

Uma sombra de cor destacada pode funcionar como borda deslocada, mas não é um stroke uniforme em torno de todo o objeto. Se precisar de contorno uniforme, escolha um recurso de traçado adequado ao tipo de camada.

Confira as extremidades da imagem em todos os keyframes. Se a sombra for cortada, revise limites do clipe, nesting e tamanho da composição. Alterar ordem de efeitos pode mudar o resultado: valide visualmente em vez de assumir equivalência.

5. EFEITO DOIS — ZOOM COM TRANSFORM

1) Crie uma Adjustment Layer compatível com a sequência e posicione-a acima do trecho que vai receber o efeito.
2) Ajuste sua duração. Ela afeta a composição das camadas abaixo; se quiser animar apenas um elemento, aplique ao próprio clipe ou isole-o numa sequência aninhada.
3) Adicione o efeito Transform à camada de ajuste.
4) Anime Scale e, se necessário, Position dentro do Transform. Não anime apenas o Motion fixo esperando que todos os mecanismos de blur reajam da mesma forma.
5) Proposta própria de teste: Scale de 100% para 112% em oito frames, chegando a 103% após mais oito. Ajuste o Anchor Point antes para que o zoom tenha o centro desejado.
6) Revise a curva em Temporal Interpolation e as opções de easing disponíveis. O objetivo é controlar aceleração e frenagem, não apenas selecionar uma opção pelo nome.
7) No Transform mostrado no Reel, desative Use Composition's Shutter Angle e configure Shutter Angle em 225°. Confira se esses controles existem na sua versão.
8) Exporte um trecho curto e revise movimento e texto. Caso a prévia não reproduza em tempo real, não conclua pela prévia que o arquivo exportado está errado.

225° é o valor demonstrado, não uma regra para todo material. Como comparação própria, renderize o mesmo movimento com 0°, 180° e 225°. Escolha o menor efeito que preserve a intenção e a leitura.

6. O QUE MOTION BLUR MUDA

O desfoque de movimento dá rastro durante deslocamento; ele não acrescenta frames nem corrige por si só uma curva ruim. Uma frase pode ficar ilegível se o efeito for forte ou se permanecer pouco tempo em repouso.

Blur espacial e motion blur não são intercambiáveis. Um Gaussian Blur constante também desfoca quando o objeto está parado. Para blur associado ao movimento, a implementação precisa considerar a evolução temporal da imagem.

A um fps fixo, maior ângulo de obturador implica maior exposição relativa, quando o efeito segue essa convenção. O resultado depende do renderizador. Não trate um valor de Premiere como parâmetro diretamente equivalente num filtro de outro programa.

7. APLICAR A TEXTO E LEGENDAS

Separe uma fala em unidades legíveis sem sacrificar acentos, nomes ou pontuação. Se houver voz, alinhe os tempos com o áudio real. Entrada bonita não corrige uma legenda adiantada ou atrasada.

Use períodos de repouso suficientes para leitura. Reduza blur durante trechos em que o texto precisa ser compreendido e evite somar giro, zoom, sombra intensa e efeito de entrada em toda palavra.

Legendas devem acompanhar a fala; textos decorativos podem ter outra função. Guarde também uma versão acessível sem depender da animação para comunicar a informação.

8. ALTERNATIVA NA COLEÇÃO

O projeto Remotion existente pode receber transformações de posição/escala e curvas de animação. Um giro em perspectiva num plano é diferente de uma cena three.js com geometria real. Efeitos de sombra e CSS blur não substituem automaticamente o motion blur temporal do exemplo.

Esta entrega não altera o código do demo nem adiciona a ele esses dois efeitos. Para implementar depois, isole uma composição de teste, derive o movimento do frame e confira amostras e exportação antes de usar na produção.

9. CHECKLIST

O centro do zoom é o correto? A camada de ajuste afeta somente o trecho desejado? Há bordas vazias durante movimento? Sombra e giro preservam o recorte? O texto permanece legível? O fps foi mantido? A curva desacelera onde deveria? O MP4 foi revisado com som no celular?

Compare os efeitos individualmente antes de combinar. Salve um preset próprio somente depois de conferir comportamento em outro clipe; dimensões, anchor point e limites podem exigir ajustes.

10. PROMPT ORIGINAL

Ajude a recriar dois efeitos num projeto próprio de Premiere: giro suave de um plano com Basic 3D e Drop Shadow, e zoom com Transform e motion blur. Confirme versão, sequência, fps e quais camadas devem ser afetadas. Preserve o original. Proponha keyframes e parâmetros como pontos de partida, sem chamá-los de valores extraídos do Reel. Para o segundo efeito, confira os controles de Shutter Angle disponíveis e compare 0°, 180° e 225°, mantendo texto legível. Explique efeito de Adjustment Layer, ordem dos efeitos e anchor point. Não afirme ter executado o Premiere ou renderizado se isso não ocorrer. Se adaptar para Remotion, diferencie plano em perspectiva, geometria 3D e blur temporal.

11. FONTES E ESTADO

Reel: vídeo acessado; áudio transcrito automaticamente e frames amostrados, sem análise de todos os quadros.
Adobe, efeitos: https://helpx.adobe.com/premiere/desktop/add-video-effects/types-of-effects/effects.html
Adobe, perspectiva: https://helpx.adobe.com/premiere/desktop/add-video-effects/effects-and-transitions-library/perspective-effects.html
Adobe, controles de propriedades: https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/edit-video-using-the-properties-panel.html

ESTADO: guia próprio de recriação, sem preset exportado, execução no Premiere ou alteração do demo. Mídia de terceiros e transcrição integral não estão no ZIP público.

```
