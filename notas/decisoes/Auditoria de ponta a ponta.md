---
tipo: decisao
data: 2026-12-11
tags: [decisao]
---
# Auditoria de ponta a ponta

- **Contexto:** Lucas perguntou se o que era feito nas conversas chegava ao hub da Consultoria. Não chegava: ia só para este cofre.
- **Decisão:** Toda conversa deixa um registro em Markdown na pasta de auditoria da Consultoria (`~/Documents/Lucas/Consultoria/auditoria`), atualiza este cofre com commit local e, se criar algo que é ou pode virar ferramenta, sobe a versão genérica para o GitHub de ferramentas. O agente `auditor-pagguro` confere cada registro.
- **Por quê:** Pedido de Lucas em 11/12/2026: "tudo que for definido e conversado aqui deve se tornar arquivos .md como um sistema de auditoria de ponta a ponta".
- **Consequências:** A auditoria fica fora deste cofre porque guarda o rastro da empresa inteira; este cofre recebe as notas do que foi produzido. O GitHub de ferramentas é público, então continua valendo que só sobem ferramentas genéricas, sem nada da Pagguro. Na Consultoria é o ADR-0021.
- **Relacionado:** [[Leads só na planilha do usuário]] · [[Segredos e runtime fora do Git]] · [[Central]]

Índice: [[Decisões e arquitetura]]
