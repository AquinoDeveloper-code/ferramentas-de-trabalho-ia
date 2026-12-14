---
tipo: ferramenta
criado: 2026-12-14
---
# WhatsApp em lote

Serviço em `tools/whatsapp-lote` que envia, pelo número da Pagguro, lotes de mensagens aprovados por Lucas na aba **WhatsApp** da [[Central]]. Decisão: ADR-0023 (Consultoria/decisoes), que atualiza o ADR-0012.

- Só para quem já respondeu no Instagram; a Central pede a confirmação antes de aprovar.
- Até 20 por lote, 30 por dia, 2 a 5 minutos entre envios.
- Liga com `npm start` em `tools/whatsapp-lote` (porta 8781, só local). Na primeira vez, escanear o QR Code que aparece na aba WhatsApp com o celular da Pagguro.
- Lib: `whatsapp-web.js` (não oficial; risco de bloqueio do número).
- Também recebe lotes do Hub (`pagguro-hub.firebaseapp.com`, tela WhatsApp), pela ponte `pagguro-hub/scripts/ponte-whatsapp.mjs` que roda no Mac.
