---
tipo: app
area: central
tags: [app, area/app]
atualizado: 2026-12-11
---
# Central

Voltar para [[Home]]. Interface única para pedir, assistir e consultar, feita para o celular e com layout de tela grande para o notebook. O código **está nesta branch**, em `apps/central`.

## Telas

| Tela | Para quê |
|---|---|
| Pedir | Montar um pedido escolhendo tema, formato, guia, duração e destino |
| Assistir | Ver os vídeos e as imagens por grupo (Paggurotech, Dicas, Cortes, Pedidos) |
| Catálogo | Todas as peças num lugar só, com a data de criação, busca, filtro por grupo e ordem |
| Guias | Consultar os [[Guias]] |
| Prospectar | Colar link de perfil, post ou site; um agente qualifica e cadastra o lead na planilha (com senha) |
| WhatsApp | Montar, revisar e aprovar lotes de mensagens para quem já respondeu; envia pelo [[WhatsApp em lote]] (com senha) |
| Pedidos | Fila, andamento ao vivo, resultado e os botões Executar e Parar |

## Como funciona

- `apps/central/server.mjs` serve tudo na porta 8765, só com a biblioteca padrão do Node.
- A data de criação de cada peça é a do primeiro commit do arquivo; sem commit, vale a data do arquivo.
- `apps/central/executor.mjs` roda o pedido com o Claude Code deste Mac numa worktree à parte: `../ferramentas-de-trabalho-ia-central`, branch `exec/central`.
- `apps/central/render.mjs` é o único comando de render liberado ao agente; o arquivo sai em `examples/pedidos/` com o código do pedido.

## Limites

- A rota `/prospeccao.csv` (download do CSV de leads, sem senha) foi removida em 11/12/2026, pela regra [[Leads só na planilha do usuário]].
- O link de download direto de uma peça é o endereço do arquivo com `?baixar=nome-do-arquivo`.

- A senha é pedida a cada execução e para parar; não fica guardada no navegador. Ver [[Senha a cada execução na Central]].
- Um pedido por vez, limite de 30 minutos, sem push e sem acesso à web.
- Faz vídeo animado e capa. Corte de vídeo longo não é executado por aqui.
- O resultado fica na branch `exec/central`, não na principal.
- Em 11/12/2026, havia um túnel temporário apontando para a porta 8765. A meta de acesso fora da rede e os critérios de validação estão em [[Acesso externo à Central da Pagguro]]. Consulte [[Contexto do hub Pagguro Tech]] para o estado da fila.

## Ligações

- O [[Estúdio]] é o app anterior de pedidos; a Central reaproveita o desenho do executor dele, sem tocar na porta 4323.
- Render: [[Render com o Chrome instalado]]. Senha e fila fora do Git: [[Segredos e runtime fora do Git]].
- Pendências: [[Roadmap e backlog]].
