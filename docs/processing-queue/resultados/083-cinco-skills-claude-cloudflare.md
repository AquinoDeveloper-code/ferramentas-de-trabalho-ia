# Item 83 — Cinco skills para Claude: design, programação e segurança

Fonte: https://www.instagram.com/reel/Dg58x3IhlRh/  
Perfil indicado nos quadros: @euclaudecodex. Reel de 54,038 segundos; análise da mídia previamente coletada, transcrição automática completa (24 segmentos) e prancha de quadros, com detalhes em aproximadamente 5, 17 e 49 segundos.

## Resultado

O vídeo apresenta um ranking promocional de cinco conjuntos de instruções para Claude. A ideia útil é combinar orientação de design, simplicidade de código, processo de engenharia e revisão de segurança. A mídia demonstra essas ideias por animações; não mostra instalação, execução real, comparação reproduzível ou auditoria de aplicação. Não há evidência suficiente para validar o ranking, crescimento mensal, gratuidade integral ou eficácia.

## Conteúdo e identificação

| Trecho | Identificação visual e proposta | Alegação do narrador |
|---|---|---|
| 0–10 s | Cloudflare; abertura com GitHub Trending e gráfico Star History | Skill mais viral, cinco maiores crescimentos do mês e todas grátis |
| 10–15,5 s | Hallmark, escrito no cartão | Remover aparência genérica de design de IA; 24 mil estrelas |
| 15,5–23,8 s | Ponytail; cartão mostra DietrichGebert/ponytail | Programar com mínimo de código funcional; narração cita 26 mil estrelas |
| 23,8–30,8 s | Impeccable | Revisar espaçamento e layout antes de publicar; 28 mil estrelas |
| 30,8–37,1 s | Matt Pocock; tela mostra mattpocock/skills e seção engineering | Seguir processo de engenharia; 31 mil estrelas |
| 37,1–51,2 s | Cloudflare, sem caminho de repositório legível confirmado | Auditoria de segurança que reconfere achados, “zero alarme falso”; 43 mil estrelas |
| 51,2–54 s | Chamada para seguir perfil e comentar SKILLS | Envio da lista por interação social |

A grafia visual corrige os erros do ASR “Hallmark”, “Ponytail” e “Matt Pocock”; referências a “Cloud” nesse contexto correspondem a Claude, escrito nos quadros. O cartão Ponytail na prancha mostra +24.535, divergindo dos 26 mil narrados. Não tratar nenhum desses números como contagem atual. Os comandos ilustrados em mattpocock/skills incluem /grill-with-docs, /to-spec, /implement, /code-review e /retro; a presença na animação não comprova comportamento executado.

## Evidências e avaliação crítica

A seção de design representa visualmente gradientes e aparência padronizada, depois erros de espaçamento e layout. São exemplos conceituais, sem teste antes/depois. A seção Ponytail usa uma tela app.ts com 312 linhas; isso não mede redução de código nem qualidade. O gráfico de crescimento não traz intervalo temporal verificável ou metodologia suficiente para reproduzir a classificação.

Na segurança aparecem SQL injection, segredo exposto, XSS e rota sem login em uma lista animada. A narrativa atribui reconferência de achados à skill da Cloudflare, mas não identifica versão, configuração, modelo, aplicação analisada ou conjunto de avaliação. “Zero alarme falso” é uma promessa absoluta não demonstrada; uma revisão por IA pode errar e deixar vulnerabilidades sem detecção. A manchete sobre queda da Cloudflare funciona como gancho e não comprova a qualidade da ferramenta.

## Fontes específicas e limites de verificação

Os identificadores diretamente legíveis foram confirmados em duas fontes primárias: [Ponytail README](https://raw.githubusercontent.com/DietrichGebert/ponytail/main/README.md) e [Matt Pocock skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md), ambos HTTP 200 em consulta pública autorizada. O bloqueio anterior era do sandbox padrão, não indisponibilidade dessas fontes. Cópias e hashes estão preservados privadamente.

O README de Ponytail descreve a proposta de escrever apenas o necessário sem cortar validação, tratamento de erros, segurança ou acessibilidade. Identifica Ponytail 5 e novidades até 5.4, além de um badge MIT; isso é uma declaração documental, sem inspeção do arquivo LICENSE ou versão histórica do Reel. O README apresenta benchmarks próprios, que não foram reproduzidos e não validam o ranking do post. O README de Matt Pocock confirma skills pequenas, adaptáveis e combináveis, incluindo /grill-with-docs, /to-spec e /tdd, com ênfase em alinhamento, documentação e feedback por testes. A documentação atual não prova que todos os comandos da animação existam na mesma versão.

Não se atribuiu URL exata a Hallmark ou à auditoria Cloudflare sem identificação suficiente. Impeccable está identificado pelo nome, sem confirmação independente de distribuição ou versão. As duas fontes consultadas são a branch mutável main; não foram fixadas por commit e podem diferir da época do vídeo.

“Grátis” no post não estabelece licença de uso, manutenção gratuita, custo do Claude/API ou condições de terceiros. Não foram instaladas skills, executados comandos dos quadros ou testados repositórios. A amostragem visual e o ASR podem perder detalhes; a vinculação do arquivo ao URL é a fornecida pela coleta anterior, não uma autenticação independente da publicação.

## Aplicação prática

Como catálogo de ideias, priorizar uma necessidade concreta: design, concisão de código, processo ou segurança. Antes de adotar, confirmar proprietário, documentação, licença e versão do repositório exato; revisar o conteúdo das instruções e avaliar em projeto isolado com critérios observáveis. Para segurança, medir falsos positivos e falhas de detecção com revisão humana; não aceitar a promessa absoluta do anúncio como garantia. Nenhuma instalação é recomendada como já validada por este relatório.

## Proveniência

Vídeo preservado privadamente, SHA-256 `86c4cade566fbfd9c08445d2c666bcafce45eaa68f630868b3c38b3baeb26861`; transcrição automática SHA-256 `5314f51be4956c350d31abe214ef1ef0e38ba7ac1a51f9704cd5a104d969f0b8`. Todos os blocos do pacote foram lidos; mídia e transcrição integral permanecem fora do Git. Relatório sujeito à revisão do coordenador; não declara conclusão da fila, publicação remota ou entrega ao Obsidian/Mac.
