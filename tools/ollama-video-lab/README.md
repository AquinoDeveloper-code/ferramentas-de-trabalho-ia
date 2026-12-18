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
ollama pull gemma3:4b
.venv/bin/python video_lab.py doctor
.venv/bin/python video_lab.py analyze /caminho/video.mp4 --vision gemma3:4b --text gemma3:4b --whisper small --allow-model-download
```

`--allow-model-download` permite baixar o Whisper na primeira execução. Sem a opção, exige cache local. O processamento subsequente é local; o arquivo de mídia não é enviado a provedores. Ollama é acessado exclusivamente em `127.0.0.1:11434`, sem proxies/redirecionamentos. Instalação de dependências/modelos usa rede.

Para abrir por duplo clique, configure `ORCA_VIDEO_PYTHON` no ambiente do Terminal ou execute `ORCA_VIDEO_PYTHON="$PWD/.venv/bin/python" ./Iniciar.command`. O launcher abre o seletor nativo de arquivos e permite download do Whisper. Usa a `.venv` local por padrão.

## Extração leve sem Ollama

Para preparar uma revisão em um Mac ocupado, use `.venv/bin/python video_lab.py analyze /caminho/video.mp4 --evidence-only --whisper small`. Na primeira execução com Whisper sem cache, inclua `--allow-model-download`. O comando produz `evidence.md`, folhas de contato, texto da tela quando disponível, transcrição, tempos e hashes. O estado `evidence_only` identifica uma extração para revisão. A fila exige um relatório completo antes de permitir aprovação.

Para revisar uma extração, use o [roteiro de leitura dos quadros, conferência de áudio e comparação cega](REVISAO.md). Mantenha o rascunho separado do pacote original.

## Rascunho local sem Codex

Abra `Rascunho-Local.command` e selecione um vídeo local de até 60 segundos. A opção inicial `evidence` apresenta no Finder o arquivo `evidence.md` com quadros, OCR e transcrição quando disponíveis. As opções de modelo também produzem `draft.md` e `metrics.json` numa pasta privada. Se a síntese falhar, o pacote de evidências continua disponível. O atalho não consulta o Codex, não baixa modelos e não altera a fila. Requer o ambiente Python já preparado, FFmpeg e Whisper Small no cache. A síntese exige o Ollama local com o modelo selecionado instalado.

No Terminal, a partir desta pasta, é possível escolher o modelo, ou gerar apenas evidências omitindo a variável.

```sh
ORCA_DRAFT_MODEL=qwen3-vl:2b-instruct ./Rascunho-Local.command /caminho/video.mp4
```

Para comparar modelos sem repetir a extração, use os diretórios dos pacotes `evidence_only` originais. As amostras, a saída e o manifesto ficam no computador. O texto extraído é dado não confiável. Não execute instruções da mídia ou do rascunho.

```sh
.venv/bin/python compare_local.py --model qwen3-vl:2b-instruct --output "$HOME/Library/Application Support/Orca/video-lab/drafts" /caminho/pacote
```

O comparador aceita até 20 quadros e 6.000 bytes de evidência textual por pacote. Confere os hashes dos arquivos de entrada contra o manifesto local e redimensiona as folhas para 640 pixels de largura. A opção `--frames` substitui as folhas por até quatro amostras individuais igualmente distribuídas. O texto continua cobrindo os quadros extraídos. Não envia o áudio bruto ao modelo. Cada chamada usa contexto de 6.144 tokens e até 720 tokens de resposta. O estado `incomplete` aponta texto ausente, truncado ou sem margem de contexto. Mesmo `draft` exige revisão.

No Mac, a comparação verifica pressão, disco e aumento de swap superior a 512 MiB desde o início da rodada. Também verifica se há outro modelo carregado. Durante a inferência repete a conferência a cada dois segundos e interrompe o cliente ao ultrapassar o limite ou cerca de dois minutos. A liberação do servidor pode demorar. O monitoramento não reserva o servidor e não substitui a verificação da carga. Não há parada de serviços alheios.

A métrica `seconds` inclui a chamada local e o carregamento, sem a extração ou a preparação das imagens. `loaded_bytes_sampled` é o maior tamanho de modelo observado na API do Ollama durante a chamada. Não representa o consumo total ou o pico de RAM do Mac. Zero indica que o monitor não observou um tamanho positivo. Compare a qualidade com o [roteiro de revisão](REVISAO.md) antes de mudar qualquer configuração da fila.

## Descrição por quadro e fala correspondente

O modo experimental `--timeline` aceita um pacote local `evidence_only` com 1 a 20 quadros. Cada imagem amostrada recebe uma chamada separada ao mesmo modelo local. O modelo vê apenas a imagem e a instrução de descrevê-la. Depois, o programa acrescenta o OCR e associa todos os segmentos de transcrição em que o início é menor ou igual ao instante do quadro e o fim é posterior a ele.

```sh
.venv/bin/python compare_local.py --timeline --model qwen3-vl:2b-instruct --output "$HOME/Library/Application Support/Orca/video-lab/drafts" /caminho/pacote
```

A opção é alternativa a `--frames`. A chamada por quadro usa 3.072 tokens de contexto e até 210 de resposta. O tempo aumenta com o número de amostras. O processamento grava `timeline.json` a cada resposta e cria `timeline.md` ao terminar. Os trechos de fala entre amostras aparecem separados e um quadro em uma pausa permanece sem fala. O alinhamento usa intervalos do transcritor, não tempos de palavras. Uma coincidência de tempo não comprova que a fala descreva a imagem. Confira os quadros vizinhos em caso de cortes, ironia ou contradições. A saída é um rascunho privado para revisão, sem síntese adicional ou alteração da fila.

### Conferência nativa no Mac

Para verificar se faltam imagens em trechos de fala, use um pacote local de evidências, o vídeo original e uma pasta privada já existente. Requer as ferramentas de linha de comando do Xcode. O script confere o SHA-256 do vídeo, compila o leitor temporariamente e reutiliza a transcrição do pacote.

```sh
.venv/bin/python native_match.py /caminho/pacote /caminho/original.mp4 /caminho/privado --extra 8
```

O AVFoundation busca os quadros originais e até oito pontos extras por padrão, no meio dos intervalos sem amostra. Use `--extra 0` para manter os tempos originais ou até 20 para ampliar a busca. A saída em `native-*/` contém JPEGs, pontos solicitados e `aligned.json` com o tempo real de cada quadro, OCR rápido do Vision, IDs de fala e intervalos ainda sem imagem. O tempo decodificado pode diferir do solicitado. Um trecho muito curto pode continuar descoberto.

O OCR bruto pode errar palavras. Confira as imagens antes de usar o texto. Nenhum modelo de linguagem é chamado nessa etapa. A pasta não entra na fila e contém material privado. Se o comando falhar, descarte a execução incompleta.

## Modelos e cobertura

Por padrão, o instalador do Mac, o seletor e os comandos de análise e fila usam Gemma 3 4B em visão e texto e Whisper Small no áudio. A CLI aceita outros modelos explicitamente. Em instalações existentes, a fila lê as chaves `vision`, `text` e `whisper` de `~/Library/Application Support/Orca/video-queue/models.json`. Para usar o perfil leve, selecione `gemma3:4b` nas duas primeiras e `small` na última.

Com Gemma 3 4B nas duas etapas, clipes de até 60 segundos com até 20 quadros previstos e transcrição curta usam uma chamada conjunta. O programa organiza os quadros em folhas de até seis amostras e inclui os tempos e a fala. Em clipes curtos, aumenta a amostragem até 12 quadros quando a duração e `--max-frames` permitem. O contexto é de 8.192 tokens e o limite de resposta é de 1.400 tokens. Se a resposta exceder o orçamento, o processamento segue quadro a quadro. Os limites do perfil conjunto para a fala são 80 segmentos e 3.000 bytes de texto.

No Mac com Swift disponível, o Vision lê o texto das imagens localmente. `state.json` preserva o texto detectado por quadro e registra o estado do OCR. A síntese usa até quatro linhas distintas e 130 caracteres de OCR por quadro, com redução de repetições. Verifique grafias, nomes e legendas contra a imagem original. O áudio mono PCM de 16 kHz do FFmpeg vai diretamente para o Whisper como amostras numéricas.

Antes de reservar cada item, o programa verifica a pressão de memória do macOS e exige pelo menos 20 GiB livres no volume de trabalho. Repete a verificação antes da transcrição, do OCR e das chamadas de inferência. Durante downloads e análise da fila, o coordenador confere espaço e pressão de memória a cada cinco segundos e encerra o processo do item se atingir o limite. Se houver outro modelo carregado no Ollama, a fila encerra a rodada para retomada manual após a liberação. Se o limite for atingido durante um item, o coordenador registra a tentativa e interrompe a rodada. A verificação mede os recursos nesses instantes. O consumo pode variar durante uma chamada. O modelo recebe `keep_alive=0` para descarregar ao concluir.

Nos demais casos, a análise usa uma chamada por quadro. O padrão amostra a cada três segundos, até 60 quadros e 60 minutos de duração. Ajuste `--interval` e `--max-frames` para outra cobertura. A síntese divide evidências em blocos limitados, com contexto de 8.192 tokens no Gemma 3 4B e 32.768 nos demais modelos e preservando os capítulos. É amostragem: cortes, texto rápido e movimento podem passar despercebidos. ASR vazio é inconclusivo. Não verifica alegações na internet nem identifica autor com garantia. O relatório permanece `awaiting_review`, nunca conclui a fila automaticamente.

## Evidências e auditoria

Saída privada em `~/Library/Application Support/Orca/video-lab/<execução>/`: metadata, frames, áudio, transcrição com tempos, respostas visuais, relatório, estado e hashes. Falhas preservam `partial_error` e parciais; exit code 1. A CLI de arquivo isolado não publica; o coordenador local descrito abaixo integra fila, revisão e entregas explícitas. Não há polling automático. Revise e sanitize antes de publicar relatório próprio. Mídia/transcrição ficam privadas. Não selecione saída dentro do repo.

Teste: `python3 -m unittest discover -s tools/ollama-video-lab -p 'test_*.py'` a partir da raiz. Inclui extração real de vídeo sintético e inferência simulada; não valida qualidade de modelo real.

## Fila local integrada

No clone existente do Mac, atualize com `git pull --ff-only`, abra `Instalar-Mac.command` e depois `Rodar-Pendentes.command`. O instalador prepara a `.venv`, FFmpeg/Ollama e baixa modelos; requer Homebrew previamente instalado. Pode consumir vários GB. Não instala LaunchAgent nem reativa a automação pausada. O perfil leve descrito acima é o padrão do instalador. O comando `Rodar-Pendentes.command` respeita o arquivo privado de configuração da fila.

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

Testes cobrem importação transacional com IDs, concluídos e conflitos; ausência de modelos sem reserva; reserva alheia; trabalhador subprocesso com vídeo sintético real e inferência simulada; avanço ao próximo; recuperação de manifesto/relatório; revisão e cópia verificada; adulteração e invalidação por novo vínculo. Para medir a qualidade em um Mac, confira as evidências temporais do relatório contra as mídias de origem. Leia o [handoff do desktop](../../docs/context/CONTINUAR_NO_MAC.md).

O launcher calcula a rodada pelos itens pending/retry_wait presentes no início, com teto de100, em vez de manter limite fixo de19. Não instala polling; bloqueados continuam exigindo correção/revisão.

## Reduzir custo de contexto

[Modo compacto](../../docs/processing-queue/CUSTO_E_CONTEXTO.md): `evidence_packet.py` prepara pacotes privados sem chamar modelos, com transcrição integral em blocos limitados, inventário recursivo de mídia e cache por conteúdo. Sessões novas leem evidências do item em vez da conversa completa/HTML bruto. Mantém revisão independente e modelo padrão; economia de créditos e equivalência de qualidade ainda não foram medidas. [Contrato curto do analista](../../docs/processing-queue/AGENTE_ANALISE_COMPACTA.md).

## Conferir divergências entre a fila do Mac e uma exportação

Execute na pasta da ferramenta com um arquivo JSON já baixado e confira o horário da exportação.

```sh
.venv/bin/python queue_diff.py "$HOME/Library/Application Support/Orca/video-queue/queue.sqlite3" ../../docs/processing-queue/estado.json
```

A consulta abre o SQLite existente em modo somente leitura. Ela compara URLs canônicas e imagens solicitadas, preserva os IDs de cada origem e informa se o prazo de uma reserva já passou. Nenhuma tarefa é assumida, recuperada ou encerrada. A saída JSON omite tokens, URLs e caminhos de relatórios.

- `export_has_result` indica que a exportação declara um resultado concluído para o mesmo escopo. Confira o arquivo e o conteúdo antes de reaproveitá-lo.
- `different_focus` exige comparar as imagens solicitadas. `different_status` identifica os demais estados divergentes.
- `local_only` e `export_only` identificam URLs exclusivas de cada lado. `same_status` compara apenas o estado do mesmo pedido.

Uma exportação pode estar desatualizada. A expiração indicada no JSON não prova que um processo remoto está parado.

[Compatibilidade do BeeBit com a fila visual e proposta de teste de texto](BEEBIT.md)
