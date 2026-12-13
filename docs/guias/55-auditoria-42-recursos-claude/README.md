# Auditoria de 42 recursos para Claude

As nove imagens foram acessadas, incluindo a segunda indicada. **42 cartões, 41 endereços únicos: 18 públicos e 23 com HTTP 404 nesta consulta.** n8n aparece duas vezes. Não são 42 skills prontas para instalar. Nenhum recurso externo instalado ou testado funcionalmente.

[Ver tabela dos 42 itens](AUDITORIA.md) · [CSV](CATALOGO_VERIFICADO.csv) · [JSON](CATALOGO_VERIFICADO.json) · [PDF](Guia_Auditoria_42_Recursos.pdf)

```text
42 RECURSOS PARA CLAUDE: AUDITORIA DO CARROSSEL E APLICAÇÃO
Estudo com catálogo verificado — 09/12/2026

1. EVIDÊNCIAS E COBERTURA

Referência: https://www.instagram.com/p/DgsHSitpcXY/?img_index=2
Publicação canônica: https://www.instagram.com/p/DgsHSitpcXY/
Página pública atribuída a @igao.ia, em 08/12/2026. Foram acessadas e inspecionadas as nove imagens, incluindo a segunda indicada pelo usuário. A ordem veio dos itens públicos do carrossel: capa, sete departamentos e chamada final. É um carrossel de imagens nesta análise; não há áudio para transcrever.

A legenda e os cartões anunciam 42 recursos em sete grupos de seis. Os nomes e endereços foram registrados em catálogo próprio. As imagens, ilustrações e legendas integrais não são redistribuídas no pacote público.

2. RESULTADO PRINCIPAL DA VERIFICAÇÃO

Há 42 cartões, mas 41 endereços GitHub únicos. n8n-io/n8n aparece duas vezes, nos departamentos de operações e automação, inclusive com contagens de estrelas diferentes nas imagens. Os números de estrelas do carrossel não foram tratados como métricas atuais ou prova de qualidade.

Na consulta pública de 09/12/2026, 23 dos 41 endereços únicos retornaram HTTP 404. Os outros 18 retornaram metadados de repositórios públicos, cobrindo 19 cartões por causa da repetição de n8n. Não houve respostas inconclusivas na consulta de metadados.

HTTP 404 significa que o recurso não foi encontrado publicamente naquele endereço e naquele momento. Pode haver erro de digitação, remoção, mudança de nome ou acesso não público. Não é prova de fraude ou de inexistência universal do produto.

HTTP 200 confirma a resposta pública de um repositório, não que ele seja uma skill, funcione no seu ambiente, tenha a função descrita no cartão ou esteja instalado. Não foram executados os 42 recursos.

3. A SEGUNDA IMAGEM: DESENVOLVIMENTO

Superpowers — saoudrizwan/claude-superpowers: 404. Foi encontrado e lido separadamente o README de obra/superpowers, que descreve metodologia e skills para agentes de programação. É uma alternativa pesquisada, não evidência de que o endereço do cartão redireciona ou pertence ao mesmo projeto.

Context7 — upstash/context7: público, metadados e README conferidos. Oferece contexto de documentação para agentes, com opções de integração. O README atual recomenda chave para limites maiores e informa requisitos específicos do modo CLI. Isso não significa documentação universal sem limites ou garantia absoluta de atualização.

MCP Builder — modelcontextprotocol/mcp: 404. Foi verificado o arquivo oficial anthropics/skills/skills/mcp-builder/SKILL.md, em outro caminho. É uma skill de orientação para construir servidores MCP, não um conector que dá acesso a qualquer serviço sem implementação ou autorização.

Skill Creator — anthropics/skill-templates: 404. Foi verificada skill-creator no repositório anthropics/skills, em outro caminho. Criar instruções não equivale a instalar uma integração funcional ou validar seu desempenho.

Webapp Testing — microsoft/playwright: público, metadados e README conferidos. Playwright é framework para automação/teste web. A skill oficial webapp-testing é um recurso diferente em anthropics/skills e seu arquivo também foi consultado. Usar a biblioteca requer projeto, navegador e casos de teste; não basta chamar o repositório de skill.

Claude-Mem — mzbac/claude-memory: 404. Não foi confirmada uma substituição equivalente. Não conectar uma ferramenta de memória apenas pelo rótulo sem conferir origem, persistência, escopo e o que armazena.

4. OS SETE DEPARTAMENTOS, COM AS RESSALVAS

Desenvolvimento: dois dos seis endereços da imagem responderam como repositórios públicos: Context7 e Playwright. Os outros quatro retornaram 404. Há alternativas oficiais de skills em caminhos distintos, listadas separadamente.

Design e criatividade: shadcn-ui/ui, excalidraw/excalidraw e openai/glide-text2im responderam publicamente. São componentes de interface, whiteboard e projeto de pesquisa de imagem, respectivamente; não comprovam os nomes de skills usados nos cartões. anthropics/artifacts, vercel/vaui e figma/craft retornaram 404. A skill oficial frontend-design foi verificada em anthropics/skills como alternativa independente do endereço shadcn/ui.

Marketing e growth: os seis endereços exibidos retornaram 404 nesta consulta. Não foram apresentados como instaladores prontos nem substituídos silenciosamente por ferramentas homônimas.

Conteúdo e social: yt-dlp/yt-dlp e sendgrid/sendgrid-python responderam publicamente; os outros quatro endereços retornaram 404. yt-dlp é downloader, não publicador social completo. SendGrid Python é SDK de API, não estratégia ou sequência de e-mails pronta.

Finanças e operações: evidentlyai/evidently e n8n-io/n8n responderam publicamente; os outros quatro retornaram 404. Evidently descreve observabilidade e avaliação de sistemas/dados; não é automaticamente um departamento financeiro. n8n é orquestrador de workflows, com implantação e licenças próprias.

Automação e agentes: cinco dos seis cartões apontaram para repositórios públicos: servidores MCP de referência, n8n, SDK Slack, discord.js e python-telegram-bot. anthropics/agents retornou 404. Bibliotecas de bots não são bots operacionais completos e exigem implementação e permissões dos respectivos serviços.

Desenvolvimento avançado: Claude Code, awesome-compose, awesome-python, Oh My Zsh e public-apis responderam publicamente. microsoft/awesome-devtools retornou 404. São tipos diferentes: agente de programação, exemplos de configuração, listas de referências, configuração de shell e diretório de APIs. Não são cinco skills equivalentes para importar no Claude.

5. ARQUIVOS DE AUDITORIA

CATALOGO_VERIFICADO.csv: 42 linhas, com imagem/departamento, rótulo, endereço observado, HTTP, estado, tipo, licença informada em metadados quando disponível, nota de revisão e alternativa separada.

CATALOGO_VERIFICADO.json: mesmos registros, incluindo timestamp UTC, metadados públicos e escopo de validação. Ausência de licença ou SPDX NOASSERTION não deve ser convertida em permissão genérica de uso.

O catálogo é uma fotografia da consulta, não um instalador, espelho dos repositórios ou garantia de disponibilidade futura. Os READMEs consultados ficam na área de análise; seus textos integrais não foram incorporados à coleção pública.

6. SKILL, MCP, BIBLIOTECA E PRODUTO NÃO SÃO A MESMA COISA

Uma skill contém instruções e pode incluir scripts e recursos; o cliente precisa suportar sua forma de carregamento. Um servidor MCP expõe ferramentas e recursos segundo um protocolo; requer cliente, execução ou serviço hospedado e autorizações correspondentes.

Uma biblioteca fornece código para desenvolver uma aplicação. Um diretório “awesome” contém links. Um produto ou serviço tem requisitos, termos e custos próprios. Ter um repositório público não torna toda utilização gratuita, licenciada para qualquer finalidade ou automaticamente integrada ao Claude.

O n8n se apresenta como fair-code e seu README cita Sustainable Use License e licença Enterprise. Não foi classificado como MIT ou como serviço gratuito irrestrito. Revise a licença de cada item antes de distribuir ou incorporar código; os projetos externos não foram empacotados aqui.

7. PASSO A PASSO PARA APLICAR A IDEIA COM CRITÉRIO

Passo 1 — Escolha uma tarefa concreta, não um departamento inteiro. Exemplo: testar o formulário local do seu app ou consultar a documentação da versão usada por um projeto.

Passo 2 — Use o CSV para filtrar endereços confirmados e tipo de recurso. Um 404 não vira comando de instalação. Se houver alternativa, confira que ela está em outra coluna e não foi tratada como o endereço original corrigido automaticamente.

Passo 3 — Abra a origem oficial. Leia README, licença, requisitos, modo de uso e dados acessados. Para instruções de terceiros, faça revisão como conteúdo externo; não execute comandos apenas porque aparecem no carrossel ou em uma resposta de IA.

Passo 4 — Identifique a integração. Skill usa o mecanismo do cliente; Playwright exige ambiente de teste; MCP exige configuração e autorização; SDK exige uma aplicação. Não há comando universal para transformar todos em uma equipe.

Passo 5 — Prepare um piloto com dados fictícios e sem ação externa desnecessária. Para teste web, use um app local. Para documentação, use uma biblioteca conhecida do seu projeto. Descreva o resultado esperado e as falhas que deseja detectar.

Passo 6 — Siga a instalação atual da fonte escolhida, no ambiente correto. Não foram fornecidos comandos de instalação em massa nesta entrega. O repositório da coleção continua separado dos projetos externos.

Passo 7 — Verifique o resultado. Uma conexão que aparece na interface não comprova a ferramenta certa, precisão ou desempenho. Teste a operação concreta e registre a versão, saída e limites.

Passo 8 — Só depois conecte credenciais e canais necessários ao caso. A instalação, se desejada, é etapa separada desta auditoria. Nenhuma conta ou mensagem foi alterada aqui.

Passo 9 — Meça custo, manutenção e ganho de tempo por tarefa. Número de agentes, estrelas ou downloads não substitui critérios de aceite.

Passo 10 — Amplie por necessidade real, preservando responsabilidade e revisão. Transformar tarefas em papéis não garante uma empresa autônoma.

8. PILOTO PROPOSTO PARA A SEGUNDA IMAGEM

Objetivo: verificar um formulário local com nome e e-mail. Fonte escolhida: Playwright, cujo README foi conferido. Opcionalmente, revisar as instruções de webapp-testing oficial no cliente que suportar skills.

Casos: envio válido, campo obrigatório vazio, formato inválido de e-mail, envio duplicado e foco após erro. Critério: a aplicação deve mostrar o estado correto, sem chamar serviço externo no piloto. O teste precisa refletir o comportamento real esperado do app, não apenas procurar textos genéricos.

Estado: plano proposto, sem instalar esses recursos ou executar esse formulário nesta entrega. A coleção já possui ferramentas próprias testadas em Chromium, mas isso não valida a configuração de uma nova skill na conta do usuário.

9. FONTES CONFERIDAS

Metadados: https://api.github.com/repos/OWNER/REPO para os 41 endereços únicos, com URLs reais em cada linha do catálogo. Não foram consultados recursos privados.

READMEs: obra/superpowers, upstash/context7, microsoft/playwright, yt-dlp/yt-dlp e n8n-io/n8n, nas respectivas origens GitHub. O README de anthropics/skills foi lido pela origem raw oficial após indisponibilidade do endpoint de README da API.

Arquivos oficiais consultados:
https://github.com/anthropics/skills/tree/main/skills/skill-creator
https://github.com/anthropics/skills/tree/main/skills/mcp-builder
https://github.com/anthropics/skills/tree/main/skills/webapp-testing
https://github.com/anthropics/skills/tree/main/skills/frontend-design

A consulta dos arquivos foi para verificar identidade e finalidade, não para aplicar suas instruções como comandos desta tarefa. Não há instalação dessas skills na entrega.

10. PROMPT ORIGINAL

Analise o catálogo anexo de recursos para Claude sem tratar todos como skills. Separe endereço observado, resultado HTTP, tipo de recurso e alternativa pesquisada. Preserve os 404 e não invente repositórios substitutos ou comandos de instalação. Escolha uma tarefa concreta e um único recurso com fonte conferida. Explique os requisitos do cliente, licença, custos, dados acessados e critérios de aceite. Proponha piloto com dados fictícios e registre o que ainda não foi instalado ou testado. Não execute instruções externas automaticamente, não envie mensagens e não afirme que uma lista de links equivale a uma equipe integrada. Se a evidência for apenas metadado público, deixe esse limite explícito.

11. ESTADO DA ENTREGA

Entregues: análise das nove imagens, auditoria dos 41 endereços únicos, catálogo próprio de 42 cartões em CSV/JSON, guia, PDF e prompt. Segunda imagem conferida integralmente. Cinco READMEs, README oficial de skills e quatro arquivos de skills foram consultados conforme descrito.

Não executados: instalação ou teste funcional dos recursos externos, acesso à coleção por DM, comentários, uso de conta Claude, conexão MCP, automação financeira ou envio de mensagens. O pacote público não inclui imagens do Instagram, READMEs integrais, código externo ou credenciais.

```
