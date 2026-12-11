# ADR-0005 — Publicação sanitizada e credenciais fora do repositório

- Estado: aceito, registro retrospectivo.
- Registrado em: 11/12/2026.
- Origem: decisões e pedidos documentados na conversa e nas fontes abaixo; não é data presumida de implementação.

## Contexto

A colaboração acumulou ferramentas independentes, análises públicas, agendamentos e diferentes ambientes. A continuidade precisa preservar a diferença entre fatos executados e propostas e respeitar instruções mais recentes.

## Decisão

Publicar código e textos próprios, snapshots sanitizados e fontes. Excluir SQLite, handoffs, tokens, mídias externas, capturas pessoais e transcrições integrais.

## Consequências

Evidências ficam privadas; ZIPs e links públicos não devem expor dados locais ou segredos.

## Fontes

- [SECURITY.md](../../SECURITY.md)
- [NOTICE.md](../../NOTICE.md)
- [scripts/package.py](../../scripts/package.py)
