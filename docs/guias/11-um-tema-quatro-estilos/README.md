# UM TEMA, QUATRO ESTILOS — MÉTODO ILUSTRANDO E ALTERNATIVA PRÓPRIA

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Publicação: https://www.instagram.com/p/DfTawa3glqW/
Perfil: @ilustrandocuriosidades | Duração: aproximadamente 26 segundos.
Conferência: 01/12/2026. Resumo e proposta original, não transcrição integral.

1. RESUMO POR TEMPO
00:00–00:08 — Mostra um tema em 3D, papel, linhas e pontos.
00:08–00:13 — Demonstra a ideia de solicitar uma versão em outro estilo.
00:13–00:18 — Relaciona modelos visuais a diferentes objetivos de conteúdo.
00:18–00:26 — Apresenta uma oferta e chamada para conhecer o produto.
Nenhuma compra, inscrição ou mensagem foi realizada.

2. PRODUTO IDENTIFICADO

Página ligada ao perfil: https://ilustrandocuriosidades.com/

O Método Ilustrando é anunciado como um pacote comercial para produzir
vídeos e carrosséis usando Claude Code ou Codex. A página descreve entrega
por área de membros e uso de uma pasta local no computador. A assinatura
do assistente é separada. Recursos, preço, licença e requisitos devem ser
confirmados na página de venda antes de uma decisão de compra.

A publicação não fornece o código ou o pacote fonte. Não foi identificado
um repositório público do produto nesta análise. As promessas da página
são do fornecedor, não uma auditoria técnica independente.
Este guia não inclui os arquivos, os estilos privados ou uma licença
do Método Ilustrando. O valor exibido no anúncio não é garantia de preço atual.

3. O QUE PODEMOS RECRIAR NO NOSSO PROJETO

Podemos criar uma biblioteca própria de estilos sobre o mesmo roteiro.
A abordagem é separar:
- Conteúdo: roteiro, fontes, números, cena e ordem das informações.
- Estilo: materiais, traço, paleta, iluminação, câmera e movimento.
- Saída: proporção, resolução, duração, áudio e legendas.

Trocar estilo não deve alterar fatos, números nem o significado da fala.
Isso permite comparar versões com base no objetivo e na legibilidade.

4. QUATRO DIREÇÕES VISUAIS ORIGINAIS

VOLUME / 3D
Objetos com profundidade, luz e sombras. Para 3D real, precisamos de
geometria e renderização apropriadas, por exemplo Three.js ou Blender.
Cartões com perspectiva em CSS são 2,5D e não equivalem a modelos 3D.

PAPEL
Formas recortadas, camadas, textura discreta e sombras curtas. Pode ser
implementado com SVG/imagens e composição no Remotion. Use texturas
próprias ou com licença adequada.

LINHAS
Contornos vetoriais, destaque de partes e desenhos que aparecem em etapas.
SVG é uma boa base para um teste, com animação de traço e cores limitadas.

PONTOS
Uma silhueta composta por pontos ou partículas, com densidade controlada.
Para o MVP, um conjunto determinístico de pontos pode ser animado em SVG
ou Canvas. Evite gerar posições aleatórias diferentes a cada frame.

São direções de implementação nossas. Não identificam o código ou
as técnicas exatas utilizadas no anúncio.

5. PILOTO SUGERIDO PARA SEU CANAL DE TECNOLOGIA

Tema original: um pedido sai do celular, chega ao servidor e retorna.
Duração sugerida: dez segundos. Sem nome, idade nem profissão na tela.

0–2 s: celular envia um pequeno símbolo de pedido.
2–5 s: o pedido percorre uma conexão até o servidor.
5–8 s: servidor prepara e devolve uma resposta.
8–10 s: resposta aparece no celular; encerramento curto.

Crie primeiro o mesmo frame-chave nos quatro estilos. Só depois escolha
um ou dois para animar. É mais barato comparar direção visual com imagens
estáticas do que produzir quatro filmes completos para decidir.

6. PASSO A PASSO NO MACBOOK

1) Duplique a pasta do MVP Remotion para preservar a versão original.
2) Defina o roteiro, o storyboard e os elementos reutilizáveis.
3) Separe os parâmetros visuais dos dados do roteiro.
4) Peça quatro frames-chave para a mesma cena, um por estilo.
5) Revise contraste, clareza, tempo de render e consistência.
6) Implemente o estilo escolhido e um teste curto de movimento.
7) No Terminal, dentro da cópia do projeto:

npm ci
npm run studio

8) Depois da revisão, exporte:

npm run render

O projeto atual usa output/mvp.mp4. Renomeie a saída para identificar
estilo e versão. Se mudar duração, ajuste também a composição e o áudio.

O config.js atual não contém um seletor para esses quatro estilos. Essa
biblioteca ainda precisa ser implementada; este guia é uma especificação,
não uma atualização funcional do MVP.

7. PROMPT ORIGINAL PARA COPIAR

Crie uma proposta de biblioteca visual própria no nosso projeto Remotion.
Use o mesmo tema em quatro estilos: volume 3D, papel recortado, linhas
vetoriais e pontos. Não copie assets, textos ou estilos privados do
Método Ilustrando.

Tema: um pedido sai do celular, chega ao servidor e retorna.
Formato: 1080 x 1920, dez segundos, 30 fps.
Sem nome, idade ou profissão na tela.

Primeiro proponha storyboard e arquitetura dos componentes. Mantenha
roteiro e conteúdo separados de cor, material, câmera e animação.
Gere o mesmo frame-chave nos quatro estilos para eu comparar.

Informe o que exige geometria 3D real e o que pode ser feito em SVG,
Canvas ou composição de camadas. Não apresente cartões inclinados como
um modelo 3D completo. Registre dependências novas antes de instalar.

Após a escolha, faça uma transição de teste. Depois entregue o vídeo,
a configuração do estilo e o projeto editável. Use pontos determinísticos
para evitar cintilação, revise textos e não invente dados ou promessas.
Não use serviços pagos nem publique sem consulta.

8. CONTEÚDO E LIMITES

Inclui guia, prompt e especificação JSON ilustrativa. Não inclui o pacote
comercial, quatro vídeos novos nem um seletor de estilos pronto.
A pasta Ferramentas de IA foi atualizada na nuvem. No Mac, é necessário
baixar novamente o ZIP ou copiar apenas este novo guia.

FONTES
Publicação: https://www.instagram.com/p/DfTawa3glqW/
Fornecedor: https://ilustrandocuriosidades.com/
Remotion, implementação proposta: https://www.remotion.dev/docs/
```
