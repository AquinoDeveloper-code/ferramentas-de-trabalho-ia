# v0.46.0 — Fila com avanço contínuo

- Corrige a parada por rodada: advance conclui ou bloqueia e reserva o próximo elegível imediatamente.
- Processador real do ChatGPT agendado a cada 10 minutos; coletor @radaropensource às 06h agora somente adiciona novidades.
- Reservas de encaminhamento padrão de 180 s e análise de 900 s renováveis; arquivo de handoff privado gravado atomicamente.
- Tabela pública gerada da mesma fonte do snapshot, com relatórios vinculados sem caminhos privados.
- Drenagem real desta correção concluiu os três pedidos restantes; seis análises documentais disponíveis e nenhum pendente ao publicar.
- Treze testes da fila passam, incluindo drenagem de três jobs sem novas mensagens e avanço após bloqueio.
- Mantidos os55 grupos de estudos e relatórios da fila separados. Não é daemon no Mac nem correção do servidor Codex.


A agenda foi criada no ChatGPT; a CLI não chama modelo sozinha. Estados e impedimentos são preservados, sem bancos, tokens, capturas pessoais ou mídia externa nos ZIPs.
