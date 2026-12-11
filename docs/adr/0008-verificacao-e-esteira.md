# ADR-0008 — Registro de verificações e contratos da esteira

- Estado: aceito; núcleo implementado, orquestração completa proposta.
- Registrado em: 11/12/2026.

## Contexto

O usuário pediu uma ferramenta neste computador para verificar referências e armazenar os dados, além de agentes para construir ferramentas, manter contexto e publicar de forma auditada no repo/GitHub e Obsidian.

## Decisão

Reutilizar URL Research Lab para coleta e criar Verification Store como registro privado separado da fila. Cada execução guarda manifesto de hashes e eventos encadeados. Afirmações são classificadas e ligadas a evidências; revisão explícita antecede exportação pública. Definir seis papéis: gestor, coletor, analista, construtor, revisor e publicador.

## Consequências

A coleta automática não é inspeção visual nem aprovação semântica. A cadeia local detecta inconsistências, mas não substitui assinatura/auditoria externa. Publicação Git e sincronização Obsidian continuam ações separadas com confirmação de SHA; o programa não as executa autonomamente. A implementação local e a indexação de evidências Cloud não confirmam instalação no Mac. Manter um analista ativo por banco e agenda ChatGPT pausada.

## Fontes

- [Ferramenta](../../tools/verification-store/README.md)
- [Contratos dos agentes](../agents/README.md)
- [Política da esteira](../agents/pipeline.json)
