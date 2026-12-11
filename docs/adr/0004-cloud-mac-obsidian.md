# ADR-0004 — Separar Cloud, GitHub, Obsidian e worker Mac

- Estado: aceito, registro retrospectivo.
- Registrado em: 11/12/2026.
- Origem: decisões e pedidos documentados na conversa e nas fontes abaixo; não é data presumida de implementação.

## Contexto

A colaboração acumulou ferramentas independentes, análises públicas, agendamentos e diferentes ambientes. A continuidade precisa preservar a diferença entre fatos executados e propostas e respeitar instruções mais recentes.

## Decisão

Publicar notas Markdown; tratar clone/cofre e SQLite Mac como independentes do Cloud. LaunchAgent entregue não implica instalação. Orca recebe pacote de contexto, não integração presumida.

## Consequências

Exige confirmar caminhos e sincronização no Mac; notas sincronizadas não transferem banco ou executam jobs.

## Fontes

- [docs/wiki/Obsidian.md](../../docs/wiki/Obsidian.md)
- [tools/processing-queue/macos/README.md](../../tools/processing-queue/macos/README.md)
