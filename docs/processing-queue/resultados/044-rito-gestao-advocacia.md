# Rito: gestão aberta para escritórios de advocacia

Vídeo: https://www.instagram.com/reel/DgzywjcwYLl/ — Radar Open Source. Análise em 11/12/2026, com o MP4 público completo de 25,727 segundos, áudio em português, transcrição local e quadros distribuídos por toda a duração. O projeto identificado no próprio vídeo é https://github.com/matheusmongarde/rito. O material observado é uma apresentação editorial do repositório, não uma demonstração operacional de cada integração.

## O que foi observado

De 0 a 5 segundos, o narrador apresenta um sistema para gestão de escritórios de advocacia. Entre 5 e 8 segundos, diz que é aberto, gratuito e executável em servidor próprio. De 8 a 13 segundos, enumera prazos, processos, clientes e financeiro. Entre 13 e 18 segundos, atribui ao assistente de WhatsApp a triagem de contatos e o agendamento inicial; de 18 a 21 segundos, menciona publicar o site pelo painel. O encerramento pede comentar “ADVOCACIA” para receber um link. Não comentei nem solicitei mensagem privada: a URL técnica estava legível nos quadros.

A imagem alterna a página do projeto, uma prévia do painel “Radar” e cartões com as promessas de monitoramento via DataJud/DJEN, atendimento no WhatsApp e site segundo regras da OAB. A página mostrada inclui a seção “Pedágio”, com convites para seguir os autores, e instalação rápida. Também aparece aviso sobre o reinício do repositório em 10/12/2026. Não há, no vídeo, envio real de mensagem, consulta judicial verificável ou publicação de site em funcionamento.

## Verificação documental e limites

Consultei diretamente o README, a LICENSE e o INSTALAR.md públicos. A licença é MIT, com copyright de Matheus Bueno Mongarde e contribuidores, permitindo uso e modificação sob preservação do aviso e sem garantia. O README descreve API em Node.js 24, painel React 19/TypeScript e PostgreSQL 15+ com RLS. Para experimentação, documenta PGlite em arquivo; isso explica a instalação local sem PostgreSQL instalado, mas produção exige PostgreSQL real.

A documentação confirma a existência declarada de módulos de prazos, clientes, agenda, financeiro e integrações DataJud/DJEN. O assistente de WhatsApp é opcional e vem desligado, com escolha de IA local ou provedores externos. O simulador é o modo padrão. Há modos de integração adicionais e aviso explícito sobre risco de bloqueio no modo QR não oficial. Portanto, “grátis” se refere ao software: servidor, domínio, operação e eventuais APIs continuam dependências possíveis.

“Resolve sua gestão”, conformidade do site com a OAB, isolamento entre escritórios, segurança e eficácia da triagem permanecem alegações dos autores, não resultados auditados nesta análise. O README inclusive apresenta números diferentes de testes em seções distintas; nenhum deles foi executado aqui. Os quadros de interface e a documentação sustentam a identificação e o escopo anunciado, sem comprovar prontidão para dados reais.

## Caminho fundamentado para avaliar

Primeiro, ler o README e INSTALAR.md na revisão escolhida e manter uma cópia da licença. Para um piloto posterior, a documentação propõe Node.js 24+, dependências da API e painel, banco local e variáveis DATABASE_URL/DB_PAPEL; o primeiro acesso cria escritório e responsável. Usar somente dados fictícios e o simulador permite avaliar o fluxo antes de conectar contas. Para produção, o guia exige PostgreSQL, configuração de segredos, domínio/HTTPS, serviço persistente e backup; oferece VPS ou computador do escritório com Cloudflare Tunnel. Prazos judiciais e comunicações devem ser conferidos por responsáveis antes de uso operacional.

Não clonei nem executei o projeto, instalei dependências, criei conta, conectei WhatsApp, consultei processos reais ou publiquei infraestrutura. O resultado é análise completa do vídeo e checagem documental, com evidências privadas preservadas, não homologação funcional do Rito.

Fontes: https://github.com/matheusmongarde/rito/blob/main/README.md ; https://github.com/matheusmongarde/rito/blob/main/LICENSE ; https://github.com/matheusmongarde/rito/blob/main/INSTALAR.md .
