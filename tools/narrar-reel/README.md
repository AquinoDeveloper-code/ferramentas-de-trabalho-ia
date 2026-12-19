# Narrar Reel

Narra um vídeo curto (Reel, Short, TikTok) com **fala contínua** e reajusta o tempo de cada cena para entrar junto com a frase certa.

## Por que

Gravar uma frase por arquivo e colar com pausas fixas deixa a voz robótica: a entonação recomeça a cada frase. Aqui o texto inteiro é falado de uma vez. A ferramenta lê o tempo de cada frase (a legenda que o `edge-tts` gera) e estica ou encolhe cada cena do vídeo para acompanhar a fala. O vídeo final fica do tamanho da fala.

## Requisitos

- Python 3.10+
- `ffmpeg` no PATH (ou `--ffmpeg /caminho/ffmpeg`)
- `edge-tts`: `pip install edge-tts`

O `edge-tts` usa o serviço de voz online da Microsoft: **o texto sai da sua máquina**. Não use com texto confidencial.

## Uso

```bash
python3 narrar_reel.py exemplo.json --so-audio   # só os áudios e os tempos de cada frase
python3 narrar_reel.py exemplo.json              # vídeo narrado por voz, em ./saida
```

## Configuração (`exemplo.json`)

| Campo | O que é |
|---|---|
| `video` | Vídeo sem áudio, com as cenas já montadas |
| `texto` | O texto inteiro da narração. Cada frase termina em `.`, `?` ou `!` |
| `cenas` | Segundo em que cada cena começa no vídeo original, mais o fim do vídeo. Ex.: `[0, 4, 8, 12, 16]` são 4 cenas |
| `frase_que_abre_cada_cena` | Para cada cena depois da primeira, o número (a partir de 1) da frase que deve começar junto com ela |
| `vozes` | Uma ou mais vozes. `velocidade` (ex.: `+20%`) e `tom` (ex.: `-3Hz`) são opcionais |
| `atraso_inicial` | Segundos de silêncio antes da fala (padrão 0,3) |
| `folga_final` | Segundos depois da última frase (padrão 0,8) |
| `saida`, `prefixo`, `fps` | Pasta, nome e quadros por segundo da saída |

Para listar as vozes: `edge-tts --list-voices`. As que soaram mais naturais em português nos nossos testes foram `pt-BR-AntonioNeural` e as multilíngues (`*MultilingualNeural`) com velocidade de +20%.

## Limites

- Cenas muito encurtadas passam rápido demais para ler: a saída mostra o fator por cena (abaixo de 0,6 vale revisar o texto ou a cena).
- O exemplo não traz vídeo: `exemplo-sem-audio.mp4` é o seu vídeo.
- Ninguém avalia a qualidade da voz por você: ouça antes de publicar.
- Se o texto virar um número de frases diferente do esperado, a ferramenta para e avisa.
