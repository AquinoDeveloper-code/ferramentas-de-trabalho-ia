# ADR-0012 — Contextos e verificações por HTTPS

Estado: implementação local validada; implantação nos provedores e instalação no Mac pendentes.

## Decisão e autorização

O usuário pediu iniciar uma ponte de dados com Cloudflare/Supabase e acionar Codex ou Claude. Dois agentes Codex implementaram backend e coletor Mac; um auditor separado revisou os limites. Evoluir o transporte de consulta da [ADR-0010](0010-chat-terminal-mac.md) para API HTTPS de saída, preservando a CLI anterior como alternativa local.

Usar Worker autenticado, Supabase/Postgres privado e agente Mac com allowlist explícita, nenhum arquivo por padrão. Operador consulta/enfileira; dispositivo envia contexto e responde mediante lease. SQL impede duas reservas do mesmo dispositivo e respostas de token vencido. Identificadores idempotentes e outbox local preservam retentativas. Contexto antigo não fica novo por ter sido reenviado.

## Limites

Não existe shell remoto, escrita no cofre ou ativação da fila de análises. `facts` funciona sem IA. `ask` exige opção local e pode permitir ao Codex leitura além da allowlist de upload; manter desativado quando a intenção é expor apenas arquivos selecionados. Sessões da ponte não equivalem às fixadas no aplicativo.

Estado privado fica fora do repo/cofre e vinculado ao endpoint/dispositivo. Recibo HTTP precisa corresponder ao ID/hash antes de confirmar entrega. Payloads permanentes rejeitados ficam em quarentena. Interrupção durante execução de modelo pode ser ambígua; não prometer exatamente uma execução nem repetir automaticamente o modelo sem confirmação.

## Evidência e entrega

32testes novos passaram, além de testes integrados HTTPS com TLS verificado e storage falso explicitamente delimitado, e PostgreSQL16real temporário para migração, grants, RPCs `service_role`, concorrência e CAS. Revisor encontrou e acompanhou correções de recibo, quarentena, vínculo de destino e recuperação de requestID. Esses testes não são implantação em Cloudflare/Supabase nem instalação no Mac.

Nenhuma conta/projeto/credencial de produção foi provisionada nesta etapa. Conexões e destino precisam ser configurados para ativar. Publicar código/documentação sanitizados no GitHub não comprova chegada ao Obsidian ou Hub. Custos, volume e retenção devem ser definidos na implantação, sem expurgo automático presumido.

Referências: [ferramenta](../../tools/context-data-bridge/README.md), [protocolo](../../tools/context-data-bridge/PROTOCOL.md), [migração](../../tools/context-data-bridge/cloud/supabase/001_context_bridge.sql).
