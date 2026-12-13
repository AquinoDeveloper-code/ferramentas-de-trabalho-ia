# Item 30 — NectarLink: Android e computador

Fonte analisada: https://www.instagram.com/reel/Dgsw23lOlG4/ , perfil @radaropensource. Análise documental concluída para revisão em 11/12/2026; aplicação não instalada nem testada. O vídeo público completo foi recuperado pelo embed, com 32,85 segundos, imagem 720×1280 e áudio AAC. A transcrição automática identificou português e foi confrontada com os textos dos frames. Evidências privadas: `video.mp4`, `contact.jpg`, `transcricao.txt`, `transcricao.json` e `embed.html`.

## O que foi observado

A narração começa com o problema de enviar links e fotos para si mesmo para transferi-los ao PC. Entre 6 e 21 segundos apresenta NectarLink como integração local Android–Windows, sem conta, com criptografia de ponta a ponta, sincronização de área de transferência, arquivos e notificações. Entre 21 e 28 segundos menciona responder conversas e abrir aplicativos do telefone em janelas individuais. O encerramento pede comentar “Conectar” para receber o endereço por mensagem. Nenhum comentário ou contato foi enviado.

Visualmente, o reel percorre a página de apresentação e documentação do projeto, com título NectarLink, interface ilustrativa, tabela de downloads e cartões de recursos. Um cartão também anuncia câmera do celular como webcam e chamadas. Trata-se de apresentação promocional apoiada em página e capturas: não observei um ensaio contínuo de transferência, pareamento ou medição de desempenho. O número de estrelas exibido é um retrato da gravação, não avaliação de qualidade.

## Conferência técnica e limites das alegações

O repositório oficial identificável é [thtbee/nectarlink](https://github.com/thtbee/nectarlink). Foram lidos README, guia inicial e modelo de segurança públicos; cópias estão nesta pasta. A documentação descreve núcleo Rust, desktop Qt Quick e Android Kotlin/Compose, transporte QUIC com TLS 1.3 e chaves trocadas no pareamento. Isso fundamenta a descrição arquitetural, mas não constitui auditoria independente de implementação ou criptografia.

A frase “sem usar servidores na nuvem” precisa de escopo: o próprio README declara consultas de atualização ao GitHub, contagem diária anônima desativável, relatórios opcionais e retransmissão cifrada quando “Connect over mobile data” é habilitado. O transporte local direto é o padrão documentado. O reconhecimento de voz do telefone também pode usar o provedor. A documentação atual inclui Linux e macOS em preview, além de Windows; não se deve presumir paridade entre plataformas. Android 8 atende à base, mas janelas de aplicativos e depuração sem fio exigem Android 11+. Webcam no Mac ainda consta como indisponível.

## Passo a passo fundamentado para um piloto

1. Conferir sistema e arquitetura: Windows 10 2004+ ou 11, Android 8+; escolher Android 11+ se o objetivo forem janelas de aplicativos. Obter os pacotes pela seção Releases oficial e conferir os hashes fornecidos.
2. Instalar nos dois aparelhos de teste e mantê-los na mesma rede local. O guia também admite USB com ADB no computador, mas isso acrescenta preparação.
3. Abrir o assistente no computador e escanear o QR pelo NectarLink no Android, ou selecionar o dispositivo próximo e comparar o código de seis dígitos nas duas telas.
4. Ativar apenas as funções necessárias por dispositivo. Começar com um arquivo sem dados pessoais e um texto identificável; verificar recepção e conteúdo nos dois sentidos.
5. Para notificações e respostas, conceder as permissões específicas. Para janelas de aplicativos, configurar o modo Elevated/depuração sem fio conforme o guia e repetir o teste com um aplicativo simples.

## Proposta própria e execuções não feitas

Proponho medir dez transferências do mesmo arquivo, reconexão após cortar o Wi-Fi e revogação do pareamento, registrando versão, tempo e falhas. Isso permitiria decidir se substitui o envio de arquivos para si mesmo. Não foram executados instalação, pareamento, comandos do autor, testes de rede, webcam, chamadas ou validação de privacidade. A conclusão cobre o conteúdo público e sua documentação, não eficácia comprovada no equipamento do usuário.
