# Item 32 — iDroid: alegação de executar iOS no Android

Fonte: https://www.instagram.com/reel/Dgxv8SdIOPT/ , @radaropensource. Análise documental concluída para revisão em 11/12/2026. Foi recuperado o reel completo de 26,15 segundos, com áudio e imagem; `video.mp4`, `contact.jpg`, `transcricao.txt` e `transcricao.json` preservam evidências privadas. A fala é portuguesa. A transcrição automática contém reconhecimento duvidoso na abertura e no convite final; o texto visual confirma o nome iDroid.

## O que o vídeo permite observar

A narração afirma que o iOS oficial inicia num aplicativo Android comum, sem root ou emulador, executa diretamente no processador e chega à tela inicial com toque e som. Também diz que o aplicativo baixa o sistema dos servidores Apple. Os cartões acrescentam instalação de arquivos `.ipa`, execução local e “sem GPU”. O encerramento pede comentar “IDROID” para obter link por direct; não houve interação.

A imagem percorre a documentação de `tiann/iDroid`, com descrição do mecanismo e cartões promocionais. Não observei no reel uma sequência de instalação, boot, interação com a tela inicial ou reprodução sonora originada num aparelho identificável. Assim, o conteúdo demonstra que essas alegações são apresentadas, não comprova seu funcionamento. Não se conclui compatibilidade com qualquer Android, nem substituição de um iPhone, a partir desse material.

## Origem técnica e ressalvas verificáveis

A fonte identificada é [tiann/iDroid](https://github.com/tiann/iDroid), independente de Apple e Google, sob GPL-3.0-ou-posterior. Foram lidos README, `KNOWN-ISSUES.md`, arquitetura e, estaticamente, `kernel/trap.cpp`. Este arquivo contém despacho para chamadas BSD e Mach, coerente com a arquitetura descrita, mas sua existência não comprova que todo o sistema funcione.

O projeto declara executar código arm64 em processos Linux, com `ikernel` respondendo às interfaces de XNU, em vez de emular instruções de CPU. Portanto “sem emulação” é uma simplificação: continuam necessárias camadas de compatibilidade de chamadas, serviços e hardware. A arquitetura também descreve preparação do firmware, reescrita de acessos ao ponteiro de thread, `codePatches` no cache e ajustes de configuração. “Firmware original baixado da Apple” não deve ser confundido com ambiente integralmente inalterado.

A documentação atual anuncia GPU via tradução Metal–Vulkan em modelos suportados e fallback por CPU; isso contextualiza o cartão “sem GPU”. Exige arm64 com LSE, aproximadamente 8 GB de RAM, 50 GB livres e kernel Linux compatível. A lista conhecida registra falhas de rede, conflitos de gestos e diferenças entre correções de `main` e releases. Instalação `.ipa` é declarada para builds não criptografadas: downloads da App Store criptografados não funcionam segundo o próprio README. A demo externa vinculada pelo autor não foi tomada como validação independente.

## Caminho documentado para uma avaliação futura

1. Registrar modelo, CPU, kernel, memória e espaço do aparelho de teste. Confrontar esses dados com a release escolhida e `KNOWN-ISSUES`, preservando a distinção entre código ainda não lançado e pacote disponível.
2. Obter o APK na página oficial de releases. O assistente documentado verifica requisitos e pede ajuste do limite de processos filhos e execução em segundo plano; ausência de root não significa ausência de configuração do Android.
3. Seguir a obtenção de firmware pelo próprio assistente, considerando o download declarado de cerca de 11 GB e as condições de licença Apple mencionadas pelo projeto. A preparação acontece antes do boot.
4. Avaliar primeiro boot, navegação, toque, áudio e retorno ao Android separadamente. Testar uma `.ipa` própria não criptografada somente depois, sem presumir acesso à App Store ou serviços Apple.

## Proposta própria e o que não foi executado

Proponho uma matriz por aparelho e versão, registrando resultado de cada etapa, consumo de RAM e temperatura, falhas e tempo até a tela inicial. Uma gravação contínua do aparelho permitiria confrontar os resultados com a promessa. Não baixei firmware/APK, instalei, compilei, executei o código ou testei iOS/compatibilidade. A conclusão é documental; a alegação de execução real permanece não validada nesta análise.
