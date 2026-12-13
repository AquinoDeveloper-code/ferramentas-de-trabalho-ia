# Item 9 — Vinte animações de texto: mídia recuperada na retomada manual

**Fonte:** https://www.instagram.com/reel/Df-4HVxgegw/
**Perfil público:** @gabeberaldo. Data indicada: 20/11/2026. Retomada: 10/12/2026.
**Estado:** Análise documental revisada pelo coordenador; limitações de acesso e execução preservadas.

## Evidências antigas e recuperação

A primeira rodada alcançou somente legenda e prévia estática; o relatório parcial anterior foi preservado pelo coordenador em arquivo separado. Nesta retomada, o endpoint público legado retornou404 e metadados adicionais continuaram sem URL de vídeo. O yt-dlp não estava instalado e não foi instalado.

**A navegação pública pelo Chromium recuperou a mídia**, sem login, por recursos CDN carregados normalmente pela página. Foram obtidos um stream de vídeo720×1280 e um de áudio; os arquivos foram reunidos sem recodificação. O vídeo resultante tem aproximadamente **47,83segundos**.

Foram inspecionados frames a cada quatro segundos e vinte quadros dirigidos aos efeitos demonstrados. O áudio português foi transcrito automaticamente com Faster Whisper small, sujeito a erros; não houve revisão auditiva integral. A interface corrige ambiguidades da transcrição, como “fade out” versus o rótulo visível “fade up”. Não se inferiram tempos/easings exatos pelo nome do efeito.

Mídia, URLsCDN, páginas, capturas de navegador e transcrição integral ficam privadas. O script `retry-browser.cjs` registra a recuperação pública e pode orientar uma tentativa futura, sem pressupor que todo Reel estará acessível.

## Conteúdo conferido

Aproximadamente0–29s apresentam exemplos numerados; a parte seguinte oferece ensino gratuito, pede para seguir e salvar, e termina com a grade dos efeitos. O vídeo é uma demonstração/vocabulário, não um projeto editável ou tutorial completo de implementação.

| Nº | Rótulo e função visual observada |
|---|---|
|01|Máquina de escrever: entrada progressiva de caracteres|
|02|Fade up: entrada suave com deslocamento|
|03|Blur in: texto passa de desfocado a legível|
|04|Espaçamento abrindo: mudança de distância entre letras|
|05|Marca-texto: faixa de destaque|
|06|Palavra por palavra: ênfase sequencial|
|07|Contador: número muda durante o exemplo|
|08|Embaralhar: caracteres mudam antes do texto final|
|09|Glitch RGB: deslocamentos coloridos|
|10|Letras virando: troca/virada de caracteres|
|11|Onda: movimento distribuído entre letras|
|12|Texto partido: fragmentação/deslocamento de partes|
|13|Texto em3D: aparência de profundidade|
|14|Preenchimento líquido: preenchimento visual do texto|
|15|Marcador revelando: faixa atravessa/revela a região|
|16|Pulo com desfoque: movimento de letras e blur|
|17|Zoom tremido: escala e oscilação|
|18|Riscar e girar: traço e transformação do texto|
|19|Rabisco subindo: pequeno traço animado|
|20|Contorno3D: contornos com impressão de profundidade|

“3D” e “líquido” são rótulos visuais; não comprovam geometria tridimensional ou simulação física. Não foi identificada biblioteca, fonte licenciada, código-fonte ou renderizador usado pelo autor.

## Passo a passo próprio proposto

1. Definir a função do texto: entrada, destaque, transição ou dado. Escolher um efeito coerente, em vez de usar todos simultaneamente.
2. Informar texto, fonte autorizada, cores, proporção e duração-alvo ao assistente. Separar parâmetros propostos dos que foram efetivamente observados.
3. Começar por um piloto simples, como fade up ou palavra por palavra. Especificar estado inicial, final e tempo de leitura.
4. Escolher o motor conforme o destino: interface web ou vídeo. Gerar código não significa obter automaticamente um MP4.
5. Conferir acentos, quebras, palavras longas, números, contraste e leitura no celular. Contadores precisam de dados reais ou identificação de exemplo fictício.
6. Revisar movimento e acessibilidade: em interface, respeitar movimento reduzido; em vídeo, evitar que efeitos prejudiquem a informação principal.
7. Exportar um piloto e validar resolução, fps, duração e reprodução antes de ampliar.

Não foram criados snippets, animações, testes de retenção ou vídeos novos nesta análise. A afirmação promocional sobre texto estático não demonstra que animação melhore todo conteúdo.

## Resultado

O impedimento de mídia da primeira rodada foi resolvido nesta retomada: agora há vídeo, áudio, amostragem temporal e transcrição automática. Permanecem limites de implementação e parâmetros não fornecidos pelo autor. Nenhum login, comentário, DM, instalação ou alteração de repositório foi realizado. Documento revisado pelo coordenador; escopo e limitações mantidos.
