# Item 4 — Contexto editorial inicial de @radaropensource

**Estado:** contexto editorial inicial revisado pelo coordenador em 09/12/2026. Cobertura limitada a perfil e seis legendas públicas; os seis vídeos não foram analisados.

**Fonte principal:** https://www.instagram.com/radaropensource/
**Consulta:** 09/12/2026.
**Título público observado:** Radar Opensource | IA e GitHub.

## Cobertura real

A página direta do perfil disponibilizou título, descrição e imagem de perfil, mas não um feed utilizável. O endpoint público `web_profile_info` consultado sem autenticação retornou HTTP 404; não foi usado como evidência de que o perfil ou suas publicações não existem.

A incorporação pública do perfil expôs **seis shortcodes reais**. As seis páginas correspondentes foram acessadas e suas legendas públicas foram conferidas. Essa é a amostra deste relatório: **seis legendas/metadados de páginas, não histórico completo nem análise dos vídeos**. Não foram assistidos, baixados ou transcritos os seis Reels nesta rodada. Não se deve tratar a ordem da incorporação como cronologia completa; fixados, seleção e limitações do Instagram podem afetar a amostra.

A descrição pública mostrava cerca de 9.429 seguidores e 407 publicações no momento da consulta. São contagens de snapshot, não dados auditados de crescimento ou resultado. A amostra não cobre 407 posts.

Arquivos privados: `profile.html`, `profile-embed.html`, `profile-api.json`, `confirmed-shortcodes.json`, `public-post-sample.json` e as páginas `post-<shortcode>.html`. Nenhuma conta foi conectada, comentário ou DM enviado.

## Amostra confirmada

| URL pública | Data indicada | Assunto da legenda | Limite de verificação |
|---|---|---|---|
| https://www.instagram.com/reel/Dgu2sK3B8JO/ | 09/12/2026 | Acesso remoto de janela, apresentado como OpenUU | Nome, plataformas e recursos são alegações da legenda; repositório e funcionamento não conferidos |
| https://www.instagram.com/reel/Dguh912xS1s/ | 09/12/2026 | Repositório para estudar trading quantitativo com Claude/Python | Não foi identificado ou testado o repositório; não há demonstração de retorno financeiro |
| https://www.instagram.com/reel/DguNXcWhN9z/ | 09/12/2026 | Configurações avançadas de driver NVIDIA no Windows | Projeto exato, compatibilidade e funcionamento não validados |
| https://www.instagram.com/reel/DgtPiFvh6XX/ | 08/12/2026 | Explorador de arquivos Windows em Rust, CTA “ARKE” | Velocidade e estabilidade não medidas; CTA não comprova nome/URL oficial do projeto |
| https://www.instagram.com/reel/Dgs7FdZBheK/ | 08/12/2026 | Habilidades visuais para agentes de código | Pacote e recursos não identificados por URL na legenda acessada |
| https://www.instagram.com/reel/DgsmYbyNLkz/ | 08/12/2026 | Ferramenta para acelerar agentes de IA no Windows | Comparação com Linux é promessa da legenda, sem benchmark conferido |

As URLs foram confirmadas por conteúdo exposto e páginas públicas; não foram acrescentadas em massa à fila. Estão separadas em `URLS_CONFIRMADAS.txt` para decisão posterior do coordenador.

## Contexto editorial observado

O perfil se apresenta como curadoria de **IA, GitHub e software aberto**. Nesta amostra há produtividade, ferramentas de desenvolvimento, Windows/hardware, automação visual e um conteúdo educativo sobre finanças/código. Não é uma conclusão de que todo o perfil esteja limitado a essas categorias.

O padrão recorrente das legendas é:

1. Apresentar uma dor ou limitação prática.
2. Descrever um projeto/recurso como solução.
3. Enumerar poucos benefícios ou plataformas.
4. Pedir comentário de uma palavra-chave para receber o link por DM.
5. Usar hashtags por tecnologia ou finalidade.

Esse desenho funciona como descoberta de ferramentas e captação de interesse. Não comprova que os links enviados por DM correspondam a projetos específicos nem autoriza enviar comentários em nome do usuário. Nesta amostra, as legendas não oferecem os URLs oficiais dos seis repositórios; nomes, palavras-chave e função não bastam para inventá-los.

Várias publicações são específicas de Windows. Para um usuário no Mac, a aplicabilidade precisa ser verificada por projeto; não se deve apresentar esses recursos como utilitários macOS apenas porque tratam de IA ou GitHub.

## Como usar esse contexto sem copiar ou amplificar alegações

### 1. Tratar o perfil como descoberta

Registrar a URL e o tema como candidato de pesquisa. A existência de um Reel e uma legenda não valida licença, download, segurança, manutenção, performance ou capacidade de integração.

### 2. Exigir uma origem verificável

Na análise individual, procurar o repositório ou documentação identificável nos materiais públicos acessíveis. Se não houver URL ou identidade suficiente, marcar “origem não confirmada” em vez de escolher um projeto homônimo. Não é necessário comentar ou solicitar DM automaticamente.

### 3. Conferir relevância para o caso do usuário

Anotar sistema operacional, tarefa, requisitos e custos com base em fonte oficial. Se o projeto é Windows-only, manter essa informação. Se for estudo de trading, distinguir material educativo de resultados comprovados.

### 4. Separar alegação de demonstração

“Não congela”, “velocidade de Linux” ou “funciona em todas as plataformas” são afirmações que precisam de teste definido ou documentação adequada. Anotar o que a fonte demonstra, o que o README afirma e o que realmente foi executado.

### 5. Produzir uma adaptação própria

Um formato útil para a coleção é: problema → ferramenta identificada → requisitos → piloto → resultado verificável → limites. Preservar fontes e evitar copiar roteiros, identidade visual, vídeos ou assets do perfil.

## Proposta de coleta para as rodadas de monitoramento

O pedido diário às **06h, America/Sao_Paulo**, já é uma tarefa separada desta análise inicial. Este relatório não cria nem altera o agendamento.

Campos recomendados por candidato:

- URL canônica e shortcode.
- Data indicada e horário de observação.
- Tema resumido e tipo de evidência disponível.
- Repositório/documentação confirmado, se houver.
- Sistema operacional e requisitos, quando conhecidos.
- Estado: novo, já registrado, aguardando análise ou bloqueado.
- Alegações que precisam de comprovação.

Na rodada, comparar URLs com a fila persistente antes de criar novos itens. Se não houver acesso ao feed, registrar bloqueio ou cobertura parcial; **não dizer “nenhuma novidade” sem conseguir consultar**. Um monitor pode expor apenas parte do feed, portanto não garante captura de toda publicação ou horário de entrega exato.

O gestor só registra e encaminha; um analista separado examina um item por vez. Esta separação reduz duplicações e preserva os pedidos, mas não corrige o servidor do Codex nem permite recuperar mensagens que nunca chegaram à execução.

## Limites e resultado desta rodada

**Obtido:** perfil público e seis publicações expostas pela incorporação, com páginas/legendas consultadas; identificação de temas e padrão editorial da amostra; URLs confirmadas separadas.

**Não obtido:** histórico completo, todos os vídeos, links de DM, repositórios oficiais dos seis candidatos, métricas privadas, código ou teste de software.

**Não executado:** comentário, DM, seguir perfil, login, instalação, execução de projeto, download de app ou criação em massa de novos itens.

A cobertura é suficiente para um **contexto editorial inicial limitado**, não para afirmar que o perfil foi auditado integralmente. O coordenador revisou o relatório e concluiu o contexto inicial com esses limites; o monitoramento e as análises individuais são etapas separadas.
