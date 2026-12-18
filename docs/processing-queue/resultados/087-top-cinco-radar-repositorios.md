# Item 87 — Top cinco do Radar: pesquisa social, acesso remoto, advocacia, pixel art e NFS-e

Fonte: https://www.instagram.com/reel/Dg7j2QrB0nw/  
Vídeo real de 81,388 segundos, 720×1280 com áudio; ASR português com 24 segmentos. Overview e único bloco de transcrição integralmente lidos; prancha e dez detalhes visuais revisados. Perfil indicado no encerramento: @radaropensource.

## Resultado

É uma seleção editorial dos cinco repositórios mais curtidos “no Radar”, com período visual de 7 a 13 de dezembro, sem ano confirmado no quadro. Não é um ranking global do GitHub nem uma ordenação por estrelas: o vídeo explicitamente coloca Pixelcore em segundo apesar de chamá-lo de mais estrelado. As propostas foram confrontadas com READMEs públicos dos cinco repositórios, todos HTTP 200. Nenhum software foi instalado ou executado.

## Projetos e evidências

| Posição/trecho | Nome confirmado e fonte primária | Proposta no Reel e confirmação documental |
|---|---|---|
| 5º, 11–22 s | [Jev Social](https://github.com/socai-io/jev-social), 247 estrelas no cartão | Pesquisa Instagram, TikTok e LinkedIn e gera relatório com fontes; README confirma pesquisa pelo Chrome autenticado com socai CLI e decisões TypeSafe Jev via OpenRouter |
| 4º, 22–33 s | [OpenUU](https://github.com/onekb/OpenUU), 2.694 no cartão | Aplicativo remoto aparece como janela local; README confirma modo de janela de aplicativo e desktop remoto, com plataformas e requisitos próprios |
| 3º, 33–44 s | [Rito](https://github.com/matheusmongarde/rito), 151 no cartão | Gestão de escritório de advocacia com prazos, processos, clientes e assistente WhatsApp; README confirma esse escopo e hospedagem própria |
| 2º, 47–60 s | [Pixelcore](https://github.com/xikhar/pixelcore), 2.911 no cartão | Skill para produzir jogos pixel art com luz, sombra e movimento; README descreve também filmes, loops, imagens e UI, engine WebGL2 e ferramentas de planejamento/captura |
| 1º, 60–74 s | [Emissor NFS-e Nacional](https://github.com/gabrielbuzziv/emissor-nfse-nacional), 355 no cartão | Emissão direta na API nacional sem tarifa por nota; README confirma arquitetura Cloudflare e explicita custos e restrições omitidos no resumo |

Os quadros corrigem ASR “Jeff Social”, “Open UI”, “RITU” e “Pixel Core”. A fala arredonda estrelas do emissor para 350; a tela mostra 355. Contagens são valores apresentados pelo post, sem conferência atual ou histórico de crescimento. O encerramento pede comentário TOP 5 e promete links por direct; nenhuma interação foi enviada.

## O que a documentação acrescenta

Jev Social executa operações no navegador local autenticado, porém a tomada de decisão usa serviço de modelo via OpenRouter. Logo “pelo próprio computador” não equivale a processamento inteiramente offline ou ausência de tráfego externo. O README pede Node 22+, Chrome autenticado e chave do provedor; no Linux há preparação específica do socai CLI. Não se testou acesso ou qualidade dos relatórios.

OpenUU se apresenta como gratuito e open source, com badge MIT; confirma streaming de janela de outro computador, sem demonstrar neste relatório desempenho, compatibilidade efetiva ou segurança da implantação. A animação de um concorrente a R$ 89/mês não é comparação auditada de planos equivalentes.

Rito se apresenta como gratuito, aberto e hospedado no servidor do usuário, com badge MIT. O README informa repositório reiniciado em 10/12/2026 e alerta que provedores WhatsApp não oficiais podem provocar bloqueio do número, recomendando a API oficial da Meta. A promessa do vídeo de atendimento automático deve ser avaliada com configuração, revisão de respostas e proteção dos dados do escritório; não foi validada em operação.

Pixelcore documenta skill e engine WebGL2, com ferramentas para planejar, capturar, gravar e verificar arte. Isso sustenta a existência da abordagem de luz e movimento; não prova que qualquer pedido produza jogo pronto ou de qualidade. Nenhum benchmark ou jogo foi reproduzido.

O README do emissor limita o suporte atual a empresas do Simples Nacional (ME/EPP/MEI), serviços no município do prestador, tributados por ISSQN e sem retenção, com restrições de códigos e municípios. Declara emissão em produção para ME/EPP; MEI ainda não testado em produção. Requer certificado e-CNPJ A1 e Cloudflare Workers Paid, documentado a US$ 5/mês mais uso aplicável de containers; portanto ausência de tarifa por nota não significa custo total zero. O README declara ainda não destacar IBS/CBS e necessidade de atualização para 2027. Essas são declarações do projeto, sem validação jurídica/fiscal independente ou consulta às normas oficiais nesta análise.

## Limites e uso prático

Os cinco READMEs foram lidos em trechos pertinentes da branch mutável main, sem commit fixado; podem ter mudado desde o vídeo. Cópias, URLs, status e SHA-256 estão preservados privadamente. Badges e autodescrição não substituem inspeção completa das licenças; não se atribuiu licença única aos cinco projetos. Ranking, popularidade, economia e operação real não foram reproduzidos.

A seleção serve para descobrir candidatos por necessidade concreta. Antes de adotar, confirmar versão/licença, dependências e fluxo de dados e fazer piloto isolado. Para NFS-e, validar enquadramento fiscal e homologação antes de emitir; para advocacia e acesso remoto, avaliar permissões e recuperação de dados; para pesquisa social, verificar fontes e exposição de sessões; para pixel art, medir fidelidade e custo de iteração. Não houve emissão fiscal, acesso remoto a terceiros, instalação, compra, comentário ou DM.

## Proveniência

Vídeo SHA-256 `934761b23965ad16bd5637bc213aa89c0c57d8d728ea84890873cc069cc4b526`; ASR SHA-256 `4dd7af445ca3be56eda07ef34017416a1ca1e893a49e281efd1575580f61ea74`. Captura pública observou a mídia no Reel solicitado, preservando streams e metadados. ASR e amostragem visual sujeitos a omissões. Mídia/transcrição integral fora do Git. Aguarda revisão independente; não declara publicação ou entrega ao Mac/Obsidian.
