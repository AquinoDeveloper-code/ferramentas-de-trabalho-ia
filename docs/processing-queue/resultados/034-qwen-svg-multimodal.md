# Item 34 — Qwen-SVG: imagem, movimento e áudio como código

Fonte: https://www.instagram.com/reel/DgyZJsDNjHS/ , @radaropensource. Análise documental concluída para revisão em 11/12/2026. O vídeo público completo, com 29,35 segundos e fala em português, foi recuperado. Evidências privadas: `video.mp4`, `contact.jpg`, `transcricao.txt`, `transcricao.json` e `embed.html`. A transcrição automática escreve “Quen”; os frames confirmam Qwen-SVG.

## O que foi observado no reel

A narração apresenta uma pesquisa do time Qwen em que desenho, movimento, legendas e dados sonoros ficam num arquivo SVG. Afirma que o navegador executa a cena com som por JavaScript, sem precisar de MP4. Os cartões dizem “gera imagem, vídeo e áudio em um único SVG”, anima objetos vetoriais e sintetiza voz/música no navegador. O convite final pede comentar “VETOR” para receber link no direct; nenhuma interação foi enviada.

Visualmente, o reel percorre o README e cartões de funcionalidades. Não mostra uma solicitação sendo transformada em código, o treinamento do modelo nem execução contínua de uma cena com som. O áudio recuperado é a narração explicativa; não deve ser tratado como amostra gerada por Qwen-SVG. A referência demonstra a apresentação da proposta, não seu desempenho.

## Fonte primária e evidência adicional

A origem identificada é [QwenLM/Qwen-SVG](https://github.com/QwenLM/Qwen-SVG), na organização QwenLM. Foram consultados README e relatório técnico disponibilizado no próprio repositório. A listagem da raiz recuperada contém dois READMEs e o PDF: não observei ali pesos, pipeline de inferência ou instruções para gerar cenas próprias. Isso não prova inexistência em toda a distribuição, mas impede descrever este material como um gerador local já instalado e utilizável.

O README divide a representação em CodeImage, CodeVideo, CodeLanguage e CodeAudio. Caminhos e gradientes descrevem a imagem; transformações temporizadas ou CSS definem movimento; texto ou contornos formam caracteres. Para som, elementos como `<cosine>` e `<band>` armazenam coeficientes e energia, decodificados por JavaScript em formas de onda sobrepostas.

Foi baixado um SVG oficial da cena de chá e inspecionado apenas como texto. O arquivo tem aproximadamente 45,8 mil caracteres, 93 elementos `path`, 107 `cosine`, 11 `band`, regras CSS de animação e um script com `AudioContext`. Isso sustenta a presença de dados visuais e sonoros no mesmo documento. Não executei esse script, portanto não confirmei reprodução, sincronismo ou qualidade perceptiva.

A distinção essencial é que áudio não surge porque qualquer navegador reconhece `<cosine>` como recurso SVG padrão: ele depende do decodificador JavaScript incluído. “Vetorial” descreve os desenhos; coeficientes sonoros são outra representação numérica. O próprio projeto caracteriza a abordagem como exploração inicial e reconhece limites para reproduzir a complexidade do mundo real.

## Procedimento fundamentado de avaliação

1. Usar os exemplos ligados no README oficial, distinguindo arquivo-fonte SVG de versões PNG/MP4 já renderizadas. Guardar a versão consultada para que comparações sejam reproduzíveis.
2. Inspecionar o SVG como texto: localizar grupos, caminhos, regras de tempo, blocos de áudio e script decodificador. A cena de chá permite estudar como as quatro representações convivem.
3. Numa avaliação posterior de reprodução, abrir o exemplo num navegador e registrar versão, duração e comportamento. O README avisa que pode ser necessário clicar na cena para liberar áudio bloqueado por autoplay.
4. Alterar uma cópia, mudando um parâmetro visual simples, como cor ou deslocamento, e comparar o resultado com o original. Depois estudar um coeficiente de áudio de forma isolada; isso testa editabilidade, não capacidade de gerar uma cena nova.
5. Para geração própria, aguardar ou identificar documentação explícita de modelo, acesso e inferência. Os exemplos demonstrativos não fornecem, por si, esse procedimento.

## Proposta própria e limites

Proponho comparar tamanho, editabilidade e sincronismo entre o exemplo SVG e seu MP4 publicado, registrando limitações por navegador. Não instalei modelos, gerei cenas, executei JavaScript do autor ou reproduzi o SVG. A entrega conclui o estudo público da proposta e da estrutura do exemplo; geração e reprodução permanecem não verificadas nesta sessão.
