# Item 111 — StashDock: biblioteca visual de contexto para IA

Fonte analisada: https://www.instagram.com/reel/DhCz4amB1Ka/

## Resultado e alcance

O Reel apresenta **StashDock**, uma biblioteca visual local para reunir links, arquivos, notas e prompts e reutilizá-los em conversas com IA. O nome está claramente legível na página e nos cartões. A proposta é reduzir a procura repetida de referências; o vídeo é uma apresentação promocional com capturas de página, sem demonstração operacional suficiente para confirmar os recursos de ponta a ponta.

Foram reutilizados a mídia de 25,964 segundos (720 × 1280, com áudio), os nove quadros E000–E008, a prancha e três detalhes em resolução original. Foram lidos os seis segmentos ASR A0000–A0005. Não houve nova coleta de mídia, instalação ou teste. Houve consulta documental limitada ao domínio oficial legível, detalhada abaixo. O pacote de evidências registra o vínculo URL/mídia como fornecido pelo operador e sujeito a revisão; essa ressalva de proveniência permanece.

## Leitura temporal das evidências

| Trecho | Observação direta e fala automática |
|---|---|
| 0–4 s; E000–E001 | A abertura pergunta se o usuário ainda procura links e prompts ao abrir o ChatGPT. E000 está escuro; E001 já mostra a página StashDock. |
| 4–9 s; E002–E003 | A0001 descreve uma “biblioteca visual de contexto no seu computador”. A página usa o título “Your context library for any AI”; em seguida aparece o cartão STASHDOCK. |
| 9–15 s; E004–E005 | A0002 afirma reunir materiais em um painel. O cartão lista arrastar arquivos e notas para chats, importar favoritos dos navegadores e salvar páginas inteiras com extensão Chrome; outro selo diz “roda local”. |
| 15–20 s; E006 | A0003 menciona arrastar materiais para a conversa e usar um plugin no ChatGPT. A página apresenta a seção “ChatGPT plugin”, com biblioteca em barra lateral e “Add to chat”. O restante do nome de plataforma saiu como “de psique” no ASR e não deve ser normalizado sem confirmação. |
| 20–22 s; E007 | A0004 afirma suporte a MCP. O quadro mostra a apresentação do projeto e seus badges, não uma configuração ou chamada MCP. |
| 22–25 s; E008 | A0005 pede comentário para receber link no Direct. A legenda visual mostra “COMENTA COM TEXTO”; a palavra-chave não está estabelecida com segurança pela transcrição. Nenhum comentário ou mensagem foi enviado. |

## O que é legível na página exibida

O detalhe inicial descreve cartões visuais, busca rápida, organização pessoal e reaproveitamento do contexto em conversas. A seção “ChatGPT plugin” afirma que a biblioteca abre em uma barra lateral, permite navegar e gerenciar referências e inseri-las na conversa por “Add to chat”. Há botões de download para Windows e Mac. Isso é **documentação mostrada dentro do vídeo**, não consulta independente à documentação atual.

O detalhe final mostra **stashdock.app**, “Windows & macOS”, um badge **AGPL v3**, “Add to Chrome”, links rotulados Guide e Feedback e a descrição “A local, visual context library built for AI. Keep links, files and prompts/rules ready for your next conversation.” Esses rótulos são observações visuais. O destino exato dos links Guide, extensão e repositório não está legível; não foi inferido um proprietário de GitHub. O endereço identificável é https://stashdock.app/; a consulta documental posterior está registrada abaixo.

O número 544 e o rótulo HTML aparecem na moldura editorial junto ao nome. Não são medições realizadas nesta análise, nem evidência da contagem atual de estrelas ou da arquitetura integral do produto. O badge AGPL v3 não substitui leitura do arquivo de licença da versão distribuída.

## Alegações e grau de confirmação

- **Biblioteca visual local:** concordância entre fala, cartão e texto da página. Confirma a proposta apresentada, sem verificar onde cada dado é armazenado ou se há tráfego externo.
- **Arrastar arquivos/notas, importar favoritos e capturar páginas:** explicitados em cartões; o Reel não acompanha uma importação nem comprova fidelidade da captura ou formatos aceitos.
- **Plugin ChatGPT e Add to chat:** descritos em texto legível e ilustrados por captura de interface; sem execução ou validação de compatibilidade atual.
- **MCP:** alegação da fala automática, sem endpoint, configuração, lista de ferramentas ou teste visível.
- **Outras plataformas:** o ASR é impreciso e a legenda em E007 não fornece uma identificação confiável. O vídeo isolado não estabelece integração específica com DeepSeek. A fonte oficial consultada depois identifica plugins para ChatGPT e DeepSeek Harness, sem teste nesta análise.
- **Licença e sistemas:** badges visíveis AGPL v3 e Windows/macOS, sem validação externa de licença, releases ou requisitos.

## Aplicação ao trabalho e proposta de avaliação

Pode ser útil como acervo de referências reutilizáveis de consultoria: modelos de briefing, materiais públicos de clientes, exemplos de entregáveis e instruções de estilo. A vantagem a avaliar é o tempo para localizar e inserir contexto, além da capacidade de reconhecer visualmente a referência correta. O vídeo não oferece métricas de produtividade ou comparação com alternativas.

Uma avaliação futura pequena pode usar apenas materiais públicos ou fictícios: cadastrar cinco referências de tipos diferentes, localizar cada uma, transferi-las para uma conversa e conferir se título, origem e conteúdo relevante chegam corretamente. Importação de favoritos, captura de página e plugin devem ser avaliados separadamente; MCP só após documentação oficial identificada. Essas etapas são propostas, não trabalho executado.

Antes de adotar para documentos de clientes, verificar política de armazenamento, rede, permissões da extensão e do plugin, exclusão/exportação e comportamento da transferência ao provedor de IA. “Local” não demonstra que uma referência enviada ao chat continua exclusivamente no computador. Para eventual redistribuição ou integração, confirmar licença no código da versão usada.

## Limites e conclusão

O domínio oficial vinculou o repositório https://github.com/StashDock/StashDock, estabelecendo seu endereço por vínculo direto. Não foram lidos o repositório ou seu arquivo de licença nem verificados versão, mantenedor, integridade de downloads, licença atual, funcionamento offline ou integrações. Não há benchmark, instalação, teste de privacidade nem prova de operação MCP. A evidência sustenta catalogar **StashDock como candidato a biblioteca visual de contexto**, com domínio legível e recursos anunciados bem delimitados; adoção depende de validação funcional e documental.

## Consulta documental oficial complementar

Foi consultado exclusivamente https://stashdock.app/ por HTTP GET, com resposta **200**, após a primeira tentativa no sandbox falhar por indisponibilidade do proxy (HTTP 000, sem resposta do site). A repetição por rede autorizada funcionou. O HTML e os cabeçalhos foram preservados privadamente; SHA-256 do HTML: `2f3b34e15df364be66c2b44e8ead5425abd3070c7ab8d20be4458b5f6fcfe42a`. O instante UTC e o registro de status estão em `fonte-oficial.json` no conjunto privado.

A página vincula diretamente **https://github.com/StashDock/StashDock** e, nos metadados, o arquivo `https://github.com/StashDock/StashDock/blob/main/LICENSE`; este arquivo não foi aberto, portanto a licença continua sem validação do texto legal. O link da extensão é `https://chromewebstore.google.com/detail/bbglcpbhnobjhgccjinejnnlcefelkee`; a extensão não foi acessada ou instalada.

A documentação atual declara “For ChatGPT and DeepSeek Harness”, “StashDock connects to agents through MCP and Skills” e importação de favoritos de Chrome, Edge, Firefox e Safari. Descreve desktop, plugin e extensão compartilhando uma biblioteca no computador. Esses trechos corroboram o escopo anunciado e esclarecem a plataforma que o ASR tornou ambígua, sem transformar alegações de funcionamento ou privacidade em resultados de teste. A página também diferencia copiar/arrastar referências para vários aplicativos de IA de plugins dedicados: não se deve atribuir plugin específico a cada logotipo exibido. Versão atual da página e vídeo podem divergir; o número de estrelas mostrado no vídeo permanece apenas registro daquele quadro.

## Proveniência

Pacote privado: `b5f8d0ab9d0b22044fb408095a9b76da303f9d57d3ed66abd633e4dbaaf1fec5`. Quadros: E000 0,000 s; E001 2,885 s; E002 5,770 s; E003 8,655 s; E004 11,540 s; E005 14,424 s; E006 17,309 s; E007 20,194 s; E008 23,079 s. Detalhes: início, meio e fim. ASR automático integral: seis segmentos, 0–25 s. Originais e manifestos privados preservados; o relatório público não contém URLs assinadas de mídia ou credenciais.
