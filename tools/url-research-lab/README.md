# URL Research Lab

[Catálogo](../../README.md) · [Wiki do fluxo](../../docs/wiki/URL-Research-Lab.md)

Ferramenta de terminal para transformar links e vídeos em um pacote de estudo rastreável. Funciona no Mac e Linux com Python 3.10+. O núcleo usa apenas a biblioteca padrão.

## O que faz

1. Recebe URL HTTP(S), vídeo/áudio local e referências oficiais adicionais.
2. Extrai texto de páginas acessíveis. Login, conteúdo dinâmico e bloqueios podem impedir a coleta.
3. Tenta baixar mídia pública com yt-dlp quando solicitado. Não usa cookies, conta ou contorna login.
4. Usa FFmpeg para extrair frames com timestamps e áudio mono de 16 kHz.
5. Transcreve localmente com Faster Whisper quando solicitado; revisão humana continua necessária.
6. Com `--research`, procura até cinco repositórios GitHub citados no texto/transcrição e consulta seus READMEs públicos. Não instala nem executa os projetos encontrados.
7. Com `--ai`, envia texto, transcrição e imagens amostradas à API OpenAI e produz resumo, observações, passos documentados/propostos e lacunas. Valida IDs de evidências e URLs das referências retornadas.
8. Gera Markdown, JSON, prompt, frames, manifesto SHA-256 e ZIP; PDF opcional com `--pdf`. Pode publicar o relatório em uma branch e abrir um pull request no GitHub.

A coleta sem IA não interpreta imagens. A ferramenta não tem busca geral na web nem identifica automaticamente URLs que só aparecem dentro dos frames. Nesse caso, leia o frame e forneça a documentação com `--reference`. A análise por IA pode ajudar a identificar nomes, mas isso não comprova a identidade de um projeto. Verifique a fonte oficial.

## Instalar no MacBook

Extraia o ZIP. No Terminal, entre na pasta desta ferramenta. Instale Python 3.10+; se usa Homebrew:

```bash
brew install python ffmpeg gh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-media.txt
```

A primeira transcrição baixa o modelo Whisper e pode demorar. Dependências têm intervalos de versão; não há lock multiplataforma. Se quiser apenas coletar páginas, não precisa de FFmpeg, yt-dlp ou Whisper.

## Usar

Só página e documentação, sem custo de API:

```bash
python lab.py run 'https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia' \
  --research --out "$HOME/Desktop/Ferramentas de IA/Analises/primeira"
```

Reel público, frames, transcrição e pesquisa de READMEs:

```bash
python lab.py run 'https://www.instagram.com/reel/ID/' \
  --download --transcribe --language pt --research \
  --out "$HOME/Desktop/Ferramentas de IA/Analises/reel-01"
```

Se o Instagram bloquear, baixe o vídeo pelos recursos disponíveis para você e use o arquivo local:

```bash
python lab.py run --media "$HOME/Downloads/video.mp4" \
  --transcribe --language pt \
  --reference 'https://github.com/OWNER/REPO' --research \
  --out "$HOME/Desktop/Ferramentas de IA/Analises/video-01"
```

`OWNER/REPO` e `ID` são marcadores: substitua pelos valores reais. A pasta de saída deve ser nova para preservar execuções anteriores. `--interval 3` solicita uma amostra a cada 3 segundos; quando ultrapassa `--max-frames` (padrão 16, máximo 24), as amostras são distribuídas pela duração. Padrão de duração máxima: 600 segundos; ajustável até 3600. Download limitado a 200 MB.

O arquivo `Iniciar.command` pergunta a URL e executa a coleta com download, sem IA nem transcrição. Se necessário, habilite com `chmod +x Iniciar.command`. O macOS pode exigir abrir pelo Terminal. Para o fluxo completo, use os comandos acima.

## Ativar análise com IA

Configure uma chave da OpenAI no Terminal. Ela fica apenas no ambiente do processo; não cole em comandos versionados nem em URLs:

```bash
read -s OPENAI_API_KEY
export OPENAI_API_KEY
```

Cole a chave quando o comando aguardar entrada e pressione Enter. Depois execute uma nova coleta adicionando `--ai`:

```bash
python lab.py run --media "$HOME/Downloads/video.mp4" \
  --transcribe --language pt --ai --pdf --model gpt-4.1-mini \
  --out "$HOME/Desktop/Ferramentas de IA/Analises/video-com-ia"
unset OPENAI_API_KEY
```

A API pode cobrar pelo uso. O modelo precisa aceitar imagens e JSON; disponibilidade depende da conta. Texto coletado, transcrição e frames são enviados à OpenAI somente com `--ai`. Áudio original não é enviado: a transcrição é local. São duas operações diferentes: extrair frames não significa que a IA os analisou.

Sem chave, modelo compatível ou conectividade, o pacote continua disponível com análise pendente. Sem áudio não há transcrição. Referências fornecidas são fontes, e não confirmações automáticas de alegações. O modelo pode cometer erros mesmo com IDs válidos; revise antes de aplicar comandos.

## Arquivos gerados

| Arquivo | Conteúdo |
|---|---|
| `RELATORIO.md` | Resumo e passo a passo quando houve IA; estado e limitações em todos os casos |
| `evidence.json` | Texto, URLs, hash da resposta, timestamps, transcrição e falhas |
| `RELATORIO.pdf` | Exportação opcional com `--pdf`, requer ReportLab |
| `analysis.json` | Resultado validado da IA, se concluído |
| `frames/` | Imagens JPEG amostradas |
| `PROMPT.txt` | Instruções para revisão em outro assistente |
| `manifest.json` | Tamanho e SHA-256 dos arquivos do pacote |
| `pacote.zip` | Relatório, evidências, prompt e frames; exclui mídia e áudio originais |

Mídia baixada e `audio.wav` permanecem na pasta local, fora do ZIP. Textos, transcrições e imagens também podem conter informações pessoais. Revise antes de compartilhar. Nenhum dado é enviado automaticamente ao GitHub.

## Publicar um relatório no GitHub

Após revisar os arquivos, autentique o GitHub CLI e selecione o repositório:

```bash
gh auth login
python lab.py publish \
  --folder "$HOME/Desktop/Ferramentas de IA/Analises/video-com-ia" \
  --repo AquinoDeveloper-code/ferramentas-de-trabalho-ia
```

Cria uma branch nova, salva relatório/JSON em `docs/analises/<data>/` e abre um PR. Não mescla automaticamente. Essa pasta forma o histórico documental versionado; a Wiki nativa do GitHub não é alterada. Adicione `--include-frames` somente se quiser publicar as imagens também. Originais de vídeo e áudio nunca são incluídos por esse comando. Em erro de permissão, a branch parcial é preservada; o comando informa falha sem expor respostas de autenticação.

## Validação e limites

```bash
python3 -m unittest discover -s . -p 'test_*.py' -v
```

Testes cobrem acesso bloqueado, chave ausente, saída existente, IDs e referências inválidos, passos sem evidência, descoberta de README, ZIP sem originais e publicação simulada. O teste de mídia usa FFmpeg real com vídeo e áudio sintéticos, quando instalado.

Validação desta entrega: coleta HTTP pública e FFmpeg reais; API de IA, transcrição Whisper, download autenticado e criação de PR são integrações opcionais que não foram executadas de ponta a ponta nesta entrega. O teste de publicação usa respostas simuladas. Instalar a ferramenta não fornece contas, chaves ou acesso a publicações privadas.

A ferramenta é local e operada por você. Não a exponha como serviço público de coleta de URLs sem controles adicionais de rede, isolamento e armazenamento.
