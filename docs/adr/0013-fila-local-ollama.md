# ADR-0013 — Processador local de vídeos com Ollama

- Data: 15/12/2026
- Estado: implementado com validação parcial no Mac.

## Contexto

O usuário pediu concluir os pendentes no Mac, com análise detalhada local e auditoria, e autorizou integrar/instalar o fluxo. Também pediu transferir a continuidade ao desktop. A versão inicial aceitava arquivo isolado; faltavam fila, recuperação e entregas.

## Decisão

Usar o coordenador [local_queue.py](../../tools/ollama-video-lab/local_queue.py) e o esquema Queue existente, preservando IDs em uma base privada Mac. Um subprocesso analista executa FFmpeg, Whisper local e Ollama; heartbeat e lock herdado mantêm serialização. Falhas e parciais ficam preservados. Revisão explícita com evidências íntegras é necessária para done; o modelo não aprova a si próprio.

Separar cópia Markdown no diretório Obsidian e publicação Git sanitizada, com recibos próprios. Publicar snapshot local separado do operacional Cloud: não existe sincronização bidirecional dos bancos. Conflitos requerem reconciliação. Não instalar agenda automática. Não publicar mídia/transcrição integral de terceiros, banco, token ou logs.

## Limites

A versão automatiza Reels com vídeo; Threads pode receber vídeo associado pelo operador. Perfis/carrosséis não são simulados com vídeo. Acesso público pode falhar e modelos dependem de RAM/recursos locais. Amostragem não cobre cada frame e ASR pode errar. Os testes automatizados usam vídeo sintético e inferência simulada. O ensaio local confirmou a extração em cinco vídeos. A qualidade do novo perfil de síntese continua pendente. Cada destino exige seu próprio recibo.

A continuidade do chat é um resumo em [CONTINUAR_NO_MAC.md](../context/CONTINUAR_NO_MAC.md), não sessão nativa exportada. SSH exige host real; autorização não supre endereço nem credenciais.

## Revisão de 15/12/2026 — limites de recursos no Mac

Após uma interrupção do sistema durante testes, adotamos um modelo de 4B para visão e texto, Whisper Small em CPU e checagens de memória e disco. A fila aguarda liberação de outros modelos antes de reservar um item. Durante o processamento verifica os recursos a cada cinco segundos. Se a pressão subir ou houver menos de 20 GiB livres, interrompe a rodada e registra o item ativo para nova tentativa conforme a política da fila. A verificação é periódica e não garante exclusividade do servidor Ollama.

Quando a síntese for inviável, o comando avulso com `--evidence-only` gera amostras, OCR opcional e transcrição local quando disponível. O estado `evidence_only` fica fora da aprovação. O tempo dessa extração mede apenas a preparação das evidências. Para avaliar a qualidade do relatório, repetir a análise completa sob condições estáveis e aplicar a mesma rubrica aos mesmos vídeos.
