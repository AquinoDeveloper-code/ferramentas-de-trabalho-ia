# Corte 30s — "O vestido que cabe ou o que você quer?" (Ítalo Araújo, nutricionista em Brasília)

- **Original:** `.mov` 576×1024 (vertical 9:16), 30 fps, H.264 + AAC, **108,7 s**
- **Final:** `nutricionista-vestido-2027-corte-30s.mp4` — 576×1024, 30 fps, H.264 + AAC 160k, **29,8 s**, faststart
- **Guias usados:** `docs/guias/08-edit-ia-pro` (prompt "Edição do bruto") + regras de corte/legenda de `docs/guias/31-modo-editor-ia`; export conforme `docs/guias/18-ffmpeg-compatibilidade`.
- **Transcrição:** faster-whisper `small` (CTranslate2 int8), offline, com timestamps por palavra. Nomes revisados pelos letreiros do vídeo ("Ítalo Araújo").

## Mensagem central

Quem passa o ano adiando ("segunda eu começo") chega no fim do ano sem caber na roupa que quer. A solução é acompanhamento com nutricionista (Ítalo Araújo, Brasília), com prova social (antes/depois) e o chamado: *seu 2027 começa com a sua decisão agora — vai esperar até quando?*

## Prompt refinado (usado na edição)

```
Edite o vídeo anexado (vertical 576×1024, 108 s, anúncio do nutricionista Ítalo Araújo em Brasília)
para um Reel vertical de no máximo 30 s. Use só ferramentas locais (ffmpeg + whisper offline).

1. Inspecione a mídia (proporção, fps, duração, áudio) e preserve o original; gere saída nova.
2. Transcreva com timestamps por palavra; corrija nomes pelos letreiros na tela ("Ítalo Araújo").
3. Mensagem central: "o vestido que cabe ou o que você quer?" → adiar a mudança o ano todo
   → buscar nutricionista → prova social → decisão agora para 2027.
4. Estrutura: gancho (0–3 s: dor + pergunta do vestido) → conflito (desleixo, 5 promessas)
   → solução (nutricionista, nome e cidade) → prova (antes/depois) → CTA ("Seu 2027 começa
   com a sua decisão" + "Vai esperar até quando?").
5. Cortes: remova repetições ("eu te ajudo", "não entra" repetido, "o que eu fiz?"), discussões
   laterais e o bloco final redundante. Corte só entre frases (pausas/gaps do whisper),
   nunca no meio de palavra; preserve o sentido e as negações. Fades de áudio de 30–40 ms
   em cada junção para evitar estalos.
6. Mantenha sincronia A/V (trim + atrim juntos, concat). O vídeo já tem legendas e letreiros
   queimados: NÃO duplique legendas; só reponha o letreiro do gancho, que se perde no corte,
   no topo, sem cobrir rostos nem as legendas originais.
7. Exporte MP4 H.264 yuv420p + AAC, 30 fps, +faststart. Confira duração ≤ 30 s, frames-chave
   e re-transcreva a saída para validar clareza e ordem das falas. Não publique.
```

## Cortes feitos (timestamps do original → final)

| # | Original | Final | Fala | Função |
|---|---|---|---|---|
| 1 | 4.78–5.66 | 0.00–0.88 | "O vestido não entra!" | Gancho (+ letreiro "O vestido que cabe / ou o que você quer?" 0–2,6 s) |
| 2 | 14.24–16.98 | 0.88–3.62 | "Eu olho no espelho, não gosto do que eu vejo. Eu vejo as fotos, eu tô imensa." | Dor |
| 3 | 31.95–34.05 | 3.62–5.72 | "Você se desleixou o ano todo." | Conflito |
| 4 | 53.15–58.99 | 5.72–11.56 | "Esse ano você já me prometeu cinco vezes que ia mudar e nunca mudou. — Então o que eu faço? — Busca nutricionista." | Conflito → virada (letreiro "5x") |
| 5 | 61.12–70.98 | 11.56–21.42 | "O Ítalo Araújo, nutricionista esportivo que atende aqui em Brasília. Todas essas mulheres... chegaram na sua melhor versão." | Solução + prova social (antes/depois) |
| 6 | 80.76–86.40 | 21.42–27.06 | "O corpo que você quer em 2027, a roupa que você quer usar, começa com a sua decisão agora." | Mensagem / CTA |
| 7 | 104.85–107.60 | 27.06–29.81 | "Hoje eu me sinto bem. E você, vai esperar até quando?" | Fechamento |

**Removido:** abertura lenta (0–4,7), "eu te ajudo"/"não entra" repetidos, "você tá linda / não tô linda", "coloque um que te sirva" e a discussão (17–31,9), lista "não faz atividade…" e "2027 vai ser diferente / segunda-feira" (34–53, coberta pelo "5 vezes"), "tem alguém pra indicar? / tenho", explicação de continuidade (71–80,7) e o bloco "físico é reflexo… Natal… praia… te espero aqui" (86,4–104,8).

**Legendas:** o original já tem legendas por palavra e letreiros queimados, que acompanham os cortes; não foram adicionadas novas para não duplicar. Só o letreiro do gancho foi reposto (Poppins Bold, topo, 0–2,6 s).

## Verificação

- `ffprobe`: vídeo 29,80 s / áudio 29,82 s, 576×1024, h264 + aac.
- Re-transcrição da saída confere a ordem e a integridade das falas (nenhuma palavra cortada).
- Contact sheet a cada 1,5 s conferida: gancho legível, sem sobrepor rostos/legendas; letreiros "5x", "Ítalo Araújo", antes/depois, "Seu 2027 começa…" e "Vai esperar até quando?" presentes.
- Junções têm salto de música de fundo (trilha original mixada com a voz); se incomodar, substituir por trilha nova contínua.

## Comando ffmpeg

```bash
SEGS="4.78:5.66 14.24:16.98 31.95:34.05 53.15:58.99 61.12:70.98 80.76:86.40 104.85:107.60"
# para cada segmento: [0:v]trim=a:b,setpts=PTS-STARTPTS ; [0:a]atrim=a:b,asetpts=PTS-STARTPTS,afade in 0.03 / out 0.04
# concat=n=7:v=1:a=1 → drawtext (gancho, enable='lt(t,2.6)') → format=yuv420p
ffmpeg -i ORIGINAL.mov -filter_complex "<grafo acima>" -map "[ov]" -map "[ca]" -r 30 \
  -c:v libx264 -preset slow -crf 19 -profile:v high -c:a aac -b:a 160k -movflags +faststart \
  nutricionista-vestido-2027-corte-30s.mp4
```

## Transcrição completa do original (whisper small, revisada)

```
[0.00–3.50]  Eu acho que esse vestido lindo, vermelho, que eu tanto amo.
[3.66–4.56]  Amor! / Oi, amor!
[4.84–5.60]  O vestido não entra!
[5.80–6.80]  Eu te ajudo. / Me ajuda.
[7.12–9.52]  Mas ele não entra mesmo assim. / Eu te ajudo. / Ai!
[9.88–11.16] Ele não entra, eu tô horrível.
[11.32–13.96] Você tá linda! / Eu não tô linda! O vestido não cabe.
[14.30–16.92] Eu olho no espelho, não gosto do que eu vejo. Eu vejo as fotos, eu tô imensa.
[17.16–18.24] Ai, o que que eu faço?
[18.48–20.38] Então coloque um que te sirva.
[20.50–24.14] Mas eu não quero um que me cabe. (Hoje em dia?) quase nada me cabe. Eu queria esse que era tão lindo.
[24.38–26.84] Pega um grande, porque o vestido grande te serve.
[27.02–31.76] Nossa, você é muito insensível. O que que eu fiz? Por que que eu mereço essas roupas grandes?
[32.02–33.96] Você se desleixou o ano todo.
[34.36–39.80] Não faz atividade, não come direito. Não buscou resolver a sua vida, não buscou uma solução.
[39.98–42.46] Como que você quer que esse vestido pequeno te sirva?
[42.56–48.84] Mas 2027 vai ser diferente, você vai ver. Eu vou começar a dieta segunda-feira. E ano que vem eu vou emagrecer. Eu prometo.
[49.10–52.70] Você sempre fala que vai começar na segunda-feira e nunca começa.
[53.20–56.94] Esse ano você já me prometeu cinco vezes que ia mudar e nunca mudou.
[57.04–58.96] Então o que que eu faço? — Busca nutricionista.
[59.02–61.04] Mas você tem alguém para me indicar? — Tenho.
[61.20–65.38] O Ítalo Araújo, nutricionista esportivo, que atende aqui em Brasília.
[65.50–70.92] Todas essas mulheres aqui são minhas amigas que consultaram com o Ítalo e chegaram na sua melhor versão.
[71.06–76.62] É muito bom chegar a janeiro e entender que você está continuando todo o processo feito no ano passado.
[76.84–80.70] E nada de recomeços eternos(?), e sim manter a constância(?)... (trecho de baixa confiança)
[80.80–86.18] O corpo que você quer em 2027, a roupa que você quer usar, começa com a sua decisão agora.
[86.18–88.70] O seu físico é reflexo das suas escolhas.
[88.84–96.08] E como é que você quer estar no próximo Natal, no próximo Ano Novo? Na praia, nas suas férias(?)? E principalmente se olhando no espelho.
[96.26–100.50] Tome a decisão hoje e tenha orgulho do físico que você enxerga.
[100.60–104.44] Te espero aqui para fazer um ano de 2027 diferente.
[104.92–107.36] Hoje eu me sinto bem. E você, vai esperar até quando?
```

`(?)` = palavra de baixa confiança no whisper; conferir ouvindo o original.
