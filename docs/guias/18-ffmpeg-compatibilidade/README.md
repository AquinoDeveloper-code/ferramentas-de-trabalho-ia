# FFmpeg: compatibilidade e migração

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
FFMPEG: RECURSOS, COMPATIBILIDADE E MIGRAÇÃO DE COMANDOS
Data de consulta: 04/12/2026
Referência: https://www.instagram.com/reel/Dgf4glyqTyE/

1. BASE DA ANÁLISE

O Reel de cleydsontech apresenta recursos de FFmpeg e alertas para scripts antigos. Foi possível consultar a legenda pública; vídeo e áudio não foram verificados. Este documento é uma explicação própria com conferência de documentação oficial e diagnóstico da instalação local. Não é transcrição nem acesso ao guia privado oferecido pelo autor.

A página oficial de download consultada aponta para código-fonte 9.1. Isso não identifica a versão instalada no Mac. A documentação online acompanha versões recentes e pode descrever recursos ausentes do executável local.

O changelog oficial registra o filtro Whisper na versão 8.0 e drawvg na 8.1: não são estreias da versão 9. A presença do nome de um encoder na lista também não prova que o hardware necessário está disponível. Percentuais de economia e velocidade dependem do teste; os números do Reel não foram reproduzidos.

2. COMO FFMPEG E CLAUDE CODE SE RELACIONAM

FFmpeg é um executável de processamento de mídia. Claude Code pode formular e executar comandos se tiver acesso autorizado ao terminal e aos arquivos. Não há uma conexão automática criada por instalar ambos, e FFmpeg não decide sozinho os melhores cortes ou o conteúdo de um vídeo.

O fluxo é: inspecionar arquivo e build → escolher operação → gerar comando → testar trecho curto → revisar saída → processar original preservado. Não atualize o sistema inteiro apenas porque um exemplo usa uma opção ausente.

3. DIAGNÓSTICO NO MACBOOK

Abra o Terminal na pasta com seus arquivos. Os comandos abaixo apenas consultam informações:

command -v ffmpeg
ffmpeg -version
ffprobe -version
ffmpeg -hide_banner -filters
ffmpeg -hide_banner -encoders
ffmpeg -hide_banner -h filter=whisper
ffmpeg -hide_banner -h filter=drawvg
ffmpeg -hide_banner -h encoder=h264_videotoolbox

Se ffmpeg não existir, escolha um pacote para sua arquitetura e confira sua origem. Caso você já use Homebrew, brew install ffmpeg é uma opção de instalação; isso não garante Whisper, Cairo ou todos os codecs opcionais. Confira a build depois. O pacote deste guia não inclui executáveis ou modelos.

A máquina desta análise usa FFmpeg 7.1.5. Nela, Whisper e drawvg não estão na lista de filtros; av1_nvenc aparece como encoder, mas não foi validado em GPU. -vsync e -filter_complex_script ainda aparecem como obsoletos. Esse diagnóstico é do ambiente de trabalho, não do MacBook do usuário.

4. WEBP ANIMADO PARA MP4

O suporte precisa ser verificado na build e no arquivo real. Primeiro inspecione:

ffprobe -v error -show_streams -show_format "entrada.webp"

Se o decoder reconhecer a animação, um exemplo de conversão é:

ffmpeg -n -i "entrada.webp" -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p" -c:v libx264 -an -movflags +faststart "saida-webp.mp4"

Não use -loop 1 como conserto universal: pode transformar um problema de leitura em um frame repetido ou gerar saída sem fim. Se houver erro de ANIM/ANMF ou apenas uma imagem, use uma build/decoder que suporte o arquivo ou extraia os frames com ferramenta compatível, preservando os tempos originais.

H.264/yuv420p não preserva alpha. Para figurinha transparente, componha sobre um fundo escolhido ou use um formato que aceite alpha. Este comando é uma receita condicionada ao decoder; não foi validado com o arquivo do Reel.

5. AV1 NVIDIA E ALTERNATIVA NO MAC

AV1 NVENC requer GPU NVIDIA compatível, driver e encoder operacional. Não é o caminho normal em MacBook Apple Silicon. Um binário pode listar av1_nvenc e falhar ao abrir a sessão por falta de hardware/driver.

Exemplo para uma máquina NVIDIA compatível, a confirmar com -h encoder=av1_nvenc:

ffmpeg -n -i "entrada.mp4" -c:v av1_nvenc -cq 28 -b:v 0 -c:a aac -b:a 160k "saida-av1.mp4"

Para Mac com VideoToolbox disponível, teste H.264 acelerado:

ffmpeg -n -i "entrada.mp4" -c:v h264_videotoolbox -b:v 8M -c:a aac -b:a 160k -movflags +faststart "saida-mac.mp4"

Alternativa por CPU, com libx264 habilitado:

ffmpeg -n -i "entrada.mp4" -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "saida-cpu.mp4"

Os controles de qualidade de encoders diferentes não são equivalentes. Compare mesmo trecho, dimensões, fps e áudio. Meça tempo total e tamanho, mas também detalhes em movimento e compatibilidade de reprodução. Não prometa metade do tempo ou redução fixa de tamanho.

6. DRAWVG

É um filtro para desenhar gráficos por script VGS, não um modelo generativo. Depende de Cairo e de build com suporte ao filtro. Um exemplo próprio de roteiro em grafico.vgs:

translate (w/2) (h/2)
rotate t
rect -80 -80 160 160
setcolor blue@0.7
fill

Com drawvg habilitado:

ffmpeg -n -i "entrada.mp4" -vf "drawvg=file=grafico.vgs,format=yuv420p" -c:v libx264 -crf 23 -c:a copy "saida-grafico.mp4"

Copiar áudio depende de o codec ser compatível com MP4; se necessário use -c:a aac. Este exemplo não foi executado localmente porque a build não tem drawvg. Para composições com layouts e tipografia, o projeto Remotion existente continua sendo uma alternativa.

7. WHISPER DENTRO DO FFMPEG

O filtro depende de whisper.cpp, configuração da build e modelo baixado à parte. Confira -h filter=whisper e use modelo multilíngue para português. Exemplo condicionado à presença do filtro e do arquivo modelos/ggml-base.bin:

ffmpeg -i "entrada.mp4" -vn -af "whisper=model=modelos/ggml-base.bin:language=pt:destination=legendas.srt:format=srt" -f null -

A saída é um SRT separado, não legenda já queimada no vídeo. Revise nomes, números e tempos; reconhecimento não garante precisão de palavra nem diarização. O filtro pode sobrescrever seu arquivo de transcrição: escolha um destino novo. Este comando não foi executado nesta build, que não possui o filtro.

Se o filtro estiver ausente, use uma ferramenta de transcrição separada configurada e valide a sincronia. O guia anterior de WhisperX explica o papel do alinhamento, sem significar que ele esteja integrado ao editor.

8. MIGRAÇÃO DE OPÇÕES

Na documentação CLI atual consultada, -vsync e -filter_complex_script não constam mais. Na instalação local 7.1.5, ambas ainda existem com aviso de obsolescência. Portanto, a compatibilidade deve ser checada por versão/build; não afirme que todos os scripts já quebram em todas as máquinas.

Para sincronia, escolha conscientemente o modo por stream com -fps_mode. Exemplos de intenção: cfr mantém saída constante por duplicação/descarte; vfr permite intervalos variáveis; passthrough preserva timestamps. Revise os tempos e evite adicionar -r indiscriminadamente.

Para carregar um grafo complexo de arquivo, use a sintaxe atual:

ffmpeg -n -i "entrada.mp4" -/filter_complex "filtros.txt" -map "[v]" -c:v libx264 -pix_fmt yuv420p -an "saida-filtro.mp4"

Conteúdo de filtros.txt para esse exemplo:

[0:v]scale=640:-2[v]

Não é substituição cega de texto: preserve labels, mapas, opções de áudio e a posição das opções no comando real. A sintaxe de leitura de arquivo precisa ser suportada pelo executável escolhido.

9. TESTE REAL DESTA ENTREGA

Foi usado um trecho de 1 segundo do MP4 original de demonstração PULSO desta coleção. A conversão CPU H.264/yuv420p e a leitura de grafo com -/filter_complex foram executadas na build 7.1.5; ffprobe conferiu dimensão, codec e duração das saídas. Nenhum arquivo do autor do Reel foi usado nesses testes.

Não foram testados WebP animado, NVIDIA, VideoToolbox, Whisper ou drawvg. Não foi instalada a versão 9 no ambiente e não foi alterado o MacBook do usuário. As saídas de teste não substituem o demo original.

10. PROMPT ORIGINAL

Inspecione minha versão e a build de FFmpeg antes de sugerir comandos. Liste filtros e encoders relevantes. Não suponha que meu Mac tenha NVIDIA ou que Whisper e drawvg estejam habilitados. Examine o arquivo com ffprobe e proponha um comando que preserve o original, use saída nova e explicite alterações de duração, áudio, fps, cor ou transparência. Se houver opções obsoletas, explique a migração por intenção. Teste primeiro um trecho curto e confira a saída com ffprobe. Não atualize ou compile dependências automaticamente. Separe recurso documentado, recurso disponível e operação efetivamente testada. Informe limitações e não prometa percentuais de desempenho sem benchmark.

11. FONTES

Legenda pública do Reel acima: referência conceitual, não demonstração verificada.
Downloads e versão publicada: https://ffmpeg.org/download.html
Histórico por versão: https://github.com/FFmpeg/FFmpeg/blob/master/Changelog
CLI e leitura de argumentos de arquivo: https://ffmpeg.org/ffmpeg.html
Filtros Whisper e drawvg: https://ffmpeg.org/ffmpeg-filters.html
Modelo e biblioteca Whisper: https://github.com/ggml-org/whisper.cpp

ESTADO: guia e receitas com pré-requisitos explícitos, duas operações CPU testadas. Não é nova instalação de FFmpeg, pacote do autor ou integração automática com Claude Code.

```
