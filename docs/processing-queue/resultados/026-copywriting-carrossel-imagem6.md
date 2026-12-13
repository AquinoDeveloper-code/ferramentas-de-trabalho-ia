# Item 26 — sexta imagem real: /copywriting

**Escopo concluído:** sexta imagem e contexto integral do carrossel público de @igao.ia, com inspeção visual das doze imagens e legenda. Fontes: https://www.instagram.com/p/DgtaUBBJdSL/?img_index=6 e https://www.instagram.com/p/DgtaUBBJdSL/embed/ , acessadas em 11/12/2026 UTC. Sem login, comentários ou DM.

## Confirmação da posição

O `contextJSON` do embed contém doze filhos em `gql_data.shortcode_media.edge_sidecar_to_children.edges`. O sexto é o ID **4048006709510655783**, shortcode **DgtaKewx88n**. Baixei os doze `display_url` e inspecionei cada imagem. Portanto, o foco foi identificado pela ordem real do carrossel, sem presumir que a capa ou `og:image` representasse a sexta posição.

## Conteúdo do foco

A sexta imagem apresenta **/copywriting**, atribui “64k estrelas no GitHub” e afirma liberar **53 habilidades de marketing no Claude**, incluindo copy, SEO, anúncios, ofertas e precificação. Uma interface ilustrativa lista também pesquisa de clientes, estratégia de conteúdo, e-mail marketing, ideias de campanhas e growth. A conclusão promocional é “um time completo de marketing dentro do Claude, pronto para criar, planejar e vender”.

A página não mostra URL do repositório, instalação, chamada real ou saída de uma execução. A ilustração demonstra a proposta visualmente, sem comprovar uma interface existente ou qualidade comercial dos resultados.

## Verificação pública complementar

Encontrei um candidato fortemente compatível: **https://github.com/coreyhaines31/marketingskills**. Consultei README, API do repositório, diretório `skills` e `skills/copywriting/SKILL.md`, preservados nos arquivos `candidato-*`. No momento da consulta, a API retornou **65.667 estrelas**, licença MIT e **53 diretórios de skills**. O README descreve uma coleção para Claude Code e outros agentes compatíveis com Agent Skills. Isso corresponde aos temas e à ordem de grandeza divulgados; como o post não fornece o endereço, o vínculo permanece provável, não documentalmente confirmado pelo autor.

O arquivo público `copywriting/SKILL.md`, versão declarada 2.4.1, orienta a produzir texto de páginas com base em produto, público, objetivo e provas. Ele é **uma skill da coleção**: o repositório contém as 53, não há evidência de que invocar `/copywriting` habilite automaticamente todas. Também não é um aplicativo que substitua uma equipe; são instruções e fluxos para um agente. Não instalei ou executei esses arquivos.

## Contexto do carrossel

A capa promete dez skills. As páginas seguintes apresentam `/i-have-adhd`, `/prompt-master`, `/unslop` e `/obsidian-markdown`; a sexta traz `/copywriting`; depois aparecem `/brag`, `/understand`, `/planning-with-files`, `/mem-search` e `/reverse-engineer`. A última pede comentar “CLAUDE” para receber os materiais por DM. A legenda resume as dez. Esses outros projetos não foram individualmente auditados; contagens de estrelas e promessas como “prompt perfeito” ou “lembra de tudo” continuam sendo alegações do post.

## Utilidade, passos e limites

Para avaliar o candidato do foco, o caminho verificável é ler sua documentação, escolher uma tarefa específica e fornecer contexto do produto e evidências reais; depois revisar fatos, voz e adequação da saída. Trata-se de procedimento sugerido, não executado. A disponibilidade da coleção sob MIT não demonstra acesso gratuito ao modelo ou ausência de custos de integrações.

**CONCLUÍDO para conteúdo público e foco 6.** As doze imagens reais foram obtidas; evidências em `embed.html`, `context.json`, `image_urls.json`, `imagem-1.jpg` a `imagem-12.jpg`, legenda e fontes do candidato, com hashes em `manifesto.json`. Não houve teste funcional, validação de vendas, obtenção do pacote privado, publicação ou alteração final da fila. Stars são uma fotografia temporal e não medem qualidade.
