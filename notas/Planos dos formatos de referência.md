---
tipo: plano
area: conteudo
marca: Pagguro Tech
estado: proposto
criado: 2026-12-11
tags: [plano, video, instagram]
---
# Planos dos formatos de referência

Dois formatos que Lucas quer levar para a Pagguro Tech, vistos em 11/12/2026. Vale a regra de sempre: inspirar-se na estrutura, não nas frases, nas imagens nem nos números das referências.

## O que cada referência faz

### A. Anúncio de interface animada

- Fonte: post patrocinado de @viverdeia.ai (`instagram.com/p/Dgu9FkdAmQ-`), 34,5 s, vertical, botão "Agendar agora".
- Sem pessoa na tela. Fundo claro, quase branco, e cartões que imitam telas: conversa de WhatsApp, buscas, tabela de empresas, funil.
- Legenda de uma linha, no terço inferior, revelada palavra por palavra junto com a narração.
- Ordem: caso concreto ("uma IA encontrou esse cliente"), o trabalho manual que o caso evita, o nome da solução em tela cheia, três passos (encontra, escreve, conversa), cada um com sua tela, e a marca no fim.
- Por que serve à Pagguro: mostra o serviço funcionando sem depender de gravação, e o projeto Remotion já faz esse tipo de peça.

### B. Reel de criadora com palavra-chave

- Fonte: Reel de @brusantanna.ai (`instagram.com/reel/De0J4fLlB03`), 78 s, não patrocinado. A página mostrava 8,3 mil curtidas e 17 mil comentários.
- Pessoa falando para a câmera, enquadrada do peito para cima, com legenda de uma palavra por vez.
- Acima da cabeça, um cartão escuro troca a cada etapa (calendário, fluxo, gráfico, ícones) e ilustra o que ela diz.
- Abre com o resultado pronto ("um mês inteiro de conteúdo"), pede o comentário já nos primeiros 10 s ("Comenta MOTOR"), explica o método em etapas e repete o pedido no fim.
- Quem comenta a palavra recebe o guia por mensagem. O volume de comentários é o que faz o Reel circular.
- Por que serve à Pagguro: troca alcance por conversa iniciada pelo próprio lead, o que respeita a regra de só falar no WhatsApp com quem pediu.

## Plano A: série de anúncios de interface animada

**Peças (três, de 30 a 35 s, 1080×1920):**

| Código | Tema | Telas do exemplo |
|---|---|---|
| L4-27 | A mensagem das 21h não ficou sem resposta (clínica) | conversa, agenda, confirmação |
| L4-28 | O orçamento que não esperou até segunda (serviços e obra) | conversa, ficha do pedido, repasse à equipe |
| L4-29 | A mesma pergunta, respondida uma vez só (dúvidas repetidas) | lista de dúvidas, resposta aprovada, encaminhamento |

**Estrutura de cada peça:**

1. 0 a 3 s: o caso, em uma frase, com a tela da conversa.
2. 3 a 10 s: como seria à mão (quem responde, quando, o que se perde).
3. 10 a 13 s: o nome do serviço em tela cheia.
4. 13 a 27 s: três passos, um cartão por passo.
5. 27 a 33 s: marca e a chamada "Diagnóstico Parcial gratuito, pelo WhatsApp".

**Produção:**

- Arquivo novo `tools/motion-remotion/src/pagguro/interface.jsx`, com os cartões reutilizáveis (conversa, busca, tabela, funil) e a legenda palavra por palavra.
- Narração com a voz Francisca e trilha já existente, como nos comerciais.
- Toda empresa e toda tela são fictícias e levam o rótulo "Exemplo". Sem contagem de clientes, sem percentual, sem promessa de resultado.
- Clínica: o assistente responde e agenda; diagnóstico, indicação e urgência ficam com a equipe.

**Ordem de trabalho:** roteiro das três peças, aprovação de Lucas, componentes, L4-27 como piloto, ajuste, as outras duas, legendas e nota de cada vídeo.

**Depende de Lucas:**

- Fundo claro, como na referência, ou a identidade visual das peças atuais.
- Se vira anúncio pago. A verba, o público e o botão (mensagem no WhatsApp) são decisão dele; como post orgânico, a peça já funciona.

## Plano B: Reel com Lucas na câmera e palavra-chave

**Peças (três, de 45 a 75 s):**

| Código | Tema | Palavra | Material entregue |
|---|---|---|---|
| L6-01 | O que dá para delegar a um agente no seu atendimento | AGENTE | lista de tarefas para delegar e para não delegar |
| L6-02 | Como mapear as perguntas que mais se repetem no seu WhatsApp | MAPA | roteiro de mapeamento em uma página |
| L6-03 | O que olhamos em um Diagnóstico Parcial | DIAGNÓSTICO | o passo a passo do diagnóstico |

**Estrutura de cada Reel:**

1. 0 a 4 s: o resultado pronto, na tela e na fala.
2. 4 a 10 s: "Comenta PALAVRA que eu te mando o material".
3. 10 a 55 s: três ou quatro etapas, um cartão por etapa acima da cabeça.
4. Final: repete a palavra.

**Produção:**

- Lucas grava com o celular na vertical, luz de frente, câmera na altura dos olhos e espaço livre acima da cabeça para os cartões. O roteiro vai escrito para ler em blocos curtos.
- Edição no Remotion: o vídeo gravado como base, os cartões por cima e a legenda sincronizada a partir da transcrição.
- O material de cada palavra precisa existir antes de o Reel ir ao ar, e ser útil sozinho.

**Depende de Lucas:**

- Aparecer na câmera. Sem rosto, a estrutura ainda funciona com narração e tela, mas perde a parte que mais prende na referência.
- Como a mensagem é enviada. Hoje a regra é Lucas enviar à mão. Isso funciona com poucas dezenas de comentários; no volume da referência, só com uma ferramenta de resposta automática a comentários, que é uma decisão dele.

## Ordem sugerida

1. Plano A, piloto L4-27: não depende de gravação e sai com o que já existe.
2. Material e roteiro do L6-01, e a gravação.
3. Restante do plano A.
4. L6-02 e L6-03, conforme a resposta ao primeiro.

## Como medir

Sem meta inventada. Anotar por peça: alcance, comentários com a palavra, conversas iniciadas e Diagnósticos Parciais pedidos. Repetir o tema que gerar conversa.
