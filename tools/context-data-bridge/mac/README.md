# Agente local de contexto — conexão HTTPS de saída

Este processo roda no Mac e conversa com o Worker configurado. Não abre servidor ou porta no Mac, não usa SSH e não faz git pull/push. Publica arquivos explicitamente selecionados e fatos locais minimizados, busca um pedido de verificação e devolve resposta com horário. Sem o Mac ligado e o processo executando, o servidor só possui o contexto anterior; ele não observa o cofre em tempo real.

## Preparar após implantar a API

Requisitos: Python3.10+, clone local atualizado e Worker/Supabase configurados. Codex CLI é opcional. Esta entrega não instala nada no Mac a partir do Cloud.

Dentro do clone correto, inicialize um estado privado separado do repo e do cofre:

```bash
python3 tools/context-data-bridge/mac/agent.py init \
  --endpoint https://SEU-WORKER.SEUSUBDOMINIO.workers.dev \
  --device-id mac-consultoria \
  --workspace "$PWD"
```

O padrão no Mac é `~/Library/Application Support/FerramentasIA/context-data-bridge`. Use `--state /caminho/privado` antes do subcomando para outra instalação. Diretório tem modo0700 e arquivos de estado0600. `installation.json` fixa origem HTTPS e dispositivo: não se pode redirecionar outbox/cache de uma instalação para outra API ou Mac. Uma migração exige um diretório novo, preservando o antigo; estado legado sem esse vínculo também precisa ser preservado e substituído por uma instalação nova.

Nenhuma nota é incluída por padrão. Para selecionar documentos próprios e conhecidos:

```bash
python3 tools/context-data-bridge/mac/agent.py init \
  --endpoint https://SEU-WORKER.SEUSUBDOMINIO.workers.dev \
  --device-id mac-consultoria --workspace "$PWD" \
  --allow-file ORCA.md \
  --allow-file docs/context/ESTADO_ATUAL.md \
  --allow-file docs/context/orca.json
```

Para o cofre separado, forneça `--vault /caminho/do/cofre` e edite a configuração privada adicionando entradas como `{"root":"vault","path":"Contexto/Resumo.md"}`. O arquivo [config.example.json](config.example.json) documenta os campos, não é uma configuração implantada. O agente rejeita symlinks, caminhos absolutos/ocultos, traversal, segmentos vazios e extensões diferentes de `.md`/`.json`. São no máximo20arquivos e256KiB para o snapshot completo. O hash cobre o texto UTF-8 enviado, preservando quebras de linha; o manifesto usa paths relativos prefixados por `workspace/` ou `vault/`.

Existe uma checagem conservadora de padrões comuns de credenciais. Ela não é uma garantia de detecção de todos os segredos. Revise a allowlist antes de ativar a transferência; não selecione dados pessoais, notas de clientes, SQLite, mídias, arquivos de autenticação ou histórico de outras sessões. Ao mudar a raiz ou allowlist, contextos antigos ainda na outbox são movidos para quarentena privada antes de enviar, em vez de ignorar a revogação.

## Token do dispositivo

O agente usa somente o token **device**, não o token operator ou a service_role do Supabase. O valor deve corresponder ao hash configurado no Worker e nunca ir ao Git. Duas opções:

- Variável local `CONTEXT_BRIDGE_DEVICE_TOKEN`, quando executar manualmente no mesmo ambiente.
- Arquivo privado fora do repo/cofre, modo0600, indicado por `token_env_file` ou `init --token-env-file /caminho/device.env`.

O arquivo admite uma linha `CONTEXT_BRIDGE_DEVICE_TOKEN=VALOR_GERADO_LOCALMENTE`, além de linhas vazias/comentários. Não é executado por shell. Guarde o token usando editor local; não cole na conversa ou no histórico de comandos. LaunchAgents não herdam necessariamente o ambiente do Terminal, portanto o arquivo privado costuma ser a opção adequada ao job. Token ausente,401ou403 interrompem o ciclo e preservam as entregas para depois de corrigir a configuração. Redirects HTTP são recusados, inclusive para a mesma origem; o token não é encaminhado a outro endereço.

## Verificar e executar

```bash
python3 tools/context-data-bridge/mac/agent.py status
python3 tools/context-data-bridge/mac/agent.py once
python3 tools/context-data-bridge/mac/agent.py run --max-cycles 3
```

`status` é local e não comprova conexão atual. `once` envia o snapshot e processa no máximo um pedido. `run` repete com intervalo mínimo30segundos (padrão60), sem retentativa apertada dentro do ciclo. `--max-cycles` limita a rodada; omitido, o processo continua até ser encerrado. A fila de análises Instagram/Threads é outra ferramenta e não é ativada por este agente.

O token de pedido recebido nunca vira comando de shell. Os únicos tipos são:

- `facts`: inventário determinístico da configuração do cofre selecionado, Git e recibo histórico. Caminhos absolutos e inventário de outros cofres são removidos por padrão. Um recibo antigo não é revalidado arquivo por arquivo e não comprova app aberto ou arquivos atuais.
- `ask`: **desativado por padrão**. Devolve recusa explícita (`codex_ask_disabled`) com fatos minimizados, sem chamar modelo. Para habilitar, é necessário opt-in local `allow_codex_ask: true` ou `init --allow-codex-ask` e Codex CLI autenticado no Mac.

O modo opcional `ask` reaproveita [Mac Agent Bridge](../../mac-agent-bridge/README.md), incluindo histórico privado próprio. Codex recebe sandbox somente leitura e aprovação `never`; isso impede alterações por esse fluxo, mas **não confina sua leitura à allowlist de upload**. O modelo pode ler outros arquivos acessíveis do ambiente, e o provedor pode processar o conteúdo conforme a conta utilizada. Não habilite esse modo se o objetivo for disponibilizar apenas os documentos selecionados. Ele não acessa conversas fixadas do aplicativo ChatGPT/Codex.

## Entregas, retentativa e evidência

Estado local contém:

- `agent.sqlite3`: outbox de snapshots/resultados, cache de resposta por UUID e quarentena (`dead_letters`).
- `receipts.json` e `receipts.md`: eventos e recibos de metadados, sem notas ou perguntas completas.
- `chat/`: histórico privado do modo Codex, quando usado.

O snapshot é persistido antes da chamada de rede. Timeout ou perda de resposta repetem o mesmo `snapshot_id` e corpo. Uma resposta calculada também é persistida antes da entrega; retentativa de rede não invoca o modelo novamente. Se o servidor reassumir o mesmo pedido com novo lease, o cache pode entregar a resposta anterior com seu `observed_at` original, sem fingir observação nova. Se o processo caiu durante execução antes de guardar a resposta, a retomada devolve `execution_interrupted_unknown_outcome`; não repete a chamada de modelo cegamente. Uma nova tentativa de conteúdo deve ser um novo pedido explícito.

Um HTTP200 sem recibo correspondente não conta como entrega: contexto exige `stored`, snapshotID, hash e horário; resposta exige `accepted`, pedidoID e horário. Erros permanentes de contexto400/409/413/415/422 vão para quarentena privada e não bloqueiam para sempre novos snapshots corrigidos. `status` mostra o contador; dados rejeitados são preservados no banco privado, nunca publicados. Corrija relógio, tamanho, arquivos ou esquema e tente de novo. Falhas401/403ou de rede permanecem na outbox. Conflito de lease de resultado é registrado sem alegar entrega; o cache local fica disponível para um futuro claim válido.

Os recibos comprovam a resposta aceita pela API configurada, não sua leitura por uma pessoa, abertura do Obsidian, ingestão no Hub ou autenticidade externa além do transporte e das credenciais usados. Relógio do Mac precisa estar correto; o Worker rejeita observações muito futuras. Contextos antigos devem aparecer como desatualizados ao leitor.

## Job opcional no Mac

Depois de uma chamada `once` bem-sucedida e conferência do recibo:

```bash
python3 tools/context-data-bridge/mac/agent.py install-job
```

Isso registra `com.aquino.consultoria.context-data-bridge` em LaunchAgents e roda `once` a cada60segundos (ou intervalo privado configurado), com lock local contra sobreposição. O job não executa instalação novamente e não guarda token no plist. Só funciona no Mac; não foi instalado pelo teste Cloud. Logs ficam no estado privado.

Para pausar e remover a agenda, preservando dados:

```bash
python3 tools/context-data-bridge/mac/agent.py remove-job
```

## Testes

```bash
python3 -m unittest discover -s tools/context-data-bridge/mac -p 'test_*.py'
```

Os testes usam API e Bridge simulados: não chamam modelo, gastam créditos, consultam notas pessoais ou implantam serviço. Cobrem allowlist/hash, Unicode, recusas, isolamento do estado, vínculo de origem/device, outbox/cache, recibos, revogação e quarentena. Eles não comprovam Codex autenticado, rede ou instalação real no Mac.
