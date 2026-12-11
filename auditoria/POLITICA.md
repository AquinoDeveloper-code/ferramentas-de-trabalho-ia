# Política de auditoria fim a fim

Regra solicitada pelo usuário em11/12/2026: transformar pedidos recebidos, definições e conversas relevantes em arquivos Markdown, manter contexto, auditar por agentes e publicar entregas de ferramentas no repositório autorizado, disponibilizando atualização ao Obsidian e ao Hub quando a conexão permitir.

## Registro por interação

Registrar: pedido/fato, decisão, escopo autorizado, ações, artefatos, evidências, validações, falhas e pendências de cada destino. Fazer síntese fiel e sanitizada; não publicar senha/token, dados pessoais de terceiros, fotografias ou transcrição literal privada. Se uma mensagem não chegou por falha da plataforma, declarar a lacuna e recuperar quando houver evidência, sem reconstruir conteúdo por suposição.

O diário registra dados públicos próprios com manifesto de hashes. Alteração passada exige preservar a versão e registrar nova decisão. A cadeia local e os hashes ajudam a detectar inconsistências, mas não garantem independência ou inviolabilidade por um administrador.

## Agentes e revisão

Gestor registra/deduplica; coletor preserva evidências; analista interpreta; construtor implementa; revisor confere; publicador registra commit e recibos. Para mudanças estruturais, pedir auditoria de um agente separado. O agente auditor não deve confirmar o que não observou. A [esteira](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/docs/agents/README.md) define os limites de implementação.

## Entrega

- GitHub: código/documentos próprios, validações, diff e SHA remoto confirmado.
- Obsidian/Mac: arquivos no destino configurado, hashes e recibo local; existência no GitHub não comprova isso.
- Hub: payload adequado ao tipo de dado e recibo autenticado; não gravar conversas como leads por inferência.

Ferramentas e oportunidades viram proposta identificada ou implementação claramente descrita no repositório, conforme autorização e escopo. A regra de documentação/publicação não reativa jobs pausados nem autoriza gastos, mensagens a terceiros ou instalação de integrações não configuradas.
