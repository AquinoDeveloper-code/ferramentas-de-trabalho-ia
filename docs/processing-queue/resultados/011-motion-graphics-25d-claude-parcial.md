# Item 11 — Motion graphics 2,5D: mídia recuperada na retomada manual

**Fonte:** https://www.instagram.com/reel/DgrMqlmB3QG/
**Perfil público:** @raycfu. Data indicada: 07/12/2026. Retomada: 10/12/2026.
**Estado:** Análise documental revisada pelo coordenador; limitações de acesso e execução preservadas.

## Recuperação e evidências

A primeira rodada alcançou somente legenda e prévia; seu relatório parcial foi preservado pelo coordenador. Nesta tentativa, o Chromium acessou a página pública sem login e expôs recursos CDN de vídeo e áudio. Os streams foram obtidos e reunidos sem recodificação.

O vídeo tem aproximadamente **67,03 segundos**, em720×1280. Frames a cada cinco segundos foram inspecionados e a fala inglesa foi transcrita automaticamente com Faster Whisper small. Não houve revisão auditiva integral; erros de reconhecimento foram tratados com cautela, sem transformar termos ambíguos em produtos confirmados.

Páginas, URLsCDN, gravação, capturas e transcrição integral ficam privadas. O script de recuperação é `retry-browser.cjs`. Não houve login, comentário, DM ou instalação.

## O método apresentado

O autor propõe três etapas e mostra telas de análise, viewport, personagem e linha do tempo. O exemplo combina **personagens planos com cenários em Blender**, coerente com o título2,5D. Não é apenas aplicar perspectiva a um cartão HTML.

### 1. Analisar ritmo da referência

A fala recomenda extrair um quadro a cada meio segundo com FFmpeg e pedir ao Claude uma decomposição do formato: mudanças de plano, legendas curtas e câmera sem movimentos aleatórios. O planejamento é expresso por números de frames, não só por segundos.

São parâmetros do exemplo, não regras universais. O número de frames só define duração se o FPS estiver explícito: quatro frames representam tempos diferentes a24ou30fps. A comparação sobre queda de um objeto e o resultado de milhões de views citados no início não foram validados como experimento físico ou métrica auditada.

### 2. Construir cenário e atuação

O tutorial cita conectar Claude ao Blender por **Blender MCP**, com uma ferramenta de observação do viewport. Descreve três passes de construção, personagens como recortes2D com material pouco dependente da iluminação do cenário e sombras suaves nos pés.

Recomenda uma nota de atuação por plano, antecipação do olhar e pausa de expressão; cita quatro frames de antecedência e dez de sustentação. Esses valores são escolhas de direção do exemplo, não garantia de naturalidade.

A variante/repositório do conector MCP não foi identificado por URL confirmada. Nenhum Blender, conector ou código foi executado nesta análise.

### 3. Revisar imagem e áudio

A proposta inclui gravar voz, alinhar legendas às palavras e usar uma ferramenta citada como **Earshot** para avaliar a mistura. A origem e a instalação dessa ferramenta não foram confirmadas; outro nome relacionado ao alinhamento ficou ambíguo na transcrição e não foi tratado como identificação segura.

O autor prioriza voz, efeitos associados a eventos físicos e encerramento musical sincronizado. Sugere uma folha com um quadro por segundo, corrigir os três maiores problemas e renderizar apenas o trecho afetado. É uma estratégia de revisão, não prova de que uma avaliação automática substitua inspeção humana.

## Aplicação própria fundamentada

1. Definir uma cena original curta, FPS, proporção e função narrativa; usar referências para estudar ritmo, sem copiar personagens ou assets.
2. Criar storyboard e tabela de planos com intervalos em frames, ações, olhar e texto.
3. Preparar recortes autorizados, cenário, materiais e sombras; validar primeiro um plano no viewport.
4. Confirmar a implementação MCP e suas permissões na origem antes de conectar. Um nome genérico não configura automaticamente acesso ao Blender.
5. Gravar voz autorizada e conferir o alinhamento palavra a palavra; revisar pronúncia e leitura.
6. Exportar um piloto, inspecionar quadros e áudio e listar problemas concretos. Reprocessar só o trecho afetado quando o pipeline permitir.
7. Conferir arquivo final, duração, FPS e continuidade antes de ampliar o projeto.

## Resultado e limites

O impedimento anterior de mídia foi resolvido. Agora há vídeo, amostragem temporal e transcrição inglesa. Não foram obtidos projeto do autor, guia privado, repositórios dos conectores ou valores exatos de materiais/câmera. Não houve construção em Blender, geração de voz, renderização nova, comparação de qualidade ou validação de audiência. Documento revisado pelo coordenador; escopo e limitações mantidos.
