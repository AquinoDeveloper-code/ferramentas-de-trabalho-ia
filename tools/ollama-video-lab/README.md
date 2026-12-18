# Ollama Video Lab — Mac

Extrai vídeo local em evidências com horário, analisa frames com Ollama Vision, transcreve áudio com Whisper local e produz relatório Markdown detalhado com manifesto SHA-256. Não usa o Codex para inferência. Ollama recebe imagens/texto; a transcrição é responsabilidade do faster-whisper.

## Preparação no Mac

Instale Python 3.10+, FFmpeg e Ollama. No diretório desta ferramenta:

```sh
brew install ffmpeg ollama
ollama serve
# Em outro Terminal:
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
ollama pull qwen3-vl:8b
ollama pull qwen3:8b
.venv/bin/python video_lab.py doctor
.venv/bin/python video_lab.py analyze /caminho/video.mp4 --allow-model-download
```

`--allow-model-download` permite baixar o Whisper na primeira execução. Sem a opção, exige cache local. O processamento subsequente é local; o arquivo de mídia não é enviado a provedores. Ollama é acessado exclusivamente em `127.0.0.1:11434`, sem proxies/redirecionamentos. Instalação de dependências/modelos usa rede.

Para abrir por duplo clique, configure `ORCA_VIDEO_PYTHON` no ambiente do Terminal ou execute `ORCA_VIDEO_PYTHON="$PWD/.venv/bin/python" ./Iniciar.command`. O launcher abre o seletor nativo de arquivos e permite download do Whisper. Usa a `.venv` local por padrão.

## Modelos e cobertura

Qwen3-VL 8B é a opção inicial de visão; Qwen3 8B faz síntese. Referências: [Qwen3-VL](https://ollama.com/library/qwen3-vl), [Qwen3](https://ollama.com/library/qwen3), [Gemma3](https://ollama.com/library/gemma3). Não há ranking universal nem benchmark neste Mac. `--vision gemma3:4b` é uma alternativa menor; modelos maiores exigem memória livre e teste local. `doctor` informa RAM no macOS e modelos instalados. Sem RAM/GPU confirmadas, não garantimos que os padrões caibam. Whisper large-v3 roda em CPU int8, podendo ser lento; `--whisper small` reduz custo com possível perda de precisão.

Padrão: um frame a cada aproximadamente 3 segundos, até 60 frames distribuídos pelo vídeo. Até 60 minutos; `--interval` e `--max-frames` ajustáveis. Em um vídeo de uma hora, 60 frames representam apenas uma imagem por minuto. A síntese divide evidências em blocos limitados, solicitando contexto de 32768 tokens por chamada e preservando os capítulos. É amostragem: cortes, texto rápido e movimento podem passar despercebidos. ASR vazio é inconclusivo. Não verifica alegações na internet nem identifica autor com garantia. O relatório permanece `awaiting_review`, nunca conclui a fila automaticamente.

## Evidências e auditoria

Saída privada em `~/Library/Application Support/Orca/video-lab/<execução>/`: metadata, frames, áudio, transcrição com tempos, respostas visuais, relatório, estado e hashes. Falhas preservam `partial_error` e parciais; exit code 1. A CLI de arquivo isolado não publica; o coordenador local descrito abaixo integra fila, revisão e entregas explícitas. Não há polling automático. Revise e sanitize antes de publicar relatório próprio. Mídia/transcrição ficam privadas. Não selecione saída dentro do repo.

Teste: `python3 -m unittest discover -s tools/ollama-video-lab -p 'test_*.py'` a partir da raiz. Inclui extração real de vídeo sintético e inferência simulada; não valida qualidade de modelo real. Instalação/execução no Mac dependem de acesso local e ainda não foram confirmadas.

## Fila local integrada

No clone existente do Mac, atualize com `git pull --ff-only`, abra `Instalar-Mac.command` e depois `Rodar-Pendentes.command`. O instalador prepara a `.venv`, FFmpeg/Ollama e baixa modelos; requer Homebrew previamente instalado. Pode consumir vários GB. Não instala LaunchAgent nem reativa a automação pausada. A escolha inicial usa RAM: abaixo de 16 GiB, Gemma3 4B/Qwen3 4B; a partir disso, Qwen3-VL 8B/Qwen3 8B. É uma heurística, não garantia de desempenho ou capacidade. Os modelos são descarregados após cada chamada para reduzir concorrência na memória. Whisper `small` é o padrão do launcher para viabilidade em CPU; aumente após medir no Mac.

A importação preserva IDs e concluídos e não renumera pedidos. A base local fica em `~/Library/Application Support/Orca/video-queue/queue.sqlite3`. A base Cloud continua separada: não existe sincronização SQLite bidirecional. Conflitos de ID, mudança de foco e conclusões remotas divergentes interrompem a importação para reconciliação. Não execute outro processador sobre essa base fora deste coordenador.

O coordenador reserva via Queue, inicia um **subprocesso analista separado**, renova lease durante coleta/análise e libera a reserva como `blocked/awaiting_human_review` quando o relatório fica pronto. Isso permite analisar o próximo sem manter reserva presa durante a revisão humana. Falhas de análise ficam `retry_wait` com backoff; fonte indisponível fica `blocked/source_unavailable`; escopo não suportado pede entrada. SIGTERM/Ctrl+C encerram o filho antes de registrar estado. O filho herda o lock do coordenador, renova lease e verifica o pai: queda abrupta não libera o lock enquanto o analista continuar vivo. Resultados completos são reutilizados após interrupção; um novo vínculo manual invalida o resultado anterior sem apagar seus arquivos.

Downloads públicos usam yt-dlp, sem cookies, login ou automação de comentários/DMs. O acesso pode falhar no Instagram. Esta versão automatiza **Reels com vídeo**. Threads share pode receber um vídeo local associado explicitamente pelo operador; sem isso fica pedindo entrada. Perfis e posts/carrosséis exigem outro coletor de imagens e não são substituídos por vídeo nem marcados como concluídos.

A síntese agora divide evidências extensas em blocos limitados e conserva cada capítulo no relatório, sem descartar transcrição para caber no contexto. Persistem limites da amostragem visual e da transcrição automática.

### Operação no Terminal do Mac

A partir desta pasta:

```sh
.venv/bin/python local_queue.py import
.venv/bin/python local_queue.py status
.venv/bin/python local_queue.py run --download --max-items 19 --whisper small --allow-model-download
# Se a coleta pública falhar, associe um vídeo real ao ID correspondente:
.venv/bin/python local_queue.py bind 87 /caminho/video.mp4
.venv/bin/python local_queue.py run --max-items 1 --whisper small --allow-model-download
```

O limite de cada análise é duas horas por padrão (`--item-timeout`), com heartbeat; o limite da rodada é por número de itens. As chamadas Ollama têm timeout individual de 600 segundos. Depois de falha transitória, outra execução só retoma itens cujo backoff venceu; não há polling instalado. Para tentativa manual explícita: `local_queue.py retry ID`.

### Revisão e destinos

Leia os caminhos de relatório exibidos no resultado. Confira origem, cobertura visual, áudio, IDs e afirmações; prepare uma versão própria sanitizada fora do repo, sem transcrição integral de terceiros, mídia, logs ou informações pessoais. A aprovação abaixo é uma ação explícita do revisor, não um julgamento automático do modelo:

```sh
.venv/bin/python local_queue.py review 87 --report /caminho/relatorio-sanitizado.md --note 'Revisei origem, evidências, cobertura e dados públicos deste relatório.'
.venv/bin/python local_queue.py deliver --vault "$HOME/Documents/Lucas/Consultoria/auditoria"
.venv/bin/python local_queue.py publish
```

`review` só conclui uma execução completa com manifesto íntegro e mesmo escopo; ASR vazio inconclusivo impede aprovação. `deliver` exige pasta real existente, evita sobrescrever nota diferente e confere o SHA de cada cópia com recibo privado. A entrega é cópia de Markdown ao diretório: não é confirmação de ingestão/indexação por Obsidian Sync.

`publish` usa a autenticação Git já configurada no Mac. Exige worktree limpa, origin autorizado, branch main e alinhamento com origin/main; não envia commits locais alheios. Publica somente relatórios aprovados, snapshot/tabela **locais separados** em `docs/processing-queue/local-mac/` e diário sanitizado. Não altera o snapshot operacional Cloud. Confirma SHA remoto; em falha preserva o commit e permite nova chamada `publish` retomar o envio. Sem force-push, descarte de alterações ou fusão automática de divergências. Os recibos são independentes por destino; não há integração Hub nesta ferramenta.

### Validação desta entrega

Testes cobrem importação transacional com IDs, concluídos e conflitos; ausência de modelos sem reserva; reserva alheia; trabalhador subprocesso com vídeo sintético real e inferência simulada; avanço ao próximo; recuperação de manifesto/relatório; revisão e cópia verificada; adulteração e invalidação por novo vínculo. Ainda não demonstram qualidade de inferência Ollama real, acesso ao Instagram no Mac, instalação SSH ou sincronização do cofre real. Leia o [handoff do desktop](../../docs/context/CONTINUAR_NO_MAC.md).

O launcher calcula a rodada pelos itens pending/retry_wait presentes no início, com teto de100, em vez de manter limite fixo de19. Não instala polling; bloqueados continuam exigindo correção/revisão.

## Reduzir custo de contexto

[Modo compacto](../../docs/processing-queue/CUSTO_E_CONTEXTO.md): `evidence_packet.py` prepara pacotes privados sem chamar modelos, com transcrição integral em blocos limitados, inventário recursivo de mídia e cache por conteúdo. Sessões novas leem evidências do item em vez da conversa completa/HTML bruto. Mantém revisão independente e modelo padrão; economia de créditos e equivalência de qualidade ainda não foram medidas. [Contrato curto do analista](../../docs/processing-queue/AGENTE_ANALISE_COMPACTA.md).
