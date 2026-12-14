# Consultar este repositório no Obsidian

[Início](Inicio.md) · [Fila e relatórios](../processing-queue/FILA.md)

O usuário informou que o Obsidian no Mac está conectado a este repositório. Este registro não confirma acesso remoto ao Mac, caminho local do cofre ou funcionamento do sincronizador. Os documentos publicados são arquivos Markdown comuns e podem ser lidos nesse cofre após sua sincronização habitual.

## Onde encontrar os conteúdos

- [Fila operacional](../processing-queue/FILA.md): fontes, estado e links dos resultados.
- [Relatórios de análise](../processing-queue/resultados/): sínteses e passos próprios; mídia e transcrições integrais ficam fora do Git.
- [Wiki](Inicio.md): catálogo dos estudos históricos.
- [Equipe de agentes para empresa](Equipe-Agentes-Empresa.md): análise já existente do Reel DgNtDFCC0ki, reenviado em11/12/2026; não reaberto como pedido novo.
- [Job local do Mac](../../tools/processing-queue/macos/README.md): instalação e limites do processador Codex CLI.

## Atualização no Mac

Use o sincronizador Git já configurado no seu cofre. Se fizer manualmente, abra o Terminal dentro do clone correto e confira `git status` antes de `git pull --ff-only`. Alterações locais precisam ser preservadas e integradas; não use reset ou sobrescreva notas para resolver divergências. Não execute dois sincronizadores simultâneos no mesmo clone.

A sincronização de Markdown não sincroniza o banco privado da fila local, não instala o LaunchAgent e não transfere automaticamente novos links para o worker. O job local importa o snapshot apenas na primeira instalação; nas seguintes, novos pedidos devem ser adicionados explicitamente à sua fila local. A agenda do ChatGPT continua pausada.

## Continuidade para agentes

[Entrada Orca](../../ORCA.md) · [Contexto atual](../context/ESTADO_ATUAL.md) · [ADRs](../adr/README.md) · [Dados estruturados](../context/orca.json)

[Pasta única proposta para Consultoria](../context/CENTRALIZACAO_MAC.md): preparo de clone sem sobrescrever dados; migração não confirmada.

## Destino confirmado de auditoria

A diretiva atual usa `~/Documents/Lucas/Consultoria/auditoria`, substituindo o exemplo antigo Luca. [Política, diário e cópia com recibo](../../auditoria/README.md). A ferramenta local ainda precisa ser executada no Mac; ter commit remoto não comprova recepção pelo cofre.

## Lote detalhado57–59

[Nota completa dos três estudos](../../auditoria/estudos/itens-57-59.md), incluída pelo sincronizador de auditoria. Conteúdo pronto no repo; cofre local não acessível por esta sessão Cloud. Depois de atualizar o clone correto preservando mudanças locais, execute `python3 scripts/sync_auditoria_mac.py` para emitir recibo de cópia.

## Perguntar ao agente local

[Mac Agent Bridge](../../tools/mac-agent-bridge/README.md) fornece chat de consulta com histórico privado e nomes fixados. Ele pode consultar cofres configurados, clone e recibos no próprio Mac; sem conexão real, não confirma instalação ou sincronização. Não acessa as conversas fixadas do aplicativo.

## Lote60–68

[Nota completa dos nove estudos](../../auditoria/estudos/itens-60-68.md), incluída pelo sincronizador de auditoria. Novo post69não analisado. Conteúdo preparado no repo; sem confirmação de cópia/abertura no Mac.

## Lote69–73

[Nota integral dos cinco estudos](../../auditoria/estudos/itens-69-73.md), incluída pelo sincronizador de auditoria. Conteúdo preparado no repo; sem confirmação de cópia no cofre local. Threads74não analisado.

## CanalHTTPS de contexto

[Context Data Bridge](../../tools/context-data-bridge/README.md) prepara consultas semSSH por um agente de saída no Mac. Allowlist padrão vazia; nenhum cofre inteiro é enviado automaticamente. Código/testes entregues; Worker/banco e agenteMac ainda precisam de implantação verificada.
