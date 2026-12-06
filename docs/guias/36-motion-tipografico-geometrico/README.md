# Motion tipográfico e geométrico

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
MOTION TIPOGRÁFICO E GEOMÉTRICO POR CÓDIGO
Data: 06/12/2026
Referência: https://www.instagram.com/reel/DgneJaMuavx/

1. EVIDÊNCIAS

O vídeo de altrabr foi acessado e tem aproximadamente 19,25 segundos. Foram examinados frames amostrados a um por segundo e a legenda pública. Áudio não foi analisado e não houve inspeção de cada quadro.

A gravação mostra um notebook reproduzindo tipografia de alto contraste, alternância de fundos preto e laranja, formas geométricas, um cubo com aparência 3D e cartões coloridos. A legenda atribui a criação ao Claude, mas não revela projeto, bibliotecas ou prompt verificável.

Não é possível comprovar, somente pelo vídeo final, ausência de templates, número de iterações ou qual modelo foi usado. O fluxo Remotion a seguir é nossa proposta, não identificação do software original.

2. MECANISMO

Textos, formas e cores são elementos de uma composição. A timeline determina seus estados a cada frame. Curvas controlam entrada, aceleração, pausa e saída. O render transforma a composição em arquivo reproduzível.

Claude pode ajudar a escrever e revisar código, mas a exportação depende de runtime e ferramentas efetivamente configurados. Um pedido escrito ou uma imagem da prévia não comprovam renderização concluída.

3. DIREÇÃO PRÓPRIA PROPOSTA

Use uma mensagem original sobre tecnologia, tipografia legível, fundo escuro, um acento quente e outro frio. Evite copiar frases, marca e sequência inteira da referência.

Três regras: uma ideia por tela, contraste estável e movimento com função clara. A energia vem do ritmo entre cenas e pausas, não de animar todas as propriedades ao mesmo tempo.

4. STORYBOARD ORIGINAL

0–3 s: “SUA IDEIA”, texto claro sobre fundo escuro, entrando por máscara.
3–6 s: “GANHA FORMA”, troca para fundo quente e apresentação de três formas simples.
6–9 s: “FORMA GANHA MOVIMENTO”, formas mudam de posição e uma figura isométrica aparece.
9–12 s: “MOVIMENTO COM INTENÇÃO”, cartões próprios organizam roteiro, ritmo e revisão.
12–15 s: “CRIE. REVISE. PUBLIQUE.”, assinatura própria e encerramento.

Esses textos e tempos são nossos. Não são transcrição ou medição da timeline do autor. Não incluímos afirmações como “um prompt”, “sessenta fps” ou “sem ajustes” como métricas do nosso piloto, que ainda não foi produzido.

5. PREPARAR O REMOTION

Preserve a composição existente em tools/motion-remotion. Crie uma composição separada e defina ID, largura, altura, fps e duração. Proposta: 1080×1920, 30 fps, 450 frames.

O projeto atual exige dependências instaladas e ambiente Node/npm. npm ci, npm run studio e npm run render são comandos do demo configurado; uma nova composição precisa ser registrada e o comando de exportação ajustado para seu ID.

Comece com três segundos. Verifique fonte, alinhamento e máscara antes de criar todas as cenas. Alterar textos em configuração não implementa automaticamente um estilo novo.

6. ANIMAÇÃO DE TEXTO

Derive valores de useCurrentFrame e useVideoConfig. Use Sequence para cenas e confira se os tempos são locais ou globais. Controle deslocamento e opacidade com interpolate; use curvas ou spring conforme a intenção.

Para revelar texto, proponho uma região com overflow hidden e a palavra subindo até seu repouso. Confira descendentes e acentos para não cortar letras. Um stagger pode entrar por palavra, mas não garante sincronia com narração ou música sem marcação real.

Mantenha frames de repouso suficientes para leitura. Evite temporizadores, relógio real e aleatoriedade sem seed no render.

7. FORMAS E CUBO

Um quadrado pode passar a círculo por alteração de borda, ou dar lugar a outro objeto por corte alinhado. Isso não exige simulação física.

Uma figura isométrica pode ser composta com três polígonos planos. Ela pode parecer um cubo num ângulo fixo, mas não é equivalente a um objeto 3D completo girando livremente. Se precisar de nova perspectiva com geometria real, use uma cena 3D apropriada e confira suas dependências.

Não foi confirmado se o cubo da referência usa polígonos, CSS, three.js ou outro método. A proposta é escolher a solução mais simples que cumpra o movimento planejado.

8. TRANSIÇÕES E ACABAMENTO

Defina primeiro o estado final de uma cena e o inicial da próxima. Um match cut pode manter centro e tamanho de uma forma, enquanto um wipe troca o fundo com máscara móvel.

Motion blur precisa de implementação temporal adequada. Desfocar o texto constantemente com um filtro espacial não é o mesmo mecanismo. Glow, grão e sombra são opcionais: preserve nitidez e hierarquia antes de adicioná-los.

Se houver som, use material próprio ou licenciado e marque transientes na timeline. Áudio da referência não foi analisado nem reutilizado nesta entrega.

9. TESTE E EXPORTAÇÃO

Confira frames de início, meio e fim de cada cena. Depois assista a um render curto; stills isolados não validam fluidez. Revise leitura no celular, cortes, margens e continuidade.

Exporte para um arquivo novo e confira resolução, duração, fps e áudio. Só declare vídeo pronto quando o arquivo real for reproduzido e revisado. Não confunda o fps de uma composição com desempenho em tempo real da prévia.

10. PROMPT ORIGINAL

Prepare um motion tipográfico original no meu projeto Remotion, preservando o demo. Primeiro proponha cinco cenas em quinze segundos com mensagem própria, contraste forte e formas simples. Defina uma composição separada, derive tudo dos frames e entregue um piloto de três segundos antes de expandir. Explique a diferença entre cubo isométrico plano e geometria 3D real e escolha conforme o movimento necessário. Use fontes e sons autorizados e mantenha tempo de leitura. Não copie texto ou assets da referência nem atribua biblioteca ao autor sem evidência. Só afirme exportação concluída após render e conferência do MP4.

11. FONTE E ESTADO

Reel: arquivo acessado e amostrado a um frame por segundo; áudio não analisado.
Remotion, animação: https://www.remotion.dev/docs/animating-properties
Remotion, sequência: https://www.remotion.dev/docs/sequence
Materiais internos: demo Remotion e guias de vocabulário de motion e storyboard.

ESTADO: guia, storyboard e prompt próprios. Sem acesso ao projeto privado, composição nova implementada, assets produzidos ou MP4 novo renderizado. Mídia do autor não está no ZIP.

```
