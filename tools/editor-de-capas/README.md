# Editor de capas

[Wiki inicial](../../README.md) · [MacBook](../../docs/wiki/MacBook.md)

Editor local em HTML e Canvas. Abra `index.html` no Safari ou Chrome após extrair os arquivos.

## Fluxo

1. Carregue uma foto JPEG, PNG ou WebP. Converta HEIC antes, se necessário.
2. Escreva o título, uma linha por bloco.
3. Escolha 9:16, 4:5 ou 1:1 e ajuste cores, tamanho e posição.
4. Para colocar a pessoa na frente do texto, forneça um PNG/WebP com transparência da mesma foto.
5. Ajuste o recorte e clique em **Baixar capa PNG**.
6. Salve as configurações em JSON para reutilizar o layout.

## Camadas e limites

O editor desenha fundo/foto, título, recorte transparente e rodapé. O JSON guarda configurações, **não as fotos**. Reabra as imagens ao retomar o trabalho. Não há geração de imagens, edição de rostos, remoção automática de fundo ou exportação de vídeo.

O processamento é local e não exige API. A versão pública não inclui os retratos pessoais usados na conversa. Use imagens suas ou autorizadas.

## Código e verificação

`index.html` contém os controles; `app.js` desenha e exporta. Sem dependências de instalação. Sintaxe verificada; exportação e importação da interface ainda precisam de teste interativo completo no Safari/Chrome.
