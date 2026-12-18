# 088 — Nano Banana 3 Pixel Character Craft

Fonte: https://www.instagram.com/reel/Dg7u3x4hAEI/ . Análise de mídia pública real em 18/12/2026; vídeo de 26,646 s, 720×1280, com áudio. Captura Chromium e recuperação de streams preservadas em evidência privada.

## O que o vídeo apresenta

O Reel do Radar Open Source promove **nb3-pixel-character-craft**, apresentado como “Nano Banana 3 Pixel Character Craft”. Propõe criar personagens em pixel art a partir de estilos e descrições, aplicar a aparência a manequins animados e montar folhas de sprites para jogos. O encerramento pede comentar “pixel” para receber um link por mensagem; nenhuma interação foi enviada.

## Evidências observadas

A prancha completa e um quadro ampliado aos 5 s mostram documentação com o nome do projeto. O texto exibido descreve um fluxo: selecionar um estilo, remodelar no Nano Banana 3, aplicar a manequins 2-Bone IK e extrair/montar sprite sheets. A interface sobreposta informa Python e 289 estrelas; são números exibidos no vídeo, sem validação atual. Há cartões afirmando 12 estilos, animações em 8 e 4 direções e sandbox com WASD. O documento mostrado menciona Godot 4, Unity, Phaser e RPG Maker, além de 24 folhas de manequins, 1.152 frames e tamanhos de 32 a 128 px. Essas especificações são alegações da documentação filmada.

A fala automática (sete blocos lidos integralmente) acompanha o visual: 0–5 s promete personagens sem desenhar frames; 5–11 s atribui geração de sprites à IA; 11–17 s descreve roupas e manequins; 17–20 s menciona exportação para Godot ou Unity; 20–25 s recomenda testar e pede comentário. A transcrição “de animados” provavelmente contém segmentação imperfeita; não foi usada como especificação técnica.

## Avaliação e limites

É um candidato útil para prototipação de personagens 2D e estudo de pipelines de sprite sheets. O material mistura geração de aparência por IA com animações e templates predefinidos; não demonstra que toda animação seja gerada automaticamente. O Reel exibe documentação e cartões promocionais, sem uma sessão verificável de criação, exportação ou importação em engine. “Movimento limpo”, ausência de clipping e resultado pronto para jogo permanecem promessas.

O texto filmado declara manequins originais em CC0 e compatibilidade comercial, mas isso não verifica a licença de todo o código, dos estilos, dos resultados ou do serviço Nano Banana. Não há URL de repositório confirmada nas evidências examinadas; não foi inventado proprietário ou endereço. Não houve instalação, execução do projeto nem teste em engine. Antes de adotar, localizar a origem oficial, conferir licença por componente, requisitos/custo do gerador e testar consistência visual, transparência, alinhamento e animações em um sprite pequeno.

## Rastreabilidade

Evidências privadas: `/workspace/.state/ferramentas-ia/analyses/88/`: vídeo, metadados ffprobe, observações de rede, transcrição Whisper small, prancha, quadro ampliado e pacote `4274ece032e1a37fee5e0c301a7079a296d66a5aae1d7f66b15785ed3b66b5ab`. O Chromium inicialmente falhou por restrição local; a coleta pública foi realizada com execução autorizada fora dessa restrição. Pacote e mídia não substituem revisão independente.
