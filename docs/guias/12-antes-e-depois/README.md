# ANTES E DEPOIS — MONTAGEM DE TRANSFORMAÇÃO

> Análise da referência e instruções próprias. Implementações externas não estão incluídas.

```text
Referência: https://www.instagram.com/reel/Dgd7eOgo6sQ/
Duração observada: aproximadamente 15 segundos. Análise: 03/12/2026.
Resumo visual e receita original; não transcrição integral ou projeto do autor.

1. O QUE O VÍDEO MOSTRA

São pares de planos de áreas do interior de um carro, antes e depois da
limpeza: região dos bancos, piso dianteiro, bancos traseiros e porta-malas.
Os resultados são mostrados em enquadramentos semelhantes aos originais.
A alternância permite perceber a mudança sem precisar explicá-la em texto.
Uma faixa de miniaturas e durações aparece sobre o vídeo, indicando a
estrutura dos trechos. Não é possível identificar o editor só por ela.

A legenda contém hashtags de detailing e transformação, sem tutorial,
repositório, nome de ferramenta ou instruções de instalação.
Não há evidência suficiente para afirmar que a transformação foi gerada
por IA. Também não foi comprovado um efeito específico de limpeza digital.

2. MECÂNICA DA EDIÇÃO

Enquadramento reconhecível -> antes -> corte -> depois -> novo detalhe.

O corte funciona porque o público reconhece a mesma área. Isso é uma
comparação por enquadramento, frequentemente chamada de match cut quando
as posições e formas são alinhadas na passagem entre imagens.
Na referência, a correspondência não é perfeita em todos os pares; existe
movimento de câmera. Não depende de um morph nem de um plugin especial.

3. COMO GRAVAR PARA CONSEGUIR O EFEITO

1) Escolha três ou quatro áreas em que a mudança será clara.
2) Grave cada área antes do serviço, com um plano curto e estável.
3) Marque posição e altura da câmera. Guarde uma imagem de referência.
4) Depois, volte ao mesmo lugar e repita distância, lente e movimento.
5) Mantenha luz e exposição comparáveis para a diferença não depender
apenas de escurecer o antes e clarear o depois.
6) Capture uma área por vez e nomeie os pares: piso-antes, piso-depois etc.

Para produto digital, grave a mesma tarefa antes/depois da melhoria,
com os mesmos dados de exemplo e enquadramento da tela. Deixe claro se
é protótipo, simulação ou resultado de um produto funcional.

4. COMO MONTAR

1) Organize arquivos em pares e preserve os originais.
2) Recorte para o mesmo formato vertical.
3) Ajuste escala e posição para que pontos fixos coincidam entre os planos.
4) Use um corte direto inicialmente. Compare com uma transição rápida
somente se ela ajudar; efeitos excessivos escondem a transformação.
5) Deixe o resultado tempo suficiente para ser compreendido.
6) Repita com as outras áreas, variando o detalhe sem mudar a lógica.
7) Se escolher uma música, sincronize as revelações aos eventos do áudio.
Isso é uma proposta de edição, não uma medição do ritmo musical do Reel.
8) Termine com um plano limpo do resultado e uma chamada própria opcional.

As durações escritas na referência variam aproximadamente entre 0,7 e
2,5 segundos. São rótulos visíveis do vídeo, não uma tabela de edição
extraída do arquivo fonte. Use tempos adequados aos seus próprios planos.

5. PILOTO ORIGINAL DE 15 SEGUNDOS

0–2: detalhe inicial com problema claramente visível.
2–5: mesmo detalhe depois, com corte alinhado.
5–6: segundo detalhe antes.
6–9: segundo detalhe depois.
9–10: terceiro detalhe antes.
10–13: terceiro detalhe depois.
13–15: resultado geral, marca e chamada própria se necessário.

É um storyboard nosso, não a divisão exata do autor. Para demonstrações
com dados, não invente ganhos ou resultados para aumentar o contraste.

6. FERRAMENTAS QUE PODEMOS USAR

- Editor com timeline: alinhar os pares manualmente e ajustar o ritmo.
- Nosso projeto Remotion: compor os clipes, cortar e exportar por código.
- FFmpeg: converter arquivos e preparar recortes quando necessário.

Não foi confirmado qual ferramenta o autor utilizou. As opções acima são
caminhos de implementação, não softwares citados na postagem.

No Remotion, precisaremos de componentes de vídeo e tempos por par.
O config.js do MVP PULSO não contém esse modelo pronto. Trocar palavras
não transforma as cinco cenas do MVP num editor de antes/depois.

7. SOBRE A FAIXA COM MINIATURAS

Ela pode ser um recurso visual didático ou parte da apresentação da edição;
o arquivo final do Reel não revela como foi produzida. Para recriar,
podemos gerar miniaturas próprias, colocá-las numa faixa horizontal e
animar um cursor. Isso seria uma implementação nova, não uma captura da
timeline original. É opcional: o corte antes/depois funciona sem ela.

8. PROMPT ORIGINAL PARA COPIAR

Edite os pares de vídeos que vou fornecer em um antes/depois de 15 segundos,
vertical 1080 x 1920. Preserve os originais e não gere uma transformação
falsa por IA.

Primeiro confira quais arquivos representam a mesma área. Apresente um
plano de cortes antes de renderizar. Alinhe os pares por pontos fixos,
ajustando enquadramento sem distorcer o objeto.

Use cortes diretos como primeira opção. Dê mais tempo aos resultados que
aos problemas quando isso melhorar a compreensão. Faça um teste de um
único par antes do vídeo completo. Só sincronize à música se eu fornecer
ou autorizar uma faixa com direitos adequados.

A faixa de miniaturas é opcional. Se usada, crie-a a partir dos meus próprios
clipes e deixe-a discreta. Não finja que é uma interface interativa no MP4.
Entregue rascunho, projeto editável e MP4 depois da revisão. Não publique
nem use serviços pagos automaticamente.

9. CONTEÚDO DO PACOTE

Guia PDF/TXT, prompt e storyboard JSON. Não inclui os clipes do autor,
a faixa musical, editor de terceiros ou novo vídeo produzido.
A pasta Ferramentas de IA foi atualizada no workspace; ela não muda
automaticamente no seu Mac nem no repositório remoto do GitHub.
```
