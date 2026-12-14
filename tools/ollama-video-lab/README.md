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

Padrão: um frame a cada aproximadamente 3 segundos, até 60 frames distribuídos pelo vídeo. Até 60 minutos; `--interval` e `--max-frames` ajustáveis. Em um vídeo de uma hora, 60 frames representam apenas uma imagem por minuto. A síntese tem limite conservador de 24 KB de evidências e contexto solicitado de 32768 tokens; excedentes geram parcial, exigindo dividir o vídeo. É amostragem: cortes, texto rápido e movimento podem passar despercebidos. ASR vazio é inconclusivo. Não verifica alegações na internet nem identifica autor com garantia. O relatório permanece `awaiting_review`, nunca conclui a fila automaticamente.

## Evidências e auditoria

Saída privada em `~/Library/Application Support/Orca/video-lab/<execução>/`: metadata, frames, áudio, transcrição com tempos, respostas visuais, relatório, estado e hashes. Falhas preservam `partial_error` e parciais; exit code 1. Nenhum upload ou polling automático, integração com fila ou publicação no GitHub/Obsidian nesta versão. Revise e sanitize antes de publicar relatório próprio. Mídia/transcrição ficam privadas. Não selecione saída dentro do repo.

Teste: `python3 -m unittest discover -s tools/ollama-video-lab -p 'test_*.py'` a partir da raiz. Inclui extração real de vídeo sintético e inferência simulada; não valida qualidade de modelo real. Instalação/execução no Mac dependem de acesso local e ainda não foram confirmadas.
