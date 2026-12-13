# Item 23 — primeiros usuários a partir das reclamações de concorrentes

**Escopo concluído:** análise do Reel público de @alvim_ai, incluindo mídia real de 75,77 segundos, amostragem visual ao longo de todo o vídeo, legenda e transcrição automática em português. Fonte: https://www.instagram.com/reel/DfUdiFuDwX0/ ; embed público https://www.instagram.com/reel/DfUdiFuDwX0/embed/ , consultado em 11/12/2026 UTC. Não houve login ou interação.

## O que o vídeo propõe

A abertura pergunta como conseguir os primeiros **cem usuários** quando criar um aplicativo com IA se tornou acessível. O narrador contrapõe divulgação genérica de recursos a uma estratégia baseada em problemas concretos relatados nas avaliações de concorrentes. Os gráficos mostram posts com poucas curtidas, modo escuro e outras funcionalidades que não despertariam interesse.

Entre aproximadamente 35 e 50 segundos, aparecem reclamações como “Muito complicado”, “suporte não responde”, “caro demais” e “cobra sem avisar”. O argumento central é que essas frases revelam demandas de potenciais usuários. A partir de 51 segundos, o roteiro apresenta três passos:

1. Reunir as dez reclamações mais recorrentes sobre um concorrente.
2. Fazer um vídeo curto para cada reclamação, usando as palavras do cliente no gancho e mostrando o aplicativo resolvendo aquele problema.
3. Conversar no direct com quem comentar. A síntese exibida é “10 reclamações, 10 vídeos, 10 conversas por semana”.

O encerramento oferece um modelo mediante o comentário “RECLAMA”; a legenda repete a oferta por DM. Não solicitei esse material privado.

## Ferramentas e evidência visual

O material é principalmente uma animação explicativa; não demonstra construção de um app nem apresenta código, repositório, modelo de IA ou ferramenta específica para coletar avaliações. A IA aparece como contexto de criação de aplicativos. Um frame próximo de 32 segundos mostra uma página ilustrativa do suporte Google Play; aos 63 segundos, a tela exibe documentação da Plataforma do Instagram sobre resposta privada a quem comentou. Essas telas são evidência do conteúdo mostrado pelo autor, sem verificação independente de funcionamento, permissões ou disponibilidade atual de API.

## Utilidade e limitações do método

A proposta oferece uma forma concreta de descobrir linguagem e objeções do público. Pode orientar entrevistas, prioridades de produto e demonstrações focadas em uma tarefa, em vez de apenas anunciar funcionalidades.

Entretanto, uma reclamação não confirma intenção de migrar ou pagar, e avaliações negativas podem representar versões antigas, usuários atípicos ou problemas já corrigidos. Frequência sem contexto pode distorcer prioridades. Uma adaptação prática seria agrupar reclamações por problema, preservar a origem e a data, verificar se continuam atuais e confirmar a necessidade com usuários antes de desenvolver soluções ou prometer resultados. Isso é recomendação analítica, não etapa executada nesta análise.

“Primeiros cem usuários” e “dez conversas por semana” são metas/alegações do roteiro. O vídeo não apresenta funil medido, amostra, taxa de conversão, custo ou série de resultados que comprove sua obtenção. Conversas também não equivalem a usuários ativos ou clientes.

## Coleta, arquivos e resultado

Extraí `contextJSON` do embed e seu `video_url`, baixei `video.mp4`, validei duração com ffprobe, gerei `contato.jpg` com frames a cada oito segundos e `frame63.jpg`, e transcrevi com faster-whisper small local em português. Evidências: HTML, JSON, metadados, vídeo, frames e transcrições na pasta privada; hashes em `manifesto.json`. A transcrição tem erros pontuais, preservados no original; “cem” foi corrigido na cópia revisada com apoio das imagens. A análise dos passos foi cruzada com legenda e gráficos.

**CONCLUÍDO para análise do conteúdo público.** Não implementei o método, não contatei usuários, não validei conversões ou APIs e não publiquei resultados nem alterei o estado final da fila.
