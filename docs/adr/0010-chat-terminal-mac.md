# ADR-0010 — Ponte de consulta ao Mac pelo Terminal

Estado: aceito para implementação; instalação e conexão no Mac pendentes.

## Pedido e decisão

O usuário solicitou um bate-papo com agente acessível por CLI para perguntar sobre Obsidian e outros recursos provisionados no Mac. Implementar [Mac Agent Bridge](../../tools/mac-agent-bridge/README.md) com conversas persistentes próprias, aliases fixados e transporte SSH. Não há API conectada para conversar com sessões fixadas do aplicativo; não afirmar equivalência ou acesso a essas sessões.

O agente usa Codex CLI em sandbox somente leitura e aprovação desativada. Inventário determinístico consulta configuração do cofre, commit/status do clone e recibo histórico de auditoria. A resposta distingue observação atual de inferência e não confirma sincronização sem prova própria.

## Dados e limites

Histórico e configuração ficam em estado privado fora do repo e do cofre. Perguntas seguem por stdin JSON, sem interpolação em shell. SSH utiliza autenticação existente; não criar chaves, habilitar acesso remoto ou expor servidor por conta própria. Código publicado não significa instalação local ou conexão com Mac.

Retentativas reutilizam resposta já confirmada para o mesmo identificador e conteúdo. Interrupção antes do commit do recibo pode deixar execução de modelo ambígua; a ferramenta não promete exatamente uma chamada nessas condições. Não é um canal para alterar arquivos, publicar, instalar programas ou reativar a fila.

## Validação

Testes locais com Codex/SSH simulados verificam persistência, sandbox, isolamento, validação anterior à criação de estado e retentativas. Teste CLI real em modo `facts` valida histórico/retry no Cloud. Codex autenticado e SSH no Mac exigem conexão real; continuam sem confirmação nesta entrega.
