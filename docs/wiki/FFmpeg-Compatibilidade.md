# FFmpeg: compatibilidade e migração

[Início](Inicio.md) · [Guia, receitas e evidências](../guias/18-ffmpeg-compatibilidade/README.md)

Estudo do Reel Dgf4glyqTyE baseado na legenda, com documentação oficial e testes locais. Vídeo e áudio da referência não foram verificados.

| Assunto | Orientação |
|---|---|
| Versão | Confira `ffmpeg -version`; site recente não atualiza o binário local |
| Whisper | Changelog registra na 8.0; exige filtro, whisper.cpp e modelo |
| drawvg | Changelog registra na 8.1; exige suporte Cairo e script VGS |
| AV1 NVENC | Precisa de NVIDIA compatível; listar encoder não prova hardware |
| MacBook | Confira VideoToolbox; não adote NVENC como receita universal |
| WebP animado | Decoder deve reconhecer frames e tempos; H.264 não mantém alpha |
| Sincronia | Migre por intenção para `-fps_mode` |
| Grafo de arquivo | Confira suporte a `-/filter_complex` |

A build local é 7.1.5, sem Whisper/drawvg. Duas operações foram executadas num trecho do demo próprio: conversão CPU H.264 e leitura de grafo de arquivo. Saídas de um segundo conferidas com ffprobe, em 1080×1920 e 640×1138 respectivamente.

Não foram testados NVIDIA, VideoToolbox, WebP animado ou os filtros opcionais. Nenhuma instalação foi alterada. Os comandos completos e fontes estão no guia.
