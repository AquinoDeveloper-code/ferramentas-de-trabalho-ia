# MOTION PROMOCIONAL VERMELHO E PRETO — RECEITA DE RECRIAÇÃO

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DgVCghtxaoC/
Duração: aproximadamente 31 segundos. Análise: 01/12/2026.
Resumo e proposta própria, não transcrição integral nem arquivo do autor.

1. RESUMO POR TEMPO
00:00–00:07 — Uma mudança visual no aplicativo funciona como abertura.
00:07–00:14 — A peça apresenta categorias de compra e condições promocionais.
00:14–00:22 — Continua com ofertas e benefícios mencionados na campanha.
00:22–00:27 — Introduz urgência e reforça a mudança de identidade visual.
00:27–00:31 — Encerramento com a marca.

Valores, benefícios e prazo pertencem ao anúncio mostrado. Não foram
verificados como ofertas atuais e não devem ser reaproveitados como fatos.
A postagem não comprova contratação ou aprovação oficial pelo iFood.

2. ANÁLISE VISUAL

O Reel filma um monitor com uma composição vertical. O ambiente e a luz
vermelha fazem parte da apresentação externa, não necessariamente do MP4.

Na animação há:
- Alternância de fundos vermelho intenso e quase preto.
- Celular com interface do aplicativo como elemento recorrente.
- Rotação e deslocamento do celular entre cenas.
- Textos grandes com ênfase por peso, tamanho e cor.
- Ícones e cartões que entram em torno do produto.
- Mensagens sincronizadas à narração.
- Encerramento centrado na marca e na ação desejada.

A legenda cita Claude, mas não confirma Remotion, HyperFrames ou outro
renderer. Não identifiquei código ou instalador específico nesta postagem.
Não trate esse Reel como tutorial de uma nova ferramenta identificada.

3. COMO RECRIAR COM NOSSO MVP REMOTION

O caminho mais direto é reaproveitar o projeto que já entregamos, criando
uma cópia para esse anúncio. Ele já fornece composição vertical, texto,
formas, áudio e exportação em MP4. O celular, as telas e a sequência desta
referência precisam ser implementados: não estão prontos no MVP anterior.

Prepare:
- Sua marca e suas cores.
- Capturas reais da interface, produto ou serviço.
- Uma proposta de valor verificável.
- Condições reais de qualquer oferta e seu prazo.
- Narração própria, se quiser sincronizar o movimento à fala.

Use as telas da sua própria solução. Uma moldura de celular e transformações
2D/perspectiva podem atender ao piloto, sem exigir um modelo 3D complexo.
Aplique mudanças de escala, posição e rotação de forma coordenada para
conectar cenas, sem deixar texto pequeno ou inclinado demais para ler.

4. STORYBOARD ORIGINAL PARA UM PILOTO DE 15 SEGUNDOS

0–3 s: fundo quase preto e um celular com a sua interface. Título:
'SUA IDEIA. EM AÇÃO.' A tela aparece com uma aproximação curta.

3–6 s: fundo vermelho. O celular se desloca e o texto muda para:
'MENOS ETAPAS.' Mostre uma função real que reduza trabalho.

6–10 s: volte ao fundo escuro. Dois cartões ilustram benefícios reais,
sem estatísticas inventadas. Texto: 'MAIS CLAREZA.'

10–13 s: destaque uma demonstração ou oferta que você possa cumprir.
Se não existir oferta comercial, use 'VEJA COMO FUNCIONA'.

13–15 s: encerramento com sua marca e chamada para demonstração.
Não inclua nome pessoal, idade ou profissão por padrão.

Este roteiro é nosso. Não reproduz os textos, preços ou marca do anúncio.

5. PASSO A PASSO NO MACBOOK

1) Extraia MVP_Motion_MacBook.zip, já entregue, e duplique motion-mvp.
2) Coloque telas e assets próprios na pasta public da cópia.
3) Abra o projeto no Claude Code ou Codex e envie o prompt abaixo.
4) Peça adaptação de src/config.js e dos componentes em src/index.jsx.
Mudar apenas textos e cores não cria o celular ou as novas transições.
5) Na pasta do projeto, execute:

npm ci
npm run studio

6) Revise primeiro frames-chave e uma transição curta. Confira texto,
interseções, cortes, qualidade das capturas e alinhamento com a voz.
7) Depois da revisão, execute:

npm run render

O script atual do projeto gera output/mvp.mp4. Renomeie a versão nova.
A adaptação aqui descrita não foi implementada ou renderizada neste guia.

6. PROMPT ORIGINAL PARA COPIAR

Crie uma cópia do nosso projeto Remotion e adapte para um anúncio vertical
de 15 segundos, 1080 x 1920, 30 fps, inspirado no ritmo e na hierarquia da
referência fornecida. Não copie a campanha do iFood nem suas condições.

Use vermelho #E52535, quase preto #111114 e branco #FFFFFF como proposta
inicial. Coloque um celular com minhas capturas reais como elemento que
conecta as cenas. Se faltarem capturas, peça os arquivos ou use placeholders
claramente identificados, sem apresentá-los como produto funcional.

Storyboard:
0–3: SUA IDEIA. EM AÇÃO.
3–6: MENOS ETAPAS.
6–10: MAIS CLAREZA, com dois benefícios reais fornecidos por mim.
10–13: demonstração ou condição comercial confirmada.
13–15: marca e chamada para ver a demonstração.

Antes de implementar, proponha composição e movimentos por cena.
Mostre frames-chave e uma transição de teste antes da exportação completa.
Use animações suaves, contraste e efeitos sonoros discretos. Não inclua
estatísticas, preço, desconto ou prazo que eu não tenha fornecido.
Não exiba nome, idade nem profissão.

Mantenha os originais, entregue MP4 e projeto editável e confira duração,
legibilidade e áudio. Não publique nem acione serviços pagos sem consulta.

7. O QUE ESTE GUIA ADICIONA

É uma nova referência de estilo para o MVP já criado, não uma nova
ferramenta ou integração. A pasta Ferramentas de IA foi atualizada nesta
conversa, na nuvem. Para atualizar no Mac, baixe o novo pacote ou copie
apenas este guia para a pasta local.

PACOTE E FONTES
Guia PDF/TXT, prompt e tokens JSON sugeridos. Não inclui o vídeo do autor,
assets do iFood, fonte exata ou uma nova renderização.
https://www.instagram.com/reel/DgVCghtxaoC/
Remotion, como implementação proposta: https://www.remotion.dev/docs/
```
