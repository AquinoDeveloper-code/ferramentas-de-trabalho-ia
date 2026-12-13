# Mac Agent Bridge — conversas pelo Terminal

Ponte CLI para consultar um agente Codex no Mac sobre Obsidian, cofres, clone Git e recibos locais. Mantém conversas próprias nomeadas e fixadas, com histórico privado em SQLite. Pode ser usada no Terminal do Mac ou por SSH, sem abrir servidor HTTP ou porta adicional.

**Limite:** não acessa conversas fixadas do aplicativo ChatGPT/Codex. Os nomes `obsidian` e `mac` identificam sessões desta ferramenta. Cada chamada Codex recebe os últimos16registros da conversa e fatos atuais; não retoma um thread interno do aplicativo. Histórico completo continua disponível por `history`.

## Preparar no Mac

Requisitos: Python3.9+, Git e, para respostas livres, Codex CLI instalado e autenticado pelo próprio usuário. O modo `facts` funciona sem modelo. SSH exige Remote Login e chave já configurada; a ferramenta não cria contas, chaves ou regras de rede.

Dentro do clone atualizado:

```bash
python3 tools/mac-agent-bridge/bridge.py init --workspace "$PWD" --vault "$PWD"
python3 tools/mac-agent-bridge/bridge.py pin obsidian
python3 tools/mac-agent-bridge/bridge.py ask obsidian "Qual cofre está configurado e qual commit está no clone?"
python3 tools/mac-agent-bridge/bridge.py chat obsidian
```

Use `--vault` com o caminho real do cofre se for diferente do clone; o exemplo não migra notas nem abre o Obsidian. No chat, `/sair` encerra. `sessions`, `history obsidian` e `unpin obsidian` consultam/organizam os nomes locais.

Inventário determinístico, sem chamar IA:

```bash
python3 tools/mac-agent-bridge/bridge.py facts
python3 tools/mac-agent-bridge/bridge.py ask obsidian "Inventário local" --engine facts
```

## Consultar de outra máquina

Depois do preparo local, substitua host e caminho pelos valores reais:

```bash
python3 tools/mac-agent-bridge/bridge.py \
  --host usuario@mac.local \
  --remote-script /caminho/absoluto/do/clone/tools/mac-agent-bridge/bridge.py \
  ask obsidian "O recibo da auditoria corresponde ao commit atual?" \
  --request-id consulta-obsidian-001
```

Perguntas seguem como JSON em stdin, não como comandos shell. SSH usa chave existente, `BatchMode` e validação normal de host. Não desabilita verificação de chave. `--remote-state` permite apontar um diretório privado diferente no Mac. Para repetir uma consulta após perda de conexão, reutilize o mesmo `--request-id` e conteúdo: respostas já concluídas não geram outro turno. Um erro/timeout antes do recibo pode ter consumido uma chamada de modelo; a ferramenta não oferece execução exatamente uma vez em caso de interrupção abrupta.

## Dados consultados e permissões

- Configuração local de cofres em `~/Library/Application Support/obsidian/obsidian.json`, sem ler notas em massa.
- Diretório do cofre informado, existência de `.obsidian`, commit e alterações locais do workspace.
- Recibo `auditoria-sync.json` quando existir. É histórico e não tem todos os hashes revalidados nesta consulta; não prova que o app esteja aberto ou que os arquivos atuais ainda sejam iguais.
- O agente Codex usa sandbox `read-only`, aprovação `never` e ignora configuração pessoal de ferramentas. Recebe caminhos e fatos locais; o provedor do Codex pode processá-los conforme a conta/configuração usada. Perguntas e respostas ficam no Mac e não são publicadas automaticamente.

O chat é de consulta: não instala programas, faz pull/push, altera notas, sincroniza cofres ou ativa a fila de análises. Pedidos de alteração precisam de outro fluxo explicitamente autorizado. Um modelo pode responder incorretamente; a resposta deve distinguir observação, recibo histórico e inferência.

Estado privado padrão no Mac: `~/Library/Application Support/FerramentasIA/mac-agent-bridge`. Cada resposta também atualiza `conversas/<sessao>.md` com o histórico local; esse Markdown é privado e não segue automaticamente ao GitHub ou ao cofre. Nunca coloque esse diretório no Git. A base e o Markdown têm modo0600 e diretório0700. `--state` deve ficar fora do repo/workspace e do cofre. Sem daemon: SSH inicia o processo da consulta e as conversas persistem no banco.

## Verificação e entrega

```bash
python3 -m unittest discover -s tools/mac-agent-bridge -p 'test_*.py'
```

Testes cobrem histórico persistente, fixação, retentativa, falha sem sucesso fictício, consulta de cofres, sandbox e transporte sem interpolação da pergunta. Testes com Codex simulado não validam login, funcionamento do modelo ou SSH real no Mac. Instalação/conexão no Mac precisa de recibo próprio; código no GitHub não comprova isso.
