# Da referência ao vídeo original

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
DA REFERÊNCIA AO VÍDEO ORIGINAL — ANÁLISE E ADAPTAÇÃO
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgiFklxB2qk/

1. O QUE FOI CONFERIDO

A legenda pública de claudezinho.ia anuncia uma equipe que recebe uma referência e produz uma adaptação sobre outro assunto, com escolhas de estilo visual. Não foi disponibilizado um repositório verificável nessa legenda. Não foram testados a equipe comercial, o catálogo de estilos ou o processamento audiovisual anunciado.

Esta análise se baseia somente na legenda pública. Não foi possível verificar o vídeo ou o áudio deste Reel. Portanto, este guia não é transcrição nem análise das cenas específicas do anúncio. A arquitetura abaixo é nossa proposta, não a implementação interna confirmada do produto.

2. O MECANISMO QUE PODEMOS REPRODUZIR

Entrada: referência acessível, assunto novo, público, objetivo, duração e materiais autorizados.
Processamento: extrair evidências → mapear estrutura → formular hipóteses sobre a atenção → escrever uma história nova → planejar cenas → gerar ou selecionar assets → montar e revisar.
Saída: roteiro original, storyboard, assets documentados, projeto editável e MP4 revisado, quando essas etapas forem implementadas e executadas.

Não basta receber uma URL: o sistema precisa realmente conseguir ler a mídia. Metadados e legenda social não equivalem a assistir ao vídeo. Se só houver legenda, a saída deve informar isso e limitar suas conclusões ao texto.

3. CONTRATO DE EVIDÊNCIAS

Registre para cada referência: URL, data de acesso, duração conhecida ou desconhecida, modalidade disponível, arquivo autorizado quando existir, método de análise, timestamps, observações e lacunas.

Modalidades possíveis: somente legenda; transcrição de áudio; amostras de frames; vídeo processado por ferramenta compatível. Amostrar frames não significa verificar todos os quadros. Reconhecimento de fala pode errar e não descreve sozinho o que aparece na imagem.

Cada observação deve ter evidência: texto literal curto, intervalo de áudio ou frame identificado. Separe a descrição (“a frase muda aos 2 s”) da interpretação (“a mudança pode renovar a atenção”). Sem métricas do público, não é possível afirmar por que algo viralizou ou garantir retenção.

4. EXTRAÇÃO DA ESTRUTURA

Quando houver mídia autorizada e acessível, monte uma tabela com estas colunas:
intervalo | função narrativa | texto/voz resumidos | composição | movimento/transição | evidência | confiança.

Funções narrativas possíveis: gancho, contexto, problema, contraste, demonstração, resultado e convite final. Não force todas em vídeos que não as tenham.

Observe duração de cenas, densidade de informação, pausas, alternância visual e relação entre som e imagem. Um corte rápido pode ser um recurso, não uma receita universal. Preserve como referência apenas os princípios que atendam ao novo objetivo.

5. ADAPTAÇÃO PARA OUTRO ASSUNTO

1) Escreva o objetivo do vídeo numa frase: o que o público deve entender ou fazer.
2) Resuma a lógica abstrata da referência sem reutilizar suas frases ou imagens.
3) Escolha um exemplo próprio com começo, desenvolvimento e conclusão.
4) Verifique os fatos do novo assunto em fontes adequadas.
5) Crie um roteiro e ajuste sua duração à leitura ou narração real.
6) Faça um storyboard independente, com composição, movimento e assets de cada cena.
7) Escolha uma direção visual coerente e mantenha-a entre as cenas.
8) Monte uma prévia curta antes de gastar com uma sequência inteira de geração.
9) Revise clareza, originalidade, licenças, sincronização e legibilidade.
10) Aprove a versão final antes de agendar ou publicar.

Trocar nomes num roteiro alheio não cria uma adaptação suficientemente original. Uma referência de ritmo também não autoriza reutilizar música, voz, marca, personagem ou vídeo do autor.

6. EXEMPLO PRÓPRIO PARA TECNOLOGIA

Tema: explicar uma fila de processamento em quinze segundos. Storyboard proposto, não extraído do Reel:

0–3 s: “SETE VÍDEOS. UM RENDER POR VEZ.” Um cartão entra numa fila simples.
3–6 s: “A FILA ORGANIZA.” Três cartões aguardam; um está em execução.
6–10 s: “FALHOU? REGISTRE ANTES DE REPETIR.” Uma tarefa apresenta erro e conserva o histórico.
10–13 s: “CONCLUÍDO NÃO É PUBLICADO.” A renderização termina, mas a postagem ainda aguarda revisão.
13–15 s: “AUTOMATIZE COM ESTADO.” Diagrama final e assinatura própria.

Evite colocar toda a explicação técnica na tela ao mesmo tempo. Com narração, ajuste o texto ao tempo real. Esse storyboard é apenas um exemplo editorial; não foi renderizado nesta atualização.

7. COMO ESCOLHER ESTILO SEM DEPENDER DE UM CATÁLOGO

Use uma ficha: paleta, tipografia, forma, textura, iluminação, câmera, densidade visual e regras de movimento. Exemplo de direção própria: fundo azul-escuro, cartões claros, geometria simples, uma cor de destaque e transições suaves.

“Mais de noventa estilos” é uma alegação do anúncio, não uma funcionalidade entregue por esta coleção. A quantidade não determina consistência nem qualidade. Para gerar assets, é preciso escolher e configurar um serviço/modelo, conferir custos e manter referências visuais entre cenas. A ferramenta de capas existente não gera imagens por IA.

8. APLICAÇÃO NA NOSSA COLEÇÃO

Use a wiki de análise de vídeo para organizar evidências. Use o guia de vocabulário de motion para especificar movimentos. O projeto tools/motion-remotion fornece um demo editável, não um serviço que recebe URLs e automaticamente cria vídeos.

Para usar o demo: entre em tools/motion-remotion, execute npm ci e npm run studio. Edite textos em src/config.js e composição/tempos em src/index.jsx. Execute npm run render para a composição configurada; o resultado atual fica em output/mvp.mp4.

Uma ferramenta futura precisaria acrescentar ingestão autorizada, leitores multimodais, armazenamento de evidências, geração de roteiro, controle de assets, renderização e revisão. Comece com upload local e análise manual assistida, em vez de prometer leitura universal de qualquer link.

9. NOVE ETAPAS SUGERIDAS, SEM EXIGIR NOVE AGENTES

1. Ingestão e verificação de acesso.
2. Transcrição e revisão de áudio quando disponível.
3. Observação visual com timestamps e cobertura declarada.
4. Extração de estrutura e separação de hipóteses.
5. Pesquisa e checagem do novo assunto.
6. Roteiro e storyboard originais.
7. Direção visual e assets autorizados.
8. Montagem, legendas e conferência técnica.
9. Revisão e aprovação da versão.

Essas são responsabilidades propostas. Podem ser funções sequenciais num processo único; a quantidade de agentes não substitui evidências nem revisão.

10. PROMPT ORIGINAL

Analise a referência que eu fornecer apenas com as modalidades realmente acessíveis. Antes de concluir, informe se você tem vídeo, áudio, frames amostrados ou somente a legenda. Registre timestamps e diferencie observação de hipótese. Não afirme ter visto cenas inacessíveis ou descoberto a causa da viralização. Extraia uma estrutura narrativa abstrata e crie uma história nova sobre o assunto informado, com texto, exemplos e assets próprios. Entregue objetivo, roteiro, storyboard por tempo, ficha visual e lista de materiais necessários. Use o projeto Remotion existente como possível base de montagem, sem afirmar que existe integração automática. Indique custos e etapas pendentes. Não copie frases, voz, música ou imagens da referência. Só declare renderização concluída após executar e verificar o arquivo final.

11. ESTADO E REFERÊNCIAS

Estado desta entrega: guia, storyboard e prompt próprios. Não inclui a equipe comercial, o catálogo anunciado, leitor multimodal implementado, vídeo gerado ou postagem automática.

Origem conceitual: legenda pública do Reel acima, consultada em 04/12/2026.
Materiais internos: wiki de análise visual; guia de vocabulário de motion; guia de produção semanal com aprovação; projeto Remotion.
Documentação de montagem: https://www.remotion.dev/docs/

```
