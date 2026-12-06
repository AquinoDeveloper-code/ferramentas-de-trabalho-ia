# Documentário animado

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
DOCUMENTÁRIO ANIMADO SEM APARECER — FLUXO DE PRODUÇÃO
Data: 06/12/2026
Referência: https://www.instagram.com/reel/Dgmxw0aRg6J/

1. EVIDÊNCIAS

O vídeo de fabiomega.ia foi acessado e tem aproximadamente 59,82 segundos. Foram examinados frames amostrados a cada três segundos e áudio por transcrição automática, sem inspeção de todos os quadros.

O anúncio descreve um fluxo de pesquisa, roteiro, desenho de cenas e narração para documentários animados. O vídeo promocional usa personagem geométrico, cenários e texto. Não foi identificado um repositório ou código do motor anunciado. O material oferecido por mensagem privada não foi obtido.

A contagem de estilos, a duração máxima, a gratuidade da narração e os resultados do canal citado não foram verificados. Não há evidência nesta entrega de que o sistema produza um documentário completo em qualquer tema ou prazo. O fluxo abaixo é uma proposta nossa.

2. MECANISMO REPRODUZÍVEL

Pergunta central → pesquisa com fontes → roteiro revisado → narração → plano de cenas → assets → animação → montagem → revisão → exportação.

Um agente pode apoiar várias etapas, mas precisa de ferramentas reais para ler documentos, gerar áudio e renderizar vídeo. Um prompt não cria automaticamente um motor de animação, nem torna a pesquisa factual correta.

Um documentário deve separar fato, interpretação e ilustração. Cena sintética não é imagem documental de um acontecimento. Use rótulos claros quando uma reconstrução visual puder ser confundida com registro histórico.

3. COMEÇAR PEQUENO

Em vez de uma hora, proponho um piloto de 45–60 segundos sobre um assunto que você consiga conferir. Uma pergunta adequada para tecnologia é “como uma fila organiza tarefas de processamento?”. Evite temas amplos demais para o primeiro teste.

Defina público, ideia central, duração e limites. Não invente um caso histórico, resultado de empresa ou depoimento só para preencher o roteiro. Se a proposta for ficção explicativa, identifique-a como exemplo fictício.

4. PESQUISA E ROTEIRO

Guarde fontes, data de consulta e quais afirmações cada uma sustenta. Priorize documentação primária e confronte contradições. O texto deve distinguir conhecimento estabelecido de hipótese ou opinião.

Escreva uma linha narrativa: questão inicial, contexto, mecanismo, exemplo e conclusão. A narração precisa funcionar sem depender de efeitos. Cite fontes de forma útil na descrição ou material de apoio, sem apenas despejar links desconectados.

Não transforme paráfrases em citações literais. Revise datas, nomes, números e causalidade. Se não houver evidência para uma afirmação, corte ou apresente a incerteza.

5. VOZ E TIMING

Use gravação própria ou voz sintética com licença adequada. “Narrador grátis” depende do serviço, seus termos, disponibilidade e limites; não foi confirmado para o pacote anunciado.

Ouça o áudio e corrija pronúncia antes de fechar cenas. Marque segmentos com tempos reais. Um texto estimado para um minuto pode ficar maior quando narrado com pausas compreensíveis.

Legendas devem corresponder ao áudio final. Se mudar a fala ou os cortes, atualize o alinhamento. Uma transcrição de texto não entrega automaticamente legendas sincronizadas por palavra.

6. STORYBOARD ORIGINAL PARA O PILOTO

0–8 s: pergunta “Por que seus vídeos esperam numa fila?”, com três cartões fictícios.
8–18 s: um cartão entra em processamento enquanto os demais aguardam.
18–30 s: o trabalho falha; um marcador conserva estado e tentativa.
30–42 s: retomada consulta o resultado antes de repetir a operação.
42–52 s: tarefa concluída recebe confirmação, mas publicação permanece em outro estado.
52–60 s: resumo “fila organiza; estado permite retomar; revisão confirma o resultado”.

Este exemplo é nosso, não adaptação literal da história ou do personagem do Reel. Tempos são alvos iniciais e precisam ser ajustados à narração.

7. ESTILO E ASSETS

Escolha uma direção simples: formas planas, cartões, setas e uma paleta curta. Cada cena deve ilustrar a fala em vez de apenas enfeitar. Personagens e cenários consistentes exigem ficha visual e revisão.

Um catálogo numeroso de estilos não garante qualidade narrativa ou coerência. Use um estilo que você consiga manter e renderizar. Não copie personagens, frames ou trilha da referência.

Registre origem e licença de imagens, fontes, som e modelos. Ilustrações geradas precisam ser verificadas; em temas históricos, elas podem introduzir detalhes incorretos.

8. IMPLEMENTAÇÃO PROPOSTA

O demo tools/motion-remotion pode servir como base técnica para gráficos por código, mas não foi integrado a pesquisa, voz ou geração de documentários. Crie composição separada e preserve o demo.

Derive movimentos do frame e configure cenas com tempos explícitos. Primeiro renderize cinco segundos. Só depois amplie para o piloto de um minuto. Use assets locais identificados e evite aleatoriedade sem seed.

Para vídeos longos, processe por cenas com metadados e versões. Confira fps, dimensões, áudio e continuidade antes de unir segmentos. Ter um render curto não comprova capacidade de exportar uma hora.

9. QUALIDADE E ESCALA

Revise fatos, pronúncia, ritmo, legibilidade, áudio e consistência visual. Inspecione frames de fronteira e assista ao MP4 completo. Não use apenas stills para declarar movimento ou sincronia corretos.

Se o piloto funcionar, amplie gradualmente e meça custo por minuto final aprovado, incluindo pesquisa, geração, render e refações. Não prometa audiência ou monetização a partir do desempenho de outro canal.

Uma publicação longa exige planejamento editorial e operacional. Ferramentas e código aberto não removem custos de computação, armazenamento, modelos ou direitos de uso.

10. PROMPT ORIGINAL

Planeje um piloto de documentário animado de até sessenta segundos sobre uma pergunta específica. Primeiro produza uma tabela de afirmações e fontes, distinguindo fatos, hipóteses e exemplos fictícios. Escreva roteiro próprio e proponha narração autorizada e storyboard por tempo. Não copie personagem ou mídia de referência nem presuma acesso ao motor privado anunciado. Use uma composição separada no Remotion somente se o ambiente e as dependências estiverem disponíveis. Comece com cinco segundos de teste e só declare exportação concluída após conferir o arquivo. Informe custos, limitações e etapas não executadas; não prometa views, renda ou duração máxima sem teste.

11. FONTE E ESTADO

Referência: vídeo e legenda públicos do Reel acima, consultados em 06/12/2026, com transcrição automática e frames amostrados. Não foi identificado código público específico do motor.
Materiais internos: demo Remotion, guias de curtas three.js, storyboard e produção com revisão.

ESTADO: guia, roteiro e prompt próprios. Sem motor instalado, pesquisa documental de um episódio executada, narração criada ou documentário renderizado. Nenhuma mídia do canal ou do autor incluída no ZIP.

```
