# ADR-0013 — Processador local de vídeos com Ollama

- Data: 15/12/2026
- Estado: aceito para implementação; instalação no Mac não confirmada.

## Contexto

O usuário pediu concluir os pendentes no Mac, com análise detalhada local e auditoria, e autorizou integrar/instalar o fluxo. Também pediu transferir a continuidade ao desktop. A versão inicial aceitava arquivo isolado; faltavam fila, recuperação e entregas.

## Decisão

Usar o coordenador [local_queue.py](../../tools/ollama-video-lab/local_queue.py) e o esquema Queue existente, preservando IDs em uma base privada Mac. Um subprocesso analista executa FFmpeg, Whisper local e Ollama; heartbeat e lock herdado mantêm serialização. Falhas e parciais ficam preservados. Revisão explícita com evidências íntegras é necessária para done; o modelo não aprova a si próprio.

Separar cópia Markdown no diretório Obsidian e publicação Git sanitizada, com recibos próprios. Publicar snapshot local separado do operacional Cloud: não existe sincronização bidirecional dos bancos. Conflitos requerem reconciliação. Não instalar agenda automática. Não publicar mídia/transcrição integral de terceiros, banco, token ou logs.

## Limites

A versão automatiza Reels com vídeo; Threads pode receber vídeo associado pelo operador. Perfis/carrosséis não são simulados com vídeo. Acesso público pode falhar e modelos dependem de RAM/recursos locais. Amostragem não cobre cada frame e ASR pode errar. Testes usam vídeo sintético e inferência simulada; execução real no Mac, qualidade dos modelos e destinos permanecem sem recibo até validação local.

A continuidade do chat é um resumo em [CONTINUAR_NO_MAC.md](../context/CONTINUAR_NO_MAC.md), não sessão nativa exportada. SSH exige host real; autorização não supre endereço nem credenciais.
