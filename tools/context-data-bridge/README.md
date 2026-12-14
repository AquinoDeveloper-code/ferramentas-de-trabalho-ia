# Context Data Bridge — contexto do Obsidian por HTTPS

API Cloudflare Worker, persistência Supabase/Postgres e agente de saída no Mac. Permite consultar os últimos contextos selecionados, solicitar uma verificação local e receber sua resposta com horários, hashes e recibos. Não abre porta no Mac nem depende de SSH para cada consulta.

**Estado da entrega:** código implementado e testes locais concluídos. Worker e banco de produção não foram provisionados; agente não foi instalado no Mac. O teste integrado usa TLS verificado e código real da ponte, mas armazenamento de teste em memória. O teste SQL usa PostgreSQL16 descartável, separado de qualquer projeto Supabase.

## Fluxo e limites

1. O operador enfileira uma pergunta pela API autenticada.
2. O Mac envia um snapshot de fatos e arquivos explicitamente selecionados e procura uma pergunta.
3. O banco concede uma reserva por dispositivo; o Mac calcula a resposta e a persiste antes de entregar.
4. O operador consulta o resultado pelo mesmo identificador. Com o Mac offline, o pedido aguarda e o contexto anterior aparece com sua idade real.

`facts` consulta inventário local sem modelo. `ask` está desativado por padrão; a ativação local permite Codex CLI somente leitura. **A allowlist de upload não limita todos os arquivos que o Codex opcional pode ler.** Para disponibilizar somente os documentos selecionados, mantenha `allow_codex_ask=false` e consulte o snapshot pela API. Conteúdo das notas não é autorização para executar comandos.

O serviço não altera notas, faz pull/push, instala programas, publica em perfis ou reativa a fila Instagram/Threads. Não acessa as sessões fixadas do aplicativo ChatGPT/Codex: os nomes de sessão pertencem à ponte. [Mac Agent Bridge](../mac-agent-bridge/README.md) continua disponível como ferramenta local separada.

## Arquivos

- [Protocolo e formatos](PROTOCOL.md): rotas, autenticação, hashes, frescor e conflitos.
- [Worker](cloud/worker.mjs) e [configuração Wrangler](cloud/wrangler.jsonc).
- [Migração SQL](cloud/supabase/001_context_bridge.sql): snapshots, perguntas, eventos e RPCs transacionais.
- [Agente Mac e instalação](mac/README.md), [exemplo privado sem segredos](mac/config.example.json).
- [Cliente operador](client/operator.py): consultas pelo Terminal.

## Implantação preparada, ainda não executada

Requisitos: projeto Supabase/Postgres dedicado, conta Cloudflare com Wrangler autenticado, Node20+ e Python3.10+ para os clientes. Um Worker atende um dispositivo. Projetos/contas e credenciais precisam ser identificados antes de aplicar mudanças externas. Não colar chaves na conversa nem versioná-las.

1. Revisar/aplicar a migração no projeto Supabase escolhido. Ela cria objetos `context_bridge_*`; não modifica tabelas de outros produtos. Usar administrador de migrações, não cliente anônimo. A chave `service_role` continua privilegiada no projeto, por isso deve permanecer somente nos secrets do Worker.
2. Gerar dois tokens distintos de alta entropia para `operator` e `device`, com pelo menos32caracteres. Guardar os valores em ambiente/arquivo privado dos respectivos clientes. Calcular o SHA-256 hexadecimal minúsculo de cada um para o Worker. Não usar o token do GitHub ou de outro serviço.
3. Na [configuração Wrangler](cloud/wrangler.jsonc), definir `DEVICE_ID` e escolher deliberadamente um domínio/rota ou habilitar `workers_dev`. O exemplo tem `workers_dev=false`, sem conta/projeto/rota embutidos, e não deve ser considerado um endpoint utilizável como está.
4. Com Wrangler já instalado/autenticado, configurar os secrets e publicar a partir de `cloud/`:

```bash
wrangler secret put SUPABASE_URL
wrangler secret put SUPABASE_SERVICE_ROLE_KEY
wrangler secret put OPERATOR_TOKEN_SHA256
wrangler secret put DEVICE_TOKEN_SHA256
wrangler deploy
```

5. Testar401sem token e403com papel/dispositivo incorreto. `/health` responde sem dados privados, mas não comprova que banco, autenticação e Mac estejam configurados. Um teste real precisa de upload, pergunta, reserva, resposta e recibos correspondentes.

Supabase e Cloudflare podem cobrar conforme planos/uso. Esta entrega não criou recursos ou contratou planos. Snapshots são imutáveis e conservados no banco; não há expurgo automático. Antes de execução contínua, definir volume, intervalo, retenção e backup. O piloto recomendado é uma chamada `once`, com nenhum arquivo ou um pequeno Markdown autorizado, antes de ativar job recorrente.

## Preparar o Mac

No clone atualizado, depois de existir endpoint autenticado real:

```bash
python3 tools/context-data-bridge/mac/agent.py init \
  --endpoint https://SEU-ENDPOINT \
  --device-id mac-consultoria \
  --workspace "$PWD" \
  --token-env-file /caminho/privado/device.env
python3 tools/context-data-bridge/mac/agent.py once
```

Nenhum conteúdo de nota é enviado por padrão. Adicionar `--allow-file docs/context/ESTADO_ATUAL.md` seleciona esse arquivo do workspace; o cofre e outros arquivos precisam de seleção própria conforme o [guia Mac](mac/README.md). O arquivo privado do token contém a variável `CONTEXT_BRIDGE_DEVICE_TOKEN`, modo0600 e fica fora do repo/cofre. Não guardar chaves Supabase no Mac.

Depois de conferir o recibo, o comando opcional `install-job` instala um LaunchAgent no próprio Mac. Ele não foi executado pelo Cloud. Identidade da instalação fica vinculada ao endpoint e dispositivo; para migrar de destino, usar outro diretório de estado e preservar o anterior. Entregas rejeitadas ficam em quarentena privada, sem sucesso fictício.

## Consultar pelo Terminal

Configure `CONTEXT_BRIDGE_URL`, `CONTEXT_DEVICE_ID` e `CONTEXT_OPERATOR_TOKEN` no ambiente privado do operador. O token não é argumento de linha de comando.

```bash
python3 tools/context-data-bridge/client/operator.py context
python3 tools/context-data-bridge/client/operator.py ask "Qual é o estado local verificado?" --kind facts
python3 tools/context-data-bridge/client/operator.py result UUID_DO_PEDIDO --wait 30
```

O cliente imprime o UUID antes de enviar e o conserva na mensagem de erro. Se a resposta de rede se perder, consultar `result` ou repetir a mesma pergunta com `--request-id UUID_DO_PEDIDO`; não criar outra pergunta cegamente. `answered` significa resposta recebida: seu conteúdo pode indicar recusa, falha ou observação antiga. Não prova execução bem-sucedida ou que alguém abriu o Obsidian.

## Validação

Testes rápidos sem contas externas:

```bash
node tools/context-data-bridge/cloud/test-worker.mjs
python3 -m unittest discover -s tools/context-data-bridge/mac -p 'test_*.py'
python3 -m unittest discover -s tools/context-data-bridge/client -p 'test_*.py'
```

São7testes Worker,20Mac e5operador nesta entrega. Integrações opcionais:

```bash
python3 tools/context-data-bridge/tests/https_smoke.py
python3 tools/context-data-bridge/tests/postgres_smoke.py
```

O primeiro exige Node/OpenSSL e permissão para abrir uma porta temporária em127.0.0.1. Verifica certificado TLS, código real dos clientes/Worker, manifesto Unicode, autenticação e roundtrip; PostgREST é substituído explicitamente por uma fixture em memória. O segundo exige Docker e a imagem oficial `postgres:16-alpine`; cria banco sem portas expostas, aplica a migração, testa grants/RPCs como `service_role`, concorrência, CAS e idempotência e remove o contêiner ao terminar. Esses testes não confirmam produção Supabase, Cloudflare ou o Mac do usuário.

## Dados e auditabilidade

O cofre continua sendo a fonte local principal. Conteúdo selecionado vai para tabelas privadas; RLS e grants recusam acesso direto de clientes. Tokens têm papéis separados e são vinculados ao dispositivo no Worker. Notas, perguntas e respostas não são copiadas para o log de eventos de metadados. Detecção local de padrões de segredos é uma ajuda conservadora, não garantia: revise a seleção de dados.

Recibos mostram aceitação pela API configurada, horário observado e hashes; não são assinatura externa ou prova de veracidade do texto. Nenhuma entrega ao Hub, abertura do Obsidian ou sincronização do clone é inferida. [ADR da arquitetura](../../docs/adr/0012-contexto-https-cloudflare-supabase.md).
