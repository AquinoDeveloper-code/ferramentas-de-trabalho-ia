# Item 2 — Reutilizar correção de cor no DaVinci Resolve

**Estado:** análise documental revisada pelo coordenador em 09/12/2026. Os atalhos permanecem como observados no Reel, sem teste no DaVinci nesta entrega.

**Fonte:** https://www.instagram.com/reel/DgscXLIAUWS/
**Perfil indicado pela página pública:** @f.filmes_
**Data indicada:** 08/12/2026. Consulta em 09/12/2026.

## Evidências e escopo

O vídeo público foi acessado com duração aproximada de **28,46 segundos**. Foram inspecionados frames a cada quatro segundos. O áudio em português foi transcrito automaticamente com Faster Whisper small, sujeito a erros; não houve revisão auditiva integral.

A legenda apresenta três formas de copiar uma correção de cor na página Color do DaVinci Resolve: tecla de igual, tecla de menos e seleção múltipla com clique do meio. O vídeo usa **gráficos explicativos de clipes e teclas**, em vez de comprovar uma sessão de DaVinci executada nesta análise. A sequência foi conferida entre legenda, frames e transcrição.

Arquivos privados desta análise: `page.html`, `embed.html`, `caption.txt`, `video.mp4`, `contato.jpg`, `transcricao.txt` e `transcricao.json`. Mídia e transcrição integral não devem entrar no pacote público.

Não foi instalado ou aberto DaVinci Resolve, testado atalho em Mac/Windows, alterada timeline ou acessado projeto do autor. Nenhum comentário, login ou DM foi enviado. Não foi identificada uma ferramenta de IA ou repositório para instalar; trata-se de uso de recursos nativos de um editor de vídeo.

## Conteúdo por trecho

| Trecho aproximado | Explicação do Reel |
|---|---|
| 0–7 s | Problema: repetir correção de cor clipe por clipe |
| 7–12 s | Corrigir o primeiro, selecionar o próximo e usar `=` para copiar do anterior |
| 12–18 s | Usar `−` para copiar de dois clipes atrás, com exemplo de entrevista A/B alternada |
| 18–24 s | Selecionar múltiplos destinos com Shift e usar clique do meio sobre o clipe de referência |
| 24–28 s | Encerramento da parte 10 de uma série e chamada para seguir/salvar |

Os timecodes são aproximados. A transcrição apresenta erros menores no início, mas os três procedimentos estão legíveis nos gráficos e na legenda.

## Mecânica

A lógica é reutilizar um grade já construído em vez de repetir manualmente cada ajuste. A referência pode ser relativa à ordem dos clipes ou um clipe de origem escolhido. Isso economiza a repetição da configuração, mas **copiar os mesmos valores não garante a mesma aparência** se exposição, balanço de branco, iluminação, câmera ou transformação de cor forem diferentes.

O vídeo afirma que todos ficam iguais. Uma leitura tecnicamente mais limitada é: os destinos recebem o grade conforme a operação; o resultado visual ainda precisa ser revisado por plano. Não foi verificado quais componentes, nós, keyframes ou efeitos são copiados em cada variante/versão do programa.

## Atalhos apresentados, com limite de verificação

| Ação apresentada | Entrada mostrada | Condição importante |
|---|---|---|
| Copiar do clipe anterior | `=` | Depende do mapa de teclado, contexto/foco e ordem considerada pelo editor |
| Copiar de dois clipes atrás | `−` | Só corresponde à mesma câmera se a sequência realmente alternar A/B |
| Aplicar de uma referência a vários destinos | Seleção com Shift e clique do meio no clipe pronto | Requer distinguir origem e destinos e ter botão do meio/configuração compatível |

Esses atalhos foram **observados no Reel**, não executados neste ambiente nem conferidos independentemente no manual oficial nesta entrega. Versão do Resolve, layout do teclado e personalizações podem mudar a entrada. Antes de depender deles, consulte a personalização de teclado e a documentação da versão instalada.

Em Mac com trackpad ou mouse sem botão central, não se deve pressupor que um gesto equivalente esteja configurado. Use o método disponível na sua instalação para aplicar/copiar o grade ou configure um dispositivo compatível; o vídeo não demonstra essa adaptação.

## Passo a passo de aplicação proposto

### 1. Preservar o estado anterior

Teste em uma cópia de timeline/projeto ou com uma forma de retornar ao grade anterior. Aplicar um grade pode substituir ajustes existentes nos destinos conforme a operação; este relatório não executa nenhuma alteração.

### 2. Separar clipes comparáveis

Agrupe por câmera e condições de captura quando necessário. Antes de copiar, confirme o gerenciamento de cor e transformações de entrada usados no projeto. Não confunda copiar ajustes com normalizar automaticamente material diferente.

### 3. Preparar uma referência

Na página Color, escolha um clipe representativo, ajuste o grade e confira imagem e scopes pertinentes. A referência precisa ser adequada ao grupo; um clipe excepcional não deve virar padrão indiscriminado.

### 4. Testar um único destino

Escolha um destino comparável. Se a configuração de teclado da sua versão confirmar a ação, experimente o procedimento relativo ao clipe anterior descrito no Reel. Verifique o resultado antes de repetir em vários planos.

### 5. Usar “dois atrás” somente quando a ordem justificar

No exemplo A/B/A/B, duas posições anteriores podem pertencer à mesma câmera. Inserções de B-roll, cortes de outra câmera, filtros ou outra ordenação podem invalidar essa suposição. Confira a referência real em vez de confiar no padrão automaticamente.

### 6. Selecionar os destinos corretamente

Para uma seleção múltipla, diferencie clipes que receberão o grade e o clipe de referência. O Reel orienta selecionar com Shift e clicar com o botão do meio na referência. Faça primeiro com poucos destinos e confira se sua versão aplicou o resultado esperado.

### 7. Revisar cada plano

Confira exposição, balanço, pele quando pertinente, contraste e continuidade. Corrija diferenças por plano. Uma cópia bem-sucedida não garante matching, qualidade ou ausência de clipping.

### 8. Confirmar o que foi alterado

Inspecione a estrutura e os ajustes que a operação copiou na sua versão. Não presuma que ela copie somente um parâmetro ou preserve todos os ajustes prévios. Se não corresponder ao esperado, desfaça e use uma forma apropriada de aplicar o grade.

### 9. Conferir reprodução e exportação

Assista à sequência inteira e confira um trecho exportado. Essa etapa detecta diferenças de plano e possíveis problemas fora da miniatura do editor.

### 10. Registrar um procedimento próprio

Anote versão, mapa de teclado, dispositivo e grupos em que o fluxo funciona. Não é necessário criar um agente de IA para acionar esses comandos. Se desejar automação futura, primeiro especifique operações suportadas, permissões e critérios de revisão; nada disso foi implementado aqui.

## Checklist para o Mac

- Identificar versão e mapa de teclado atuais.
- Confirmar a ação associada a `=` e `−`, sem presumir que o teclado esteja no padrão do Reel.
- Confirmar como produzir um clique de botão do meio ou qual método equivalente o aplicativo oferece.
- Testar um destino antes de múltiplos.
- Conferir a ordem efetiva dos clipes e separar câmera/condição.
- Manter caminho de retorno ao grade anterior.
- Revisar o resultado plano a plano e no exportado.

Este checklist é proposto; não significa que o fluxo tenha sido testado no Mac do usuário.

## Prompt original reutilizável

> Quero definir um procedimento de reaproveitamento de correção de cor no DaVinci Resolve. Primeiro pergunte versão, sistema, mapa de teclado, dispositivo de entrada e organização dos clipes. Separe origem e destinos e explique as condições dos atalhos citados, sem afirmar que foram executados. Proponha teste em uma cópia com um destino, depois seleção múltipla, preservando forma de retornar ao estado anterior. Não presuma que copiar valores produza matching automático nem que duas posições atrás sejam sempre a mesma câmera. Inclua revisão do grade copiado, diferenças de exposição/balanço e conferência da exportação. Não altere um projeto ou dispare comandos sem ter um ambiente conectado e escopo claro.

## Entregue e pendente

**Entregue nesta etapa:** acesso ao Reel, inspeção de frames, transcrição local, resumo e procedimento próprio com ressalvas de versão, ordem e dispositivo.

**Revisão do coordenador:** relatório conferido e análise documental concluída; limitações de verificação preservadas.

**Não executado:** teste em DaVinci, conferência de manual oficial específico, instalação de app/plugin, edição de projeto, exportação de mídia ou comparação de matching. Nenhuma garantia de compatibilidade universal dos atalhos.
