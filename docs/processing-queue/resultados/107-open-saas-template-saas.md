# Item 107 — Open SaaS: base de aplicação web com autenticação e cobrança

Fonte solicitada: https://www.instagram.com/reel/DhB2pIjJSFk/  
Tipo: Reel. Mídia examinada: 25,58 s, vídeo vertical 720 × 1280, com trilha de áudio e cinco segmentos de transcrição automática. Análise baseada na mídia reaproveitada, nove quadros amostrados em prancha e três ampliações de início, meio e fim. Não houve nova coleta do Instagram, instalação ou teste do produto.

## Resultado

O Reel apresenta **Open SaaS**, um template de SaaS construído sobre Wasp, React, Node.js e Prisma. A identificação é sustentada pelo título `open-saas`, pelo texto “Open SaaS template” e pelo domínio **OpenSaaS.sh**, legíveis nos quadros. A fonte oficial acessada confirma o repositório https://github.com/wasp-lang/open-saas e a licença MIT; não foram inferidos a partir de nome semelhante.

É um candidato útil para iniciar um produto web quando login, cobrança, e-mails e administração são requisitos comuns. A promessa de colocar um SaaS no ar “sem programar login e pagamento” deve ser entendida como aproveitamento de infraestrutura preparada: o vídeo não demonstra um produto implantado, configuração de credenciais ou cobrança real. A própria documentação informa que nem todas as funcionalidades estão necessariamente completas.

## O que a mídia efetivamente mostra

| Trecho aproximado | Observação visual e limite |
|---|---|
| 0–6 s | Página com cabeçalho `open-saas`, vídeo incorporado `open-saas-v2-launch-1080p.mp4` e texto de apresentação. O vídeo incorporado permanece no início; vê-se uma apresentação do projeto, sem execução de fluxos. |
| 8,5–14,2 s | Cartela “OPEN-SAAS”, selo de 16.600 estrelas, `MDX`, login por e-mail/redes sociais, pagamentos Stripe ou Polar e tarefas/filas em segundo plano. São afirmações editoriais; a contagem de estrelas não foi auditada. |
| 17–22,7 s | Retorno à página, texto sobre ferramentas de programação assistida, links OpenSaaS.sh/Open SaaS Docs e botão Deploy on Railway. Exibir o botão não comprova implantação. |
| Final | Chamada para comentar “SaaS” e receber link por Direct. Não foi enviado comentário ou mensagem. |

A ampliação inicial permite ler “fully open-source”, “completely free to use and distribute” e menção a Claude Code, Cursor, Codex e OpenCode. Também lista Wasp, Astro e Stripe/Polar/Lemon Squeezy. A cartela `MDX` não estabelece a linguagem principal da aplicação nem uma licença. Os selos de Product Hunt e o número de estrelas são elementos promocionais da página mostrada, sem verificação independente nesta análise.

## Fala automática e alegações

Foram lidos todos os cinco blocos ASR do pacote:

- **0–4 s:** “Agora você coloca um SaaS no ar sem programar login e pagamento.” Promessa de redução do trabalho inicial, sem demonstração operacional correspondente.
- **4–8 s:** “Esse repositório entrega a base pronta e gratuita de um produto web.” Gratuidade do template recebe apoio documental; custos do serviço final não são cobertos pela frase.
- **8–14 s:** autenticação, Stripe, e-mails e painel visual. Há correspondência com a descrição oficial, sem validação funcional local.
- **14–19 s:** regras para programar com “Cloud Code” ou Cursor. A transcrição automática registra “Cloud Code”, enquanto a tela diz **Claude Code**; a identificação foi corrigida pela evidência visual, preservando a divergência.
- **19–25 s:** convite a lançar rapidamente uma ideia e comentar “SaaS”. “É lançar”/“quer lançar” no ASR não altera o sentido promocional; não é evidência de prazo garantido.

## Verificação documental separada

Consulta pública nesta execução: domínio oficial, página inicial da documentação e arquivo LICENSE do repositório vinculado, todos obtidos com HTTP 200. O primeiro acesso local falhou por conexão ao proxy; o acesso de rede autorizado funcionou. Portanto, não se concluiu indisponibilidade do site a partir da falha local.

| Fonte efetivamente lida | O que sustenta |
|---|---|
| https://opensaas.sh | Identifica Open SaaS como template gratuito e aberto com React, Node.js, Prisma e Wasp; vincula o repositório correto e a documentação. Descreve autenticação, pagamentos, painel administrativo, e-mails e regras/ferramentas para programação assistida por IA. |
| https://docs.opensaas.sh | Introdução lista Wasp, Astro/Starlight, Stripe/Lemon Squeezy/Polar, analytics, OpenAI, S3, SendGrid/MailGun/SMTP e TailwindCSS/ShadCN. Cita autenticação, jobs/filas e implantação por CLI; adverte que o projeto evolui e que funcionalidades podem não estar completas. |
| https://github.com/wasp-lang/open-saas/blob/main/LICENSE | Texto **MIT License**, copyright 2023 wasp-lang e concessão de uso/cópia/modificação/distribuição sob as condições da licença. A licença do template não determina preços ou condições de provedores externos. |

A documentação atual pode diferir da versão filmada. A listagem de provedores e recursos é documentação do projeto, não resultado de teste de integração. Não se examinou histórico de commits, dependências, releases, custo total ou qualidade de implementação. A consulta não auditou segurança, conformidade ou prontidão para produção.

## Aplicação proposta e decisão

**Proposta de uso, não implementação realizada:** avaliar Open SaaS num protótipo de produto com área de usuários, assinatura e tarefas assíncronas, comparando o esforço de adaptar o domínio do negócio ao de construir a base do zero. Para uma avaliação concreta, iniciar uma instância isolada e verificar cadastro/recuperação de acesso, cobrança em ambiente de teste, e-mail, permissões administrativas e processamento de jobs. Escolher um provedor de pagamento e conferir seus custos e requisitos próprios antes de estimar operação.

**Decisão:** registrar como template técnico relevante, com identidade e licença verificadas. Não classificá-lo como solução sem código, nem como entrega pronta para produção. A redução de trabalho é plausível pela base documentada; velocidade de lançamento e operação correta permanecem dependentes de adaptação e validação.

## Proveniência e limites

Pacote de evidência: `4744c403495d677beb355ddb4d2098545e07bddcb0ba1223cdd54dc7e427c081`. Foram examinados overview, todos os blocos ASR, prancha de nove quadros e as três ampliações. O pacote registra `source_binding: operator_supplied_requires_review`: a URL é a origem atribuída pela coleta/coordenador, e o pacote por si só não autentica o vínculo entre URL e arquivo. Essa limitação permanece explícita para a revisão independente. Originais privados e seus manifestos foram preservados; não se publicam capturas, tokens ou dados de sessão. Hashes do relatório e fontes consultadas ficam no manifesto privado da análise. Nenhuma conclusão ou avanço de fila foi executado pelo analista.
