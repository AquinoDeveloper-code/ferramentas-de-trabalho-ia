# Item 35 — Dollyard Camera: ferramentas de câmera no Blender

Fonte: https://www.instagram.com/reel/DgzW8ivPNsR/ , @radaropensource. Vídeo completo analisado em 11/12/2026, com 29,35 segundos, áudio e imagem. Evidências privadas: `video.mp4`, `contact.jpg`, `frame-17.png`, `transcricao.txt`, `transcricao.json` e `embed.html`. O idioma é português; a transcrição automática identifica a narração, com pequenas imprecisões no convite final.

**Revisão do coordenador: análise audiovisual concluída; verificação da origem técnica parcial.** O conteúdo audiovisual está completo, mas não foi possível confirmar o endereço original do repositório ou obter sua documentação diretamente. As buscas públicas no GitHub por “dollyard-camera” e “dollyard” retornaram zero resultados nesta consulta. Isso não demonstra que o projeto inexista: pode refletir indexação, mudança de nome ou indisponibilidade. Nenhum endereço foi inventado para preencher essa lacuna.

## Conteúdo observado

A fala anuncia movimentos de câmera “de cinema em poucos cliques”, por uma aba de ferramentas de cinematografia. Entre aproximadamente 9 e 18 segundos cita trilhos de dolly, gruas e tremor de câmera na mão; depois menciona planos numerados, troca de câmeras ao longo do tempo e conversão para keyframes normais. O encerramento pede comentar “BLENDER” para receber o link por direct. Não enviei comentário ou mensagem.

Os frames mostram uma página intitulada Dollyard, com cabeçalho `dollyard-camera`, imagem de apresentação e instruções de instalação. Cartões também destacam rack focus entre alvos. Não há execução contínua dentro do Blender, criação demonstrada de um rig ou comparação de animação antes/depois. “Realista”, “em poucos cliques” e ganho de tempo são alegações do apresentador, sem medição no vídeo.

O frame de 17 segundos permite ler a descrição em inglês: toolkit de rig, shake, gerenciamento de planos e foco. Os selos exibem Blender 4.2+, Windows x64 e GPL-3.0. Esses são requisitos e licença anunciados na imagem; não foram confirmados em manifesto, código ou release original. Em particular, o vídeo não fundamenta compatibilidade com o Mac do usuário.

## Procedimento exibido e aplicação possível

O roteiro abaixo traduz as instruções legíveis da página gravada. Ele serve para planejar uma avaliação depois de confirmar a origem e o pacote, não constitui instalação realizada.

1. A página orienta obter `dollyard-camera.zip` em **Releases**. A localização exata dessa release permanece não verificada nesta análise.
2. No Blender, indica **Edit → Preferences → Get Extensions → menu → Install from Disk**. Selecionar o ZIP sem descompactar, habilitar Dollyard e abrir **3D Viewport → N → Dollyard**.
3. Em **Rig Builder**, escolher **Dolly**, indicar a câmera e um alvo de olhar, como o objeto principal da cena.
4. Configurar comprimento do trilho e velocidade em **Dolly Track**; clicar em **Create Rig** para obter movimento num caminho visível, conforme o texto mostrado.
5. Avaliar o trajeto e enquadramento antes de acrescentar tremor ou trocar foco. A narração menciona conversão para keyframes, mas o reel não expõe o comando exato nem seus parâmetros; não é possível completar essa etapa específica com confiança só pela gravação.

## Proposta própria e critérios de teste

Proponho uma cena simples com dois objetos em profundidades diferentes, um deslocamento de câmera curto e resolução de prévia baixa. Primeiro comparar enquadramento e duração com o tremor desligado; depois habilitar shake e testar rack focus entre os objetos. Se houver bake, preservar uma cópia da cena e comparar posições em quadros-chave antes e depois. Isso verifica controle e preservação do movimento, sem confundir render bonito com automação correta.

Não instalei extensão, baixei pacote executável, abri Blender ou gerei animação. A evidência permite explicar a proposta e o procedimento visível; origem, integridade do pacote, compatibilidade, gerenciamento de planos, bake e qualidade do resultado permanecem sem verificação técnica direta.
