# Item79 — PixelPerch: ilha de controles e dock para Windows11

Fonte: https://www.instagram.com/reel/Dg6Hne0Ijbk/ — @radaropensource. Projeto correspondente às imagens: https://github.com/Rover1218/PixelPerch . O nome, descrição, link de download e README coincidem com a página exibida no Reel; não foi usado um repositório homônimo de instalador como origem.

## Mídia e conteúdo observado

A mídia real tem aproximadamente **24,85s**, resolução **720×1280**, vídeo a30fps e áudio. Whisper Small identificou português automaticamente. Foram inspecionados oito quadros distribuídos no trecho, mais detalhes em6s e18s; a transcrição automática foi usada como apoio, não como garantia literal.

**0–3s:** título “Dynamic Island no Windows”. **3–11s:** a fala descreve uma pílula no topo da tela com música, notas e histórico de cópia. **11–14s:** anuncia substituir a barra de tarefas por dock transparente. **14–18s:** afirma implementação Rust, cerca de2MB e baixo uso de memória. **18–24s:** sugere personalização e pede comentário para o link, sem que essa interação tenha sido realizada.

O vídeo exibe essencialmente o README e cartões de divulgação. Uma imagem de desktop mostra um painel de música sobre fundo roxo e um dock na parte inferior. Os cartões também citam conversão de arquivos e letras sincronizadas. Não aparece teste operacional rastreável de colagem, reprodução de música, conversão, consumo de recursos ou substituição da barra no sistema.

## Documentação e requisitos

README, LICENSE e Cargo.toml públicos foram consultados com HTTP200. O projeto se apresenta como aplicativo **Windows11**, escrito em Rust. O manifesto consultado declara versão1.3.0 e depende das APIs Windows para interface, composição, mídia, clipboard e outras integrações. Isso não confirma portabilidade para macOS: o produto do Reel não é um componente instalável diretamente no Mac desta colaboração.

A documentação descreve uma pílula que expande ao apontar o cursor, reunindo música, busca, clipboard, notas, lembretes e configurações rápidas. O dock é opcional e apresenta aplicativos fixados/em execução, prévias e manipulação de arquivos. São funcionalidades documentadas, não exercitadas nesta análise.

O README também apresenta prévia e conversão de certos tipos de arquivo. “Converte fotos, áudios, vídeos e documentos” é uma síntese ampla; compatibilidade depende de formato, recurso e versão. Não foram convertidos arquivos ou comparados resultados. A presença de APIs de mídia no manifesto não comprova fidelidade ou suporte universal.

## Tamanho, memória e preço são coisas diferentes

O Reel menciona2MB. O README atual fala em download de aproximadamente **3MB** e consumo usual declarado de **15–40MB de memória**, além de pouco tempo de processador. Tamanho do arquivo baixado não é RAM consumida. As duas referências parecem refletir retratos diferentes; não se transfere o número do Reel para toda versão atual.

Não houve benchmark. RAM, atividade em segundo plano, quantidade de itens de clipboard, metadados de música, escalas de tela e prévias podem mudar o consumo. Um piloto precisaria medir o processo ocioso e em uso, com registros do sistema e versão, sem se apoiar apenas na linguagem “quase não gasta memória”.

O README atual informa gratuidade do download no GitHub e mudança da edição Microsoft Store para preço único de1,99USD. Isso qualifica o rótulo “grátis” do Reel e pode mudar depois. Não foi feita compra nem consulta autenticada à loja; o preço é documental, não cotação garantida.

## Licença e privacidade

A licença consultada é **MIT**, com aviso de copyright de2026 de Rover1218. Redistribuição/adaptação deve respeitar os avisos e considerar componentes associados; não houve auditoria de cada dependência ou de um binário distribuído.

O README afirma não exigir conta, não rastrear e manter dados numa pasta local. São declarações do projeto, sem verificação de tráfego ou código completo nesta análise. Clipboard e notas podem conter conteúdo sensível mesmo quando ficam locais. Prévia de documentos, atualização do aplicativo e serviços opcionais precisam ser conferidos na instalação real antes de assumir isolamento total.

## Piloto proposto e aplicação

Em um Windows11 de teste, o piloto começaria pela distribuição oficial, registrando release e origem, sem substituir imediatamente a barra principal. Avaliar dock e pílula separadamente; conferir teclado, foco, múltiplos monitores, tela cheia e retorno ao comportamento original. Para clipboard, usar dados de teste e verificar retenção/limpeza. Para conversão, preservar o original e comparar o arquivo produzido.

Essas etapas não foram executadas. No contexto do Mac, o valor imediato é uma referência de interface compacta e acesso rápido, não uma ferramenta já provisionada. O projeto não faz análise de vídeos da fila, não instala modelos Ollama e não comprova sincronização Obsidian/GitHub.

## Conclusão

O item foi analisado com mídia real, ASR, quadros e documentação específica. Permanecem não verificados instalação, desempenho, privacidade do binário e conversões. Nenhum executável foi instalado, nenhuma conta foi criada e nenhum comentário/DM foi enviado. Evidências e transcrição integral ficam privadas; somente este relatório próprio segue ao repo.

Fontes: [README](https://github.com/Rover1218/PixelPerch/blob/main/README.md), [LICENSE](https://github.com/Rover1218/PixelPerch/blob/main/LICENSE), [Cargo.toml](https://github.com/Rover1218/PixelPerch/blob/main/Cargo.toml). Retratos preservados com hashes; documentação `main` e preços podem mudar.
