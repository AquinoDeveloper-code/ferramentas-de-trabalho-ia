# 094 — Freefall: assistente de voz e tela

Fonte: https://www.instagram.com/reel/Dg9-u9UK02L/  
Projeto identificado: https://github.com/walidboulanouar/freefall

## Resultado

O Reel apresenta o Freefall como agente que recebe voz e contexto visual para operar aplicativos. A identidade é corroborada pelo nome, logotipo e URL legível no material, além dos metadados públicos já coletados do repositório. O conteúdo é uma apresentação promocional apoiada em página do projeto e animação de interface; não demonstra uma sessão completa verificável de comando falado, execução e resultado em um computador do apresentador.

## Sequência observada e fala

A mídia analisada tem 25,281 segundos, resolução 720 × 1280 e faixa de áudio, com seis segmentos de transcrição automática lidos integralmente. A prancha de nove quadros e o detalhe ampliado foram examinados.

- 0–4,6 s: a chamada “Seu Mac clica sozinho” acompanha uma interface Directory com campo de pesquisa e ponteiro ilustrado. A narração promete que falar no microfone faz o Mac clicar.
- 4,6–13,56 s: a página Freefall ocupa a tela. O texto visível descreve agente de voz e tela, processamento de tela/voz e planejamento com decisões rápidas. A fala atribui ao projeto movimentos de mouse, preenchimento de campos e abertura de programas enquanto o usuário fala.
- Na região intermediária aparecem cartões: controlar o Mac por voz, operar apps em segundo plano sem mover o mouse e simular ações antes de clicar. Os selos “open source”, “roda local” e “um comando” são mensagens promocionais, não medições.
- 13,56–18,6 s: a narração enumera provedores e modelos locais. O ASR registra “Cloud, chat de PT”, provavelmente referências a Claude e ChatGPT; a grafia não é transcrição humana confirmada. O texto da página nomeia OpenAI, Anthropic, Google Gemini, OpenRouter e execução local.
- 18,6–21,76 s: a fala diz que encostar no mouse devolve o controle. A imagem continua mostrando a apresentação do projeto, sem teste específico dessa interrupção.
- 21,76–24,04 s: chamada para comentar “clique” e receber link por direct. É uma ação de divulgação; não foi executada.

O número 703 e o rótulo Python aparecem na moldura editorial. Não constituem contagem atual verificada do GitHub. A busca no Directory e o ponteiro estilizado ilustram o produto; os quadros não comprovam latência, robustez ou a alegação universal de funcionamento com qualquer modelo.

## Confronto com a documentação coletada

O README e os metadados de `walidboulanouar/freefall` confirmam a proposta de agente de voz e tela. A licença MIT aparece no README e no campo de licença da API; não houve auditoria jurídica ou revisão do código/licenças de todas as dependências.

A documentação descreve app macOS 14 ou posterior em Apple silicon, sem suporte a Macs Intel. A versão documental 0.3.0 inclui Windows e Linux em preview, enquanto a página mostrada no Reel apresenta o produto como macOS. Isso é diferença entre os materiais disponíveis, sem evidência suficiente para datar a gravação ou atribuir erro ao vídeo.

O README descreve modos Dry-run (planeja sem clicar), Background (atua em aplicativos sem deslocar o ponteiro do usuário), Drive (mouse/teclado reais, com ativação) e Guide (orientação visual). A afirmação de retomar controle pelo mouse exige contexto: a documentação a aplica ao CLI e aos modos Drive/Dry-run; Background permite uso paralelo em outros apps. Esc duas vezes é o mecanismo documentado de parada geral. Nada disso foi testado nesta análise.

A compatibilidade é declarada para OpenAI, Anthropic, Gemini, OpenRouter e servidores locais/compatíveis; a documentação também menciona ChatGPT por Codex CLI autenticado. Isso não significa equivalência entre modelos, nem acesso gratuito a APIs. A aplicação é apresentada como gratuita, com eventual cobrança pelo uso do modelo. “Roda local” não garante privacidade local em qualquer configuração: o README informa envio de tela, voz e texto aos serviços escolhidos, e descreve opções locais e modo privado de uma aplicação.

A documentação exige permissões de gravação de tela, acessibilidade e microfone. Descreve chaves no Keychain, demonstração roteirizada sem chave/rede, confirmações para ações sensíveis e downloads ainda sem assinatura. São características declaradas pelo mantenedor, não controles auditados aqui. A composição planejador, decisor e executor explica a promessa de agir durante a fala; não fornece comprovação independente de desempenho no Reel.

## Utilidade e limites

É um candidato para experimentar automação de interfaces e acessibilidade por voz, especialmente em Mac Apple silicon. Uma avaliação prática deveria começar com Demo/Dry-run, em uma tarefa reversível e sem conteúdo pessoal na tela, e comparar o plano com a ação pretendida antes de habilitar execução. Essa é uma proposta de avaliação, não instalação realizada.

Não foram instalados aplicativos, configuradas contas, usadas chaves nem executados comandos do projeto. Não foram medidos velocidade, consumo, acurácia de voz em português ou confiabilidade em aplicativos reais. As fontes públicas foram reaproveitadas da coleta existente, sem nova consulta de rede. O pacote registra vínculo da fonte fornecido pelo operador sujeito a revisão; a coerência visual sustenta a identificação do produto, mas não substitui uma prova técnica adicional da origem da mídia.

Evidências brutas, transcrição e mídia permanecem privadas. O relatório distingue o que aparece no Reel das declarações do README e das propostas desta análise.
