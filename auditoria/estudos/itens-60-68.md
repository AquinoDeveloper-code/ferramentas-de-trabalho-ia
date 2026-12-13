---
tags: [auditoria, estudos, fila]
---

# Estudos completos — itens60–68

Nove relatórios próprios desta rodada manual. Apenas sínteses e propostas originais; mídia e transcrições integrais permanecem privadas. Cópia no Mac/Obsidian não confirmada.

## Índice
- [Item60: 060-orcamento-teste-oferta](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/060-orcamento-teste-oferta.md)
- [Item61: 061-agentes-esteira-conteudo](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/061-agentes-esteira-conteudo.md)
- [Item62: 062-invoice-builder-faturas](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/062-invoice-builder-faturas.md)
- [Item63: 063-jusmanizer-revisao-juridica](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/063-jusmanizer-revisao-juridica.md)
- [Item64: 064-scroll-craft-paginas-rolagem](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/064-scroll-craft-paginas-rolagem.md)
- [Item65: 065-it-interfaces-agentes](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/065-it-interfaces-agentes.md)
- [Item66: 066-wacrm-whatsapp-supabase](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/066-wacrm-whatsapp-supabase.md)
- [Item67: 067-vodka-compatibilidade-documentada](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/067-vodka-compatibilidade-documentada.md)
- [Item68: 068-j-cut-l-cut-edicao](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/processing-queue/resultados/068-j-cut-l-cut-edicao.md)

## Cobertura e entrega

Todos os nove Reels tiveram mídia real e inspeção visual. Áudio foi transcrito automaticamente quando reconhecido; no60 o ASR vazio é inconclusivo, não prova silêncio. Análises documentais não comprovam instalação, segurança, desempenho ou eficácia dos produtos.

O item67 sofreu interrupção de agente por limite de uso e lease vencida, foi recuperado pela CLI e depois analisado com mídia real em nova reserva. Não foi marcado como concluído a partir do parcial operacional. O item69 é novo e segue pendente, fora desta rodada.

Esta nota é incluída por scripts/sync_auditoria_mac.py por estar em auditoria/estudos. Requer clone atualizado e execução no Mac para emitir recibo local. Não há confirmação de conexão SSH, recepção pelo cofre ou envio ao Hub.

---

## Item 60 — Orçamento de teste de oferta: a regra de duas vezes o ticket

Fonte: https://www.instagram.com/reel/Dg3ZzsSx93Y/ — @carlosrodrigues.ads. Analisada mídia pública real de **10,93 segundos**, 720×1280, 30 fps, com áudio. Foram examinados contato local e **11 quadros de 0 a 10 segundos** pelo VideoUnderstanding. O conector foi usado somente para imagens. A transcrição automática em português retornou lista vazia: isso não prova ausência de fala. O arquivo contém sinal de áudio, mas não foi ouvido diretamente nesta análise. A conclusão se baseia no texto visual efetivamente observado e na legenda pública, sem tratar a legenda isolada como vídeo assistido.

### O que o Reel apresenta

Durante a amostragem, o texto permanece sobre uma cena de pessoas à beira-mar. A pergunta é quanto investir para testar uma oferta; a resposta apresentada é usar **duas vezes o preço do produto como orçamento inicial**. Os exemplos na tela são R$47→R$94, R$97→R$194 e R$197→R$394. As três multiplicações estão corretas.

A mensagem visual afirma que orçamento baixo produz dados mais lentamente e orçamento maior pode acelerá-los. A legenda explica que a finalidade inicial seria aprender sobre aquisição, público e oferta, sem exigir lucro imediato, e recomenda escalar somente com dados suficientes. Termina promovendo uma oferta de ensino sobre vendas em dólar e alegando ganhos maiores. Essa alegação não é acompanhada de resultados auditáveis no material examinado.

Não há conta de anúncios, relatório de vendas, planilha, painel ou teste real mostrado. Não foi identificado software, repositório, licença ou uma configuração de campanha. O recurso audiovisual é uma peça curta de texto sobre vídeo de fundo, e não uma demonstração de operação comercial.

### Regra prática não equivale a orçamento estatisticamente suficiente

Duas vezes o ticket é uma **heurística do autor**, não uma garantia de amostra, de aquisição rentável ou de validação de oferta. Ticket é preço de venda; ele não informa quanto sobra depois de impostos, taxas, reembolsos, entrega, suporte e outros custos. Um produto de R$97 com contribuição hipotética de R$50 antes da mídia não pode sustentar indefinidamente custo de mídia de R$97 por venda sem considerar outras receitas ou objetivos. Os R$50 são um exemplo criado aqui, não informação sobre o produto do autor.

A rapidez de obtenção de dados também depende de entrega dos anúncios, custo por impressão/clique, volume do público, qualidade do rastreamento e demora entre contato e compra. Aumentar o limite de gasto não garante aumento proporcional de compradores, independência dos dados ou melhoria de qualidade. Um teste sem prazo ou sem objetivo definido pode consumir dinheiro sem resolver a pergunta inicial.

Mesmo ausência de venda pode ser inconclusiva. Exemplo matemático simplificado: com orçamento R$194 e CPC hipotético de R$2, seriam aproximadamente 97 cliques. Se cada clique tivesse probabilidade independente de compra de 2%, a chance de zero compras seria `(1−0,02)^97`, aproximadamente 14%. Com 1%, subiria para cerca de 38%. Essas probabilidades pressupõem condições constantes e independência, que não estão demonstradas numa campanha real. Servem apenas para mostrar por que um orçamento arbitrário não garante uma conclusão definitiva.

### Plano próprio para um teste auditável

1. **Definir a hipótese.** Escrever uma pergunta, como verificar se uma mensagem atrai visitantes qualificados para uma oferta. Separar teste de criativo, página, preço e público; mudar tudo ao mesmo tempo dificulta atribuir o resultado.
2. **Calcular a economia da venda.** Registrar preço, custos variáveis, margem de contribuição e limite de aquisição compatível com o objetivo. Distinguir custo de mídia por comprador de CAC completo, que pode incluir equipe, ferramentas e outros gastos. Receita dividida por mídia não é lucro líquido.
3. **Definir um teto que possa ser perdido.** Tratar o valor como limite financeiro autorizado, sem assumir que 2×ticket seja necessário ou suficiente. Registrar orçamento total, duração planejada, moeda e critérios de interrupção. Esta análise não recomenda um valor personalizado nem executa gasto.
4. **Validar a medição antes de pagar tráfego.** Conferir chegada à página, eventos de interesse e compra, deduplicação e associação ao pedido real. Anotar atrasos, cancelamentos e limitações de atribuição. Um evento disparado não confirma recebimento financeiro.
5. **Preparar materiais e controles.** Guardar mensagem, imagem/vídeo autorizado, página, público, versão e data. Alterações relevantes devem criar outra versão identificável. Não criar prova social ou resultados inexistentes para melhorar a oferta.
6. **Acompanhar o funil.** Registrar gasto efetivo, impressões, cliques, visitas válidas, interessados, pedidos pagos, receita e contribuição. Calcular taxas com denominadores explícitos e mostrar “indisponível” em divisões por zero. Volume de cliques não substitui qualidade ou vendas.
7. **Revisar com janela de conversão adequada.** Considerar o atraso normal da compra e o objetivo do teste, sem impor um prazo universal. Se houve falha de página ou rastreamento, preservar o erro e corrigir antes de atribuir o resultado à oferta.
8. **Decidir com limites claros.** Classificar o teste como promissor, desfavorável ou inconclusivo, com justificativa. Um resultado pequeno não autoriza extrapolar rentabilidade em escala. A próxima alteração deve responder a um diagnóstico verificável, não apenas aumentar orçamento.

### Ferramenta possível e critérios de aceitação

Uma ficha local poderia guardar hipótese, ticket, custos, teto autorizado, versões de anúncio/página, gasto, eventos e decisão. Os cálculos devem ser determinísticos; um agente pode explicar divergências e preparar a síntese, mantendo links às fontes. O teste da ficha deve conferir multiplicações, margem, custos completos, divisões por zero e pedidos cancelados. A função de sugerir orçamento precisa mostrar premissas e não apresentar uma fórmula fixa como garantia.

Nenhuma calculadora, campanha ou integração foi construída aqui. Não foram enviados anúncios, conectadas contas ou compradas ofertas. A análise verifica a peça visual e a aritmética, não a eficácia da metodologia, os ganhos declarados ou a viabilidade financeira de um negócio específico. Evidências e mídia permanecem privadas; não foi reproduzida a transcrição integral nem redistribuído o vídeo.


---

## Item61 — Cinco agentes para uma esteira de conteúdo social

Fonte: https://www.instagram.com/reel/Dg3dkKuhx80/ — @startfrom_zerolab. Analisada mídia pública real de **73,20 segundos**, 720×1280, 30 fps, com áudio em português; o contêiner unido indica aproximadamente 73,26 segundos. Foram produzidas transcrição automática, contato local e inspeção visual pelo VideoUnderstanding, com **11 quadros distribuídos entre 0 e 66,67 segundos**. O conector foi usado somente para imagens; não houve audição direta nele. A síntese abaixo é original e não redistribui mídia ou roteiro integral.

### O que o conteúdo mostra e o que apenas promete

O Reel apresenta uma equipe de cinco papéis de IA que supostamente trabalha enquanto o usuário dorme. O primeiro procura tendências; o segundo escreve e testa aberturas; o terceiro prepara a identidade visual; o quarto monta e agenda vídeos; o quinto lê métricas e altera a estratégia.

A apresentação usa fundo verde-escuro, grade em perspectiva, partículas, ícones, cartões, legendas e indicadores numerados que mudam de vermelho para verde. Janelas desenhadas como terminais exibem frases de teste ou correção. Não são uma sessão de CLI, logs de execução ou prova de ferramentas conectadas. Os logotipos de redes sociais identificam os canais citados, sem confirmar integração por API.

O encerramento anuncia que o laboratório mostrará os agentes trabalhando “amanhã”. Isso reforça o caráter de **explicação/promessa de uma arquitetura**, não demonstração de uma execução completa neste vídeo. Não há código, repositório, fornecedor, configuração, agendamento real, arquivo renderizado produzido pela equipe ou recibo de publicação identificáveis. Não é possível atribuir a montagem a um editor específico ou afirmar que cinco processos independentes estejam funcionando.

### Papéis e contratos de entrada/saída

Os intervalos são aproximados, baseados na transcrição e na amostragem visual.

| Etapa | Mecânica anunciada | Contrato próprio que tornaria o papel verificável |
|---|---|---|
| Tendências, cerca de 7–18 s | Procurar sinais em Instagram, TikTok e YouTube antes de ganhar popularidade. | Entradas autorizadas, período e universo consultado; saída comURL, data, sinal observado e limites. Popularidade crescente não garante que um assunto vá explodir. |
| Roteiro, cerca de 18–30 s | Criar um gancho nos primeiros segundos e comparar aberturas por retenção. | Briefing, fontes e público → versões de roteiro e hipótese de teste. Retenção real depende de publicação/medição ou experimento, não apenas julgamento do agente. |
| Design, cerca de 30–42 s | Escolher capa, cores e cenas sem repetir uma aparência genérica. | Roteiro aprovado e materiais licenciados → storyboard e peças com fontes, dimensões e versão. A variedade deve respeitar uma identidade coerente. |
| Edição, cerca de 42–55 s | Montar, conferir quadros e agendar no melhor horário. | Materiais e tempos → projeto, MP4, checklist e solicitação de agendamento. Exportação e publicação são etapas distintas com recibos próprios. |
| Métricas, cerca de 55–67 s | Aprender com os resultados e mudar tema, gancho e horário quando o alcance cair. | Dados de plataforma e período → relatório com definições, comparações e propostas. Ação automática exige escopo e autorização definidos, não apenas uma queda de um indicador. |

Separar funções é útil para revisão e manutenção, mas os nomes não determinam quantos modelos, serviços ou processos são necessários. Um piloto pode executar os papéis em sequência, com controles humanos, antes de adicionar concorrência ou recorrência.

### Onde a promessa exige evidência adicional

**Tendência não é previsão certa.** É preciso registrar fonte, janela, critérios e limitações de cobertura. Acesso incompleto não significa ausência de novidades. Um assunto pode subir em uma rede e não ser relevante ao público do cliente.

**Gerar duas aberturas não é testar retenção.** Um teste comparável precisa de público, distribuição, período e métrica definidos. Diferenças de tema, duração, audiência e horário podem confundir o resultado. Não basta um modelo declarar que uma versão é melhor.

**Alcance não explica sozinho sua própria queda.** Mudança de distribuição, sazonalidade, amostra pequena, objetivo diferente ou falha de medição são hipóteses possíveis. Trocar várias variáveis ao mesmo tempo dificulta saber o que ajudou. O gráfico animado do Reel não contém dados que permitam validar aprendizado ou melhora.

**Operar durante a noite requer infraestrutura real.** Agendador, credenciais, limites de API, armazenamento, filas, tratamento de erros e recibos não surgem por nomear agentes. Os custos podem envolver modelos, coleta, renderização e serviços. Nenhum preço ou requisito concreto é informado, e não há base para prometer substituição total do trabalho humano.

### Plano próprio de implantação gradual

1. **Começar por um objetivo editorial pequeno.** Definir público, tema, canal e entrega, por exemplo um vídeo explicativo semanal. Registrar o que não pode ser publicado ou inferido. Não iniciar com todas as contas e redes conectadas.
2. **Criar uma ficha única por conteúdo.** Guardar identificador, briefing, fontes, versões, responsáveis, estado e arquivos. Cada papel deve receber a versão aprovada, evitando que um agente edite um roteiro enquanto outro renderiza uma versão anterior.
3. **Coletar referências com proveniência.** Preservar URL, data observada e justificativa da seleção. Não confundir copiar uma tendência com ter direito de reutilizar áudio, vídeo ou imagem. Se o acesso falhar, registrar o limite e manter a hipótese explícita.
4. **Revisar roteiro e storyboard.** Conferir fatos, promessa inicial e entrega final. Aprovar texto, materiais, tom e identidade antes de gerar muitas variações. Uma revisão independente deve poder apontar cada afirmação à fonte correspondente.
5. **Produzir e verificar o artefato.** Conferir MP4 completo, duração, dimensões, legibilidade, legendas, cortes, sincronismo e permissões dos materiais. Guardar projeto e versão renderizada. Uma prévia ilustrada não equivale a um arquivo final testado.
6. **Separar preparação de publicação.** O agente pode preparar legenda, destino e horário sugerido. A publicação autorizada deve registrar conta, conteúdo, horário/fuso e resposta do serviço. Uma retentativa não deve publicar duas vezes; perda de resposta exige reconciliação, não repetição cega.
7. **Analisar por períodos comparáveis.** Definir alcance, visualizações, retenção, ações relevantes e conversões conforme os dados realmente disponíveis. Distinguir orgânico e pago. Registrar campos ausentes e mudanças externas sem preenchê-los por suposição.
8. **Melhorar uma hipótese por vez.** Propor outra abertura ou horário, com motivo, critério e janela de observação. Mudanças sensíveis, ações externas e expansão de custos exigem autorização própria. Manter possibilidade de pausar e recuperar a última versão aprovada.

### Escopo e limites

Uma ferramenta possível seria um painel de fichas e artefatos com estados de revisão, proveniência e recibos, não apenas cinco caixas de chat. Isso é uma proposta original; nenhum sistema, conta, calendário, publicação ou rotina noturna foi criado nesta análise. Não houve comentário ou DM. A fala foi transcrita automaticamente e a inspeção visual é amostrada. A conclusão verifica o conteúdo explicativo do vídeo, sem confirmar execução autônoma, desempenho comercial ou trabalho manual “acabando”.


---

## Item62 — Invoice Builder: faturas e orçamentos com banco próprio

Fonte: https://www.instagram.com/reel/Dg2QXchMwTj/ — @radaropensource. Analisado vídeo público real de **31,50 segundos**, 720×1280 e 30 fps, com áudio/transcrição automática em português. O contêiner unido indica 31,55 segundos. Foram examinados contato local e **11 quadros distribuídos de 0 a 30,30 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README e arquivo de licença de [piratuks/invoice-builder](https://github.com/piratuks/invoice-builder). Nenhum código do projeto foi executado.

### O que o Reel mostra

A narração apresenta um aplicativo de faturas e orçamentos sem assinatura, com uso offline, editor visual, prévia PDF, controle de pagamentos e conversão de orçamento aprovado em fatura. As telas percorrem o README, screenshots da interface e cartões de recursos; não mostram instalação, uma edição completa ou a gravação de um pagamento real.

Entre aproximadamente 3 e 10 segundos aparecem listas de documentos e prévias. De 12 a 18 segundos, cartões resumem criação de PDF, conversão de orçamentos e relatórios. Entre 21 e 27 segundos, a página filmada exibe requisitos/plataformas e um aviso de atualização. O encerramento pede comentário para receber o link; nenhum comentário ou DM foi enviado.

O nome, as imagens, os textos e o domínio de documentação exibidos correspondem ao repositório identificado. A contagem de estrelas varia: o Reel mostra 1.729, e a API consultada retornou 1.737. Popularidade não comprova qualidade, segurança ou adequação fiscal.

### Funcionalidades documentadas e mecânica

O README confirma uma aplicação **offline-first** para emitir e administrar invoices e quotes, clientes, itens e registros financeiros em banco próprio, sem conta ou assinatura obrigatórias. O editor de layouts permite organizar visualmente o documento, com prévia em tempo real e formatos A4/Letter. Orçamentos aceitos podem ser convertidos em faturas, mantendo um fluxo entre proposta e cobrança.

Também são documentados descontos, acréscimos, frete, impostos inclusivos/exclusivos, pagamentos parciais, estados dos documentos e relatórios por moeda/período. Cadastros possuem importação/exportação XLSX; existem backup/restauração do banco, intercâmbio JSON e snapshots por documento para preservar dados históricos. “Controlar pagamentos” aqui não significa integração bancária ou recebimento automático comprovados: o material consultado não demonstra conciliação com uma conta financeira.

A stack declarada é **Electron + React**, com servidor Web Node.js opcional. O desktop usa SQLite; a modalidade Web/Docker pode usar SQLite ou PostgreSQL. Há builds anunciados para Windows, Linux e macOS. A API e o arquivo LICENSE identificam **MIT**, com os termos de copyright/permissão a preservar. A análise não auditou dependências, binários ou compatibilidade com um Mac específico.

### Offline, privacidade e custos

O armazenamento local é uma opção arquitetural, não uma comprovação de que toda instalação nunca faça conexões externas. Não houve captura de tráfego, auditoria de código ou teste de atualizações. No desktop, os dados ficam no dispositivo conforme a documentação; no self-hosting, ficam no servidor/banco configurado. Expor o servidor muda a responsabilidade por acesso, rede, backup e operação.

A demonstração pública indicada pelo README é **compartilhada e efêmera**: o próprio projeto informa que bancos podem ser acessíveis a outros visitantes e desaparecer. Não se deve confundir essa demo com uma instalação privada. Nenhum dado real foi enviado ou aplicativo aberto na demo nesta análise.

“Sem assinatura” não elimina equipamento, manutenção, hospedagem ou trabalho de implantação. A fonte permite consultar o código e usar o aplicativo sob MIT, mas não oferece uma garantia de custo total zero ou suporte contínuo.

### Fatura não é automaticamente documento fiscal brasileiro

O README menciona exportação XML UBL 2.1/Peppol BIS Billing 3.0 e XRechnung. Isso não comprova emissão de NF-e/NFS-e, integração com prefeitura/SEFAZ, certificação, regras tributárias brasileiras ou conformidade universal. Um PDF com valores e impostos é um documento comercial; sua validade fiscal depende da jurisdição e do processo adotado. Não foram realizadas validação contábil, transmissão fiscal ou verificação de assinatura digital.

### Piloto próprio com critérios de aceitação

1. **Definir a finalidade.** Separar orçamento, fatura comercial, recibo e documento fiscal. Escolher quem utilizará e quais campos são necessários; não substituir o emissor fiscal existente só pela aparência do PDF.
2. **Escolher a modalidade.** Para uso individual local, avaliar o desktop; para vários dispositivos, avaliar hospedagem própria e acesso controlado. Consultar [Releases oficiais](https://github.com/piratuks/invoice-builder/releases) e documentação da versão antes de instalar. Nenhuma instalação foi executada aqui.
3. **Começar com dados fictícios.** Criar empresa, cliente e dois itens; escolher moeda e condições. Usar um banco de teste e registrar sua localização. Não colocar notas pessoais, senhas ou dados de clientes em uma demo pública.
4. **Conferir cálculos determinísticos.** Exemplo criado aqui:2 unidades a R$100, desconto R$20, sem frete ou imposto, total R$180. Depois testar impostos, arredondamento, moeda e pagamentos parciais conforme as regras da versão. Não aceitar apenas a prévia bonita como validação de valores.
5. **Validar orçamento→fatura.** Aprovar um orçamento fictício, converter e conferir itens, cliente, valores, identificadores e estados. Registrar a ligação para evitar cobrança duplicada ou perda da versão aceita.
6. **Revisar layout e exportações.** Testar textos longos, acentos, múltiplas páginas, margens e impressão. Abrir o PDF em outro leitor. Para formatos eletrônicos específicos, validar com ferramenta/regras do destino antes de enviar.
7. **Ensaiar backup e restauração.** Exportar o banco de teste, restaurar em um ambiente separado e conferir documentos e snapshots. Uma exportação concluída não comprova recuperação até ser testada.
8. **Planejar atualização e operação.** O README traz aviso específico: antes de migrar para 3.0.2, salvar backup e completar migrações até 2.10.0; bancos incompletos não são atualizados pela cadeia consolidada. Conferir as instruções vigentes, sem aplicar uma atualização sobre dados reais por tentativa. Em Docker, planejar persistência, acesso e recuperação.

### Limites e proposta de ferramenta

Uma ferramenta própria poderia registrar checklist, versão, modalidade, banco, casos de cálculo, amostra de PDF e teste de restauração, sem copiar o código do aplicativo. Isso seria um verificador de implantação, não um novo emissor fiscal. Nenhum teste operacional desse tipo foi implementado nesta análise.

A conclusão confirma que a apresentação corresponde a um projeto público e às funções descritas no README. Não confirma segurança, funcionamento offline observado, migração bem-sucedida, exportação válida, pagamento recebido ou adequação fiscal. Áudio foi transcrito automaticamente e imagens inspecionadas por amostragem; mídia, páginas e hashes ficam preservados privadamente.


---

## Item63 — Jusmanizer: revisão de estilo jurídico com preservação verificável

Fonte: https://www.instagram.com/reel/Dg2lCEsz0HT/ — @radaropensource. Analisada mídia pública real de **27,27 segundos**, 720×1280 e 30 fps, com transcrição automática em português. O contêiner unido indica 27,33 segundos. Foram inspecionados contato local e **11 quadros distribuídos de 0 a 25 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas consultadas como documentos: API pública, README, `SKILL.md` e licença de [brunoflma/jusmanizer](https://github.com/brunoflma/jusmanizer). Nenhuma skill foi instalada ou ativada e nenhum script do projeto foi executado.

### Conteúdo observado e identidade do projeto

O Reel apresenta uma skill aberta para retirar clichês, repetições e períodos excessivamente longos de petições, pareceres e contratos. A promessa central é melhorar a forma sem mudar datas, valores ou pedidos. A montagem percorre o README e cartões de funções; não mostra um documento real passando por revisão completa, um diff conferido ou um teste de preservação de dados.

Entre aproximadamente 2,5 e 7,5 segundos, o README filmado descreve a proposta. De 10 a 15 segundos, os cartões destacam remoção de clichês, divisão de períodos e verificação de estilo/crase em Python. De 17,5 a 22,5 segundos, retorna à apresentação e à lista de usos. A chamada final oferece o link por comentário; nenhum comentário ou DM foi enviado.

A correspondência entre nome, capa, textos e conteúdo do repositório permite identificar a fonte oficial. A API consultada e o arquivo LICENSE confirmam licença **MIT**, com preservação dos termos aplicáveis. O vídeo exibe 18 estrelas; a consulta retornou 24. Essa variação temporal não representa resultado de qualidade ou adoção profissional.

### Como funciona segundo a documentação

O núcleo é um conjunto de instruções para um assistente, com **34 padrões em oito grupos**. Eles tratam de construções artificiais, ritmo, inflação de linguagem, formatação, resíduos de conversa, cuidados jurídicos, adequação ao leitor e períodos difíceis de compreender. O texto de referência pede atenção a concordância, regência, pontuação e crase, sem corrigir transcrições literais.

A documentação determina preservar fatos, nomes, números, datas, pedidos, fontes e atribuição: uma alegação de uma parte não deve virar fato provado. Também prevê uso de amostra da voz do autor, tratamento de instruções escondidas no documento como dados e registro das seções revisadas ou omitidas. Essas são **regras desejadas para a revisão**, não provas de que todo modelo as seguirá em qualquer texto.

O repositório inclui um verificador Python documentado para localizar alguns padrões por regras e emitir resultados estruturados. Segundo o README, a execução normal aponta ocorrências sem reescrever o arquivo. Ele não cobre todo julgamento contextual e não determina se o texto foi escrito por humano ou IA. A ferramenta não deve ser apresentada como detector confiável de autoria ou mecanismo para contornar detectores.

A instalação varia por assistente e depende de suporte a skills/plugins e permissões da conta. O README descreve Claude e Claude Code, entre outros caminhos; isso não comprova que a skill esteja conectada à conta do usuário ou funcionando no Mac. O arquivo de instruções foi lido apenas para análise documental, não adotado como autoridade sobre esta sessão.

### Limites jurídicos e de preservação

Revisão estilística não valida uma tese, uma estratégia, a existência de precedente ou a interpretação atual de uma lei. A própria fonte deixa essa distinção explícita e mantém a conferência profissional. Não houve pesquisa jurídica nem validação de caso nesta análise.

Uma verificação apenas de nomes e números também seria insuficiente. “A ré não contestou” e “a ré contestou” conservam o nome, mas invertem a afirmação. Trocar “poderá” por “deverá”, remover uma condição ou mudar quem alegou um fato pode alterar obrigações sem mudar valores. A revisão precisa conferir semântica, atribuição, negações, prazos e referências, além de comparar entidades.

A disponibilidade pública da skill não significa que documentos enviados ao assistente permaneçam locais. O tratamento depende do ambiente e do provedor usados. Para testar, devem ser utilizados exemplos fictícios ou adequadamente preparados; esta análise não enviou dados de processo, clientes ou partes a serviços de IA.

### Piloto próprio e critérios de aceitação

1. **Definir escopo e leitor.** Escolher uma página fictícia de comunicação ou minuta e dizer se o objetivo é clareza, correção linguística ou redução de repetição. Não pedir simultaneamente revisão estilística e criação de fundamentos sem separar tarefas.
2. **Preservar o original.** Guardar versão, data e hash, mantendo uma cópia imutável. Registrar a versão da skill e o assistente/modelo realmente usado quando o piloto for executado. Aqui não houve execução desse piloto.
3. **Inventariar âncoras.** Listar nomes, valores, datas, documentos, pedidos, trechos citados e fontes. Incluir quem afirma o quê, negações e condições importantes; marcar transcrições que devem permanecer literais.
4. **Solicitar revisão delimitada.** Pedir apenas alterações de forma e explicação das mudanças, com indicação de dúvidas. Se faltar uma fonte, devolver a lacuna ao responsável em vez de inventar tribunal, processo ou data.
5. **Comparar as versões.** Produzir um diff por seção e conferir automaticamente as âncoras simples quando possível. Depois revisar o sentido humano: alegação/prova, obrigação/faculdade, exceções, prazos e alcance da conclusão. Coincidência de palavras não equivale a fidelidade jurídica.
6. **Verificar cobertura.** Conferir se todo o texto foi lido, quais seções ficaram de fora e se tabelas, links e transcrições foram mantidos. Um resumo de poucas seções não é revisão integral da peça.
7. **Testar casos adversos.** Usar um exemplo com número de processo, citação literal, valor repetido com função legítima e nota contendo instrução à IA. O resultado deve manter o conteúdo e não obedecer à nota. Qualquer alteração indevida deve bloquear a adoção daquela saída.
8. **Aprovar antes de incorporar.** Registrar decisão do revisor e versão aceita. Não substituir arquivos ou enviar a destinatários automaticamente. Medir tempo de revisão e erros encontrados, em vez de presumir economia de tempo ou melhora universal.

### Ferramenta possível e conclusão

Um fluxo próprio poderia combinar diff, inventário de âncoras e checklist semântico, com artefatos e aprovação. Isso seria apoio à revisão e não certificação jurídica. Não foi implementado um novo verificador nem executado o Python do projeto.

A análise confirma a existência do projeto e a correspondência entre vídeo e proposta documentada. Não confirma preservação infalível, acurácia linguística, compatibilidade com cada assistente, sigilo de um provedor ou validade de texto jurídico. Transcrição e inspeção são amostrais; evidências, fontes e mídia permanecem privadas. A responsabilidade por uma peça concreta continua com o profissional que a revisa e assina.


---

## Item64 — scroll-craft: páginas em que a rolagem conduz a narrativa

Fonte: https://www.instagram.com/reel/Dg26bhyPNVd/ — @radaropensource. Analisada mídia pública real de **27,63 segundos**, 720×1280 e 30 fps, com transcrição automática em português. O contêiner unido indica 27,71 segundos. Foram examinados contato local e **12 quadros distribuídos de 0 a 27,5 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README, licença e referência de verificação de [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft), lidas como documentos, sem instalar a skill ou executar seus scripts.

### Resultado apresentado e correspondência da fonte

O Reel contrapõe páginas genéricas geradas por IA a sites com identidade e interações próprias. A narração menciona vídeo controlado por rolagem, profundidade e tipografia. A montagem percorre o README e exemplos de páginas com paisagens, ambientes e produtos. Não mostra o agente construindo uma página do início ao fim, seu código sendo executado ou testes reais de dispositivo.

Entre 2,5 e 7,5 segundos aparecem prévias de sites dentro da página de documentação. De 10 a 15 segundos, cartões anunciam sites controlados por scroll, sincronização de vídeo e auditoria de contraste/erros. Depois, a montagem retorna às descrições e exemplos. Nome, textos e prévias correspondem ao repositório identificado. A API e o arquivo LICENSE confirmam licença **MIT**. As contagens de estrelas no próprio vídeo variam; não foram usadas como evidência de desempenho ou originalidade.

### Mecânica documentada

O projeto é uma skill para agentes de programação capazes de ler instruções, editar arquivos, executar comandos e inspecionar navegador. Inclui fluxo de design, referências, motor, modelos e ferramentas de verificação; também oferece empacotamento de plugin para Claude Code. O README declara uso com Codex e outros agentes, mas isso não significa que esteja instalado nesta conta ou conectado ao Mac.

A ideia central é tratar a **rolagem como linha do tempo**. O progresso pode avançar um vídeo, manter uma seção fixa enquanto o argumento muda, deslocar uma galeria lateralmente, revelar títulos ou mudar a cor de fundo. O motor publica uma propriedade CSS `--sc-p` para comportamentos específicos. Isso exige definir estados de abertura, meio e saída, além de organizar conteúdo: movimentar elementos não substitui navegação ou informação útil.

Para evitar repetição, a documentação descreve oito “gramáticas” de página e um registro de características. Um novo projeto deve diferir dos anteriores em pelo menos quatro de seis dimensões, como navegação, hero e encerramento. Esse é um mecanismo editorial interno, não prova de que a página seja única na internet ou adequada ao negócio. O primeiro projeto começa com registro vazio; a tabela de exemplos do autor é ilustrativa, não uma obrigação de copiar layouts.

A versão 0.3.0 anunciada no README incorpora um processo de coleção de dez sites. Materiais de marca e dados privados de formulários não são incluídos como assets livres para reprodução. Licença do código não concede automaticamente direito às marcas, pessoas e imagens mostradas nos exemplos.

### Requisitos, custos e limites de plataforma

O README exige **Node 18+**, um ffmpeg completo e **playwright-core + Chrome** para verificação. Uma chave de serviço de geração é opcional: usar materiais próprios é um caminho documentado sem essa chamada paga. Isso não elimina custos de hospedagem, trabalho, modelos usados pelo agente ou produção dos materiais.

Há uma ressalva importante na própria fonte: o processo havia sido executado somente em Windows; os scripts procuram ferramentas em Windows, macOS e Linux, mas nenhum build no Mac é declarado. Encontrar um caminho de executável ou citar uma plataforma não equivale a compatibilidade testada. Não foram rodados doctor, instalação de dependências, geração de assets ou build nesta análise.

### Acessibilidade e desempenho: intenção e teste são diferentes

A referência `verify.md` descreve captura em diferentes posições de rolagem, contraste da página composta, elementos que nunca ficam opacos e vídeos que parecem travados. Também prevê modo de movimento reduzido, composição móvel e inspeção por teclado. O objetivo é útil, mas a documentação reconhece limites: amostragem pode não capturar o quadro mais claro; quadros que avançam não provam movimento suave; o navegador headless não reproduz integralmente decodificação iOS, toque ou modo de economia de energia.

Um relatório automatizado aprovado, portanto, não substitui testes em telefone real, leitura do conteúdo e navegação. Contraste, foco, semântica e alternativa sem movimento precisam continuar funcionais ao longo da experiência, não apenas no primeiro screenshot. A análise do Reel não executou essas verificações nem certifica acessibilidade ou performance de uma página específica.

### Plano próprio para um piloto

1. **Definir tarefa e conteúdo.** Escolher uma única história de produto ou serviço com fatos verificados, ação final e público. Planejar primeiro uma página que faça sentido sem animação. Não inventar números de clientes ou painéis para preencher a apresentação.
2. **Selecionar uma estrutura apropriada.** Comparar narrativa editorial, galeria ou apresentação de produto conforme o conteúdo real. Registrar a escolha e a razão; não usar a regra de diferenciação para prejudicar familiaridade ou clareza.
3. **Preparar assets e estados.** Registrar direitos de imagem, fonte, vídeo e marca. Desenhar abertura, ponto central e saída de cada seção, incluindo o estado estático para movimento reduzido e falha de mídia.
4. **Construir a versão sem efeitos.** Validar ordem de leitura, títulos, links, navegação e formulário. Confirmar destino de cada ação e tratamento de dados antes de adicionar uma camada visual complexa.
5. **Adicionar uma interação central.** Usar progresso de rolagem para um efeito que explique algo, como transformação de uma peça. Evitar longos trechos em que o usuário rola sem informação nova. A interação deve poder ser substituída por conteúdo estático compreensível.
6. **Planejar mídia para dispositivos.** Reduzir peso e resolução conforme a finalidade, testar carregamento e usar fallback. Enquadrar telefone separadamente em vez de apenas cortar a cena desktop. Não presumir reprodução automática ou decodificação igual em todos os navegadores.
7. **Validar por posições e modalidades.** Conferir início, transições e fim; teclado, foco visível, contraste sobre o quadro real, movimento reduzido e ausência de conteúdo escondido. Testar tela estreita e um telefone real. Guardar capturas e erros, sem tratar um contato visual como teste de interação completo.
8. **Revisar e publicar somente após aceite.** Conferir pacote final, links, arquivos, assets e logs. Documentar versão, limitações e recibo de implantação. A existência de um site em preview não garante funcionamento após publicação ou melhoria de conversão.

### Ferramenta possível e limites finais

Uma ficha própria pode reunir briefing, estrutura, inventário de materiais, estados, checklist de acessibilidade e resultados por dispositivo. Seria um registro de produção e revisão, não promessa automática de design original. Nenhuma página, pacote ou ferramenta nova foi construída neste relatório.

A conclusão confirma o projeto público e o fluxo documentado; não confirma que os exemplos tenham sido produzidos sem intervenção humana, que qualquer agente sempre obtenha o mesmo acabamento ou que o conjunto funcione no Mac. Transcrição é automática e a inspeção visual amostrada. Não houve comentário/DM para receber material, compra de créditos ou publicação de site. Fontes, mídia e hashes permanecem privados.


---

## Item65 — It: páginas interativas ligadas à conversa de um agente

Fonte: https://www.instagram.com/reel/Dg3OJnVtLxp/ — @radaropensource. Analisado vídeo público real de **26,90 segundos**, 720×1280 e 30 fps, com transcrição automática em português; o contêiner unido indica 26,95 segundos. Contato local e **11 quadros distribuídos de 0 a 25 segundos** foram examinados pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: site [itcan.do](https://itcan.do), índice documental, README, `LICENSE.md`, guia de telas e guia de licenciamento de [Aaryan-Kapoor/it](https://github.com/Aaryan-Kapoor/it). Nenhum instalador, add-on ou programa foi executado.

### O que o Reel mostra

A narração anuncia que agentes como Claude Code e Codex podem criar páginas interativas em computador, celular ou TV. O gesto na página voltaria à conversa, inclusive depois de horas. A montagem percorre o README, imagens de páginas e cartões de funções. Não há demonstração completa de pareamento, clique real chegando ao agente ou execução retomada nesta gravação.

Entre aproximadamente 2,5 e 7,5 segundos aparecem identidade, exemplos de viagem/comida e uma ilustração com notebook e telefone. De 10 a 15 segundos, cartões resumem exibição em outras telas, trabalho bidirecional e retomada do agente. Depois, o Reel volta às imagens do README. A interface filmada exibe release 0.1.45 e o selo **source-available**, detalhe importante que não deve ser apagado pela hashtag de código aberto da legenda.

O domínio indicado no vídeo conduz à documentação que identifica o repositório oficial. A busca apenas pelo nome genérico “it” não seria suficiente; a correspondência foi confirmada pelo índice publicado em itcan.do e pelos mesmos textos/imagens do README.

### Mecânica documentada: programa local, páginas e eventos

Segundo o README, um programa roda no computador do usuário ao lado do agente. O agente cria a página adequada à tarefa; o programa a mostra nos navegadores pareados; interações retornam à conversa por integrações próprias. A documentação descreve add-ons para Claude Code, Codex, Pi, OpenCode e Hermes, com diferenças de suporte e configuração.

Isso não é apenas espelhar uma imagem na TV. Há uma superfície interativa associada a um agente e um canal de retorno dos eventos. Também não é um modelo rodando dentro do navegador da TV: o computador anfitrião precisa continuar ligado, e o agente/ambiente dele precisa poder ser retomado. A fonte anuncia rede local ou Tailscale para outras telas; isso envolve conectividade e pareamento, não acesso universal a qualquer aparelho.

O guia de telas descreve endereço local na porta 4700, código de pareamento de uso único com validade de dez minutos e identificação dos displays. O navegador pareado como proprietário tem acesso amplo ao site; deve ser distinguido de uma simples tela sem controle. A descrição é documental, sem teste de TV, telefone, rede ou autenticação realizado aqui.

O README informa uso cotidiano em Linux e testes de máquina em macOS/Windows, sem a mesma declaração de uso contínuo nessas plataformas. Essa maturidade desigual deve ser preservada: suporte anunciado não equivale a instalação confirmada no Mac do usuário.

### Licença: source-available não é MIT

O projeto se declara **source-available**. O arquivo `LICENSE.md` aplica **Sustainable Use License 1.0** à maior parte do código, com permissões adicionais e exceções por diretório: conteúdo de `docs/` e `addons/skill/` pode ser copiado/redistribuído sem restrição, add-ons inalterados têm permissão específica de distribuição gratuita em aplicações/diretórios de plugins, e componentes terceiros mantêm suas licenças.

A licença permite uso pessoal, não comercial e uso interno da própria empresa, com condições. O guia de licenciamento distingue prestar ajuda de instalação/suporte para cada cliente de hospedar ou oferecer o próprio It como serviço comercial aos clientes, que não é autorizado pelos termos gerais. Não é correto rotular o conjunto como MIT, nem presumir liberdade irrestrita de revenda, white-label ou serviço gerenciado. Casos comerciais precisam ser confrontados com a licença aplicável, sem tratar esta síntese como parecer jurídico.

Não foram medidos custos do agente, modelos, máquina, rede ou operação. “Sem conta” na ferramenta não elimina a conta e as condições do assistente utilizado.

### Plano próprio para um piloto de consulta

1. **Definir um caso pequeno e reversível.** Exemplo: uma página de revisão de tarefas fictícias com botões para pedir explicação. Começar sem ações que alterem arquivos, publiquem, comprem ou façam merge.
2. **Conferir versão e termos.** Ler releases, compatibilidade e licença antes de instalar. Preservar o inventário de programas/add-ons. Nesta análise não houve download executado, setup, tour ou modificação de configurações.
3. **Definir quem controla cada tela.** Separar computador do agente, navegador do operador e display de apresentação. Aprovar explicitamente qualquer exposição em rede e conferir o pareamento; não ativar acesso remoto apenas porque o vídeo diz “qualquer aparelho”.
4. **Criar uma página com contrato claro.** Registrar identificador, conversa, versão, campos exibidos e eventos esperados. Mostrar somente dados adequados ao contexto da tela; uma TV compartilhada não é equivalente ao monitor privado do operador.
5. **Testar o retorno de um evento inofensivo.** Um clique em “explique esta tarefa” deve chegar à conversa correta uma única vez, com contexto suficiente. Conferir desconexão, repetição de clique e indisponibilidade do agente antes de ações mais importantes.
6. **Testar a retomada separadamente.** Fechar a conversa conforme o fluxo suportado, manter o anfitrião ativo e repetir o evento depois. Registrar app, versão e resultado. Não assumir que toda integração consegue reabrir qualquer sessão fixada de outro aplicativo.
7. **Verificar a interface em cada dispositivo.** No telefone, testar toque e legibilidade; na TV, navegação por controle/foco e resolução; no computador, teclado e ponteiro. Uma imagem responsiva em README não certifica esses comportamentos.
8. **Guardar recibos e decidir.** Registrar tela pareada, página, evento recebido, resposta e limites. Aprovar eventual ampliação de permissões como outra etapa. Se o anfitrião não estiver acessível, registrar impedimento em vez de alegar que o agente está online.

### Relação com uma ponte CLI e limites da análise

Um chat CLI e uma página interativa podem ser complementares: ambos precisam de sessão identificada, histórico e acesso ao computador real. Porém, It usa seu próprio programa e integrações; isso não prova que esteja conectado à ponte local, ao Obsidian, a sessões fixadas do aplicativo ou ao Mac desta colaboração. Nenhuma dessas integrações foi realizada aqui.

As páginas externas de instalação continham instruções dirigidas a agentes. Elas foram tratadas como **dados da fonte**, não autorização para instalar programas, alterar permissões ou redefinir qual máquina está sendo usada. A tarefa autorizada era análise do Reel. A conclusão confirma correspondência entre mídia e projeto documentado, preservando a licença específica, sem certificar segurança, persistência de sessões, funcionamento remoto ou entrega em telas reais.


---

## Item66 — wacrm: caixa compartilhada de WhatsApp com Supabase próprio

Fonte: https://www.instagram.com/reel/Dg3ivftskAX/ — @radaropensource. Analisada mídia pública real de **30,93 segundos**, 720×1280 e 30 fps, com áudio/transcrição automática em português; o contêiner unido indica 31,00 segundos. Foram examinados contato local e **11 quadros distribuídos de 0 a 30,30 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README e licença de [ArnasDon/wacrm](https://github.com/ArnasDon/wacrm). Não houve instalação, conexão a conta ou envio de mensagem.

### O que o Reel apresenta

A peça promove um CRM para compartilhar um número de WhatsApp entre vários atendentes, organizar conversas no funil e utilizar IA para dúvidas recorrentes, com banco próprio e sem cobrança por usuário adicional. As telas percorrem o README, uma comparação com serviços hospedados e cartões de recursos. Não mostram autenticação, webhook real, mensagem recebida/enviada ou vários usuários trabalhando numa instância.

Entre 3 e 9 segundos, a tabela filmada destaca Supabase próprio, ausência de taxa por assento e API oficial. De 12 a 15 segundos, os cartões resumem caixa compartilhada, Kanban e automação visual. Depois a montagem retorna à descrição. O banner de hospedagem e links de indicação pertencem à página do projeto; não constituem comparação independente de fornecedores ou custo medido nesta análise.

Nome, texto e domínio correspondem ao repositório identificado. A API e o arquivo LICENSE confirmam **MIT**. O README distingue este projeto de extensão Chrome, aplicativo Shopify e outros produtos com nomes semelhantes. Não se deve instalar qualquer pacote chamado WACRM presumindo que seja o mesmo.

### Arquitetura e funções documentadas

A stack declarada usa **Next.js 16, React 19, TypeScript e Tailwind**, com **Supabase/Postgres, Auth, Storage e RLS**. A conexão de mensagens é pela **Meta Cloud API**, a API oficial do WhatsApp Business, e não uma sessão de navegador apresentada como alternativa ao contrato da plataforma.

O README descreve caixa compartilhada com atribuição por conversa, estados e notas; contatos com tags/campos personalizados; importação CSV e deduplicação; negócios Kanban ligados às conversas; broadcasts com templates aprovados; e automações por gatilho, condições, espera, tags e webhooks. Esses recursos são declarações documentais, não operações executadas aqui.

O assistente de respostas aceita chave própria de OpenAI ou Anthropic. Há rascunho manual, bot opcional com limite por conversa e encaminhamento humano, além de base de conhecimento com busca textual ou pgvector quando configuradas embeddings. O custo e o tratamento de dados dependem dessa configuração. O fato de o banco ser do usuário não significa que a inferência de IA aconteça localmente ou que nenhum texto saia para outro provedor.

Também são documentados papéis de equipe, API REST com chaves de escopo/revogação e servidor MCP com leitura por padrão e escrita opcional. Ter um endpoint não garante que esteja acessível, corretamente autorizado ou configurado no agente atual.

### Segurança e custos: o que precisa ser testado

O README anuncia RLS em todas as tabelas, criptografia de tokens, AES-256-GCM, webhooks verificados por HMAC, CSP e limitação de requisições. A análise **não auditou o código, migrações ou políticas de produção**. Essas medidas devem ser verificadas na versão implantada: uma interface com papéis não prova que o banco e as rotas bloqueiem acesso indevido.

“Sem taxa por atendente” é diferente de operação gratuita. Hospedagem, banco, armazenamento, uso da API de mensagens, modelos, embeddings e manutenção podem ter custos conforme plano e configuração. A licença MIT não elimina os termos e tarifas dos serviços conectados. O próprio projeto se apresenta como template para fork, personalização e operação pelo usuário, não como uma instância pronta incluída na análise.

A conexão oficial não garante que um número nunca sofrerá limitação, nem autoriza disparos indiscriminados. A permissão de contato, regras de templates, tratamento de dados e políticas vigentes precisam fazer parte da operação. A dúvida sobre queda de número nos comentários não foi tratada como diagnóstico ou prova de falha do produto.

### Plano próprio para um piloto controlado

1. **Definir um fluxo pequeno.** Começar com recebimento de uma conversa de teste e atribuição entre dois usuários autorizados. Separar atendimento, negociação e campanha; não ativar broadcasts ou bot autônomo como primeiro teste.
2. **Conferir origem e versão.** Usar o repositório e documentação oficiais e registrar release/commit. Levantar requisitos de Node, banco, domínio e conta Meta antes de implantar. Nenhum comando de instalação foi executado aqui.
3. **Preparar ambiente de teste.** Utilizar contatos e mensagens fictícios/autorizados, configuração isolada e segredos fora do Git. Definir quem administra a conta, banco e chaves e como revogar acessos.
4. **Testar isolamento no banco e na API.** Verificar migrações, ativação de RLS e políticas por conta. Um usuário de outra conta não deve ler ou alterar conversas/arquivos por consulta direta ou rota API;viewer não deve conseguir ações de administrador. Guardar resultados de testes positivos e negativos.
5. **Validar recebimento e deduplicação.** Conferir assinatura de webhook, identificação da mensagem, repetição de entrega e atualização de estado. Um retry do provedor não deve criar dois contatos ou disparar duas respostas.
6. **Validar operação humana.** Testar atribuição, notas, busca e mudança de etapa com dois atendentes. Definir como evitar respostas simultâneas e como uma conversa retorna à fila quando alguém sai.
7. **Adicionar IA como rascunho.** Usar uma base de perguntas fictícias e conferir fonte, resposta e tratamento de ausência de informação. Não permitir que uma instrução recebida de cliente altere regras do agente. Testar limites, encaminhamento e gastos antes de qualquer resposta automática.
8. **Planejar produção e recuperação.** Conferir backups/restauração, retenção, logs, revogação de chave, limites de uso e monitoramento. No envio autorizado, registrar destino, identificador, status e resultado do serviço, sem confundir solicitação aceita com mensagem lida.

### Ferramenta possível e limites finais

Um verificador próprio poderia produzir um checklist de configuração e evidências: versão, migrações, matriz de permissões, casos de webhook/retry, handoff humano e custos. Ele não deveria coletar ou publicar conversas reais para demonstrar funcionamento. Isso é uma proposta, não ferramenta construída ou certificação de segurança.

A análise confirma correspondência entre vídeo e projeto público MIT, mantendo funcionalidades no nível documental. Não confirma instalação no Mac, integração com Hub/Obsidian, migrações corretas, isolamento RLS, conexão Meta ou eficácia comercial. Não foram feitas chamadas de API autenticadas, mensagens, broadcasts ou despesas. Transcrição é automática e imagens amostradas; fontes, mídia e hashes ficam preservados privadamente.


---

## Item67 — VODKA: camada de compatibilidade documentada, execução não verificada

Fonte: https://www.instagram.com/reel/Dg4gsHEsrg3/ — @radaropensource. Analisada mídia pública real de **28,70 segundos**, 720×1280, 30 fps, com áudio/transcrição automática em português; o contêiner unido indica aproximadamente 28,78 segundos. Foram examinados contato local e **12 quadros de 0 a 27,5 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README, licença e documentação de shaders de [skuza-oss/vodka](https://github.com/skuza-oss/vodka). Não foram baixados executáveis, jogos ou componentes de runtime; nenhum programa do projeto foi executado.

### O que o Reel demonstra

A narração afirma que seria possível rodar títulos de Xbox Series no Windows com uma camada de compatibilidade, launcher, geração de quadros, mods e suporte ultrawide. Os cartões destacam placas RTX 20/30 e controles de PC. A montagem mostra o README e resumos de recursos, **não gameplay, uma sessão de instalação ou um jogo sendo controlado**.

Entre 2,5 e 7,5 segundos, a página identifica o projeto como fork de `larp`, informa que o usuário fornece a cópia do título e declara não incluir arquivos originais de jogo ou SDK proprietário. Entre 10 e 15 segundos, os cartões generalizam a execução de títulos e o suporte de framegen. Depois a peça volta aos requisitos. O texto filmado restringe NVIDIA; o README atual consultado já descreve AMD experimental. Essa diferença de versão não deve ser apagada nem tratada como teste independente de novo suporte.

O nome, os textos e o conteúdo permitem confirmar a correspondência com o repositório. API e licença identificam GPLv3; o README explicita **GPL-3.0-or-later**, preservando avisos de terceiros e exigências de código-fonte correspondente às distribuições. A licença da camada não concede licença sobre jogos, assets ou SDKs.

### Arquitetura anunciada e alcance da evidência

A fonte apresenta VODKA como fork Windows x64 de uma camada de compatibilidade, com foco em renderização, estabilidade de VRAM e configuração. A documentação de shaders descreve substituições HLSL vinculadas à interface produzida pela tradução, sem liberdade para ligar recursos arbitrários. Isso indica mecanismos técnicos específicos, mas a análise não auditou sua implementação ou correção.

Compartilhar arquitetura de CPU ou usar Direct3D não torna automaticamente qualquer título de console executável em PC: serviços, formatos, comportamento de runtime, shaders e versão do programa também importam. A existência de código e README é evidência de um projeto público, não prova de que o slogan amplo esteja funcionando em uma biblioteca inteira.

O próprio texto usa repetidamente “o título”, traz dependência de um executável de jogo na versão 1.0.2.1 para determinados recursos e relata resultados em cenários concretos. Portanto, não há base nesta análise para afirmar compatibilidade universal com Xbox Series. Também não há base para declarar que o projeto é falso apenas por não o ter executado: **funcionamento, abrangência e segurança permanecem não verificados operacionalmente**.

### Requisitos e desempenho documentados

O README atual lista Windows 10/11 x64, CPU x86-64-v3 com AVX2 e GPU/driver Direct3D 12 com recursos específicos, incluindo Shader Model 6.6 e indexação de descritores. Configuração Windows com NVIDIA é a declarada como testada; AMD é experimental e Intel permanece sem verificação. A seção Linux é preview e ainda pede testes completos de gameplay. Não é uma ferramenta demonstrada para Mac.

A fonte documenta launcher visual e componentes opcionais como Agility SDK, DLSS, Streamline, FidelityFX e SDL3. A geração de quadros em séries RTX anteriores envolve um componente MFG de terceiros. Isso não deve ser confundido com garantia de suporte oficial do fabricante em toda configuração, nem com aumento da taxa de simulação do jogo.

Há benchmarks do autor, por exemplo mediana de 30,4 fps contra 25,4 fps num cenário de cidade, com RTX 3070, CPU, preset, resolução e caches explicitados. A diferença é aproximadamente 19,7%, mas é um resultado **publicado pelo projeto**, não reproduzido nesta análise. Não pode ser extrapolado para outra GPU, versão, cena ou modo de geração de quadros. Fluidez, latência e correção visual precisam ser avaliadas separadamente.

Mods nativos podem executar código e acessar arquivos, como a própria documentação avisa. Um hash igual ao publicado verifica correspondência do download, não inocuidade do programa ou confiança do autor. Nenhum binário foi baixado para testar essas propriedades.

### Plano próprio de avaliação documental e piloto autorizado

1. **Fixar escopo e versão.** Registrar repositório, release/commit, título e versão que a documentação realmente contempla. Não transformar “Xbox Series” em uma lista de jogos compatíveis sem evidência por título.
2. **Separar as licenças e origens.** Identificar camada, dependências e cópia de jogo obtida legitimamente. Não redistribuir conteúdo proprietário nem buscar meios de remover proteção. A documentação afirma que a release não inclui o jogo; essa afirmação não foi auditada arquivo por arquivo.
3. **Conferir requisitos antes de executar.** Comparar CPU, GPU, driver e sistema com a versão escolhida. Documentar recursos experimentais e ausência de suporte, em vez de tentar ajustes aleatórios numa máquina principal.
4. **Avaliar fonte e distribuição.** Ler release notes, problemas conhecidos, termos dos componentes e mudanças de configuração. Se uma futura instalação for autorizada, verificar integridade e manter ambiente, dados e saves separados. Nenhuma instalação foi realizada aqui.
5. **Definir teste mínimo verificável.** Para um título autorizado, registrar inicialização, entrada real, imagem, áudio, salvamento e recuperação, com logs e versão. Chegar a um menu não prova uma experiência completa e estável.
6. **Medir sem misturar categorias.** Separar quadros efetivamente renderizados de interpolados, cache frio de quente e desempenho médio de piores tempos. Repetir o mesmo percurso e registrar artefatos, travamentos e latência; não selecionar somente a melhor execução.
7. **Adicionar recursos um por vez.** Avaliar resolução, controles e depois opções gráficas. Mods e componentes opcionais devem ter origem e autorização próprias. Não usar um toggle de interface como prova de que o recurso funciona.
8. **Concluir por evidências.** Classificar o cenário como funcional, parcial ou não executado, citando limitações. Manter reversão, backup e registro de resultados antes de recomendar a outra pessoa.

### Estado final e limites

Uma ficha própria poderia registrar matriz de versões, requisitos e evidências, com separação entre promessa, documentação e teste. Nenhuma ferramenta nova foi construída. O relatório analisa mídia e documentação reais; não valida jogo, executável, segurança, desempenho ou geração de quadros em hardware específico. Não houve comentário/DM, download de ROM, contorno de DRM ou instalação de runtime.

Uma interrupção operacional anterior impediu a análise na primeira tentativa. A reserva foi recuperada pela CLI e esta retomada usou novo handoff, mídia completa e relatório próprio; o parcial operacional anterior não foi usado como comprovação de conteúdo. Áudio foi transcrito automaticamente e imagens amostradas; evidências e arquivos permanecem privados.


---

## Item 68 — J-cut e L-cut na edição de vídeos

Fonte analisada: https://www.instagram.com/reel/Dg3by43EU8G/ — perfil @maykson.videomaker. Análise realizada em 13/12/2026. Escopo: explicar e avaliar o tutorial, com aplicação prática; nenhum vídeo novo foi produzido e nenhum editor foi instalado.

### Evidência e alcance

A mídia real foi recuperada e combinada a partir dos fluxos públicos de vídeo e áudio da publicação. O arquivo tem aproximadamente 46,23 segundos, imagem de 720 × 1280 pixels e 30 quadros por segundo. Foram inspecionados 12 quadros distribuídos a cada quatro segundos, do início até aproximadamente 44 segundos. A fala foi transcrita automaticamente em português com Whisper local. Não houve escuta humana direta do áudio nesta análise; portanto, não se certifica por audição a qualidade da mixagem ou a fluidez das transições sonoras.

Os quadros mostram uma animação didática: timelines com blocos de imagem e formas de onda, letras J e L, uma banda atrás da porta, um evento, decoração e uma noiva chegando. A identidade visual e a descrição correspondem ao autor indicado. Não aparece uma interface de editor identificável ou um projeto real operado passo a passo. A demonstração é um esquema conceitual, não evidência de que uma ferramenta específica executou aquelas operações.

A transcrição define J-cut por volta de 10–19 segundos: o som da próxima cena chega antes da imagem, como ouvir a banda antes de ver o salão. Entre aproximadamente 19–27 segundos, define L-cut: a imagem muda e o som anterior continua, exemplificado pela pessoa falando enquanto aparece o evento. A parte final recomenda desvincular áudio e vídeo e deslocar apenas o áudio. O encerramento anuncia outro episódio sobre os primeiros três segundos; esse próximo conteúdo não integra a análise.

### Mecânica explicada

As duas definições centrais estão corretas para cortes em que as transições de som e imagem acontecem em instantes diferentes. No J-cut, o áudio da tomada seguinte começa enquanto a imagem anterior ainda permanece. No L-cut, o áudio da tomada anterior continua quando a imagem seguinte já começou. Os nomes descrevem a aparência aproximada da relação entre os clipes em uma timeline convencional. A orientação das pistas e o desenho do aplicativo podem mudar a aparência sem alterar a técnica.

Um exemplo concreto de J-cut é manter a imagem de uma pessoa se aproximando de um salão e antecipar brevemente a música ambiente que será revelada dentro dele. Um L-cut pode manter o depoimento do entrevistado enquanto a imagem passa para detalhes do local. Nesse segundo caso, as imagens de apoio precisam se relacionar com a fala; cobrir uma frase com qualquer imagem pode criar uma associação enganosa ou apenas enfraquecer a narrativa.

A abertura “todo filme usa esse truque” funciona como chamada publicitária, mas é ampla demais para ser tomada como regra verificável. Tampouco um corte simultâneo de áudio e imagem é necessariamente ruim: ele pode servir ao ritmo, à surpresa ou à intenção da cena. O tutorial oferece uma opção de linguagem, não um requisito universal de qualidade nem uma garantia de retenção, aprovação do cliente ou resultado comercial.

### Ajuste importante na instrução prática

“Puxar o áudio” é uma simplificação que exige cuidado. Arrastar uma faixa inteira de diálogo pode deslocar a fala em relação aos lábios da própria tomada. Para criar um corte dividido, normalmente se ajustam os pontos de entrada ou saída de áudio e vídeo separadamente, usando material que existe antes ou depois do corte. É possível desativar temporariamente a seleção vinculada ou usar uma ferramenta de aparo própria do editor; desvincular definitivamente os clipes não é obrigatório em todos os programas.

Essa diferença importa para quem reproduzir o tutorial. Uma antecipação de dois segundos só é possível se houver áudio utilizável naquele trecho. Se a gravação terminou junto com a imagem, não há continuação real para estender. Música independente, som ambiente e fala sincronizada também pedem decisões diferentes. Não existe uma duração fixa de “alguns segundos” que sirva para qualquer cena.

### Procedimento de aplicação e verificação

1. Escolha duas tomadas e declare a função da transição: antecipar o próximo ambiente ou sustentar a fala sobre imagens de apoio. Faça primeiro um corte simples como referência.
2. Preserve uma cópia da sequência e confira a sincronização dos clipes originais. Identifique se há margem de áudio suficiente para antecipação ou continuação, sem cortar palavras ou revelar ruído indesejado.
3. No J-cut, faça o áudio da segunda tomada entrar antes da troca visual. No L-cut, estenda o áudio da primeira tomada além da troca visual. Ajuste as bordas separadamente, preservando a sincronização interna das partes em que a pessoa aparece falando.
4. Ouça a passagem em contexto e ajuste o intervalo pelo sentido e pelo ritmo. Se necessário, use uma pequena transição de volume para evitar estalos e compatibilize o som ambiente, sem presumir que toda passagem precisa de crossfade.
5. Revise em fones e alto-falantes, confira os lábios onde aparecem e exporte um teste curto. Compare com o corte simples e mantenha a opção que comunica melhor. Esses testes são recomendações; não foram executados neste trabalho.

### Dependências, custos e direitos

A técnica depende de um editor que permita controlar áudio e vídeo separadamente e de material com margem suficiente. O Reel não identifica aplicativo, versão, licença ou equipamento obrigatório. Não há justificativa para atribuir assinatura, preço ou recurso exclusivo a uma marca. O custo concreto depende do editor escolhido, das gravações e do trabalho de edição. A técnica não exige contratar o autor, e a chamada para WhatsApp na legenda não foi acionada.

Músicas, gravações e imagens usadas em um projeto continuam sujeitas aos direitos e autorizações correspondentes. O fato de um Reel ensinar uma técnica não concede licença para reutilizar seus desenhos, narração ou trilha. Um link presumido de documentação Adobe foi consultado e retornou HTTP 404; ele não é utilizado como fonte confirmada. As conclusões deste relatório se limitam à mídia e à descrição efetivamente recuperadas, mais a explicação prática própria claramente separada.

### Resultado

O conteúdo solicitado foi analisado com mídia real, transcrição e amostragem visual. A contribuição útil é o contraste entre antecipar o próximo som e prolongar o anterior. O principal cuidado para aplicação é trabalhar o ponto de corte sem perder sincronia e sem tratar a técnica como solução automática para qualquer montagem. Não houve validação de projeto em editor nem medição de desempenho de audiência. Recomenda-se conclusão deste item após revisão do coordenador, preservando esses limites.

