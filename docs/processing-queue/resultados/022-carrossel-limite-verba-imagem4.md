# Análise do item 22 — quarta imagem e contexto

Escopo concluído: leitura da quarta imagem real do carrossel público de @adspogere, com inspeção das seis imagens e da legenda. Fonte: https://www.instagram.com/p/DgTK2hyIxHP/?img_index=4 ; extração pública em https://www.instagram.com/p/DgTK2hyIxHP/embed/ , em 11/12/2026 (UTC). Não houve login, acesso a comentários, mensagem ou interação.

## Identificação verificável

O HTML do embed contém `contextJSON`, cujo `gql_data.shortcode_media.edge_sidecar_to_children.edges` lista seis mídias em ordem. A quarta é o ID **4040620417722126911**, shortcode `DgTKtyehJI_`. Baixei o `display_url` de cada filho e inspecionei visualmente os seis arquivos. A posição não foi inferida da capa nem de `og:image`. Evidências locais: `embed.html`, `context.json`, `image_urls.json` e `imagem-1.jpg` a `imagem-6.jpg`; `manifesto.json` registra hashes.

## Conteúdo da quarta imagem

A metade superior diz **“Torrar verba em criativos ruins”**, com ilustração de anúncios sem compras; a inferior recomenda **“Matar campanhas que não vendem na metade do ticket”**. A mensagem propõe um limite de perda: pausar campanhas sem venda quando o gasto atingir 50% do preço do produto. Os números e as telas desenhadas são elementos ilustrativos, sem evidência de execução real ou histórico auditável.

## Contexto das demais páginas

1. Contrasta “1 campanha com 50 conjuntos disputando leilão” com “1 campanha CBO pra cada criativo”.
2. Recomenda concentrar-se em uma oferta.
3. Recomenda variar ângulos e formatos, além de microvariações.
5. Contrasta dobrar orçamento com aumentá-lo 30% a cada 2–3 horas.
6. Associa seguir o perfil a lucro ilustrado de R$1.327,00; não demonstra causalidade.

A legenda pede comentar “teste” para receber uma estrutura por DM, com hashtags de marketing e tráfego pago. Essa estrutura privada não foi solicitada nem obtida. O post apresenta heurísticas de gestão de anúncios, sem ferramenta de IA, repositório ou procedimento técnico reproduzível identificado.

## Avaliação prática

A ideia de controlar perdas é útil, mas **metade do ticket não equivale ao CPA economicamente aceitável**. O teto precisa considerar margem de contribuição, taxas, impostos, frete, devoluções e lucro pretendido; em recorrência, também retenção e risco do valor futuro estimado. Ticket de R$200 geraria corte em R$100 pela regra do post, mesmo que a margem disponível fosse apenas R$40.

Além disso, ausência de venda em gasto pequeno não prova que um criativo é ruim: podem existir atraso de atribuição, rastreamento incorreto, pouco tráfego ou baixa taxa de conversão natural. Exemplo apenas estatístico, sob um modelo ilustrativo de Poisson com taxa estável de compras por gasto: ao gastar metade de um CPA esperado, a probabilidade de zero compras é aproximadamente e^-0,5 = 61%. Portanto, a regra pode interromper campanhas viáveis cedo demais; isso não valida ou invalida uma campanha específica.

Uma aplicação prudente exige verificar rastreamento e atraso de conversão, definir CPA-alvo pela economia da oferta, limitar risco total do teste e comparar criativos com janela e volume suficientes. As prescrições sobre CBO e escalada também são alegações do autor, não resultados confirmados nesta análise.

## Limites e resultado

**CONCLUÍDO no escopo de análise de conteúdo público e foco 4.** Todas as seis imagens foram obtidas e vistas. Não executei campanhas, não testei rentabilidade e não confirmei eficácia das recomendações; o post não fornece amostra, período, método ou dados que permitam essa confirmação. A disponibilidade do embed e de URLs de mídia pode mudar. Não houve publicação, exportação de snapshot ou alteração do estado final da fila.
