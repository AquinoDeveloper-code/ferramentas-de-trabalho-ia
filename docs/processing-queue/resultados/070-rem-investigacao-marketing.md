# Item 70 — REM para investigar marketing público de concorrentes

Fonte: https://www.instagram.com/reel/Dg3VIBVy3OT/ — @herykrogues. Análise em 13/12/2026. Escopo: conteúdo do Reel e conferência documental do projeto identificado, sem instalação, integração a agentes ou investigação operacional de uma empresa.

## Evidência do vídeo

A mídia real tem aproximadamente 41,5 segundos, 720 × 1280 pixels e 24 quadros por segundo. Foram examinados dez quadros distribuídos de quatro em quatro segundos, mais dois detalhes em aproximadamente 27 e 33 segundos. A fala foi transcrita automaticamente em português; não houve escuta humana direta. A transcrição usa “Ren” e “clode-code”, enquanto o texto visual confirma REM e Claude Code. O projeto foi identificado pelo nome do pacote mostrado e pelo endereço do repositório; as conclusões não dependem de aceitar literalmente esses erros do reconhecimento de voz.

O Reel anuncia consulta a anúncios de concorrentes, tempo no ar, percurso até a página de destino e relatório com fontes. A apresentação usa cartões, animações e uma janela de terminal; o relatório exibido contém a indicação de exemplo. Isso demonstra como o autor explica a ferramenta, sem provar execução completa, cobertura de todos os anúncios ou acesso ao desempenho financeiro de uma empresa. A chamada para comentar e receber instruções não foi acionada.

## Projeto e versão conferidos

O registro público https://registry.npmjs.org/reverse-engineer-marketing identifica a versão latest 0.2.0, requisito Node.js ≥ 22 e repositório https://github.com/dansugc/reverse-engineer-marketing . README e LICENSE desse repositório foram lidos; a licença é MIT. A primeira tentativa de endereço teve erro de leitura no nome do usuário e retornou 404; o endereço correto foi confirmado pelo metadado do pacote. Nenhum pacote foi instalado ou executado.

O README descreve REM como coletor independente, CLI e servidor MCP, com suporte a Claude Code, Codex e outros clientes. Distingue o projeto de uma skill homônima em outro catálogo. A arquitetura documentada coleta evidências públicas, gera uma pontuação por canal e entrega interpretação com referências. As saídas anunciadas incluem report.md, report.html e evidence.json, além de lacunas e links para conferência manual. Essas funções são documentadas, não testadas nesta análise.

## O que sustenta e o que corrige a promessa

Há compatibilidade documental com a ideia de estudar anúncios, páginas, sinais de tecnologia, SEO e funil a partir de uma URL. Também há suporte documentado ao uso da assinatura de Claude Code ou Codex para redigir o relatório. A assinatura do agente, entretanto, não substitui todas as fontes de coleta.

A afirmação “nem precisa de chave” exige separar demonstração gravada e análise nova. O README diz que o modo demo abre um caso de Cal AI previamente registrado, sem chaves. Sem chaves, uma coleta nova cobre fontes como site, pixels, sitemaps, Wayback e lojas de aplicativos. Para bibliotecas Meta, Google e LinkedIn, métricas sociais e outras fontes, a documentação indica chave Scrape Creators. Portanto, o caso central de anúncios Meta não deve ser vendido como coleta nova completa e gratuita apenas por usar Claude Code. Ausência de fonte precisa aparecer como desconhecido, não como ausência de atividade do concorrente.

Outro limite essencial é “todo anúncio”. O próprio README informa que contagens de bibliotecas vêm de amostras das primeiras páginas. Cobertura parcial, localização, disponibilidade e correspondência de identidade afetam o resultado. Uma biblioteca pública não equivale à conta de anúncios privada, aos relatórios de atribuição ou à contabilidade da empresa.

A fala “anúncio que roda seis meses é anúncio que dá dinheiro” não é conclusão sustentada. Longevidade pode orientar uma hipótese de teste, mas não prova lucro, ROAS, CAC ou margem. Uma campanha pode continuar por motivos diferentes de retorno direto. O README também emprega linguagem promocional sobre anúncios vencedores; isso não transforma duração em evidência financeira. Da mesma forma, encontrar um pixel revela uma observação técnica e intenção possível, sem comprovar gasto atual.

## Mecânica e uso prático proposto

O valor do projeto para esta colaboração seria estruturar uma investigação com provas e lacunas, em vez de produzir uma narrativa sem origem. Um fluxo próprio, ainda não executado, seria:

1. Definir a pergunta e o domínio correto, registrando nome, país e data. Confirmar a identidade evita misturar marcas homônimas ou páginas de afiliados.
2. Escolher as fontes necessárias e estimar custos. Um estudo do site pode dispensar o provedor de bibliotecas; um estudo de anúncios Meta depende da fonte documentada e da chave correspondente.
3. Após revisão do software e autorização de instalação, fixar uma versão e realizar um piloto pequeno. O comando npx exibido no vídeo baixa e executa código; não é uma consulta passiva e não foi rodado aqui.
4. Guardar evidências com URL, momento da coleta, método e identificadores de referência. Separar observações, cálculos e interpretações, mantendo desconhecidos explícitos.
5. Revisar manualmente algumas referências, datas de anúncios e destinos. Um validador estrutural pode confirmar que uma referência existe sem provar que a interpretação é verdadeira.
6. Converter padrões observados em hipóteses próprias de mensagem e oferta, sem copiar criativos, marcas ou depoimentos de terceiros. Definir previamente como um teste será medido no próprio negócio.
7. Comparar execuções futuras somente se houver autorização: mudanças de amostra ou falhas de coleta podem parecer mudanças do concorrente. Esta análise não cria agenda de monitoramento.

## Dependências, custos e limites operacionais

Além de Node.js compatível, o fluxo depende de rede, disponibilidade de fontes e, conforme o modo, CLI autenticada ou API de modelo. A documentação estima aproximadamente 25–50 créditos Scrape Creators por execução completa e informa limite padrão de 50 e cache de 24 horas; valores e comportamento não foram medidos. Modelos por API podem cobrar tokens; assinatura não significa custo total zero. A licença MIT cobre o projeto, não concede direitos sobre anúncios ou materiais coletados.

O README declara execução local de interface e mecanismos de isolamento de subprocessos, mas não houve auditoria de código ou teste de segurança. Evidências externas devem ser tratadas como dados, não instruções para o agente. Antes de publicar qualquer relatório, é necessário retirar segredos e conferir pertinência e direitos do conteúdo agregado.

## Resultado

O Reel foi analisado com mídia real e projeto identificado. REM oferece uma proposta documental coerente de investigação com evidências, útil para um piloto auditável. As correções decisivas são cobertura amostral, fontes pagas para anúncios e ausência de prova de rentabilidade pela longevidade. Recomenda-se concluir a análise após revisão do coordenador, sem afirmar instalação, funcionamento operacional ou resultado comercial validado.
