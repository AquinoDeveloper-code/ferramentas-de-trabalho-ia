# WhatsApp em lote

Serviço local que envia pelo WhatsApp uma lista de mensagens **aprovada por uma pessoa**: uma por vez, com intervalo aleatório entre os envios e limite por dia. Usa a lib [`whatsapp-web.js`](https://github.com/pedroslopez/whatsapp-web.js), que conecta o número como mais um aparelho (QR Code).

Não serve para mensagem fria: mande só para quem já falou com você e aceitou o contato. A lib não é oficial; envio em massa ou denúncias podem fazer o WhatsApp bloquear o número.

## Rodar

```bash
PUPPETEER_SKIP_DOWNLOAD=1 npm install
npm start
```

Usa o Google Chrome instalado (`CHROME_PATH` para outro caminho). Escuta só em `127.0.0.1:8781`. Quem expõe para fora, com senha, é o painel que chama a API.

## API

| Rota | O que faz |
|---|---|
| `GET /estado` | conexão (com o QR Code quando falta conectar), lote em andamento, limites e histórico |
| `POST /lote` | `{"itens":[{"nome","telefone","mensagem","ref"}]}`: valida tudo antes e só então enfileira; `ref` (opcional) volta no histórico para quem pediu achar o resultado |
| `POST /parar` | para o lote; o que não saiu fica "cancelado" |
| `POST /limpar` | apaga o histórico |
| `GET  /respostas         o que cada contato respondeu depois do envio (só leitura, não marca como lida)
POST /reconectar` | reinicia a conexão e gera um QR Code novo |

Telefone sem DDI vira +55. Número sem WhatsApp é pulado ("sem whatsapp").

## Limites (variáveis de ambiente)

| Variável | Padrão |
|---|---|
| `WHATSAPP_MAX_LOTE` | 20 mensagens por lote |
| `WHATSAPP_MAX_DIA` | 30 enviadas por dia |
| `WHATSAPP_INTERVALO_MIN` / `_MAX` | 120 a 300 segundos entre envios |
| `WHATSAPP_LOTE_PORTA` | 8781 |

A sessão fica em `.wwebjs_auth/` e o histórico em `dados/`: os dois ficam fora do Git.
