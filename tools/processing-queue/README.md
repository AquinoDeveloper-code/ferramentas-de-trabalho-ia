# Processing Queue — gestor de pedidos

[Catálogo](../../README.md) · [Fila recuperada](../../docs/processing-queue/README.md) · [Papel do agente](../../docs/processing-queue/AGENTE_GESTOR.md)

CLI Python 3.10+ com SQLite, sem dependências adicionais. Guarda URLs antes da análise, remove tracking, preserva índices do carrossel e permite **um encaminhamento ativo por banco**. O agente gestor organiza e encaminha; outro agente analisa.

## O que resolve

- Pedidos repetidos viram um item com histórico de recebimento.
- Reserva e mudança de estado são transações, com restrição de um item ativo.
- Reinício não perde os registros gravados no banco.
- Falha transitória mantém o pedido e agenda retentativa com intervalo de 60, 120, 240… segundos, limitado a uma hora; depois de cinco tentativas, bloqueia para revisão.
- Lease expirado é recuperado na próxima operação da fila, sem aceitar conclusão de trabalhador antigo.
- Um novo índice de imagem não é perdido se chegar enquanto a análise roda.
- Conclusão exige arquivo real e não vazio. O coordenador ainda precisa revisar o escopo; a CLI não compreende o conteúdo do relatório.

O erro “turn already active for thread” vem do Codex. Esta ferramenta não altera o servidor e não captura mensagens que o Codex não entregou ao agente. Ela preserva os pedidos que foram registrados e evita concorrência na fila gerenciada.

## Usar no Mac

Extraia `processing-queue.zip` e abra o Terminal em `tools/processing-queue`:

```bash
python3 manager.py add 'https://www.instagram.com/reel/ID_REAL/'
python3 manager.py list
```

Substitua ID_REAL pelo código da publicação. O banco padrão fica em `~/.local/state/ferramentas-ia/queue.sqlite3`, fora da pasta pública. Para escolher outro local, use `--db` antes do subcomando ou defina `IA_QUEUE_DB`.

```bash
python3 manager.py --db "$HOME/Desktop/Ferramentas de IA/Estado/fila.sqlite3" list
```

## Gestor → analista

```bash
python3 manager.py claim --worker gestor-fila
```

A resposta reservada contém token e prazo. Guarde-a em arquivo privado para o trabalhador correto. Não cole tokens em relatório ou repositório. O analista usa o ID e token recebidos:

```bash
python3 manager.py start --id 1 --token TOKEN_DO_HANDOFF
python3 manager.py heartbeat --id 1 --token TOKEN_DO_HANDOFF
python3 manager.py complete --id 1 --token TOKEN_DO_HANDOFF --result /caminho/RELATORIO.md
```

Em conflito de turno:

```bash
python3 manager.py fail --id 1 --token TOKEN_DO_HANDOFF --reason turn_already_active
```

O gestor não pode pular um item ativo para lançar outro analista. Outros itens permanecem pendentes. `claim` retorna `active_job` ou `no_ready_job` quando não há encaminhamento possível. `list` recupera leases vencidos. Para uma pendência que exige usuário, use `fail --reason needs_user_input --permanent`. Retentativa manual de bloqueados usa `retry --id N`.

Os exemplos de ID/token são ilustrativos. O encaminhamento real é feito pelo agente/coordenador: a CLI não chama uma API de IA nem cria subagentes automaticamente.

## Snapshot e recuperação

```bash
python3 manager.py list --export estado.json
python3 manager.py restore --snapshot estado.json
```

Exporta sem token, nome de trabalhador, caminho privado do resultado ou ID da automação. URLs e estados permanecem no snapshot; compartilhe somente o necessário. Restore reinsere os pedidos não concluídos de um snapshot confiável, como pendentes quando não existem no banco. Não importa leases antigos, não apaga o estado atual e não restaura o histórico integral de eventos ou a agenda externa. Não substitui backup do banco e seus arquivos WAL.

## Monitoramento

`monitor URL --timezone America/Sao_Paulo --hour 6` apenas registra uma configuração. **Não agenda nada por si só.** Nesta entrega, a rotina do perfil @radaropensource foi criada separadamente na ferramenta de automações do ChatGPT, às 06h de Brasília. O gestor desta sessão não é um serviço permanente em segundo plano.

A rotina procura URLs públicas novas, deduplica e encaminha até um item por rodada, se não houver análise ativa. Se Instagram bloquear, relata acesso incompleto, sem inventar “nenhuma novidade”. A agenda confirma a configuração da tarefa, não garante disponibilidade futura do Instagram ou do Cloud.

## Testar

```bash
python3 -m unittest discover -s . -p 'test_*.py' -v
```

Nove testes cobrem persistência, tracking/índices, concorrência real entre conexões, exclusão mútua, retentativa, limite de falhas, lease vencido, rejeição de trabalhador antigo, arquivo de conclusão e mudança de foco durante a execução. Também conferem que registrar monitor não cria agenda.
