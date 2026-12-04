# Recorte, tracking e profundidade

[Wiki inicial](../../README.md) · [Guia das seis ferramentas](../guias/14-seis-ferramentas-edicao/README.md)

## Responsabilidades distintas

| Resultado | Componente possível | O que ele não faz sozinho |
|---|---|---|
| Palavras com tempo | WhisperX | Escolher os melhores cortes editoriais |
| Recorte e exportação | FFmpeg | Interpretar a intenção narrativa |
| Pontos do rosto | MediaPipe Face Landmarker | Máscara precisa de cabelo e mãos |
| Máscara de primeiro plano | BEN2 | Garantir estabilidade em qualquer vídeo |
| Distância relativa | Depth Anything V2 | Medir metros ou identificar perfeitamente a pessoa |
| Composição | Remotion ou HyperFrames | Instalar e conectar automaticamente todas as etapas |

## Texto atrás de uma pessoa

Composição inicial: vídeo de fundo, título e, por cima, pessoa recortada. Em uma cena simples, profundidade pode ser desnecessária. A máscara da pessoa determina a oclusão do texto.

```text
camada = vídeo original + título
saída  = alfa_da_pessoa × pessoa + (1 − alfa_da_pessoa) × camada
```

As camadas precisam estar no mesmo sistema de coordenadas e na mesma linha do tempo. Mudou corte, velocidade, escala ou enquadramento? A máscara e os pontos devem sofrer a transformação correspondente.

## Piloto recomendado

Um vídeo próprio de cinco segundos, fundo simples e título estático. Primeiro revise máscara e um frame composto. Só depois acrescente tracking, animação, legendas e mapas de profundidade.

Confira a licença do checkpoint, não apenas a do código. A licença de um modelo Small não implica que pesos Base/Large tenham os mesmos termos.

## Estado desta coleção

O editor de capas recebe um recorte transparente fornecido pelo usuário. Nenhum modelo de segmentação, tracking ou profundidade foi integrado nesta atualização documental.
