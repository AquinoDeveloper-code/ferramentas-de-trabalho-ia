# Context Data Bridge — protocolo HTTPS v1

Estado: implementação para implantação revisável. Código e testes locais não comprovam um Worker publicado, banco provisionado ou agente conectado ao Mac.

## Papéis, transporte e limites

Uma instalação do Worker atende **um `DEVICE_ID`**. Dois tokens distintos de alta entropia são usados em `Authorization: Bearer <token>` via HTTPS:

- `operator`: lê contextos/recibos, cria perguntas e consulta respostas.
- `device`: envia contexto do Mac, reserva perguntas e registra respostas. Não cria perguntas nem lê o contexto pela API de operador.

O Worker recebe somente os hashes SHA-256 hexadecimais dos tokens nos secrets `OPERATOR_TOKEN_SHA256` e `DEVICE_TOKEN_SHA256`. Tokens em claro ficam nos clientes autorizados. `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` são secrets do Worker; a chave administrativa nunca é entregue ao cliente ou ao Mac. Todos os endpoints de dados exigem autenticação e o dispositivo da URL deve ser igual ao configurado. Não há endpoint de shell, instalação, escrita no cofre, publicação social ou execução de comandos arbitrários.

Limites: corpo JSON UTF-8 de até256KiB, no máximo20arquivos de contexto e resposta de até64KiB serializada como JSON. Tipos de pergunta são somente `facts` e `ask`. Sessões usam1–64caracteres entre letras, números, `_` e `-`; identificadores de snapshots e perguntas são UUIDs. Datas são RFC3339 com fuso explícito, ano1970ou posterior, e não podem estar mais de cinco minutos à frente do relógio do Worker. São normalizadas para UTC com precisão de milissegundos.

Não se presume conteúdo de um cofre completo autorizado: a seleção e a revisão dos arquivos ocorrem no agente local. Não enviar credenciais, banco SQLite, mídia externa ou notas pessoais por padrão. A capacidade de usar um modelo é separada do transporte e deve ser explicitamente habilitada no Mac; `facts` pode funcionar sem IA. Conteúdo de notas e perguntas não muda permissões do agente.

## Rotas

| Método e caminho | Papel | Efeito |
|---|---|---|
| `GET /health` | público | `{ok:true,service:"context-data-bridge",protocol:1}`; sem contexto ou configuração secreta |
| `PUT /v1/devices/:device/context` | device | Grava um snapshot imutável e seu recibo |
| `GET /v1/devices/:device/context?max_age_seconds=300` | operator | Último contexto pela data observada, com recibo e frescor |
| `POST /v1/devices/:device/requests` | operator | Enfileira pergunta idempotente |
| `GET /v1/devices/:device/requests/:id` | operator | Consulta estado e resposta, sem token de lease |
| `POST /v1/devices/:device/claim` | device | Reserva atomicamente uma pergunta elegível |
| `POST /v1/devices/:device/requests/:id/result` | device | Entrega resposta por compare-and-set do token vigente |

Não há CORS aberto para aplicações Web. A primeira interface é CLI; uma interface de navegador futura precisa de contrato de origem/autenticação próprio. Respostas usam `Cache-Control: no-store` e não incluem diagnósticos brutos do Supabase.

## Snapshot, hashes e recibos

Corpo de PUT:

```json
{
  "snapshot_id": "00000000-0000-4000-8000-000000000001",
  "observed_at": "2026-12-13T20:00:00Z",
  "manifest_sha256": "SHA256_HEXADECIMAL_DO_MANIFESTO",
  "files": [
    {"path": "docs/context/ESTADO_ATUAL.md", "sha256": "SHA256_HEXADECIMAL_DO_CONTEUDO", "content": "Texto selecionado pelo usuário."}
  ],
  "facts": {"system": "Darwin", "receipt_verified_locally": false}
}
```

Os placeholders de hash acima devem ser substituídos por64caracteres hexadecimais minúsculos. O Worker recalcula cada hash a partir dos bytes UTF-8 de `content`, sem normalizar espaços ou quebras de linha. Caminhos são lógicos/relativos, terminam em `.md` ou `.json`, têm até240unidades UTF-16 e não podem conter componentes vazios/ocultos, `..`, barras invertidas, `:`, `%`, caracteres de controle ou Unicode inválido. Não representam instruções de escrita no Mac.

O manifesto é o SHA-256 UTF-8 de um array contendo somente `{path,sha256}`, ordenado por caminho em ordem de pontos de código Unicode. JSON compacto, com chaves nessa ordem e Unicode sem escape ASCII. Exemplo Python para as entradas já verificadas:

```python
entries = [{"path": f["path"], "sha256": f["sha256"]} for f in files]
entries.sort(key=lambda entry: entry["path"])
encoded = json.dumps(entries, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
manifest_sha256 = hashlib.sha256(encoded).hexdigest()
```

`facts` não faz parte desse manifesto de arquivos. O snapshot completo, incluindo fatos, é imutável pelo seu UUID no banco. O hash comprova identidade dos bytes selecionados, não veracidade do texto, assinatura digital ou observação independente do Mac.

Resposta PUT:

```json
{"stored":true,"replayed":false,"snapshot_id":"00000000-0000-4000-8000-000000000001","manifest_sha256":"...","received_at":"2026-12-13T20:00:01Z"}
```

Reenvio do mesmo UUID e mesmo conteúdo normalizado devolve `replayed:true` e o recibo original. Mesmo UUID com conteúdo diferente retorna409. Novas observações usam novo UUID. Upload tardio não substitui uma observação de data mais recente.

GET retorna `{snapshot,receipt,freshness}`. `receipt` contém `snapshot_id`, `manifest_sha256` e `received_at`. `freshness` contém `max_age_seconds`, `age_seconds`, `stale` e `observed_in_future`. O limite aceito é0–86400segundos; padrão300. A idade deriva de `snapshot.observed_at`, não do upload: reenviar informação antiga não a torna atual. Se o Mac estiver offline, o último snapshot continua disponível e envelhece. O timestamp é uma declaração do agente autenticado, não prova de aplicativo aberto, cofre recebido ou hashes locais atuais.

## Perguntas e respostas

POST requests:

```json
{"id":"00000000-0000-4000-8000-000000000002","kind":"ask","session":"obsidian","question":"Qual commit e qual recibo local estão disponíveis?"}
```

`facts` permite pergunta vazia ou omitida; `ask` exige texto não vazio. Máximo8000unidades UTF-16 no gateway. Campos adicionais, incluindo comandos, são rejeitados. Sessões são as conversas próprias da ponte, não sessões fixadas de outro aplicativo. Resposta: `{created:true,replayed:false,request:{id,status,created_at}}`. Mesmo ID/conteúdo reutiliza a pergunta; mesmo ID com outro conteúdo retorna409.

POST claim recebe `{"lease_seconds":600}`. Intervalo30–900segundos; padrão600. Não pode existir mais de uma pergunta com lease ativa por dispositivo. Sem trabalho, responde `{claimed:false,reason:"no_pending_request"}`; se já existe reserva válida, o motivo é `active_request`. Perguntas são escolhidas por criação/ID, com recuperação de leases expiradas. Uma reserva retorna:

```json
{"claimed":true,"request":{"id":"00000000-0000-4000-8000-000000000002","kind":"ask","session":"obsidian","question":"Qual commit?","lease_token":"TOKEN_OPACO_PRIVADO","lease_until":"2026-12-13T20:10:00Z"}}
```

O token é uma capacidade privada e não deve ir para logs públicos. O processo local deve terminar dentro da lease; esta versão não tem heartbeat. Timeout do modelo deve ser menor que o prazo reservado. Depois de expirar/reclamar, um trabalhador antigo não pode responder com seu token anterior.

POST result:

```json
{"lease_token":"TOKEN_OPACO_PRIVADO","observed_at":"2026-12-13T20:00:10Z","answer":{"ok":true,"engine":"facts","facts":{"system":"Darwin"}}}
```

`answer` é objeto JSON de até64KiB. Pode usar `{ok:false,engine:"codex",error_code:"agent_unavailable"}` quando houver falha real; `answered` significa que a pergunta recebeu um resultado, não que a operação teve sucesso. O transporte não inventa uma resposta. Aceite: `{accepted:true,replayed:false,id,answered_at}`. Reenvio do mesmo token, objeto e data devolve `replayed:true`; token expirado/divergente retorna409 `lease_conflict`, e conflito com resposta já armazenada retorna409 `idempotency_conflict`.

GET request retorna `{request:{id,kind,session,question,status,created_at,answered_at,observed_at,answer}}`. Estados: `pending`, `leased`, `answered`. Nunca retorna `lease_token`. Os dados da resposta podem ser históricos; conferir `observed_at` e evidências locais em vez de interpretar chegada recente como observação recente.

## Persistência, autorização SQL e falhas

A [migração](cloud/supabase/001_context_bridge.sql) cria tabelas de snapshots, perguntas e eventos. RLS fica habilitada sem políticas de cliente. Tabelas não têm grants para anon, authenticated ou service_role; somente as seis RPCs de `SECURITY DEFINER`, com `search_path` fixo e referências qualificadas, têm EXECUTE para service_role. Claim combina lock por dispositivo, lock de linha/SKIP LOCKED e índice único; reply valida estado, token e validade na transação. O segredo administrativo fica no Worker e pode chamar apenas as RPCs desta ponte, sem acesso direto às tabelas dela. Uma chave service_role continua privilegiada no projeto Supabase em geral: usar projeto dedicado e rotacionar se houver exposição.

Eventos armazenam ação, dispositivo, referência, data e metadados mínimos (hash/quantidade, kind, tentativa, prazo, resultado booleano). Não duplicam prompts, notas ou respostas no log de eventos. Esses conteúdos existem nas tabelas privadas correspondentes. Retenção, backup e acesso administrativo precisam de política da implantação; não há alegação de armazenamento eterno ou registro imutável assinado.

Erros são JSON `{error:"codigo"}`:401 autenticação,403 papel/dispositivo,404 item ausente,405 método,400 payload inválido,413 tamanho,415 Content-Type,409 conflitos,502 storage indisponível/resposta inválida,503 configuração ausente. Erros internos não devolvem stack, chave ou resposta bruta do provedor. Um erro HTTP não é uma confirmação de execução local.

Idempotência cobre recibos confirmados no banco. Queda durante execução do modelo ou perda de lease pode exigir reconciliação e gerar mais de uma invocação; não se promete execução exatamente uma vez. A ponte não reinstala programas, executa shell remoto ou reativa a fila de análises de Instagram/Threads.

## Testes e implantação revisável

[Worker](cloud/worker.mjs) sem dependências de runtime além de Web APIs; [testes](cloud/test-worker.mjs) e [fixture](cloud/test/fixture.mjs) usam Node20+. Rodar `node tools/context-data-bridge/cloud/test-worker.mjs`. O fake PostgREST não valida SQL/RLS/concorrência real. Validar a migração em Postgres/Supabase separado antes de usar dados reais.

[Configuração Wrangler](cloud/wrangler.jsonc) não inclui conta, projeto ou credenciais; workers.dev e observabilidade estão desativados por padrão. Preparar banco, aplicar a migração, configurar secrets e um domínio/rota deliberadamente, validar autenticação/escopos e só então conectar o agente Mac. Nenhum deploy ou provisionamento foi executado por este protocolo.
