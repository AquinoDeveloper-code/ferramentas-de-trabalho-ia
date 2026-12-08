# Monta o pacote de postagem da leva de dicas: pastas por formato/data, legendas, calendario.csv, LEIA-ME e ZIP.
# Entrada: output/dicas/ (render-dicas.sh). Saída: examples/dicas-2026-12/ e examples/pacotes/dicas-marketing-2026-12.zip.
import csv, json, re, shutil, zipfile
from pathlib import Path

AQUI = Path(__file__).parent
REPO = AQUI.parent.parent
ORIGEM = AQUI / 'output' / 'dicas'
DESTINO = REPO / 'examples' / 'dicas-2026-12'
ZIP = REPO / 'examples' / 'pacotes' / 'dicas-marketing-2026-12.zip'
dados = json.loads((AQUI / 'src' / 'dicas' / 'dados.json').read_text(encoding='utf-8'))

# Duas semanas a partir de 08/12/2026. Horários são sugestão inicial, não dado de desempenho.
DIA_REEL = ['2026-12-08', '2026-12-10', '2026-12-12', '2026-12-15', '2026-12-17', '2026-12-19']
DIA_FEED = ['2026-12-09', '2026-12-11', '2026-12-14', '2026-12-16', '2026-12-18', '2026-12-21']
HORA = {'stories': '09:00', 'reels': '12:00', 'feed': '18:30'}
limpo = lambda t: t.replace('*', '')

def passos(d):
    return '\n'.join(f"{i + 1}. {p['t']}: {p['d']}" for i, p in enumerate(d['pontos']))

def legenda(d, formato):
    abre = f"{d['titulo']}." if formato == 'reels' else f"{d['titulo']}. Arraste para ver os três passos."
    return f"{abre}\n\n{passos(d)}\n\n{limpo(d['fecho'])}.\n\n{d['cta']}.\n\n{d['hashtags']}"

def alt(d, formato):
    lista = '; '.join(p['t'].lower() for p in d['pontos'])
    if formato == 'reels':
        return f"Vídeo vertical de 18 segundos com texto animado e sem narração. Título: “{d['titulo']}”. Mostra três passos: {lista}. Termina com a frase “{limpo(d['fecho'])}”."
    if formato == 'feed':
        return f"Carrossel de cinco imagens com texto. Capa: “{d['titulo']}”. As três imagens seguintes trazem os passos: {lista}. A última diz “{limpo(d['fecho'])}”."
    return f"Duas telas de Stories com texto. A primeira pergunta “{d['story']['pergunta']}”. A segunda resume: {'; '.join(x.lower() for x in d['story']['itens'])}."

def escreve(arq, texto):
    arq.parent.mkdir(parents=True, exist_ok=True)
    arq.write_text(texto, encoding='utf-8')

if DESTINO.exists():
    shutil.rmtree(DESTINO)
linhas = []
for i, d in enumerate(dados['dicas']):
    nome = f"{d['n']:02d}-{d['id']}"
    s = d['story']
    # Stories (mesmo dia do Reel, de manhã)
    p = DESTINO / 'stories' / f"{DIA_REEL[i]}_{nome}"
    p.mkdir(parents=True)
    for t in (1, 2):
        shutil.copy(ORIGEM / 'stories' / f"{d['id']}-tela-{t}.mp4", p / f"tela-{t}.mp4")
    sticker = f"Tela 1: enquete “{s['pergunta']}” com as opções “{s['enquete'][0]}” e “{s['enquete'][1]}”. Tela 2: {s['sticker2']}. Alternativa na tela 2: sticker de link para o Reel do dia."
    escreve(p / 'stickers.txt', f"STORIES · {d['titulo']}\nData sugerida: {DIA_REEL[i]} às {HORA['stories']}\n\nSTICKERS (coloque no espaço vazio abaixo da seta)\n- Tela 1: enquete.\n  Pergunta: {s['pergunta']}\n  Opções: {s['enquete'][0]} / {s['enquete'][1]}\n- Tela 2: {s['sticker2']}\n  Alternativa: sticker de link para o Reel do dia.\n\nTEXTO ALTERNATIVO\n{alt(d, 'stories')}\n")
    linhas.append([DIA_REEL[i], HORA['stories'], 'Stories', d['titulo'], ' | '.join(f"stories/{p.name}/tela-{t}.mp4" for t in (1, 2)), '', alt(d, 'stories'), sticker])
    # Reels
    p = DESTINO / 'reels' / f"{DIA_REEL[i]}_{nome}"
    p.mkdir(parents=True)
    shutil.copy(ORIGEM / 'reels' / f"{d['id']}.mp4", p / f"{d['id']}.mp4")
    escreve(p / 'legenda.txt', f"REELS · {d['titulo']}\nData sugerida: {DIA_REEL[i]} às {HORA['reels']}\n\nLEGENDA\n{legenda(d, 'reels')}\n\nTEXTO ALTERNATIVO\n{alt(d, 'reels')}\n")
    linhas.append([DIA_REEL[i], HORA['reels'], 'Reels', d['titulo'], f"reels/{p.name}/{d['id']}.mp4", legenda(d, 'reels'), alt(d, 'reels'), ''])
    # Feed (carrossel no dia seguinte)
    p = DESTINO / 'feed' / f"{DIA_FEED[i]}_{nome}"
    p.mkdir(parents=True)
    for n in range(1, 6):
        shutil.copy(ORIGEM / 'feed' / f"{d['id']}-0{n}.png", p / f"0{n}.png")
    escreve(p / 'legenda.txt', f"FEED (carrossel 4:5) · {d['titulo']}\nData sugerida: {DIA_FEED[i]} às {HORA['feed']}\n\nLEGENDA\n{legenda(d, 'feed')}\n\nTEXTO ALTERNATIVO\n{alt(d, 'feed')}\n")
    linhas.append([DIA_FEED[i], HORA['feed'], 'Feed (carrossel)', d['titulo'], ' | '.join(f"feed/{p.name}/0{n}.png" for n in range(1, 6)), legenda(d, 'feed'), alt(d, 'feed'), ''])

linhas.sort(key=lambda l: (l[0], l[1]))
with open(DESTINO / 'calendario.csv', 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f)
    w.writerow(['data', 'horario', 'formato', 'tema', 'arquivos', 'legenda', 'texto_alternativo', 'sticker'])
    w.writerows(linhas)

escreve(DESTINO / 'LEIA-ME.txt', """PACOTE DE POSTAGEM · DICAS DE MARKETING · 08 A 21/12/2026

O QUE TEM AQUI
- reels/    6 vídeos verticais 1080x1920, 18 s, com legenda.txt em cada pasta.
- stories/  6 sequências de 2 telas (1080x1920, 8 s cada), com stickers.txt em cada pasta.
- feed/     6 carrosséis de 5 imagens 1080x1350 (4:5), com legenda.txt em cada pasta.
- calendario.csv  18 linhas: data, horário, formato, tema, arquivos, legenda, texto alternativo e sticker.
Cada pasta começa pela data sugerida (AAAA-MM-DD) e pelo número do tema.

COMO PROGRAMAR
1. Abra o calendario.csv (Numbers, Excel ou Google Planilhas; separador vírgula, UTF-8) e ajuste datas e horários.
2. Meta Business Suite: Planejador > Criar. Escolha Reel, Story ou Post, envie os arquivos da pasta do dia,
   cole a legenda do legenda.txt, cole o texto alternativo nas opções de acessibilidade e toque em Programar.
   No carrossel, envie as imagens na ordem 01 a 05.
3. Buffer e Metricool: o calendario.csv serve de roteiro. Para importação em massa, copie as colunas para o
   modelo de planilha que cada ferramenta pede; os nomes de coluna deles são diferentes.
4. Stories: enquete e caixinha de perguntas costumam entrar só pelo app do Instagram. Se o agendador não
   oferecer esses stickers, programe um lembrete e publique pelo app, colocando o sticker no espaço vazio
   abaixo da seta.

ANTES DE POSTAR
- Os horários (09:00 Stories, 12:00 Reels, 18:30 Feed) são um ponto de partida. Troque pelos horários em que
  o seu público está ativo, vistos nos Insights do perfil.
- Os vídeos têm trilha sintetizada e não têm narração. Se preferir, troque por um áudio da biblioteca do Instagram.
- As legendas terminam com um convite genérico ("Salve..."). Acrescente o seu @ ou o seu link se quiser.
- Nenhum número, cliente ou resultado foi inventado: as dicas vêm dos guias do repositório.
""")

ZIP.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for arq in sorted(DESTINO.rglob('*')):
        if arq.is_file():
            z.write(arq, Path('dicas-marketing-2026-12') / arq.relative_to(DESTINO))
print(f"{len(linhas)} postagens · {sum(1 for _ in DESTINO.rglob('*') if _.is_file())} arquivos · ZIP {ZIP.stat().st_size / 1048576:.1f} MB")
