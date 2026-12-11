---
tipo: ferramenta
pasta: tools/instagram-pagguro
tags: [ferramenta, area/ferramentas]
---
# Instagram Pagguro

> Skill do Claude que confere a agenda de posts do @paggurotech, publica pela API oficial da Meta e coleta os Insights. Índice em [[Ferramentas]].

- **Agenda:** `agenda.json` traz as 18 peças das dicas de marketing de dezembro de 2026, com data, arquivos, legenda e figurinha.
- **Publicação:** `scripts/ig.py publicar` só funciona depois da configuração única descrita na skill (app da Meta, token em variável de ambiente e mídia em URL pública). Stories com figurinha continuam manuais.
- **Insights:** dá para coletar pelo navegador, sem token, ou pela API com `scripts/ig.py insights`.
- **Segredos:** o token fica em `.env`, fora do git. O `estado.json` criado ao publicar também não é versionado.

Para instalar no Claude, copie a pasta `tools/instagram-pagguro` para `~/.claude/skills/instagram-pagguro`.

## Skill original

![[tools/instagram-pagguro/SKILL]]
