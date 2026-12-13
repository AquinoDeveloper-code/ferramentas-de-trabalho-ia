# Item 36 — “Regra dos 100 Reels” e probabilidade de viralização

Fonte: https://www.instagram.com/reel/Dgyqud1MRo_/ , perfil @mate.jimenez. Análise audiovisual concluída para revisão em 11/12/2026. Foi recuperado o vídeo público completo de 67,88 segundos, com imagem e áudio em espanhol. `video.mp4`, `contact-full.jpg`, `transcricao.txt`, `transcricao.json` e `embed.html` preservam as evidências privadas. A transcrição em espanhol mantém o idioma original; este relatório é a análise própria em português.

## O que o autor apresenta

O vídeo combina o apresentador falando com um quadro de probabilidades, miniaturas repetidas de Reels e legendas sincronizadas. A “regra” afirma que, aproximadamente a cada cem vídeos publicados, seria inevitável que um viralizasse. O quadro mostra quatro cenários calculados por mês: oito publicações com 8%, cem com 63%, 430 com 99% e três mil com 100% de obter um viral. A fala liga esses volumes a publicar cem vídeos por ano, mês, semana ou dia.

Entre aproximadamente 44 e 50 segundos, o autor relata ter passado de cem vídeos mensais para cem semanais e que sua conta “disparou”. Depois recomenda volume extremo para crescer e vender mais. O encerramento oferece uma aula sobre seu sistema mediante comentário “100”. Nenhum comentário ou mensagem foi enviado. A aula, os processos de produção e os dados da conta não aparecem no material recuperado.

## Verificação matemática e limites da promessa

Os percentuais se aproximam de um modelo de tentativas independentes, cada uma com probabilidade fixa de 1% de sucesso. Nesse modelo, a chance de ao menos um sucesso após `n` tentativas é `1 − (1 − 0,01)^n`. Executei somente esse cálculo próprio em Python, preservando `probabilidade.py` e `probabilidades.json`: oito tentativas dão 7,73%; cem dão 63,40%; 430 dão 98,67%; três mil dão aproximadamente 99,999999999992%.

Isso explica os arredondamentos visuais, mas não valida o modelo para Instagram. O vídeo não fornece amostra, definição de “viral”, estimativa de 1% por post ou teste de independência. Publicações do mesmo perfil compartilham audiência, tema e condições de distribuição; não há justificativa apresentada para tratá-las como sorteios idênticos e independentes. Probabilidade próxima de 100% também não significa impossibilidade de fracasso.

Há uma troca de horizonte importante: o cenário de cem vídeos anuais é comparado dentro de uma janela mensal, com cerca de oito publicações. Se fossem consideradas as cem tentativas do ano inteiro no mesmo modelo, o resultado seria 63,40%, não 8%. Convém manter horizonte e denominador explícitos. Além disso, “um viral”, crescimento de seguidores e vendas são resultados diferentes; o cálculo não demonstra conversão nem receita. O depoimento do autor não separa efeito do volume de mudanças em qualidade, oferta, audiência ou período.

## Procedimento próprio para aplicar sem assumir a promessa

1. Definir objetivo e janela antes de produzir: por exemplo, conversas qualificadas por trinta dias. Definir também um limiar observável de alcance, separado da métrica comercial.
2. Planejar um lote compatível com a capacidade real, com três temas e formatos identificados. Registrar roteiro, duração, edição e tempo gasto por peça; o reel não ensina como produzir cem por semana.
3. Publicar de forma consistente durante o piloto e registrar, após intervalos iguais, alcance, retenção disponível, visitas ao perfil, contatos e vendas atribuíveis. Manter conteúdo e oferta reconhecíveis para comparar grupos.
4. Revisar semanalmente quais temas trazem sinais úteis, corrigir problemas e reutilizar aprendizados em novas peças. Volume serve para aumentar observações, não substitui diagnóstico editorial.
5. Ao final, comparar benefício com custo de produção e atendimento. Aumentar o lote somente quando o processo comportar o trabalho e houver resultado mensurável, sem interpretar um pico isolado como causalidade comprovada.

## Execuções e conclusão

Apenas mídia, transcrição e cálculo hipotético foram analisados/executados. Não publiquei Reels, acessei métricas privadas, validei vendas ou obtive a aula prometida. O estudo audiovisual está completo; o sistema de produção permanece não exposto e a garantia de viralização não é sustentada pela evidência apresentada.
