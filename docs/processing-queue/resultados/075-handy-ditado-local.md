# Item75 — Handy: ditado local com atalho e inserção de texto

Fonte: https://www.instagram.com/reel/Dg41-AcTcbC/ — @radaropensource. O vídeo identifica o projeto **cjpais/Handy**, confirmado pela leitura do repositório público https://github.com/cjpais/Handy. Escopo: examinar a mídia real e conferir documentação/licença; sem instalar o aplicativo, gravar microfone ou configurar o Mac.

## Evidências e cobertura

A mídia recuperada tem aproximadamente **27,82s**, vídeo **720×1280 a30fps** e áudio. A página entrega streams separados: ambos foram recuperados integralmente e reunidos para análise. Nove quadros distribuídos ao longo do trecho foram inspecionados em uma prancha de contato, com detalhes adicionais aproximadamente em6s e20s.

A fala foi transcrita localmente por Whisper Small com detecção automática de idioma, que identificou português. A transcrição é automática e não equivale a escuta humana ou garantia de cada palavra. Não é publicada integralmente; a síntese abaixo relaciona os segmentos aos elementos visuais.

- **0–5s:** título sobre ditar sem nuvem e apresentação do repositório. A narração anuncia entrada de texto por voz em aplicativos sem enviar áudio à nuvem.
- **5–11s:** permanece visível a página do Handy; o autor o descreve como aplicativo leve que transforma fala em texto no próprio computador.
- **11–20s:** explicação de segurar um atalho, falar e soltar para inserir o texto onde o cursor estiver. Há um cartão com funcionalidades, incluindo transcrição e inserção por atalho.
- **20–24s:** a narração cita modelos como Whisper e operação sem depender da internet; a imagem continua mostrando o README.
- **24–27s:** chamada para pedir o link por comentário/DM. Essa chamada não foi acionada.

O Reel mostra principalmente o README e cartões de divulgação. **Não há demonstração rastreável de gravação de voz, execução do modelo e inserção em um aplicativo de destino.** As funcionalidades são anunciadas, e sua documentação foi conferida separadamente; o vídeo não é um teste de desempenho ou privacidade.

## Projeto e arquitetura documental

O README público apresenta o Handy como aplicativo de transcrição multiplataforma, com foco em operação local, atalho configurável e inserção em campos de texto. O fluxo documentado é pressionar o atalho para gravar, falar, liberar para processar e receber a transcrição no aplicativo em uso. Também existem modos de alternância de gravação, além de segurar/soltar.

A documentação consultada descreve filtragem de silêncio com Silero VAD e escolha entre modelos Whisper e ParakeetV3. Aceleração por GPU é apresentada como disponível em contextos compatíveis, sem que isso confirme suporte ou velocidade no Mac do usuário. Whisper e Parakeet são alternativas de reconhecimento de fala; essa documentação não requer que o ditado passe pelo Ollama.

Os manifestos públicos consultados declaram **Rust/Tauri2** no backend e **React/Vite/TypeScript** na interface. README, LICENSE, package.json e src-tauri/Cargo.toml foram lidos; não houve compilação ou auditoria de todo o código. Os manifestos desse retrato declaram versão0.10.3, o que não prova qual release está instalada nem qual versão aparece no Reel.

A licença do repositório consultado é **MIT**, com copyright de2025 de CJ Pais. Ela permite usos definidos no próprio texto, com preservação de avisos. A licença do aplicativo não deve ser tratada como licença universal para pesos, bibliotecas ou outros materiais associados; a análise não auditou individualmente todas as dependências e modelos.

## O que “sem nuvem” permite concluir

A arquitetura anunciada permite que o reconhecimento de fala seja realizado no computador. Isso é diferente de afirmar que toda operação do aplicativo nunca estabelece conexões. O README prevê download/instalação de modelos e atualização/distribuição do software; esses preparativos não equivalem a enviar o áudio do ditado a um serviço de transcrição.

Também há documentação de pós-processamento por LLM e de hooks de transcrição executáveis. Portanto, a privacidade de um fluxo completo depende das opções ativadas e de qualquer serviço/hook escolhido. Esta análise não inspecionou a configuração concreta de provedores, tráfego de rede ou retenção local. Não se deve habilitar integrações adicionais e continuar atribuindo automaticamente a elas a garantia de um fluxo exclusivamente local.

O texto pode passar por área de transferência e pelo aplicativo que o recebe. Mesmo que o reconhecimento seja local, colar uma transcrição em um editor ou serviço sincronizado pode enviá-la para outro destino. Histórico, logs e permissões também exigem verificação no computador real. Não foi feita uma auditoria de dados sensíveis ou de conformidade.

## Preparação e verificação propostas para o Mac

O README indica distribuição por releases e documenta instalação macOS por Homebrew cask, além de permissões de microfone e acessibilidade. **Esses são caminhos documentados, não ações executadas nesta rodada.** Antes de instalar, é necessário conferir sistema/arquitetura e uma release compatível, manter o app obtido por origem oficial e selecionar um modelo adequado à memória e ao idioma.

Um piloto deve começar num editor local, com texto de teste não sensível. Verificar atalho, início/fim de captura, variante de português e o campo de destino antes de trabalhar em documentos reais. Registrar o áudio de teste permitido, transcrição esperada, transcrição obtida e tempo total para tornar a comparação auditável.

Em seguida, testar números, nomes próprios, pontuação e vocabulário do trabalho. Avaliar taxa de erros e tempo de revisão, em vez de assumir precisão por uma narração promocional. Comparar modelos no mesmo conjunto de frases; um modelo maior pode consumir mais RAM ou demorar mais. Desativar rede depois de concluir os downloads ajuda a testar a operação offline, mas não substitui auditoria de tráfego e configuração.

Por fim, conferir inserção em cada aplicativo desejado. O README reconhece problemas de colagem/clipboard em determinadas condições e descreve opções experimentais como Reliable Paste em alguns sistemas. “Qualquer aplicativo” é uma simplificação promocional: foco da janela, permissões e forma de receber o texto podem exigir ajustes, e o resultado deve ser testado no destino real.

## Relação com a esteira de vídeos

Handy pode ser útil para redigir notas e orientar agentes por voz durante o trabalho no Mac. O núcleo descrito é **ditado ao vivo para campos de texto**. O Reel não demonstra download de vídeos, transcrição em lote de arquivos, análise visual de frames ou uma fila auditada de publicações.

Na ferramenta de vídeos desta colaboração, FFmpeg, ASR de arquivo, análise visual e estados da fila continuam sendo responsabilidades distintas. Instalar Handy não comprova que os pendentes tenham sido analisados nem que relatórios tenham chegado ao Obsidian/GitHub. A integração exigiria um contrato próprio e recibos reais, sem executar automaticamente texto ditado como comando.

## Conclusão e limites

Foi possível identificar o projeto por mídia real, examinar fala e quadros e confirmar a existência do código/documentação e da licençaMIT. A conclusão do item é uma **análise pública do que o Reel apresenta e do que o README documenta**, não validação de instalação, precisão, latência, operação offline ou fluxo de rede no Mac do usuário.

Nenhum produto foi instalado ou executado nesta análise. Nenhuma mensagem foi enviada ao perfil. Mídia, transcrição automática, HTML e hashes permanecem privados; somente este relatório próprio é destinado ao repositório. Obsidian/Mac e Hub dependem de recibos de entrega separados.

Referências documentais: [README](https://github.com/cjpais/Handy/blob/main/README.md), [LICENSE](https://github.com/cjpais/Handy/blob/main/LICENSE), [package.json](https://github.com/cjpais/Handy/blob/main/package.json), [Cargo.toml](https://github.com/cjpais/Handy/blob/main/src-tauri/Cargo.toml). Os arquivos consultados foram preservados com hashes no armazenamento privado.
