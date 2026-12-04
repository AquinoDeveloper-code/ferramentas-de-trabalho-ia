# SEIS FERRAMENTAS PARA UM FLUXO DE EDIÇÃO POR CÓDIGO

> Estudo e instruções próprias. As ferramentas e o anúncio não foram implementados por este documento.

```text
Reel: https://www.instagram.com/reel/DgND8_JhGti/
Duração: aproximadamente 40 segundos. Conferência: 04/12/2026.
Resumo por tempo e proposta própria; não é transcrição integral nem o kit do autor.

1. RESUMO POR TEMPO
00:00–00:06 — Apresenta seis componentes de um possível fluxo de edição.
00:06–00:11 — WhisperX para transcrição alinhada à fala.
00:11–00:16 — FFmpeg para operações de mídia.
00:16–00:20 — MediaPipe para pontos do corpo/rosto e animação associada.
00:20–00:24 — BEN2 para separar primeiro plano e fundo.
00:24–00:30 — Depth Anything para estimar profundidade e sugerir camadas.
00:30–00:35 — HyperFrames para compor e renderizar animação por código.
00:35–00:40 — Convite para receber links e acompanhar a continuação.
Nenhum comentário ou mensagem foi enviado.

2. PROJETOS CONFERIDOS E SEUS PAPÉIS

WhisperX — https://github.com/m-bain/whisperX
Reconhecimento de fala e alinhamento com tempos por palavra. A separação
por locutor é opcional e pode exigir modelos, acesso e configuração adicionais.
Não decide sozinho quais frases devem sair de uma edição.

FFmpeg — https://ffmpeg.org/
Decodifica, recorta, converte, mistura e exporta mídia. É o executor de
operações; não sabe qual tomada é melhor sem uma regra ou decisão externa.

MediaPipe — https://github.com/google-ai-edge/mediapipe
A tarefa Face Landmarker fornece pontos do rosto e informações de expressão.
Mãos usam outra tarefa, Hand Landmarker. Um só detector não deve ser tratado
como solução universal para rosto, corpo, mãos e rastreamento persistente.
https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker

BEN2 — https://github.com/PramaLLC/BEN2
Separação de primeiro plano e fundo. O resultado precisa de revisão em
cabelo, dedos, objetos finos, transparência e movimento. Não equivale a
uma remoção de fundo perfeita em todo material.

Depth Anything V2 — https://github.com/DepthAnything/Depth-Anything-V2
Estima profundidade monocular. Profundidade relativa não é medida confiável
em metros. No README, o modelo Small é Apache-2.0; Base/Large/Giant são
CC-BY-NC-4.0. Confira o checkpoint escolhido antes de uso comercial.

HyperFrames — https://github.com/heygen-com/hyperframes
Compõe vídeo usando HTML, CSS e animações controláveis no tempo. Ele pode
usar os resultados das outras etapas, mas não as integra automaticamente.
Nosso projeto Remotion pode ocupar o papel de composição sem exigir migração.

3. COMO COLOCAR TEXTO ATRÁS DE UMA PESSOA

A composição básica tem três camadas:

Fundo/foto/vídeo original -> texto -> recorte da pessoa com transparência.

Para uma única pessoa à frente do texto, uma boa máscara já pode bastar.
O mapa de profundidade ajuda em oclusões por distância ou em cenas mais
complexas, mas não substitui segmentação precisa nem cria sozinho o efeito.
Pontos de rosto podem orientar uma posição, mas não são uma máscara de cabelo.

Use o mesmo tamanho, corte e tempo em todas as camadas. Se o vídeo sofreu
cortes ou mudança de velocidade, a máscara e os pontos precisam acompanhar
exatamente a nova linha do tempo.

4. FLUXO PROPOSTO PARA NOSSO PROJETO

Original -> transcrição e decisões de cortes -> linha do tempo aprovada
-> novo vídeo-base -> máscaras e pontos no tempo correto -> composição
-> revisão -> exportação.

Outra opção é calcular tudo no original e remapear cada dado pelos cortes.
Isso exige uma tabela de correspondência de tempos. Misturar tempos do
original com o vídeo já cortado provoca legenda atrasada e recorte deslocado.

5. PRIMEIRO TESTE NO MACBOOK

1) Escolha cinco segundos de vídeo seu, com uma pessoa e fundo simples.
2) Defina o efeito: só legenda, texto atrás ou elemento acompanhando o rosto.
Não instale as seis ferramentas se o piloto usa apenas duas.
3) Prepare ambiente isolado e confira os requisitos atuais de cada projeto:

python3 -m venv .venv
source .venv/bin/activate

4) Consulte a instalação oficial da ferramenta escolhida. No Mac, verifique
chip, versão de Python e backend suportado; exemplos CUDA não garantem
aceleração em Apple Silicon. Pesos e armazenamento precisam ser planejados.
5) Para texto atrás, gere uma máscara curta e confira-a frame a frame nos
momentos críticos antes de processar o vídeo inteiro.
6) Componha um título atrás do recorte no Remotion ou HyperFrames.
7) Se a borda tremular, ajuste a máscara ou simplifique o efeito. Não esconda
um recorte ruim atrás de excesso de zoom e blur.
8) Adicione legenda, tracking e profundidade somente quando necessários.
9) Revise duração, som, sincronização e aparência antes da exportação.

6. PROMPT ORIGINAL

Planeje um piloto de cinco segundos para colocar um título atrás da pessoa
no meu vídeo, usando uma implementação independente.

Antes de instalar, confira o sistema e proponha somente as dependências
necessárias. Prefira o projeto Remotion existente para composição.
Preserve o original. Verifique se a máscara da pessoa mantém a mesma
resolução, enquadramento, frame rate e tempo do vídeo-base.

Mostre primeiro a máscara e um frame de composição. Explique problemas
em cabelo, mãos e objetos finos. Profundidade deve ser opcional: não use
Depth Anything como substituto automático da máscara.

Se houver cortes, mantenha uma única linha do tempo para vídeo, legenda,
máscara e dados de tracking. Não gere falas, números ou resultados falsos.
Confira as licenças dos pesos para o uso pretendido e não ative serviços
pagos sem consulta. Entregue um teste curto e os parâmetros utilizados.

7. ESTADO DA NOSSA ENTREGA

Este guia descreve arquitetura e teste; não instala o conjunto nem adiciona
recorte ou tracking automático ao editor de capas. Nosso editor continua
aceitando um recorte transparente fornecido pelo usuário.
O pacote não inclui pesos ou modelos, vídeo de terceiros ou uma integração
completa das seis ferramentas. Código aberto não elimina custo de hardware,
processamento, serviços externos ou licenças de pesos específicos.
```
