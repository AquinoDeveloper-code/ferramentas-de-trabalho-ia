# ADR-0009 — Diário contínuo e recibos independentes de entrega

- Estado: aceito para registro, publicação autorizada e preparo de entrega; Mac/Hub sem confirmação operacional.
- Registrado em: 11/12/2026.
- Atualiza ADR-0004, ADR-0007 e ADR-0008 quanto a destino e política de auditoria, sem apagar seu histórico.

## Contexto e decisão

O usuário identificou o Pagguro Hub e determinou que definições/conversas relevantes virem Markdown, com auditoria por agentes, publicação das ferramentas e organização na pasta de auditoria do Mac. Adotar sínteses sanitizadas por interação e registros de decisões, validações, falhas e destinos. O caminho portável é `~/Documents/Lucas/Consultoria/auditoria`; o absoluto recebido fica na configuração privada.

GitHub, Hub e Obsidian têm recibos separados. O código público do Hub confirma áreas de acervo/decisões e autenticação Firebase, mas não confirma uma sessão nem importação de dados. A entrega ao Hub exige integração autenticada e contrato adequado; não se deve tratar contexto como lead por padrão.

## Implementação e limites

`audit_journal.py` gera entradas Markdown e manifesto de hashes. `sync_auditoria_mac.py` preserva versões divergentes e confere cópia/hash no Mac, com recibo privado; nenhum acesso remoto ou job instalado é inferido. Auditor separado examinou o estado anterior; sua revisão pontual e a correção dos achados são documentadas.

O diário não intercepta mensagens não entregues pela plataforma nem garante captura integral sem o agente registrar os eventos. Hashes não garantem autoria ou revisão independente contra administradores. Auditoria pública exclui credenciais, dados pessoais e evidências brutas. A regra de publicação não reativa o processador pausado.

## Fontes

- [Política](../../auditoria/POLITICA.md)
- [Destinos](../../auditoria/DESTINOS.md)
- [Sincronizador](../../scripts/sync_auditoria_mac.py)
- [Esteira](../agents/README.md)
