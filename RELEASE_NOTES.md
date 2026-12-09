# v0.45.0 — Fila de processamento e agente gestor

- Fila persistente SQLite com quatro pedidos recuperados, tracking deduplicado e foco no carrossel preservado.
- Gestor exclusivo de organização e encaminhamento, com análise separada e limite de uma tarefa ativa por banco.
- Reserva atômica, lease, recuperação de abandono, retentativa crescente, artefato obrigatório e snapshot sanitizado.
- Rotina @radaropensource configurada às 06h de America/Sao_Paulo na automação do ChatGPT; não é daemon incluído no ZIP.
- Primeiro item encaminhado ao analista e concluído após revisão documental; outros três preservados como pendentes.
- Nove testes de fila e verificações existentes passam. Mantidos os 55 grupos de estudos.


A fila preserva os pedidos recebidos e organiza reenvios; não corrige o erro de servidor turn already active. Nenhum banco, lease, token, captura pessoal ou credencial no pacote. Snapshot é estado exportado, não painel em tempo real.
