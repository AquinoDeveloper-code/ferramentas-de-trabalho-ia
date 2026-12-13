# Agendamento local no Mac — Codex CLI

Executa um pendente por vez via Codex CLI a cada dez minutos, somente enquanto o Mac estiver ligado e a sessão do usuário estiver disponível. Não é a automação pausada do ChatGPT. Não foi instalado nem testado em macOS pelo ambiente Cloud.

## Instalar no Terminal do Mac

Requisitos: Python 3.10 ou superior, Git e Codex CLI instalado, `codex login` concluído. Uso do agente pode consumir créditos. O processo usa sandbox `workspace-write`, sem ignorar permissões; falta de rede ou ferramentas pode limitar a análise.

```bash
cd ~/Desktop
 git clone https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia.git
cd ferramentas-de-trabalho-ia
python3 tools/processing-queue/macos/install.py
```

Se já possui o clone, use `git pull --ff-only` nele, sem clonar novamente. Preserve o diretório do projeto após instalar: o LaunchAgent aponta para ele. A instalação inicia a primeira rodada e usa intervalo padrão de 600 segundos; pode ajustar com `--interval 1800`.

Dados privados: `~/Library/Application Support/FerramentasIA/`. Logs: `schedule.log`, `schedule-error.log`, `reports/<id>/agent.log`; relatório: `reports/<id>/RELATORIO.md`. Nenhum token é embutido no agendamento.

## Estado, início e parada

```bash
launchctl print gui/$(id -u)/com.aquino.ferramentas-ia.queue
launchctl kickstart gui/$(id -u)/com.aquino.ferramentas-ia.queue
python3 tools/processing-queue/macos/install.py --uninstall
```

Remover o LaunchAgent interrompe o agendamento, não apaga o banco e os relatórios. Confira processos existentes caso precise cancelar uma execução já iniciada.

## Importação e novos links

O instalador importa uma única vez os não concluídos do snapshot público; bloqueados continuam bloqueados. Não restaura histórico concluído como pendente. A fila local é independente da fila Cloud. Este job **não lê mensagens desta conversa**, não executa git pull automático e não publica resultados.

Para adicionar um link no Mac:

```bash
python3 tools/processing-queue/manager.py --db "$HOME/Library/Application Support/FerramentasIA/queue.sqlite3" add 'https://www.instagram.com/reel/CODIGO_DO_REEL/' --source mac
```

Substitua pela URL real. Não adicione o exemplo literalmente.

## Revisão e limitações

O coordenador Python reserva; o processo Codex separado analisa. Há lock de processo e restrição de um ativo no SQLite; leases são renovados. Cada rodada dura até quinze minutos e cada chamada até dez. Falhas de agente usam retentativa; a CLI limita tentativas. Não há dependência de nova mensagem para os elegíveis locais.

Relatório gerado fica `blocked` com motivo `awaiting_human_review`, **sem ser marcado concluído automaticamente**: arquivo existente não comprova vídeo assistido ou transcrição correta. Leia o relatório antes de decidir se atende ao pedido. Não use `retry` em relatório bom apenas para remover esse estado, pois repetirá a análise. Revisão/publicação automática e aprovação posterior de relatório local ainda não estão implementadas. Relatórios de mídia inacessível também exigem revisão; nenhum deles vira conclusão simulada.

O agente não recebe tokens do banco; não faz comentários/DMs, campanhas ou publicação. Nenhuma credencial, SQLite ou mídia deve ser versionada. Descoberta pública e processamento dependem de rede e ferramentas disponíveis no Codex CLI. A execução local é um MVP, não garantia de acesso ao Instagram.
