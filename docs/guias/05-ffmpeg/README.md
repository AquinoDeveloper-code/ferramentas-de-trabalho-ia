# FFMPEG — NOVIDADES E REVISÃO DO FLUXO DE VÍDEO

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DfnEz-yAuM-/
Duração: aproximadamente 82 segundos.
Conferência: 01/12/2026.
Resumo por tempo e guia original; não é transcrição literal integral.

1. RESUMO DO REEL
00:00–00:12 — Introdução ao FFmpeg no fluxo de edição por agentes.
00:12–00:22 — Demonstração com WebP animado.
00:22–00:33 — Comparação de compressão AV1 na GPU NVIDIA do autor.
00:33–00:46 — Gráficos gerados a partir de instruções de texto com drawvg.
00:46–00:55 — Transcrição e legendas com o filtro whisper.
00:55–01:09 — Migração de opções antigas em scripts.
01:09–01:22 — Comentários sobre Remotion e HyperFrames; convite ao guia.
Nenhum comentário foi enviado.

As métricas de desempenho e tamanho são do teste do autor, sem reprodução
independente. As afirmações de compatibilidade de HyperFrames e de que
nada muda no Remotion não foram auditadas para todas as versões.

2. CONFERÊNCIA NA DOCUMENTAÇÃO OFICIAL

O site oficial anuncia FFmpeg 9.1 em 20/11/2026. O Reel fala da versão 9.
Não significa que o executável instalado no seu Mac tenha essa versão.
https://ffmpeg.org/

Os filtros drawvg e whisper constam na documentação. drawvg interpreta
instruções vetoriais; whisper exige biblioteca whisper.cpp e arquivo de
modelo. Ele pode gerar SRT, mas não implica inserir a legenda no vídeo.
https://ffmpeg.org/ffmpeg-filters.html

A documentação aceita carregar argumentos de um arquivo usando uma barra
após o hífen, como -/filter_complex. O comportamento de sincronização deve
ser escolhido conforme o objetivo; não troque números antigos às cegas.
https://ffmpeg.org/ffmpeg.html

3. O QUE MUDA PARA VOCÊ NO MACBOOK

O recurso específico de NVIDIA não se aplica diretamente ao hardware
usual de um MacBook. Escolha encoder e formato conforme os recursos
locais e o destino do vídeo, não pela comparação de outra máquina.

Versão nova não garante todos os filtros: a compilação precisa conter
as dependências correspondentes. A instalação local usada nesta conversa
é FFmpeg 7.1.5 e não lista drawvg nem whisper; esses dois recursos não foram
executados aqui. A configuração do seu Mac ainda não foi verificada.

4. PASSO A PASSO DE AUDITORIA NO MACBOOK

1) No Terminal, confira o executável e seus recursos:

command -v ffmpeg
ffmpeg -version
ffmpeg -buildconf
ffmpeg -filters
ffmpeg -encoders

2) Para investigar os recursos do Reel, consulte:

ffmpeg -h filter=drawvg
ffmpeg -h filter=whisper
ffmpeg -h encoder=av1_nvenc

Um filtro ou encoder pode não existir na sua compilação. Mesmo que o
encoder NVENC apareça na lista, é preciso hardware e drivers compatíveis
para utilizá-lo.

3) Identifique qual programa chama qual FFmpeg. O comando global do
Terminal e o binário usado por um aplicativo podem ser diferentes.
Mantenha a versão do projeto Remotion e seu package-lock.json; não
substitua manualmente executáveis embutidos.

4) Revise primeiro apenas a pasta do seu projeto. Faça backup ou commit.
Procure referências a -vsync e -filter_complex_script. Revise cada chamada
antes de alterar; arquivos de dependências e exemplos podem não ser usados.

Migrações a avaliar no executável-alvo:
-filter_complex_script filtros.txt -> -/filter_complex filtros.txt
-vsync ... -> escolher -fps_mode passthrough, cfr ou vfr conforme o caso.

CFR, VFR e passthrough não são intercambiáveis. Verifique duração, contagem
de frames, timestamps e sincronização de áudio após qualquer mudança.
O guia não confirma em qual release cada opção deixou de existir;
confira a ajuda do executável efetivamente usado pelo projeto.

5) Se usa Homebrew, confira primeiro brew info ffmpeg. Se decidir atualizar
esse pacote existente, use brew upgrade ffmpeg. Para uma instalação nova,
consulte os caminhos oficiais em https://ffmpeg.org/download.html .
Depois, repita a lista de recursos: uma atualização pode não habilitar whisper.

6) Faça um teste com um vídeo curto e um arquivo de saída novo. Compare
imagem, duração e áudio. Mantenha os originais até revisar o resultado.

5. EXEMPLOS CONDICIONAIS

CONVERTER WEBP ANIMADO
Somente se a compilação decodificar corretamente o arquivo de entrada:

ffmpeg -i figurinha.webp -c:v libx264 -pix_fmt yuv420p figurinha.mp4

MP4/H.264 comum não preserva transparência. Para sobrepor um sticker com
alpha, mantenha a transparência durante a composição em vez de usar esse
MP4 intermediário. Teste todas as poses da animação, não só o primeiro frame.

TRANSCRIÇÃO PARA SRT
Somente com o filtro whisper instalado e modelo multilíngue compatível:

ffmpeg -i entrada.mp4 -vn -af "whisper=model=modelo.bin:language=pt:destination=legenda.srt:format=srt" -f null -

modelo.bin é um caminho de exemplo, não um arquivo incluído neste ZIP.
O resultado é um arquivo de legenda; revise os tempos e o texto antes de usar.

GRÁFICOS VETORIAIS
Somente com drawvg disponível e seu script VGS preparado:

ffmpeg -i entrada.mp4 -vf "drawvg=file=efeito.vgs" -c:v libx264 -pix_fmt yuv420p -c:a copy saida-grafico.mp4

O arquivo efeito.vgs não está incluído. Esse comando não é um gerador de
animação por linguagem natural: o arquivo precisa conter instruções VGS.

6. PROMPT ORIGINAL PARA O CLAUDE CODE OU CODEX

Faça uma auditoria do FFmpeg somente na pasta deste projeto.
Identifique versão, caminho e recursos dos executáveis usados pelo Terminal
e pelas dependências. Não atualize programas nem substitua binários
embutidos automaticamente.

Liste chamadas com -vsync e -filter_complex_script, explicando quais
precisam mudar para a versão-alvo. Proponha o fps_mode adequado a cada
caso e preserve a intenção de sincronização.

Antes de alterar, faça backup ou use o controle de versão. Aplique mudanças
apenas nos arquivos do projeto que precisem delas. Rode testes curtos com
saídas novas e confira duração, frames, áudio e imagem. Não sobrescreva
arquivos originais.

Verifique drawvg e whisper antes de sugerir exemplos. Se faltarem, explique
as dependências. Não prometa ganhos de desempenho de GPU sem medir na
máquina local. Ao final, apresente alterações, testes e limitações.

7. RELAÇÃO COM NOSSO MVP

O vídeo Remotion já entregue continua sendo um arquivo pronto. Este guia
não modifica o projeto nem garante compatibilidade com toda atualização.
Para evoluí-lo, primeiro verifique qual ferramenta gera cada etapa: cena,
composição, transcrição e exportação. Só atualize o componente necessário.

PACOTE
Contém guia em PDF/TXT e prompt. Não inclui FFmpeg, modelos Whisper,
instaladores, efeito VGS, atualizações no seu Mac ou benchmark NVIDIA.
```
