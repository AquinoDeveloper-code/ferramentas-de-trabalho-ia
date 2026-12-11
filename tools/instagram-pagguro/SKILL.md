---
name: instagram-pagguro
description: Agenda e publica as peças do painel de conteúdos da Pagguro Tech no Instagram e monta a planilha de análise dos posts a partir dos Insights. Use quando pedirem para agendar, programar ou publicar posts do @paggurotech, conferir a agenda, ou coletar e analisar Insights.
---

# Instagram da Pagguro Tech: agenda, publicação e Insights

Perfil: `@paggurotech`. A agenda vem do artifact "Pagguro Tech · Painel de conteúdos"; os arquivos originais ficam no repositório do Lucas, em `examples/` (as prévias do painel são comprimidas e não servem para postar).

Arquivos desta skill:

- `agenda.json`: as peças com data (id, tipo, quando, arquivos, legenda, texto alternativo, figurinha). Fuso: America/Sao_Paulo.
- `scripts/ig.py`: CLI da API oficial (agenda, publicar, insights). Só biblioteca padrão.
- `scripts/insights_navegador.py`: apoio à coleta de Insights pelo navegador, sem token.
- `estado.json`: criado pelo `ig.py` ao publicar; evita postar a mesma peça duas vezes.

## Regras que não mudam

- Publicar é ação pública. Só publique o que o Lucas pediu nesta conversa, e confirme antes qualquer peça atrasada ou fora da agenda.
- Nunca peça, leia em voz alta nem grave o token. Ele fica em variável de ambiente na máquina do Lucas.
- A API não agenda: ela publica na hora da chamada. "Agendar" aqui é rodar `ig.py publicar` de tempos em tempos (cron).
- A API publica Stories sem figurinha. As peças `story` da agenda dependem de enquete e caixinha, então ficam como manuais; só entram com `--stories`, e saem sem figurinha.
- A mídia precisa estar em URL pública na hora da chamada (`MEDIA_BASE_URL` + caminho do arquivo).
- Limite da API: 100 publicações por 24 horas (carrossel conta como uma).

## 1. Analisar os últimos posts

### A. Pelo navegador (funciona hoje, sem token)

Use as ferramentas de navegador no Chrome do Lucas, já logado no perfil.

1. Abra `https://www.instagram.com/paggurotech/` e liste os links que contêm `/p/` ou `/reel/`. O código do post é o último trecho do link.
2. Converta cada código em URL de Insights: `python3 scripts/insights_navegador.py id CODIGO1 CODIGO2 ...`
3. Abra cada URL `/insights/media/<id>/`, espere 3 segundos e leia o texto da página.
4. Transforme o texto em números: salve-o num arquivo e rode `python3 scripts/insights_navegador.py ler < arquivo.txt`. Reels não trazem "Na página inicial", "No perfil" nem "Visitas ao perfil": deixe em branco, não zero.
5. Data de publicação: abra o post e leia o atributo `datetime` do primeiro `<time>` (vem em UTC).
6. Grave na planilha "Pagguro Tech · Análise de posts (Insights)", uma linha por post, nas colunas: Post, Formato, Publicado, Visualizações, Visualizadores, Contas com engajamento, Engajamento (= contas com engajamento ÷ visualizadores), Curtidas, Comentários, Salvamentos, Compartilhamentos, Interações, % não seguidores, Na página inicial, No perfil, Visitas ao perfil, Link. Atualize a célula "Coletado em". Post que já está na planilha: atualize a linha, não duplique.
7. No fim, volte a aba para o perfil.

Não tente buscar os números com `fetch` nos endpoints internos do Instagram: a página de Insights é montada no navegador e esses endpoints mudam sem aviso. Navegar e ler o texto é o caminho estável.

### B. Pela API (depois da configuração da seção 3)

`python3 scripts/ig.py insights --limite 25 --csv insights.csv`

Traz views, reach, curtidas, comentários, salvamentos, compartilhamentos, interações, visitas ao perfil, novos seguidores e tempo médio de Reel. Os dados podem atrasar até 48 horas, e métricas de Story só existem por 24 horas.

### Leitura dos números

Compare cada post com a média do próprio perfil, nunca com números de fora. Com menos de umas cem visualizações por post, diferenças de poucas unidades são ruído: diga isso em vez de eleger um "melhor post". Aponte formato e origem (página inicial, perfil, não seguidores) antes de tema.

## 2. Agendar e publicar

1. Confira a agenda: `python3 scripts/ig.py agenda`
2. Teste sem publicar: `python3 scripts/ig.py publicar --dry-run --id d05` e abra as URLs impressas para ver se a mídia responde.
3. Deixe o cron rodando a cada 15 minutos (publica o que venceu na última meia hora e ainda não saiu):

   ```
   */15 * * * * cd /caminho/instagram-pagguro && . ./.env && python3 scripts/ig.py publicar >> publicar.log 2>&1
   ```

4. Peça atrasada não sai sozinha. Para publicar uma: `python3 scripts/ig.py publicar --id d03`, depois de confirmar com o Lucas.
5. Stories: poste pelo aplicativo no horário da agenda, com a figurinha descrita no campo `figurinha`.

Se uma publicação falhar, leia o erro em `publicar.log`. Os mais comuns: mídia não pública ou com URL errada, vídeo fora da especificação de Reels, token vencido.

Para trocar a agenda por outra leva do painel, gere um novo `agenda.json` com os mesmos campos e apague `estado.json` só se os ids forem novos.

## 3. Configuração única (o Lucas faz; leva uns 20 minutos)

1. Confirme que `@paggurotech` é conta profissional (Empresa ou Criador).
2. Em developers.facebook.com, crie um app do tipo Empresa e adicione o produto Instagram com "Login do Instagram".
3. Adicione a conta `@paggurotech` como testador do app e aceite o convite no Instagram (Configurações, Apps e sites).
4. Gere o token de acesso da conta no painel do app com as permissões `instagram_business_basic`, `instagram_business_content_publish` e `instagram_business_manage_insights`. Troque por um token de longa duração (60 dias) e renove antes de vencer.
5. Descubra o id da conta: `GET https://graph.instagram.com/v25.0/me?fields=user_id,username`.
6. Publique a pasta `examples/` em uma URL pública (GitHub Pages, Cloudflare R2, S3). Confira que um `.mp4` e um `.png` abrem no navegador anônimo.
7. Crie o arquivo `.env` na pasta da skill, fora do git, com permissão 600:

   ```
   export IG_TOKEN=...
   export IG_USER_ID=...
   export MEDIA_BASE_URL=https://.../
   ```

Para o app usado só na própria conta, o modo de desenvolvimento basta; não é preciso passar pela revisão da Meta.

Alternativa sem API: a Meta Business Suite agenda posts, Reels e Stories de graça, com upload manual de cada arquivo. Serve se a configuração acima não valer o esforço.
