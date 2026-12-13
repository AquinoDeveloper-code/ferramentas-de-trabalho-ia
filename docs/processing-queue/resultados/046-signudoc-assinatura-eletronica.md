# 46 — SignuDoc: assinatura eletrônica em infraestrutura própria

**Resultado: CONCLUÍDO quanto à análise do conteúdo público e confronto documental; implantação não executada.** Origem: https://www.instagram.com/reel/Dg0AI-uK3Fm/ . Consulta em 11/12/2026. Foram recuperados o vídeo integral de 25,90 segundos e o áudio de 25,96 segundos, separadamente oferecidos pelo CDN público do Instagram. A transcrição automática em português foi conferida com os quadros do vídeo. As evidências permanecem nesta pasta privada; não houve login, comentário ou mensagem direta.

## O que o vídeo realmente apresenta

O projeto é **SignuDoc**, identificado pelo nome e pela página de documentação mostrada, correspondente ao repositório https://github.com/NYLLON-SOFTWARE/SignuDoc . Entre 0–8 segundos, a narração propõe evitar o custo do DocuSign com uma plataforma própria. Entre 8–17 segundos, descreve enviar PDF, marcar campos, encaminhar o link por e-mail e assinar pelo celular ou computador sem conta. Entre 17–22 segundos, promete cópia final e certificado de auditoria; a chamada final pede comentário “CONTRATO”, ação não realizada. Os quadros também anunciam envio em lote por CSV e selo PAdES. O material é uma apresentação da documentação e cartões promocionais: não mostra um contrato atravessando o fluxo completo nem comprova uma instalação operacional.

## Conferência técnica e limites

O README oficial, preservado em `official-readme.md`, confirma licença MIT, upload de PDF, posicionamento de campos, convite por e-mail, assinatura digitada ou desenhada sem conta e entrega do documento final com certificado. Também documenta modelos, envio em lote por CSV, sequência ou paralelismo entre signatários e códigos opcionais para identificação adicional. Portanto, as funções narradas têm respaldo documental identificável, embora não tenham sido testadas nesta análise.

A arquitetura descrita combina Next.js 16, Vercel Functions, Neon Postgres, Resend e armazenamento privado Vercel Blob. “Infraestrutura própria” significa sobretudo contas de nuvem controladas pela organização; o caminho destacado depende desses fornecedores. O guia `docs/self-hosting.md` foi preservado como `self-hosting.md`. O README também oferece desenvolvimento local com Node.js 24 e Postgres via Docker, arquivos em disco e e-mails em uma caixa local.

A expressão “grátis” precisa de contexto: não há cobrança por usuário no software, mas existem quotas de armazenamento, banco e e-mail. O próprio projeto estima cerca de 250 documentos mensais em determinados planos gratuitos e declara que empresas devem usar Vercel Pro pelas condições do plano Hobby. Esse número é estimativa do mantenedor, não capacidade medida aqui. Os preços comparativos do DocuSign são alegações da página, referidas a planos americanos de novembro de 2026; não foram auditados independentemente.

O selo PAdES e o certificado registram integridade e evidências do processo; não significam automaticamente assinatura qualificada, identidade garantida ou validade para qualquer contrato. A documentação distingue assinaturas eletrônicas simples das modalidades AdES/QES, que requerem integração adicional com prestadores. Não foi feita auditoria criptográfica, de segurança ou jurídica.

## Caminho fundamentado para experimentar

1. Ler README, licença e guia de hospedagem; escolher região, política de retenção e contas de nuvem adequadas.
2. Usar o botão oficial Deploy to Vercel, que copia o projeto para a conta GitHub do operador, e configurar Neon, Resend e Blob privado.
3. Abrir a instalação, criar a organização e o administrador e configurar domínio/remetente e registros DNS. Antes disso, o envio de teste fica limitado ao endereço da conta Resend.
4. Com um PDF fictício, cadastrar signatários, posicionar campos e enviar convites; conferir assinatura em outro dispositivo e recebimento do PDF e certificado por todos.
5. Verificar integridade na página Verify e planejar backups, atualizações e retenção antes de usar documentos reais.

Esses passos são derivados das instruções oficiais e não foram executados. O vídeo serve como descoberta de uma alternativa aberta; a evidência disponível sustenta suas funções declaradas, preservando a diferença entre documentação, demonstração promocional e comportamento validado em ambiente próprio.
