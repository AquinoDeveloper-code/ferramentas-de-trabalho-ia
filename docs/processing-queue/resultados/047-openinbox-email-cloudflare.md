# 47 — OpenInbox: e-mail em domínio próprio na Cloudflare

**Resultado: CONCLUÍDO no escopo de análise pública e confronto documental; implantação e entrega de e-mail não testadas.** Origem: https://www.instagram.com/reel/Dg0U1hrhDBl/ . Consulta em 11/12/2026. Foram recuperados integralmente vídeo de 33,17 segundos e áudio de 33,22 segundos do CDN público. A transcrição automática em português e os quadros foram conferidos. Evidências ficam nesta pasta privada; não houve login, comentário ou mensagem direta.

## Conteúdo observado

O vídeo identifica **OpenInbox**, correspondente a https://github.com/sums001/OpenInbox . De 0–14 segundos, afirma ser possível criar e-mail profissional “ilimitado” na conta gratuita da Cloudflare, usando Workers. De 14–21 segundos, separa recebimento no domínio próprio do envio por serviços como Resend. De 21–29 segundos, destaca usuários e caixas sem mensalidade por pessoa e sugere uso em projetos paralelos. Termina pedindo comentário “EMAIL”, ação não realizada. Os quadros mostram o README e cartões promocionais sobre caixas, aliases e domínios; não demonstram envio, chegada ou recuperação de uma mensagem real. O aviso de beta aparece visivelmente na documentação filmada.

## O que as fontes confirmam

O README oficial, preservado em `official-readme.md`, confirma código sob licença MIT, usuários, caixas pessoais e compartilhadas, aliases, endereçamento com `+tag` e catch-all sem limite comercial por assento imposto pelo aplicativo. A arquitetura usa Cloudflare Email Routing para entrada, um Worker para interface/API/processamento e um banco D1 para mensagens e configurações. R2 é opcional para anexos maiores. O conteúdo está na conta Cloudflare do operador, com dependência operacional dessa plataforma e dos serviços escolhidos para saída.

O envio aceita Resend, Brevo, Mailjet, Cloudflare Email Sending ou SMTP, com alternativas entre provedores. A referência falada a “SMTP como Resend” simplifica essas integrações: o README distingue provedores nomeados de um servidor SMTP genérico. Receber não exige provedor de saída; enviar diretamente pela Cloudflare exige Workers Paid, segundo as instruções oficiais do projeto. Logo, “tudo no gratuito da Cloudflare” é uma formulação incompleta para todos os caminhos de envio.

“Ilimitado” também não significa capacidade ilimitada. A documentação Cloudflare preservada confirma **100.000 requisições diárias** no Workers Free e **500 MB por banco D1 gratuito**, com limite agregado separado por conta. O README cita quotas diárias dos provedores de saída e armazenamento padrão apenas textual; anexos são mantidos por padrão somente em mensagens menores que 950 KB. R2 tem franquia própria e exige método de pagamento. Quotas e preços dos provedores de envio são declarações do mantenedor, não foram auditados independentemente nesta análise.

O projeto declara explicitamente estar em **beta**, com necessidade de testes extensivos e recomendação de começar em domínio secundário. Sanitização de HTML, bloqueio de imagens remotas, controles SPF/DKIM/DMARC, autenticação adicional e criptografia de credenciais são funções documentadas; sua implementação e resistência a ataques não foram auditadas aqui. A presença desses controles não comprova entregabilidade ou disponibilidade de serviço corporativo.

## Procedimento fundamentado para experimentar

1. Preparar conta GitHub, conta Cloudflare e domínio nos nameservers da Cloudflare; começar com domínio de teste, conforme o README.
2. Usar o botão oficial Deploy to Cloudflare, implantar e abrir o endereço `workers.dev` da instância.
3. Seguir o assistente, revisar permissões do token Cloudflare e criar o administrador. Guardar a chave de recuperação exibida uma única vez em gerenciador de senhas.
4. Conectar domínio e, em Admin → Integrations, um provedor de saída. Conferir DNS, SPF, DKIM e DMARC em Admin → Domains → Check health.
5. Criar caixa e alias de teste; verificar recebimento, envio, resposta, spam e anexos entre provedores diferentes, acompanhando Admin → Mail flow e consumo das franquias.

Nenhum desses passos foi executado. O material apresenta uma alternativa aberta interessante para experimentar em projetos pequenos, com documentação que sustenta as funções anunciadas. A decisão de migrar e-mail importante depende de validação operacional própria e dos limites concretos dos serviços utilizados.
