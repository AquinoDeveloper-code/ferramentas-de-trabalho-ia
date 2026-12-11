---
tipo: video
formato: corte
estado: editado
publicado: false
tags: [video, video/corte]
---
# C-01 Corte de 30 s da nutricionista

> Anúncio de 108,7 s do nutricionista Ítalo Araújo reduzido a 29,8 s, só com corte: nenhuma fala foi alterada.

- **Índice:** [[Vídeos produzidos]]
- **Guias:** [[08 Edit IA Pro]] (prompt "Edição do bruto") · [[31 Modo Editor IA]] (regras de corte e legenda) · [[18 FFmpeg compatibilidade (vigente)]] (exportação)
- **Ferramentas:** FFmpeg e faster-whisper `small`, tudo offline. Não passa pelo [[Motion Remotion]].
- **Decisão aplicada:** [[Corte só entre frases e sem duplicar legenda]]
- **Arquivo:** `examples/cortes/nutricionista-vestido-2027-corte-30s.mp4` (576×1024, 30 fps, H.264 + AAC)
- **Fora do Git:** a pasta `examples/cortes/` não foi commitada; o vídeo é material de terceiro e só existe neste Mac.
- **Ficha completa:** [[examples/cortes/nutricionista-vestido-2027-corte-30s|tabela de cortes, comando do FFmpeg e transcrição]]

![[examples/cortes/nutricionista-vestido-2027-corte-30s.mp4]]

## Estrutura do corte

1. Gancho (0–3 s): "O vestido não entra!" com o letreiro "O vestido que cabe ou o que você quer?".
2. Conflito: o ano todo adiando, cinco promessas.
3. Solução: buscar nutricionista (nome e cidade).
4. Prova: antes e depois das clientes.
5. Chamada: "Seu 2027 começa com a sua decisão" e "Vai esperar até quando?".

## Prompt refinado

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

## Pendências

- [ ] Ouvir as sete junções: a música de fundo original salta em cada uma. Se incomodar, trocar por uma trilha contínua.
- [ ] Conferir de ouvido os trechos que o whisper marcou com baixa confiança (estão na ficha completa).
- [ ] Publicado (anotar data e link)
