---
tipo: decisao
data: 2026-12-04
tags: [decisao]
---
# Render com o Chrome instalado

- **Contexto:** O navegador headless baixado pelo Remotion fecha com `Target closed` neste Mac.
- **Decisão:** Renderizar com `--chrome-mode=chrome-for-testing --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.
- **Consequências:** O comando padrão do `package.json` continua falhando aqui sem esses argumentos. A causa da falha não foi encontrada.
- **Relacionado:** [[Motion Remotion]] · [[Estúdio]]

Índice: [[Decisões e arquitetura]]
