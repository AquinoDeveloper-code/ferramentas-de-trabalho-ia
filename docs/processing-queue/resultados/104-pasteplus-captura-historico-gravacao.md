# 104 — PastePlus: histórico de cópia, captura e gravação

Fonte: https://www.instagram.com/reel/DhA4PJ6IVyR/  
Formato: Reel vertical de 28,182 segundos, 720 × 1280, com áudio. Análise do overview, cinco segmentos ASR completos, prancha com dez quadros e três detalhes existentes; sem repetir coleta de mídia.

## Conclusão

O vídeo apresenta **PastePlus**, identificado visualmente como **k7airos/PastePlus**, como alternativa que reúne histórico de clipboard, capturas com rolagem e gravação com zoom automático. A documentação pública desse repositório confirma que o projeto anuncia essas capacidades e distribui código e releases gratuitamente sob GPLv3, com opção comercial. Isso confirma a proposta documentada, sem comprovar qualidade, desempenho ou equivalência a CleanShot X e Screen Studio.

A afirmação de que nada vai para a nuvem precisa de ressalva: o README descreve armazenamento local e OCR offline, mas também tradução opcional por endpoints HTTPS configurados pelo usuário, com envio explícito de texto. “Sem pesar na memória” não tem benchmark no Reel ou nos trechos documentais examinados. Não houve instalação nem teste funcional.

## Evidências do Reel

| Trecho | Observação ou ASR | Interpretação |
| --- | --- | --- |
| 0–5,16 s; E000–E001 | Fala compara a CleanShot e Screen Studio “reunidos de graça”. Página mostra k7airos/PastePlus. | Analogia de funcionalidades, sem evidência de integração entre esses produtos ou comparação de resultados. |
| 5,16–11,72 s; E002–E004 | Fala anuncia histórico, captura com rolagem e gravação com zoom; página e cartões repetem capacidades. | Descrição promocional e imagens do projeto; não há sequência operacional completa produzindo uma captura ou vídeo. |
| 11,72–17,52 s; E005–E006 | Fala afirma que tudo fica no computador, sem nuvem. Cartões incluem “open source”, “grátis” e “roda local”. | Escopo que deve ser confrontado com recursos opcionais de rede, não prova de ausência de transmissão. |
| 17,52–22,68 s; E007–E008 | Fala diz não pesar na memória e funcionar no Windows/Mac. | Compatibilidade documentada, mas restrita por versões e arquitetura. Leveza não mensurada. |
| 22,68–26,84 s; E009 | Chamada para comentar “CAPTURA” e receber link por Direct. | Engajamento; nenhum comentário, mensagem ou download foi realizado. |

O detalhe inicial permite ler Swift 6 para macOS e C#/WinUI 3 Native AOT para Windows, “Zero Electron”, “100% local”, macOS 14+ Apple Silicon, Windows 10/11 x64 e “GPLv3 + Commercial”. A arte indica 173 estrelas, um retrato instantâneo do vídeo e não métrica atual ou selo de qualidade. “Recupera tudo o que você já copiou”, no cartão, não demonstra recuperação retroativa de conteúdo anterior à instalação, apagado ou excluído da coleta.

## Fontes públicas consultadas

O identificador completo k7airos/PastePlus e o domínio **pasteplus.akang.store/en** são legíveis, permitindo consultar fontes específicas sem adivinhar um projeto pelo nome. Foram lidos:

- [Metadados do repositório](https://api.github.com/repos/k7airos/PastePlus), HTTP 200.
- [README principal](https://raw.githubusercontent.com/k7airos/PastePlus/main/README.md), HTTP 200, lido integralmente.
- [LICENSE](https://raw.githubusercontent.com/k7airos/PastePlus/main/LICENSE), HTTP 200, identifica GNU GPL versão 3.
- [Referência de main consultada](https://api.github.com/repos/k7airos/PastePlus/commits/main): `e86646e95488138c00a396e8ad0ec1f0f03cb044`. A consulta do commit ocorreu separadamente das leituras; não foi feito checkout nem garantida imutabilidade entre as requisições.

O acesso inicial sem rede autorizada falhou por permissão do ambiente. Refeito com rede autorizada, GitHub respondeu normalmente; a [prévia web](https://pasteplus.akang.store/en) respondeu HTTP 403. Esse resultado não prova indisponibilidade geral do site. Respostas e registro de consulta ficam no diretório privado `analyses/104/fontes`, com hashes de integridade.

## O que a documentação confirma

O README consultado anuncia histórico de textos, links, cores, imagens e arquivos por caminho; busca, captura/anotação, captura longa, gravação MP4/GIF com áudio de sistema e microfone, zoom automático ajustável, elementos fixados na tela, colagens e tarefas/QR locais. Declara SQLite local, exclusão de gerenciadores de senhas e funcionamento sem conta. Essas são informações do mantenedor, sem auditoria de implementação nesta tarefa.

Os requisitos documentados são **macOS 14+ em Apple Silicon** e **Windows 10/11 x64**; o trecho de compilação Windows especifica Windows 10 19041+ e SDK .NET 10. O README lista releases macOS v0.26.5 e Windows v0.20.1 na consulta, não versões verificadas por execução. Também informa permissões de Acessibilidade e Gravação de Tela no macOS. A indicação “Swift” no cartão do Reel não descreve toda a implementação multiplataforma.

Na privacidade, o FAQ diferencia OCR offline de tradução acionada explicitamente. No Windows, a tradução pode usar serviço compatível com OpenAI via HTTPS ou servidor local; no macOS, cita a tradução do sistema. Logo, “100% local” descreve sobretudo o armazenamento e o fluxo principal anunciado, e não deve ser generalizado como impossibilidade de envio de conteúdo em toda configuração. Não houve inspeção de tráfego, telemetria ou código.

A fonte declara código e releases gratuitos sob **GPLv3**, com licenciamento comercial alternativo. O README também menciona exceção de seção 7 para Windows App SDK/WebView2, reservas de marca e avisos de terceiros em arquivos próprios. Esses arquivos adicionais não foram analisados; não se conclui que o projeto seja permissivo ou livre de obrigações de redistribuição. O arquivo LICENSE lido contém GPLv3; a combinação documental é mais específica que o selo “grátis”.

## Avaliação prática proposta

Para uso em prints e tutoriais, o conjunto pode reduzir a alternância entre aplicativos. Antes de adotar, conferir plataforma e versão, ler permissões e política de retenção, e experimentar com conteúdo sintético: copiar texto/imagem, verificar histórico e exclusão, capturar uma página longa e conferir emendas, gravar cursor e áudio e avaliar zoom, legibilidade e exportação. Medir memória, CPU e espaço com carga representativa para julgar a promessa de leveza.

Para dados privados, revisar exclusões do histórico, retenção, arquivos de backup, capturas e configuração da tradução. Armazenamento local ainda pode reter dados sensíveis e não demonstra criptografia em repouso. Essas são verificações propostas para o recurso analisado, não problemas comprovados nem testes realizados aqui. Não se forneceu comando de instalação ou executou código do projeto.

## Limites e veredito

O Reel é uma apresentação de página/cartões com imagens de interface, sem fluxo funcional completo ou comparação controlada com ferramentas comerciais. Os quadros são amostrados; o ASR é automático. O pacote registra vínculo mídia/URL fornecido pelo operador (`operator_supplied_requires_review`), sem nova coleta nesta análise. Fontes de main podem evoluir; as respostas privadas preservam o que foi lido.

**Veredito:** PastePlus identificado e documentação original consultada sustentam a existência e o escopo anunciado de um aplicativo nativo para captura, histórico e gravação em duas plataformas. Equivalência a produtos comerciais, consumo baixo de memória e ausência absoluta de nuvem não foram comprovados; tradução opcional exige qualificar esta última promessa. Relatório pronto para revisão independente, sem conclusão da fila ou publicação pelo analista.
