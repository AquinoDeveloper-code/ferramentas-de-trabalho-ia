# ANIMAÇÃO COM CLAUDE — GUIA PRÁTICO DO REEL

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Fonte: https://www.instagram.com/reel/DgQY57Xtrrw/
Autor: @pedrobarros.ia | Duração: aproximadamente 70 segundos.

O material abaixo contém um resumo por tempo e um passo a passo original
para aplicar as ideias. Não é uma transcrição literal integral do vídeo.
As sugestões e o prompt de trabalho foram escritos para este guia.

1. RESUMO POR TEMPO

00:00–00:10 — O autor compara animações simples e cenas mais trabalhadas.
A diferença que apresenta é o planejamento da direção, não o tamanho
do pedido enviado ao modelo.

00:10–00:20 — Quando o pedido deixa decisões abertas, o sistema tende a
produzir uma combinação de escolhas pouco expressivas.

00:20–00:36 — A demonstração aborda mudanças de velocidade, preparação
antes de uma ação e elementos secundários que continuam em movimento.

00:36–00:47 — A iluminação é usada para orientar a atenção e separar o
objeto principal do restante da cena.

00:47–00:56 — O áudio ajuda a comunicar força e ritmo; essas decisões
fazem parte do planejamento anterior à animação.

00:56–01:10 — O autor indica Lemo-Opuscar, com estilos que organizam essas
decisões, e convida o público a pedir o link comentando FILME.
Nenhum comentário foi enviado.

2. O QUE FOI CONFERIDO FORA DO VÍDEO

Projeto oficial: https://github.com/lemomo-ai/lemo-opuscar
Galeria: https://lemomo-ai.github.io/lemo-opuscar/
Conferência: 28/11/2026.

O README oferece 99 estilos e instalação como plugin do Claude Code.
Requisitos informados: Node 20+, FFmpeg 7+ e Python 3.11+ ou uv.
O fluxo gera cenas por código, com Canvas/WebGL e renderização de frames;
não é apresentado como um modelo de geração de vídeo.

Comandos de instalação publicados pelo projeto, para executar no Terminal
com o comando claude já disponível:

claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab

Na primeira utilização, a biblioteca vai para ~/lemo-opuscar. O projeto
do filme fica na pasta em que você iniciou o trabalho. O README oferece
o comando /lemo-opuscar:lemo-opuscar para iniciar o assistente.

As condições distinguem filmes produzidos de redistribuição da biblioteca:
filmes próprios, inclusive comerciais, são permitidos; incorporar os
documentos e estilos em um produto comercial exige verificar a licença.
Código e documentos têm licenças diferentes. Consulte:
https://github.com/lemomo-ai/lemo-opuscar/blob/main/LICENSE

3. PASSO A PASSO PARA O SEU MACBOOK

PASSO 1 — Crie uma pasta para este filme
No Finder, abra Documentos e crie:

Filmes IA/
  Projeto piloto/
    Referências/
    Materiais/
    Exportações/

Coloque seu logo, fotos e outros arquivos em Materiais. O tutorial é
referência de direção; não precisa virar o conteúdo do seu filme.

PASSO 2 — Confira o ambiente
Abra o Claude Code nessa pasta. Peça que confira os requisitos da seção
anterior e explique qualquer instalação necessária para seu macOS.
Não há instalação automática neste pacote nem mudanças no seu Mac.

PASSO 3 — Instale o plugin
Se já usa Claude Code pelo Terminal, execute os dois comandos publicados
acima. Se usa apenas o aplicativo desktop, peça ao agente para verificar
o caminho compatível com a versão instalada. Não cole comandos no Finder.

PASSO 4 — Escolha uma referência visual
Visite a galeria e escolha um estilo pelo resultado que deseja. Compare
legibilidade, material dos objetos, ritmo, contraste e atmosfera.
O Reel não informa o nome exato do estilo usado em sua demonstração;
não foi possível confirmá-lo apenas pelos frames.

PASSO 5 — Escreva um briefing curto
Defina tema, público, duração e destino. Exemplo original:
'Apresentar uma ferramenta de software em um Reel de 15 segundos para
quem tem uma ideia e precisa transformá-la em produto.'

PASSO 6 — Planeje quatro aspectos para cada cena
MOVIMENTO: o que começa parado, como ganha velocidade e como termina?
LUZ: qual elemento deve chamar a atenção primeiro?
CÂMERA: qual aproximação ou mudança de enquadramento ajuda a mensagem?
SOM: qual efeito acompanha a ação e onde cabe silêncio?

Nem toda cena precisa movimentar a câmera. Use movimento quando ajudar
a leitura; a recomendação de manter a câmera andando aparece na descrição
da postagem, mas não é uma obrigação técnica universal.

PASSO 7 — Faça primeiro um teste de 3 segundos
Peça uma cena com os elementos e os efeitos mais importantes. Confira
textos em tela pequena, qualidade das sombras, fluidez e volume do áudio.
Corrija o teste antes de renderizar o filme inteiro.

PASSO 8 — Revise storyboard e exportação
Aprove a sequência antes da versão final. Para o Instagram, peça
explicitamente 1080 x 1920. Esse formato é uma escolha para nosso piloto,
não uma configuração comprovada a partir do arquivo do autor.
Assista ao MP4 inteiro com e sem som antes de publicar.

4. PROMPT ORIGINAL PARA COPIAR

Quero criar um filme de 15 segundos para Instagram em 1080 x 1920.
Use Lemo-Opuscar e me ajude a escolher um estilo na galeria oficial.
Tema: transformar uma ideia em um produto de software.
Público: empreendedores interessados em tecnologia.
Identidade: preto, azul profundo e um destaque em ciano.
Não exiba nome, idade nem outras informações pessoais.

Antes de programar, proponha um storyboard com quatro cenas.
Para cada cena, descreva a mensagem, o movimento, o ponto de luz,
o enquadramento da câmera e os efeitos sonoros.
Use aceleração e desaceleração intencionais. Quando adequado,
inclua preparação da ação e movimento secundário.
Mantenha os textos curtos e legíveis em uma tela de celular.
Não acrescente narração por padrão; proponha a opção separadamente.

Primeiro renderize um teste de três segundos para eu revisar.
Depois da revisão, gere o filme completo e salve o MP4 em Exportações,
junto com os arquivos editáveis e uma explicação de como trocar o tema.

5. COMO ISSO SE ENCAIXA NO QUE JÁ FIZEMOS

- Nosso projeto Remotion já cria animação por código. Podemos aplicar
  esse planejamento de movimento, luz, câmera e som nele sem migrar.
- Lemo-Opuscar é outra biblioteca e outro fluxo. Não é uma dependência
  obrigatória do projeto Remotion anterior.
- Nosso editor de capas offline continua sendo um editor de imagens;
  este guia não adiciona animação ou IA a ele.
- Este pacote é de estudo e execução do processo. Não inclui o plugin,
  os 99 estilos, uma licença comercial da biblioteca ou um filme novo.

6. CHECKLIST
[ ] Definir uma mensagem e um público.
[ ] Escolher uma referência na galeria.
[ ] Conferir dependências no MacBook.
[ ] Instalar e abrir a biblioteca.
[ ] Planejar movimento, luz, câmera e som por cena.
[ ] Revisar um teste de três segundos.
[ ] Aprovar storyboard e gerar a versão completa.
[ ] Conferir legibilidade, áudio e exportação.
```
