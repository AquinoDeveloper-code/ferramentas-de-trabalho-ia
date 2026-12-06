# Storyboard para motion de interface

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
DO STORYBOARD AO MOTION DE INTERFACE
Data: 05/12/2026
Referência: https://www.instagram.com/reel/DgkVoJWq6Ra/

1. EVIDÊNCIAS

O vídeo de eujeanlino foi acessado e tem aproximadamente 20,09 segundos. Foram examinados frames amostrados a um por segundo ao longo do clipe e a legenda pública. Não houve inspeção de todos os quadros nem análise do áudio. Portanto, a sincronização dos efeitos sonoros é uma declaração do autor, não uma verificação desta entrega.

Visualmente há fundo claro e duas colunas: cartões de storyboard à esquerda e uma interface animada à direita. A sequência mostra abertura, botão Novo, menu, envio, progresso e confirmação, terminando com chamada do criador. A referência é uma releitura de Google Drive, não um tutorial de acesso à conta real.

O autor atribui a produção ao Claude e a IA. Não foi identificado código-fonte, projeto público ou framework no vídeo. O uso de Remotion abaixo é nossa proposta, não uma identificação da implementação original. Texto com nome de modelo sobreposto não comprova qual modelo executou a tarefa.

2. MECÂNICA DE PRODUÇÃO

Storyboard define estados e ações. Código representa esses estados em elementos de interface. Uma timeline determina quando o cursor se move, quando o clique acontece e como a tela responde. O render transforma essa composição em vídeo.

Um mockup animado pode parecer uma aplicação funcional sem enviar arquivos, abrir menus reais ou chamar APIs. Para um vídeo demonstrativo, essa simulação é suficiente se apresentada corretamente. Para um produto funcional, seria preciso implementar e testar o backend e os eventos reais separadamente.

3. PREPARAR UMA VERSÃO PRÓPRIA

Escolha um produto fictício ou sua marca e escreva uma mensagem única: por exemplo, “organize documentos em poucos passos”. Use textos, ícones, cores e sons próprios ou licenciados. Não reaproveite frames ou música do Reel.

Defina dimensões e fps antes de desenhar. Como proposta de teste: 1080×1920, 30 fps e 15 segundos. Se mostrar duas colunas num celular, aumente elementos essenciais e reduza textos pequenos. A composição precisa funcionar no tamanho de exibição final.

Não atribua parceria com Google a uma demonstração independente. É possível aprender a sequência de interação sem usar marca, logo ou interface idêntica.

4. STORYBOARD ORIGINAL PROPOSTO

0–2 s: nome de produto próprio, “Nuvem Oficina”, e uma pasta ilustrada.
2–4 s: cursor aproxima-se de “Criar” e aciona o botão.
4–6 s: menu revela “Pasta” e “Adicionar arquivo”; destaque a escolha.
6–8 s: painel de seleção mostra um documento fictício.
8–11 s: cartão do documento entra na área de trabalho; barra de progresso avança.
11–13 s: confirmação visual de conclusão, com nome do arquivo.
13–15 s: frase própria de encerramento e assinatura.

Esses tempos e a marca fictícia são sugestões nossas, não medições da timeline do autor. Para a versão comparativa, desenhe um cartão por cena e mostre a mesma cena na coluna do resultado.

5. CONTRATO DE CADA CENA

Registre: id, frame inicial, duração, estado antes, ação, estado depois, alvo do cursor, curva de animação, asset e som opcional. Exemplo conceitual: cena menu, frame 120, duração 60, estado botão visível, ação clique, resultado menu aberto.

Um clique deve ocorrer depois de o cursor chegar ao alvo. O menu deve responder ao clique e o progresso deve terminar antes de aparecer sucesso. Definir essa ordem evita que o motion pareça um conjunto de efeitos sem causa.

Use nomes estáveis para elementos e estados. Se mudar posição de um botão, atualize também o destino do cursor e o cartão do storyboard correspondente.

6. IMPLEMENTAÇÃO PROPOSTA NO REMOTION

A coleção possui tools/motion-remotion com demo próprio. Ele não recebeu esta nova composição. Para trabalhar, preserve o demo e crie uma composição separada, com ID, duração, fps e dimensões explícitos.

Componentes sugeridos: moldura da interface, botão, menu, cartão de arquivo, barra de progresso, confirmação, cursor e cartão de storyboard. Use formas vetoriais e texto para manter nitidez.

Derive tudo de useCurrentFrame e useVideoConfig. Sequence pode dividir cenas; interpolate e spring podem orientar entradas. Confira a diferença entre frame global e frame local. Evite timers, relógio real ou aleatoriedade sem seed na exportação.

Um estado pode ser derivado do intervalo de frames, sem depender de um clique real de mouse. O cursor do vídeo é um elemento desenhado: sua trajetória e seu evento de clique pertencem à timeline.

Primeiro renderize três segundos: botão, cursor e menu. Só depois amplie a sequência. Registre a composição antes de definir o comando final de render; não suponha que o script atual do demo já aponta para uma composição nova.

7. MOVIMENTO E SOM

Escolha uma curva suave para aproximação do cursor e uma resposta curta para o botão. Mantenha pausas para o público reconhecer o estado novo. Animação mais rápida não garante maior compreensão.

Para o teste próprio, um clique pode ter resposta visual em 2–4 frames. Isso é ponto de partida, não valor extraído da referência. Faça o progresso evoluir de forma coerente e evite simular métricas de velocidade como se fossem desempenho real do produto.

Use SFX próprios ou licenciados. Alinhe o início do transiente ao frame da ação e revise no MP4 final, com volume moderado. Não declare que o áudio está sincronizado apenas porque há um arquivo na timeline.

8. COMO MOSTRAR RASCUNHO E RESULTADO

Mantenha a mesma cena ativa nos dois lados. Use rótulos claros e um desenho simples que mostre intenção: posição, ação e transição. O storyboard não precisa ter acabamento do render.

Se os cartões tiverem texto demais, a comparação perde força no celular. Priorize um desenho e uma frase curta por estado. O vídeo final pode ter uma versão de apresentação lado a lado e outra somente com o motion em tela cheia.

9. VERIFICAÇÃO

Confira legibilidade, margens, recortes, trajetória do cursor, causalidade dos estados e progressão. Inspecione frames de fronteira e assista ao vídeo completo: imagens isoladas não revelam todos os defeitos de movimento.

Valide áudio separadamente. Se a versão for apenas uma simulação, não apresente o upload como operação real. Mantenha a distinção entre storyboard aprovado, composição compilada, render concluído e arquivo revisado.

Esta entrega verificou o arquivo da referência e produziu documentação. Não criou uma interface funcional, composição nova ou MP4 próprio.

10. PROMPT ORIGINAL

No projeto Remotion, prepare uma nova composição de motion de interface sem alterar o demo existente. Use um produto fictício e assets próprios. Primeiro entregue storyboard com estados, tempos e alvos do cursor; depois implemente componentes reutilizáveis para botão, menu, arquivo, progresso e confirmação. Derive tudo dos frames, sem cliques reais ou timers. Proponha apresentação lado a lado com rascunho e resultado e uma versão somente com o motion. Comece com um piloto de três segundos. Só inclua som autorizado e confira a sincronia no render. Não identifique o framework da referência sem evidência, não copie marcas e não apresente a simulação como upload real. Informe o que foi planejado, executado e verificado.

11. FONTES E ESTADO

Reel: vídeo acessado, frames amostrados a 1 fps; áudio não analisado.
Remotion, animação: https://www.remotion.dev/docs/animating-properties
Remotion, cenas: https://www.remotion.dev/docs/sequence
Remotion, áudio: https://www.remotion.dev/docs/using-audio

ESTADO: guia, storyboard e prompt próprios. Sem código do autor, mídia de terceiros redistribuída, composição nova implementada, som criado ou vídeo próprio renderizado.

```
