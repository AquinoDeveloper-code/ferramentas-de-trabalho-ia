# Item 33 — LibreDesk: atendimento unificado e IA

Fonte: https://www.instagram.com/reel/DgyEisVoadg/ , @radaropensource. Análise documental concluída para revisão em 11/12/2026. O reel público completo foi recuperado: 25,09 segundos com imagem e áudio em português. Evidências privadas incluem `video.mp4`, `contact.jpg`, `transcricao.txt`, `transcricao.json` e `embed.html`. A transcrição automática tem pequenos erros, como “IAC” no lugar da referência à IA; o contexto visual e a documentação esclarecem o recurso.

## Conteúdo observado

A abertura compara a proposta ao Intercom com a promessa de obter “de graça” no próprio servidor aquilo que o concorrente cobra. A fala apresenta WhatsApp, e-mail e chat do site numa caixa de entrada única, respostas a dúvidas a partir de artigos de ajuda e resumo de conversas para o atendente. O encerramento pede comentar “SUPORTE” para receber link no direct. Não enviei comentário ou mensagem.

A imagem mostra a página do LibreDesk, uma captura da interface e listas de funcionalidades, intercaladas com cartões promocionais. Estes citam atendimento unificado, widget de chat, resumos e rascunhos com IA, código aberto e Docker. Não há teste contínuo de uma conversa real, prova de instalação nem comparação funcional ou financeira com Intercom. Assim, a economia e equivalência sugeridas pela abertura permanecem alegações promocionais.

## O que a documentação sustenta

O repositório identificado é [abhinavxd/libredesk](https://github.com/abhinavxd/libredesk), ligado no README à Zerodha Tech. Foram consultados README, Compose, configuração de exemplo e guias oficiais de IA, WhatsApp e e-mail, preservados nesta pasta. O backend é Go e o frontend Vue 3; o Compose inclui aplicativo, PostgreSQL 17 e Redis 7, com volumes persistentes. “Binário único” descreve a distribuição do aplicativo, não ausência de dependências operacionais.

O README confirma caixa compartilhada, widget de chat, organização por equipes/tags, automações e copilot. WhatsApp usa a Meta Cloud API: não se trata simplesmente de conectar o aplicativo pessoal por QR. O guia pede conta/portfólio empresarial, número verificável, HTTPS público e configuração de credenciais/webhook. O guia também alerta que excluir uma conta móvel existente apaga seu histórico; uma avaliação deve usar um número de teste apropriado.

A IA está marcada como beta e exige provedores configurados para completion e embedding, com dimensão vetorial correta e teste de conexão. Há presets de serviços remotos e Ollama. A documentação declara custos no provedor; hospedar o aplicativo não torna infraestrutura e chamadas gratuitas. O assistente responde a clientes quando recebe a atribuição da conversa, enquanto copilot, rascunhos e resumo apoiam o humano. São modos diferentes de operação e exposição dos dados.

## Passo a passo fundamentado para um piloto

1. Preparar um ambiente de avaliação com Compose e configuração oficial, definindo credenciais próprias do banco, persistência e senha do usuário System. O README orienta iniciar os serviços e acessar a porta 9000. Não reutilizar senhas demonstrativas em produção.
2. Criar primeiro uma caixa de e-mail de teste ou chat de um site de homologação. No e-mail, configurar IMAP/SMTP ou OAuth; considerar o intervalo padrão de varredura de cinco minutos antes de diagnosticar falha.
3. Em **Admin → AI → Providers**, configurar completion e embedding, conferir dimensões e executar os dois testes de conexão. Selecionar o provedor conforme custo e tratamento de dados desejados.
4. Criar snippets autossuficientes ou habilitar artigos publicados para a IA. Testar perguntas na aba **Test** do assistente, que produz resposta e referências sem enviá-las a clientes. Verificar também uma pergunta fora da base e o encaminhamento humano.
5. Só depois avaliar WhatsApp com número dedicado, credenciais e webhook Meta, preservando revisão humana nos primeiros atendimentos. Medir se resumos mantêm pedidos, prazos e decisões antes de confiar neles.

## Proposta própria e limites

Proponho vinte casos fictícios, incluindo dúvidas conhecidas, ambíguas e sem resposta, comparando acerto, escalonamento e custo por conversa. Isso permite estimar viabilidade sem assumir equivalência ao Intercom. Não instalei serviços, conectei contas, configurei provedores ou enviei mensagens. Concluí o estudo da referência e do procedimento documentado; implantação e qualidade operacional não foram verificadas.
