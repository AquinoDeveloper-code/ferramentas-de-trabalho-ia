# ADR-0002 — Fila durável com um único analista ativo

- Estado: aceito, registro retrospectivo.
- Registrado em: 11/12/2026.
- Origem: decisões e pedidos documentados na conversa e nas fontes abaixo; não é data presumida de implementação.

## Contexto

A colaboração acumulou ferramentas independentes, análises públicas, agendamentos e diferentes ambientes. A continuidade precisa preservar a diferença entre fatos executados e propostas e respeitar instruções mais recentes.

## Decisão

Persistir e deduplicar URLs, preservar índices de carrossel e usar reserva/lease SQLite. Gestor organiza, analista separado investiga e coordenador revisa/publica.

## Consequências

Evita concorrência e perda de pedidos; exige recuperação de leases e revisão real, sem corrigir o servidor Codex.

## Fontes

- [tools/processing-queue/manager.py](../../tools/processing-queue/manager.py)
- [docs/processing-queue/EXECUCAO_CONTINUA.md](../../docs/processing-queue/EXECUCAO_CONTINUA.md)
