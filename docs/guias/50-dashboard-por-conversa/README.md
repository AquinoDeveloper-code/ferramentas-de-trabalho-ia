# Dashboard por conversa — estudo parcial

Apenas capa e legenda acessadas. A quinta imagem indicada na URL e o restante do carrossel não estavam disponíveis neste acesso. O guia é uma proposta própria; não é transcrição ou reprodução do método da autora. Inclui roteiro de briefing e CSV fictício, sem dashboard executável.

```text
DASHBOARD POR CONVERSA: BRIEFING, DADOS E VALIDAÇÃO
Estudo parcial da referência e proposta própria — 08/12/2026

1. O QUE FOI POSSÍVEL ACESSAR

URL enviada: https://www.instagram.com/p/DgnuLiQIOir/?img_index=5
Referência canônica: https://www.instagram.com/p/DgnuLiQIOir/

A página pública indica perfil @talitaconta e data de 06/12/2026. A legenda anuncia uma aula para quarta-feira, 09/12, às 19h, sobre o caminho de criação de um dashboard por conversa. O fuso não aparece na legenda acessada. Não houve inscrição, comentário, mensagem ou acesso à aula.

Foi possível inspecionar somente a imagem de prévia/capa retornada pelo Instagram. Ela contém uma pessoa com telefone e texto grande parcialmente cortado, com os trechos “TUDO QUE UM” e “CIAL MEDIA PRECIS…”. A prévia não pode ser identificada como a quinta imagem apenas porque a URL inclui img_index=5.

As páginas públicas e incorporações consultadas não disponibilizaram as demais imagens. Não foi possível confirmar o conteúdo da quinta imagem nem ler o carrossel integral. Não há vídeo ou áudio acessível para transcrever nesta análise. A falta de mídia acessível não comprova que a publicação não tenha outros formatos.

Este documento é um estudo parcial, não uma transcrição do carrossel. O passo a passo abaixo é uma proposta original baseada no tema da legenda. Para completar a análise específica da quinta imagem, é necessário obter essa imagem ou seu texto.

2. O QUE A LEGENDA PERMITE CONCLUIR

O conceito apresentado é construir um dashboard por meio de diálogo, em vez de depender apenas de um prompt pronto. Isso sugere explorar requisitos progressivamente. Não permite identificar qual ferramenta foi usada, estrutura dos dados, código, gráficos, integração, prompt completo ou resultados de funcionamento.

A afirmação de que o dashboard viralizou é do autor e não foi auditada. A chamada para comentar “dash” é divulgação da aula; não é documentação técnica nem autorização para interagir com o perfil.

3. MECÂNICA PROPOSTA: CONVERSA COMO BRIEFING

Uma conversa útil resolve decisões antes de construir telas. Começa pela decisão de negócio, identifica as fontes, define como calcular as métricas, rascunha a interface e testa com dados de referência. O assistente deve fazer perguntas quando faltarem definições; não pode preencher números ausentes como se fossem fatos.

Esse processo pode orientar uma planilha, um app web ou uma ferramenta de BI. Nenhuma dessas opções foi identificada como a ferramenta do carrossel. Escolher uma delas exige considerar acesso, manutenção, volume e atualização dos dados.

4. PASSO A PASSO ORIGINAL PARA UM DASHBOARD DE SOCIAL MEDIA

Passo 1 — Decisão. Escreva o que o painel precisa ajudar a decidir. Exemplo: quais formatos merecem novos testes na próxima semana? Um painel de desempenho não substitui um calendário editorial, CRM ou sistema financeiro; defina o escopo antes de juntar módulos.

Passo 2 — Usuário e período. Defina quem consulta, qual conta acompanha, qual intervalo e qual fuso. Uma publicação de ontem não deve ser comparada automaticamente a outra com trinta dias de exposição.

Passo 3 — Fonte e granularidade. Defina uma linha por publicação por data de coleta ou uma linha por conta por dia. Não misture as duas sem uma transformação documentada. Registre a origem e a última coleta. Um CSV fictício pode testar layout e cálculos, mas não comprova integração com Instagram.

Passo 4 — Dicionário de métricas. Declare nomes, unidade, fórmula e limitações. Views, alcance, impressões, seguidores e cliques são métricas distintas. A disponibilidade varia por plataforma, conta e tipo de conteúdo. Não presuma que todas estão disponíveis por API.

Passo 5 — Rascunho. Proponha cartões principais, um gráfico e uma tabela de detalhes antes de codificar. Explique a decisão apoiada por cada elemento. Para o primeiro piloto, use publicações, alcance, interações e cliques, com filtros de conta, período e formato.

Passo 6 — Dados de teste. Importe DADOS_FICTICIOS.csv como referência de estrutura. Todos os números, contas e publicações desse arquivo são inventados. Os valores são snapshots ilustrativos, não resultados extraídos da postagem ou do usuário.

Passo 7 — Implementação. Escolha a ferramenta depois de validar a estrutura. Peça ao assistente uma implementação compatível com o formato de dados, estados vazios, filtros e definições. Se for app web, teste o carregamento do CSV e os filtros localmente. Se for planilha ou BI, confira fórmulas e atualização no ambiente escolhido. Nenhuma implementação executável acompanha este estudo.

Passo 8 — Validação numérica. Confira manualmente um pequeno conjunto. Evite média simples de percentuais de publicações com bases diferentes. Distinga zero, dado ausente e divisão por zero. Documente se os dados representam totais acumulados ou o movimento do período.

Passo 9 — Revisão visual. Verifique rótulos, contraste, unidades, datas, estado vazio e leitura no celular. Mostre os filtros ativos e a data da última coleta. Não use gráfico de tendência sem datas suficientes para sustentá-lo.

Passo 10 — Atualização real. Conectores são uma etapa separada, com autenticação e permissões próprias. Antes de agendar coletas, confira os requisitos oficiais atuais da plataforma escolhida. Não coloque credenciais no navegador, CSV público ou repositório. Teste erro, expiração, atraso e reprocessamento de dados antes de publicar o painel.

5. DICIONÁRIO DO CSV FICTÍCIO

publication_id: identificador fictício único da publicação.
account: conta fictícia, sem relação com perfil real.
published_at: instante de publicação em UTC.
collected_at: instante de coleta fictícia em UTC.
format: reel, carousel ou image, usados apenas como categorias de exemplo.
reach: alcance informado no snapshot de cada publicação. Não some para afirmar audiência única entre publicações, pois pode haver pessoas repetidas.
likes, comments, saves, shares: contagens fictícias no mesmo snapshot.
link_clicks: contagem fictícia; não representa uma métrica garantida por qualquer API.

Interações por publicação = likes + comments + saves + shares.
Taxa ilustrativa de interações por alcance = 100 × interações / reach, somente se reach > 0. Não é uma definição universal de engajamento e pode não corresponder à taxa exibida por um fornecedor.

Para o conjunto filtrado, a razão 100 × soma de interações / soma de alcances descreve a razão agregada entre essas contagens por publicação. Ela não mede pessoas únicas engajadas e não deve ser rotulada como engajamento de toda a audiência da conta. A média aritmética das taxas responde a outra pergunta e precisa de rótulo diferente.

O CSV inclui seis publicações: uma com alcance zero e outra com alcance ausente para testar estados distintos. Exclua bases inválidas dos cálculos de taxa e informe quantas linhas ficaram de fora. Não use interações dessas linhas no numerador de uma taxa com denominador apenas das linhas válidas.

6. CONVERSA GUIADA PROPOSTA

Pergunta 1: qual decisão deve ficar mais fácil depois de olhar o painel?
Pergunta 2: quem usa, quais contas e qual intervalo precisam ser filtrados?
Pergunta 3: de onde vêm os dados e o que significa cada linha?
Pergunta 4: quais fórmulas serão usadas e quais métricas não estão disponíveis?
Pergunta 5: que cartões, gráfico e tabela atendem a decisão inicial?
Pergunta 6: quais exemplos confirmam os cálculos e tratam dados ausentes?
Pergunta 7: como ocorrerão atualização, manutenção e controle de acesso?

O arquivo CONVERSA_GUIADA.md transforma essas perguntas em um roteiro reutilizável. Ele é nosso material, não o prompt usado pela autora.

7. CRITÉRIOS DE ACEITE PARA UMA FUTURA IMPLEMENTAÇÃO

- Filtro de conta não mistura registros de outra conta.
- Filtro de publicação usa published_at e não collected_at sem avisar.
- Dado ausente permanece ausente; zero permanece zero.
- Divisão por zero exibe indisponível, não infinito ou 0% inventado.
- Valores agregados são reconciliáveis com as linhas válidas da tabela.
- Soma de alcances não é apresentada como audiência única entre posts.
- Número ou data inválidos geram aviso, sem descartar silenciosamente.
- Última coleta e origem aparecem no painel.
- Mudança de filtro atualiza cartões, gráficos e tabela de forma coerente.
- Nenhum dado fictício é apresentado como resultado real do negócio.

Esses são critérios propostos; não foram executados em um dashboard nesta entrega.

8. COMO APLICAR AO SEU PROJETO

Use o briefing para escolher depois se o painel será planilha, aplicação web ou BI. Se quiser evoluir a suíte do repositório, o URL Research Lab pode reunir referências acessíveis, mas não extrai dados privados de uma conta nem cria automaticamente um conector de métricas. O editor de capas e o projeto Remotion têm outras finalidades.

A etapa seguinte para reproduzir especificamente a referência é conferir a quinta imagem e as demais instruções do carrossel. Não é possível afirmar que nosso exemplo corresponde ao visual ou ao funcionamento da dashboard anunciada apenas pela capa e pela legenda.

9. LIMITES DA PESQUISA

Fontes consultadas nesta entrega: página pública da publicação, imagem de prévia e páginas públicas de incorporação, estas sem os itens do carrossel. Nenhuma documentação de ferramenta foi tratada como fonte do método da autora, porque a ferramenta não foi identificada.

Não houve acesso a aula, comentários completos, mensagens diretas, prompts privados, código, métricas ou dashboard funcional. Não foi criado evento de calendário ou realizada inscrição. O anúncio com 09/12 às 19h não informa o fuso no material acessível.

10. PROMPT ORIGINAL

Quero construir um dashboard de social media por conversa. Primeiro pergunte a decisão que ele deve apoiar, o usuário, as contas, o período, o fuso e a fonte dos dados. Defina a granularidade e o dicionário antes de propor gráficos. Use o CSV fictício apenas para testar o esquema; não o apresente como resultado real. Separe alcance, views, impressões, cliques e interações. Trate zero, ausência e divisão por zero corretamente. Não chame a soma de alcances de audiência única e não faça média de taxas sem explicar a ponderação. Proponha um rascunho de cartões, um gráfico e uma tabela; espere a aprovação antes de escolher e implementar a ferramenta. Liste critérios de aceite, custo e atualização. Não afirme reproduzir a quinta imagem do carrossel enquanto ela não estiver disponível.

11. ESTADO DA ENTREGA

Entregues: estudo parcial e explicitamente limitado, guia original, PDF, prompt, roteiro de conversa e CSV com seis registros fictícios. Capa e legenda acessadas. Quinta imagem e restante do carrossel não acessíveis nesta análise.

Não entregues: transcrição integral do carrossel, cópia de aula ou prompt privado, implementação de dashboard, conexão com APIs ou métricas reais. Material público contém apenas textos e dados próprios; a imagem do Instagram não é redistribuída.

```
