# MOTION AZUL E BRANCO — ANÁLISE E RECEITA PARA RECRIAR

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/Df28ijgS5Zy/
Autor: @eujeanlino | Duração: aproximadamente 20 segundos.
Análise: 01/12/2026.
Resumo e proposta técnica original; não é transcrição literal nem curso
do autor. A legenda atribui o motion ao Claude, sem identificar o renderer.

1. RESUMO POR TEMPO
00:00–00:06 — Apresenta qualidades de um negócio e contrasta isso com
uma comunicação visual genérica.
00:06–00:12 — Relaciona a percepção do público com o conteúdo publicado.
00:12–00:15 — Convite para aprender a produzir esse tipo de animação.
00:15–00:20 — Chamada para comentar e seguir o perfil.
Nenhum comentário ou mensagem foi enviado.

2. O QUE APARECE NO VÍDEO

É uma filmagem de um monitor exibindo uma composição vertical, não o
arquivo digital exportado da animação. Há perspectiva e reflexos da tela.

Elementos observados:
- Base clara alternada com azul intenso.
- Tipografia sem serifa, com palavras em negrito e mudanças de escala.
- Pequenos cartões de imagem, listas e um celular em perspectiva frontal.
- Entradas e saídas coordenadas com a fala.
- Contraste entre elementos grandes e detalhes menores.
- Encerramento com um gesto visual de comentário.

Não foi possível confirmar fonte exata, cor hexadecimal, projeto fonte,
modelo do Claude ou framework. Os valores abaixo são sugestões nossas.
Não há repositório ou instalação identificável na legenda deste Reel.

3. RECEITA VISUAL ORIGINAL

Formato sugerido: 1080 x 1920, 30 fps, 20 segundos.
Paleta sugerida: azul #1745FF, branco quente #F7F7F2, texto #151515.
Fonte: uma sem serifa pesada para títulos e regular para detalhes.
Margens: pelo menos 72 px laterais, com atenção às sobreposições da rede.
Texto: uma ideia por quadro e preferência por frases curtas.
Movimento: entradas com desaceleração, pequenos atrasos entre elementos,
transições coordenadas por mudança de fundo ou deslocamento de cartões.
Som: efeitos curtos nos eventos principais e música discreta, se utilizada.

Não anime tudo o tempo inteiro. Deixe palavras importantes assentarem
antes de mudar o quadro, principalmente se houver narração.

4. STORYBOARD PRÓPRIO DE 20 SEGUNDOS

00:00–00:03 — Fundo claro. Entram duas linhas: 'UMA BOA IDEIA.'
A palavra IDEIA ganha peso e um pequeno elemento geométrico acompanha.

00:03–00:06 — O azul preenche o quadro. Surge 'PRECISA SER VISTA.'
Um cartão claro se move para o centro, preparando a próxima cena.

00:06–00:10 — O cartão vira uma moldura de celular com uma interface
abstrata própria. Três blocos mostram 'CLAREZA', 'RITMO', 'IDENTIDADE'.

00:10–00:14 — Os blocos se reorganizam em uma composição limpa com
texto curto e um gráfico sem métricas inventadas. A câmera aproxima
ligeiramente o conjunto; o texto continua legível.

00:14–00:17 — Fundo azul. Título: 'DO CÓDIGO À TELA.'
Um símbolo abstrato conecta o conceito ao nosso conteúdo de tecnologia.

00:17–00:20 — Fundo claro. Chamada própria: 'QUAL IDEIA VOCÊ VAI TIRAR DO PAPEL?'
Encerramento simples, sem nome, idade ou profissão.

Esse roteiro é novo e não reproduz o texto do vídeo de referência.

5. COMO ADAPTAR NOSSO MVP NO MACBOOK

1) Extraia o ZIP MVP_Motion_MacBook.zip entregue anteriormente.
2) Faça uma cópia da pasta motion-mvp para preservar o modelo PULSO.
3) Abra a cópia no Claude Code ou no seu editor.
4) Em src/config.js, defina as novas cores e textos. Esse arquivo pode
alterar tokens, mas não cria automaticamente cenas ou muda sua quantidade.
5) Em src/index.jsx, adapte os componentes e a duração para as seis cenas
propostas. Ajuste durationInFrames de 450 para 600 se usar 20 s a 30 fps.
6) Atualize ou substitua a trilha: a trilha do MVP original tem 15 segundos.
Não espere que fique com 20 segundos só por aumentar a duração do vídeo.
7) No Terminal, dentro da cópia do projeto:

npm ci
npm run studio

8) Confira cada cena na prévia. Peça ajustes por cena, como diminuir
texto, atrasar a entrada de um cartão ou suavizar uma transição.
9) Depois de revisar:

npm run render

O script do projeto exporta output/mvp.mp4. Renomeie esse resultado para
não confundir com a versão anterior. Não sobrescreva as gravações originais.

Esses comandos foram lidos no projeto que criamos. A adaptação visual
proposta aqui ainda não foi implementada ou renderizada.

6. PROMPT ORIGINAL PARA COPIAR

Use o projeto Remotion desta pasta para criar uma nova versão, preservando
a original. A referência é o Reel de motion azul e branco que forneci.
Use a referência para estudar ritmo, hierarquia e transições, sem copiar
as falas, o logo, os cartões ou a identidade do autor.

Crie um vídeo de tecnologia com 20 segundos, 1080 x 1920 a 30 fps.
Paleta: azul #1745FF, branco #F7F7F2 e preto #151515.
Sem nome, idade ou profissão na tela.

Use este storyboard:
0–3: UMA BOA IDEIA.
3–6: PRECISA SER VISTA.
6–10: celular abstrato e os conceitos CLAREZA, RITMO, IDENTIDADE.
10–14: blocos se reorganizam em composição limpa.
14–17: DO CÓDIGO À TELA.
17–20: QUAL IDEIA VOCÊ VAI TIRAR DO PAPEL?

Proponha a composição de cada cena antes de editar. Anime palavras e
cartões com aceleração/desaceleração e transições que conectem as cenas.
Não use marcações numéricas como se fossem dados reais.
Ajuste composição, duração e trilha; não apenas as strings de config.js.
Primeiro gere frames-chave para revisão e um teste curto de transição.
Depois, exporte MP4 com áudio e o projeto editável, conferindo duração,
legibilidade, cortes e ausência de texto fora do quadro.
Não gere assets pagos sem apresentar a necessidade e estimativa de custo.

7. FERRAMENTAS PARA ESSA RECRIAÇÃO

Remotion: https://www.remotion.dev/docs/
É a base que já usamos; não foi confirmado como ferramenta do autor.
Alternativa: HyperFrames, https://github.com/heygen-com/hyperframes
Não é necessário migrar para produzir esse estilo.

O Claude é um assistente que pode escrever o projeto e operar ferramentas.
A composição, os assets, o áudio e a renderização ainda precisam existir.
O arquivo MP4 exportado já contém a animação; filmar o monitor, como no
Reel, é uma opção de apresentação separada.

8. CONTEÚDO DO PACOTE

Guia PDF/TXT, prompt e tokens sugeridos em JSON. Não inclui o código do
autor, acesso ao curso/direct, fonte exata ou uma nova renderização.
O JSON é uma referência de estilo própria, não um arquivo extraído do Reel.
Fonte analisada: https://www.instagram.com/reel/Df28ijgS5Zy/
```
