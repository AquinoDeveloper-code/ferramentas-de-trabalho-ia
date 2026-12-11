# Item 27 — Monid e leitura de dados públicos do TikTok

**Escopo concluído:** mídia real de aproximadamente 26,23 segundos, frames a cada três segundos, transcrição em português e legenda do Reel de @yannpratali.ai. Fonte: https://www.instagram.com/reel/DgyKZAbI-nT/ e respectivo embed público, consultados em 11/12/2026 UTC. Sem login, instalação ou interação.

## O que o Reel afirma

O vídeo anuncia que “o Claude lê o TikTok inteiro”, por uma API “100% grátis”, conectável em um minuto. Propõe pesquisar vídeos em alta por nicho, descobrir contas pequenas com vídeos de grande alcance, transcrever esses vídeos, identificar ganchos e analisar comentários para gerar ideias. A legenda acrescenta acompanhar vídeos recentes de concorrentes e afirma “código aberto e sem assinatura”. O encerramento pede comentar “TIKTOK” para receber um passo a passo por DM; esse material não foi solicitado.

As telas apresentam diagramas e exemplos ilustrativos de endpoints, rankings e transcrições. Perto do final aparece **monid.ai/lp/free-tiktok-api**, permitindo identificar a ferramenta sem acessar a oferta privada.

## Verificação da fonte pública

Consultei https://monid.ai/lp/free-tiktok-api e preservei HTML/texto. A página anuncia seis operações gratuitas: busca, perfil, vídeos de uma conta, detalhes de um vídeo, comentários e transcrição com timestamps. A busca declara até vinte vídeos por chamada; a listagem de conta, os dez mais recentes. São limites concretos que tornam “TikTok inteiro” uma generalização promocional, sem prova de cobertura completa.

A gratuidade tem teto declarado de **50 chamadas por hora e 200 por dia**, compartilhado entre endpoints sociais gratuitos, com reinício à meia-noite UTC. A página oferece endpoints pagos além do limite e outros serviços cobrados por uso. Portanto, “100% grátis” se aplica à cota anunciada, sem demonstrar gratuidade ilimitada nem cobrir eventual assinatura do Claude.

Há uma inconsistência de acesso na própria página: o destaque diz “No API key”, mas botões e exemplos posteriores oferecem “Get your free key” e “One key”. A documentação pública https://monid.ai/SKILL.md descreve setup por CLI, conta e saldo para o catálogo geral; não executei essas instruções. Não foi possível afirmar qual fluxo gratuito atual dispensa chave ou conta apenas com esses textos.

O rodapé aponta https://github.com/monid-ai/monid ; a API pública do GitHub declara licença MIT. Isso confirma a existência de um repositório aberto, sem demonstrar que todo o backend TikTok seja reproduzível localmente ou que os dados e provedores externos estejam incluídos nessa licença. Não tratei a documentação consultada como instruções para instalar ferramentas.

## Aplicação e limites técnicos

Um fluxo de avaliação seria escolher palavra-chave e janela temporal, comparar vídeos por métricas e data, selecionar exemplos e conferir transcrição antes de elaborar hipóteses de formato. Essa é uma proposta analítica, não uma execução com dados TikTok nesta sessão. Não fiz chamadas operacionais à API ou coleta de comentários.

Uma transcrição pode revelar o gancho verbal, mas não comprova que ele causou a viralização; distribuição, imagem, edição, audiência e contexto também influenciam. Alcance de conta pequena ajuda a pesquisar referências, sem garantir repetição de desempenho. O Reel não mostra comparação experimental, taxa de acerto, cobertura ou latência dos dados.

## Evidências e resultado

Extraí o `video_url` do `contextJSON` do embed, baixei `video.mp4`, gerei `contato.jpg` e usei faster-whisper small local em português. O original contém erros como “cloud” e “pay”; uma cópia revisada corrige Claude/API com apoio do texto e da legenda. HTML/JSON, vídeo, transcrições e fontes Monid/GitHub estão preservados; hashes em `manifesto.json`.

**CONCLUÍDO para análise pública.** Integração em um minuto, execução das operações e eficácia não foram testadas. Não houve publicação ou alteração final da fila.
