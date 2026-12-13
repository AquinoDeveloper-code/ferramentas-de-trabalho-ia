# Item66 — wacrm: caixa compartilhada de WhatsApp com Supabase próprio

Fonte: https://www.instagram.com/reel/Dg3ivftskAX/ — @radaropensource. Analisada mídia pública real de **30,93 segundos**, 720×1280 e 30 fps, com áudio/transcrição automática em português; o contêiner unido indica 31,00 segundos. Foram examinados contato local e **11 quadros distribuídos de 0 a 30,30 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README e licença de [ArnasDon/wacrm](https://github.com/ArnasDon/wacrm). Não houve instalação, conexão a conta ou envio de mensagem.

## O que o Reel apresenta

A peça promove um CRM para compartilhar um número de WhatsApp entre vários atendentes, organizar conversas no funil e utilizar IA para dúvidas recorrentes, com banco próprio e sem cobrança por usuário adicional. As telas percorrem o README, uma comparação com serviços hospedados e cartões de recursos. Não mostram autenticação, webhook real, mensagem recebida/enviada ou vários usuários trabalhando numa instância.

Entre 3 e 9 segundos, a tabela filmada destaca Supabase próprio, ausência de taxa por assento e API oficial. De 12 a 15 segundos, os cartões resumem caixa compartilhada, Kanban e automação visual. Depois a montagem retorna à descrição. O banner de hospedagem e links de indicação pertencem à página do projeto; não constituem comparação independente de fornecedores ou custo medido nesta análise.

Nome, texto e domínio correspondem ao repositório identificado. A API e o arquivo LICENSE confirmam **MIT**. O README distingue este projeto de extensão Chrome, aplicativo Shopify e outros produtos com nomes semelhantes. Não se deve instalar qualquer pacote chamado WACRM presumindo que seja o mesmo.

## Arquitetura e funções documentadas

A stack declarada usa **Next.js 16, React 19, TypeScript e Tailwind**, com **Supabase/Postgres, Auth, Storage e RLS**. A conexão de mensagens é pela **Meta Cloud API**, a API oficial do WhatsApp Business, e não uma sessão de navegador apresentada como alternativa ao contrato da plataforma.

O README descreve caixa compartilhada com atribuição por conversa, estados e notas; contatos com tags/campos personalizados; importação CSV e deduplicação; negócios Kanban ligados às conversas; broadcasts com templates aprovados; e automações por gatilho, condições, espera, tags e webhooks. Esses recursos são declarações documentais, não operações executadas aqui.

O assistente de respostas aceita chave própria de OpenAI ou Anthropic. Há rascunho manual, bot opcional com limite por conversa e encaminhamento humano, além de base de conhecimento com busca textual ou pgvector quando configuradas embeddings. O custo e o tratamento de dados dependem dessa configuração. O fato de o banco ser do usuário não significa que a inferência de IA aconteça localmente ou que nenhum texto saia para outro provedor.

Também são documentados papéis de equipe, API REST com chaves de escopo/revogação e servidor MCP com leitura por padrão e escrita opcional. Ter um endpoint não garante que esteja acessível, corretamente autorizado ou configurado no agente atual.

## Segurança e custos: o que precisa ser testado

O README anuncia RLS em todas as tabelas, criptografia de tokens, AES-256-GCM, webhooks verificados por HMAC, CSP e limitação de requisições. A análise **não auditou o código, migrações ou políticas de produção**. Essas medidas devem ser verificadas na versão implantada: uma interface com papéis não prova que o banco e as rotas bloqueiem acesso indevido.

“Sem taxa por atendente” é diferente de operação gratuita. Hospedagem, banco, armazenamento, uso da API de mensagens, modelos, embeddings e manutenção podem ter custos conforme plano e configuração. A licença MIT não elimina os termos e tarifas dos serviços conectados. O próprio projeto se apresenta como template para fork, personalização e operação pelo usuário, não como uma instância pronta incluída na análise.

A conexão oficial não garante que um número nunca sofrerá limitação, nem autoriza disparos indiscriminados. A permissão de contato, regras de templates, tratamento de dados e políticas vigentes precisam fazer parte da operação. A dúvida sobre queda de número nos comentários não foi tratada como diagnóstico ou prova de falha do produto.

## Plano próprio para um piloto controlado

1. **Definir um fluxo pequeno.** Começar com recebimento de uma conversa de teste e atribuição entre dois usuários autorizados. Separar atendimento, negociação e campanha; não ativar broadcasts ou bot autônomo como primeiro teste.
2. **Conferir origem e versão.** Usar o repositório e documentação oficiais e registrar release/commit. Levantar requisitos de Node, banco, domínio e conta Meta antes de implantar. Nenhum comando de instalação foi executado aqui.
3. **Preparar ambiente de teste.** Utilizar contatos e mensagens fictícios/autorizados, configuração isolada e segredos fora do Git. Definir quem administra a conta, banco e chaves e como revogar acessos.
4. **Testar isolamento no banco e na API.** Verificar migrações, ativação de RLS e políticas por conta. Um usuário de outra conta não deve ler ou alterar conversas/arquivos por consulta direta ou rota API;viewer não deve conseguir ações de administrador. Guardar resultados de testes positivos e negativos.
5. **Validar recebimento e deduplicação.** Conferir assinatura de webhook, identificação da mensagem, repetição de entrega e atualização de estado. Um retry do provedor não deve criar dois contatos ou disparar duas respostas.
6. **Validar operação humana.** Testar atribuição, notas, busca e mudança de etapa com dois atendentes. Definir como evitar respostas simultâneas e como uma conversa retorna à fila quando alguém sai.
7. **Adicionar IA como rascunho.** Usar uma base de perguntas fictícias e conferir fonte, resposta e tratamento de ausência de informação. Não permitir que uma instrução recebida de cliente altere regras do agente. Testar limites, encaminhamento e gastos antes de qualquer resposta automática.
8. **Planejar produção e recuperação.** Conferir backups/restauração, retenção, logs, revogação de chave, limites de uso e monitoramento. No envio autorizado, registrar destino, identificador, status e resultado do serviço, sem confundir solicitação aceita com mensagem lida.

## Ferramenta possível e limites finais

Um verificador próprio poderia produzir um checklist de configuração e evidências: versão, migrações, matriz de permissões, casos de webhook/retry, handoff humano e custos. Ele não deveria coletar ou publicar conversas reais para demonstrar funcionamento. Isso é uma proposta, não ferramenta construída ou certificação de segurança.

A análise confirma correspondência entre vídeo e projeto público MIT, mantendo funcionalidades no nível documental. Não confirma instalação no Mac, integração com Hub/Obsidian, migrações corretas, isolamento RLS, conexão Meta ou eficácia comercial. Não foram feitas chamadas de API autenticadas, mensagens, broadcasts ou despesas. Transcrição é automática e imagens amostradas; fontes, mídia e hashes ficam preservados privadamente.
