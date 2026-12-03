# WATCH — ANALISAR VÍDEO COM FRAMES, ÁUDIO E CONTEXTO

> Análise da referência e instruções próprias. Implementações externas não estão incluídas.

```text
Reel: https://www.instagram.com/reel/DfVyGQChuIN/
Duração: aproximadamente 50 segundos. Conferência: 03/12/2026.
Resumo e instruções originais, sem transcrição literal integral.

1. RESUMO POR TEMPO
00:00–00:12 — Contrasta leitura de transcrição com análise de imagens e
apresenta uma skill chamada watch.
00:12–00:26 — Mostra instalação assistida e envio de um link de vídeo.
00:26–00:39 — Propõe examinar cenas, gancho e informações exibidas na tela.
00:39–00:50 — Convite para pedir instruções comentando CLAUDE.
Nenhum comentário ou mensagem foi enviado.

2. IDENTIFICAÇÃO E FONTES

Projeto público conferido: https://github.com/bradautomates/claude-video
Variante conferida: https://github.com/taoufik123-collab/claude-watch

O vídeo cita /watch, mas não exibe uma URL completa com dono e repositório.
Não é possível garantir que uma das versões acima seja exatamente o kit
enviado pelo autor. São implementações públicas compatíveis com a ideia.

No projeto bradautomates/claude-video, a documentação oferece análise local
com frames e transcrição e uma rota opcional com Gemini. A rota Gemini pode
enviar arquivos locais ao Google. O modo local evita esse envio de vídeo ao
Gemini, mas o agente ainda recebe imagens e texto segundo seu ambiente.

3. INSTALAÇÃO CONFERIDA NO PROJETO PÚBLICO

Dentro de uma sessão interativa do Claude Code:
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video

Após ativar ou reiniciar, selecione a skill sugerida, normalmente /watch:watch.
Para agentes compatíveis, o README também oferece:
npx skills add bradautomates/claude-video -g --skill watch

Escolha um método, não instale várias variantes com o mesmo nome.
Python, FFmpeg e yt-dlp dão suporte ao processamento local. A transcrição
sem legendas disponíveis depende do backend escolhido. Não presuma que
todo vídeo terá transcrição gratuita. Consulte o README atual para requisitos.
Nenhuma dessas skills foi instalada no seu Mac por este guia.

4. COMO A MECÂNICA FUNCIONA

Link ou arquivo -> obter mídia -> selecionar frames -> obter transcrição
-> alinhar os tempos -> ler evidências -> produzir relatório.

Uma transcrição isolada perde layout, títulos, interface e ações silenciosas.
Os frames recuperam parte disso. Porém, amostragem não equivale a observar
cada quadro; movimentos rápidos ou textos breves podem ficar entre capturas.
Aumentar a densidade em um trecho específico é melhor do que afirmar algo
que não foi realmente observado.

A capacidade depende da ferramenta, modelo, modo e versão disponíveis.
A frase do Reel de que Claude nunca assiste a vídeo é simplificada demais.
O efeito prático dessa skill é preparar evidência multimodal para o agente.

5. PASSO A PASSO NO MACBOOK

1) Crie uma pasta de projeto e escolha um arquivo curto seu ou um link
público que possa ser acessado. Não tente contornar acesso privado.
2) Instale uma única implementação e reinicie a sessão se necessário.
3) Escolha processamento local para o primeiro teste e informe que não
autoriza envio a serviços externos ou cobrança sem consulta.
4) Confirme que o agente conseguiu abrir a mídia, extrair frames e ler
as imagens; um relatório baseado só no título não comprova análise visual.
5) Peça um mapa temporal: o que aparece e o que é dito em cada trecho.
6) Revise o início com maior densidade de frames quando estudar o gancho.
7) Para ler texto pequeno, peça um frame em maior resolução e confira
o resultado. Evite inferir letras a partir de miniaturas borradas.
8) Peça uma análise de ritmo, composição, texto, áudio e transições.
9) Separe observações de hipóteses. Um vídeo não comprova vendas, retenção
ou motivo de viralização sem dados externos relevantes.
10) Transforme a análise em roteiro próprio e um teste curto no Remotion.

6. PROMPT ORIGINAL PARA COPIAR

Use a skill watch para analisar [LINK OU ARQUIVO], com preferência por
processamento local. Antes de começar, confira acesso, dependências e
como será obtida a transcrição. Não envie o vídeo para serviços externos
nem ative transcrição paga sem informar e pedir confirmação.

Entregue:
1. Evidências: frames inspecionados, timestamps e origem da transcrição.
2. Resumo por cenas com o que aparece, o que é dito e o papel da cena.
3. Análise dos primeiros três segundos e do restante do gancho.
4. Tipografia, paleta, enquadramento, ritmo e transições observáveis.
5. Trechos incertos ou não cobertos pela amostragem.
6. Proposta de roteiro próprio e um teste visual para nosso projeto.

Não invente fontes, configurações ou estatísticas. Não afirme vendas ou
viralização comprovada só pela edição. Se um detalhe não aparecer nos
frames, peça uma análise mais densa daquele intervalo. Gere um resumo,
não reproduza integralmente falas ou assets de terceiros.

7. COMO ISSO MELHORA NOSSO FLUXO

A análise de referências feita nesta conversa já combinou frames e texto.
Uma skill pode padronizar a coleta e o relatório; ela não torna automaticamente
a interpretação correta. Nossa biblioteca pode separar:
- evidência: trecho e timestamp realmente observados;
- interpretação: função editorial provável;
- recriação: roteiro, assets e execução novos no Remotion.

O guia de antes/depois agora também fica no GitHub. Nenhum vídeo ou frame
de terceiros é incluído na edição pública. Este pacote não contém a skill
externa instalada nem um pipeline novo integrado ao editor de capas.

FONTES
https://www.instagram.com/reel/DfVyGQChuIN/
https://github.com/bradautomates/claude-video
https://github.com/taoufik123-collab/claude-watch
```
