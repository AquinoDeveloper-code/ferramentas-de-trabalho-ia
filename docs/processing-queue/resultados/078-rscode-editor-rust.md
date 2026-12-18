# Item78 — RSCode/VSRustium: editor Rust e alegações de desempenho

Fonte: https://www.instagram.com/reel/Dg5y7OShuYZ/ — @radaropensource. O cartão usa **VSRustium**, enquanto a própria página exibida traz **RSCode — Visual Studio Code, rebuilt in Rust**. A busca pública localizou https://github.com/rokartur/rscode, cuja descrição e README correspondem à proposta vista. A análise distingue o retrato do vídeo da documentação atual; não presume que toda função atual já existisse no trecho gravado.

## Mídia real e sequência

Vídeo recuperado com aproximadamente **27,59s**, **720×1280 a30fps** e áudio. A fala foi transcrita localmente com Whisper Small, com idioma português detectado automaticamente. Foram inspecionados nove quadros distribuídos a aproximadamente três segundos, mais detalhes em5s e17s.

Entre0–5s, o autor anuncia um “VS Code refeito em Rust” consumindo um quinto da memória. Entre5–10s, atribui maior velocidade à reescrita. Entre10–16s, fala de visual, atalhos e extensões compatíveis. Entre16–20s, menciona abrir cerca de20mil arquivos com200MB de RAM. O final sugere testar em computador com editor pesado e pede comentário para o link; não houve comentário/DM.

O material mostra página do repositório, imagem de um editor e tabela de benchmark. **Não há execução independente, monitor de processos ou sequência cronometrada de benchmark reproduzida no vídeo.** A inspeção confirma que esses números são anunciados, não que tenham sido obtidos neste ambiente.

## Projeto e documentação

O README atual do RSCode descreve workbench, editor e serviços implementados em Rust com **GPUI**, mantendo extensões no extension host do VS Code sobre **Bun**. Isso qualifica a frase “inteiro em Rust”: a arquitetura documentada conserva um runtime separado para extensões. A galeria padrão anunciada é OpenVSX, com outras galerias adicionáveis; não se deve presumir disponibilidade irrestrita de qualquer extensão comercial.

O vídeo mostra referência ao VS Code1.150.0 e afirma builds macOS/Linux com Windows em progresso. O README atual consultado refere-se a1.151.0 e apresenta opções para Windows também. Portanto, há evolução documental: não se atribuem automaticamente essas capacidades novas à versão do Reel.

O README mantém um ledger de cobertura e lista lacunas em componentes como webviews, editor, controle de versão, arquivos, atalhos e API de extensões. “Mesmos atalhos/extensões sem reaprender nada” é uma simplificação promocional. A documentação busca compatibilidade e apresenta testes próprios, mas reconhece áreas não equivalentes ou intencionalmente ausentes. Nenhum conjunto de extensões foi instalado/testado aqui.

README, licença em `LICENSE.txt`, `NOTICE.txt` e `native/Cargo.toml` responderam HTTP200. Tentativas iniciais dos nomes `LICENSE` e `Cargo.toml` na raiz retornaram404; os caminhos corretos vieram do README. Não se concluiu ausência de licença ou de projeto Rust por esses404.

## Benchmark: como interpretar os números

A tabela exibida no Reel compara RSCode, VS Code e Zed ao abrir uma árvore de código com cerca de21mil arquivos, com cache aquecido e mediana de cinco execuções segundo o texto visível. Em um quadro, o pico de memória aparece próximo de199MiB para RSCode e1153MiB para VS Code, com métricas de janela aberta e CPU estabilizada. Esses números são do autor/projeto, não medições nossas.

“Um quinto da memória” não deve virar garantia para todo projeto. Versão, sistema operacional, máquina, extensões, linguagens, servidores LSP, cache e critério de somar processos mudam o resultado. Abrir uma pasta tampouco representa depurar, compilar, executar terminal e indexar toda a base. O README atual remete benchmarks a release notes; o retrato de uma versão não garante desempenho de outra.

Um teste útil no Mac do usuário usaria a mesma pasta e versões registradas, extensões equivalentes, cenários frios/quentes e soma dos processos auxiliares. Além de tempo de abertura, medir consumo sustentado e correção das funções essenciais. Esse protocolo é proposto, não executado.

## Licença e adoção

A licença consultada é **Apache-2.0** para o port; o README e NOTICE mantêm a atribuição do código derivado de VS Code e os avisosMIT de origem, além de avisos de terceiros. Isso não licencia automaticamente marcas, serviços de galeria ou todas as extensões. O projeto declara não ser afiliado à Microsoft.

A documentação atual de build menciona Rust, ferramentas auxiliares e runtimes específicos; não se recomenda tratá-lo como substituição de editor sem conferir os requisitos da versão escolhida. Para adoção, preservar o editor atual e testar uma cópia do workspace, importação de configurações, atalhos, Git, terminal, debug e extensões indispensáveis. Confirmar distribuição oficial e assinatura quando aplicável.

Nesta colaboração, o benefício potencial é reduzir custo de memória em edição, mas RSCode não processa automaticamente a fila de vídeos, não instala Ollama e não entrega documentos ao Obsidian por si. Qualquer integração continua precisando de testes e recibos próprios.

## Conclusão e limites

Mídia real, ASR, quadros e documentação específica permitiram analisar a proposta e suas limitações. Não houve instalação, compilação, teste de extensões, benchmark ou modificação no Mac. A conclusão é sobre o conteúdo público e a arquitetura documentada; não confirma economia de memória nem compatibilidade universal.

Mídia/transcrição integral e arquivos de evidência ficam privados. Somente este relatório próprio é destinado ao repo. Fontes: [README](https://github.com/rokartur/rscode/blob/main/README.md), [LICENSE.txt](https://github.com/rokartur/rscode/blob/main/LICENSE.txt), [NOTICE.txt](https://github.com/rokartur/rscode/blob/main/NOTICE.txt), [Cargo](https://github.com/rokartur/rscode/blob/main/native/Cargo.toml). Retratos consultados preservados com hashes; `main` é mutável.
