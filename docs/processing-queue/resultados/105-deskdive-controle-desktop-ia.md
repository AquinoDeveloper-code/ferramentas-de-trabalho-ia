# 105 — DeskDive: controle do desktop por modelos de IA

Fonte: https://www.instagram.com/reel/DhBM4R1q1pu/  
Formato: Reel vertical de 27,969 segundos, 720 × 1280, com áudio. Foram examinados overview, seis segmentos ASR completos, prancha de dez quadros e três detalhes; o quadro E006 também foi aberto individualmente para conferir a origem. Mídia e transcrição existentes foram reutilizadas.

## Conclusão

O Reel apresenta **DeskDive**, um projeto Rust que conecta agentes/modelos a observação da tela e controle de mouse/teclado. A origem **lymvista/DeskDive** é legível no comando exibido em E006. O README público confirma esse escopo e o licenciamento alternativo MIT ou Apache-2.0, com arquivos de licença disponíveis. O projeto documenta retomada física do controle, parada explícita e confirmação local para ações de risco.

Isso não comprova que qualquer modelo execute qualquer tarefa, nem que uma ação equivocada seja desfeita ao mexer o mouse. A pausa atua sobre a continuação da automação; não é reversão das operações já feitas. As latências são resultados divulgados pelo mantenedor em condições específicas, sem reprodução nesta análise. Não houve instalação, configuração MCP ou controle de desktop.

## Evidências e sequência

| Trecho | Observação ou fala automática | Limite |
| --- | --- | --- |
| 0–4,90 s; E000–E001 | Fala anuncia que “qualquer modelo” consegue mexer no computador. Página mostra DeskDive, Rust e plataformas Linux/macOS/Windows. | Proposta abrangente; não há teste de modelos arbitrários ou de tarefas completas. |
| 4,90–11,32 s; E002–E003 | ASR cita “DeepSeq”, Gemini e “Olamma”. O texto visual escreve **DeepSeek**, **Gemini 4 Live** e **Ollama**, além de endpoints compatíveis com OpenAI. | Correção de grafia apoiada no visual. Ollama é uma forma de servir modelos, não um modelo único. |
| 11,32–16,60 s; E004–E005 | Fala promete prints rápidos, cliques e preenchimento de formulário. Cartões anunciam captura abaixo de 6 ms e controle com qualquer IA. | Não há formulário preenchido demonstrado; são resumo promocional e números declarados. |
| 16,60–21,24 s; E006–E007 | Fala diz que basta mexer o mouse para parar. Texto distingue retomada por mouse/tecla, Escape duas vezes/Stop e botão Confirm. | Recursos descritos no projeto; o Reel não apresenta teste controlado de interrupção com uma ação errada. |
| 21,24–24,28 s; E008 | Enquadra o uso em tarefas repetitivas do desktop. | Aplicação plausível, sem medição de sucesso ou ganho de tempo. |
| 24,28–26,72 s; E009 | Pede comentário “MOUSE” para enviar link por Direct. | Nenhum comentário, contato ou envio foi realizado. |

A página exibida contém uma imagem de Chrome/Excalidraw com “It clicks and types”, não evidência suficiente para atribuir ao Reel um fluxo completo de execução. O visual mostra v0.2.0, 16,3 MB, 702 estrelas e badge MIT OR Apache-2.0. Estrelas e tamanho são retratos da apresentação, sem valor de garantia.

## Fonte original e diferença de versões

Foram consultados, com HTTP 200, [metadados](https://api.github.com/repos/lymvista/DeskDive), [README](https://raw.githubusercontent.com/lymvista/DeskDive/main/README.md), [LICENSE-MIT](https://raw.githubusercontent.com/lymvista/DeskDive/main/LICENSE-MIT) e [LICENSE-APACHE](https://raw.githubusercontent.com/lymvista/DeskDive/main/LICENSE-APACHE). A identificação não foi inferida por busca geral: o quadro E006 mostra `lymvista/DeskDive` no comando de adicionar a skill, e a linha anterior aponta raw.githubusercontent.com com o mesmo proprietário. As instruções exibidas foram tratadas como conteúdo documental, sem executá-las.

A [referência de main consultada](https://api.github.com/repos/lymvista/DeskDive/commits/main) é `bc930de22a172acd819a9e5cc754e5c79d33cf80`. As requisições foram separadas, sem checkout que garantisse uma única revisão imutável; respostas e horários estão preservados em `analyses/105/fontes`, com hashes. O README lido integralmente descreve **v0.4.0**, enquanto o Reel mostra v0.2.0. Portanto, detalhes atuais são documentação adicional, não prova de que a versão do vídeo já os oferecia.

O README atual declara binário de aproximadamente 14–18 MB e suporte Linux X11/Wayland, macOS e Windows. Lista arquivos macOS Apple Silicon/Intel, Windows x64 e Linux x86_64/ARM64. Aponta permissões de Gravação de Tela/Acessibilidade no macOS e requisitos de plataforma. Isso confirma o suporte anunciado, sem teste de compatibilidade nesta máquina.

## Arquitetura, dados e controle humano

A documentação atual separa entradas CLI/interface/MCP, daemon local, roteamento de inferência e backends de desktop. O modo MCP publica seis ferramentas para observar, agir, anotar, consultar estado, retomar e parar a sessão; a existência desses nomes no README não equivale a testes de interoperabilidade.

O software de controle ser local não implica que o modelo ou os dados também sejam locais. A tabela de dados do README distingue execução com Ollama/local de APIs: screenshots e prompts podem ir ao endpoint configurado; modos de voz/tela podem enviar áudio e quadros. Usar um fornecedor remoto envolve suas condições e custos. Nenhuma inspeção de tráfego ou código foi feita para validar os limites declarados.

Na retomada física, o README especifica movimento além de uma zona morta (“deadband”) ou tecla para pausar e liberar entradas mantidas. Para parada, descreve Escape duas vezes ou Stop. A confirmação local de ações de risco é declarada como não aprovável por clientes MCP ou eventos sintéticos; quando a origem física não é verificável em um backend Wayland, a confirmação retorna indisponível. Esses detalhes qualificam a formulação “instantaneamente”, e não demonstram cobertura perfeita de todos os efeitos possíveis.

Não há prova nesta tarefa de que a ferramenta classifique corretamente toda ação destrutiva ou que mouse/teclado físico interrompam todas as operações em qualquer plataforma. Uma ação já transmitida a outro aplicativo pode ter produzido efeito antes da pausa.

## O que os números significam

A página no Reel separa **5,74 ms p50** de captura 1080p, aproximadamente **10,74 ms** de reconhecimento da parada, **49 ms por passo** de um ciclo de controle e menos de **25 ms por passo** para controle local de ponteiro com Dexter-1-0.8B em RTX 4090. Captura, inferência, clique e confirmação da parada são operações distintas; não se deve converter o primeiro número em tempo de conclusão de uma tarefa com modelo remoto.

O README atual repete medições X11 e traz números diferentes conforme plataforma, como captura Wayland de 21,24 ms. Os valores reforçam que “menos de 6 ms” não é garantia geral para todo sistema ou configuração. O documento remete a metodologia em arquivo específico, que não foi inspecionado; não houve benchmark independente nem validação estatística. A comparação do mantenedor com OpenAI Skydive também não foi verificada e não é tratada como conclusão desta análise.

## Avaliação prática proposta

Uma avaliação posterior pode usar uma sessão isolada e dados sintéticos: observar uma janela conhecida, clicar e digitar texto reversível, medir o ciclo completo e testar retomada física, Stop e confirmação antes de tarefas com consequências. Conferir versão, plataforma e destino dos screenshots; registrar ações e revisar se a automação agiu na janela certa. Usar um modelo suportado pelo adaptador não comprova capacidade visual, precisão espacial ou compreensão de toda interface.

Esse roteiro é proposta, sem execução. Não foram instaladas skills, alteradas permissões do sistema, registradas ferramentas MCP ou executados comandos de instalação da documentação.

## Limitações e veredito

Os seis segmentos são transcrição automática; nomes foram corrigidos somente quando sustentados no visual. A amostragem de dez quadros não cobre cada quadro. O vínculo mídia/URL é fornecido pelo operador (`operator_supplied_requires_review`), sem nova coleta. README e licenças foram consultados, não o código, testes ou dependências completos; documentação atual difere da versão apresentada.

**Veredito:** DeskDive identificado na fonte original como infraestrutura aberta para controle de desktop por agentes, com controles humanos documentados. A execução de formulários, a compatibilidade universal de modelos, latências gerais e segurança das interrupções permanecem sem validação independente. Pronto para revisão; conclusão da fila e publicação cabem ao coordenador.
