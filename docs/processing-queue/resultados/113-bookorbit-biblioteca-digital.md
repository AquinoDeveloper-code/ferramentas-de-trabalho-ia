# Item 113 — BookOrbit: biblioteca digital auto-hospedada

Fonte: https://www.instagram.com/reel/DhDdMQdBLrk/

## Resultado e alcance

O Reel apresenta **BookOrbit**, uma plataforma auto-hospedada para ebooks, PDFs, audiolivros e quadrinhos, com sincronização de leitura entre aparelhos. O nome e o domínio **bookorbit.app** são legíveis. A consulta limitada à página oficial respondeu HTTP 200 e vinculou diretamente o repositório https://github.com/bookorbit/bookorbit. A evidência confirma a identidade e a proposta; não confirma o funcionamento dos recursos por teste.

Foram reutilizados vídeo de 27,585 segundos (720 × 1280, com áudio), dez quadros E000–E009, prancha e três detalhes início/meio/fim. Foram lidos todos os sete segmentos ASR. Não houve nova coleta de mídia, instalação, execução, importação de livros ou teste de sincronização. O pacote indica vínculo URL/mídia fornecido pelo operador e sujeito a revisão.

## Leitura temporal integral

| Trecho | Fala automática e observação |
|---|---|
| 0,02–5,02 s; E000–E001 | A0000 anuncia sincronização de livros e audiolivros entre aparelhos. E000 é escuro; E001 mostra biblioteca em desktop e celular. Uma captura conjunta não comprova sincronização efetiva. |
| 5,02–9,02 s; E002–E003 | A0001 descreve biblioteca digital no próprio servidor. A página se identifica como ecossistema open source e auto-hospedado. |
| 9,02–13,02 s; E004 | A0002 menciona PDFs, quadrinhos e audiolivros. O cartão também inclui ebooks e combinação de ebook com audiolivro narrado. |
| 13,02–18,02 s; E005–E006 | A0003 promete começar no navegador e continuar no celular sem perder a página. A página menciona progresso, destaques e status acompanhando o usuário. |
| 18,02–21,02 s; E007 | A0004 diz que junta texto e áudio. O texto da página descreve read-along pareando ebook com seu audiolivro; não demonstra gerar voz a partir de qualquer arquivo. |
| 21,02–24,02 s; E008 | A0005 recomenda testar; é opinião promocional, sem benchmark ou resultado de teste. |
| 24,02–27,02 s; E009 | A0006 pede comentário “livros” para receber link no Direct, também visível na legenda. Nenhum comentário ou mensagem foi enviado. |

## Recursos observados na documentação exibida

O detalhe inicial lista ebooks, PDFs, audiolivros e quadrinhos, com leitura em iPhone, iPad, Apple Watch, Android, web, Kobo e KOReader. Descreve retomada entre dispositivos com progresso, destaques e status. Menciona parear ebook com audiolivro, assistente opcional de leitura sem spoilers, provedores de metadados, estatísticas, OPDS, Send-to-Kindle, múltiplos usuários com OIDC/SSO e importação de outras bibliotecas. São **afirmações da página capturada no vídeo**, sem exercício das integrações nesta análise.

O cartão editorial enfatiza reunir formatos, combinar texto e áudio e tirar dúvidas sem spoilers; os selos mostram open source, Docker e offline. O detalhe final mostra o domínio bookorbit.app e rótulos v3.13.0, 8.2k estrelas e 6.3M Docker pulls; o cartão usa 8.158 e TypeScript. Esses números e versão são registros da imagem, sem consulta às métricas ou release atual. Não foram tratados como benchmark, garantia de maturidade ou arquitetura verificada.

## Consulta oficial independente

Apenas https://bookorbit.app/ foi consultado com GET por rede autorizada, com resposta **200**. O HTML/cabeçalhos, data UTC e hash foram preservados privadamente. A página se intitula “BookOrbit - Your reading space”, descreve biblioteca auto-hospedada para os quatro formatos e afirma sincronização entre dispositivos. O link GitHub aponta explicitamente para **https://github.com/bookorbit/bookorbit**; não foi inferido um proprietário a partir do nome.

A página declara **AGPL-3.0**, Docker, armazenamento local, ausência de assinatura, leitura multiformato, múltiplos usuários/OIDC/SSO, metadados, sincronização bidirecional Kobo/KOReader e catálogo OPDS. Há links oficiais de instalação e aplicativos. O arquivo de licença e o código do repositório não foram lidos, portanto a licença é declaração oficial corroborada, sem análise jurídica do texto ou verificação da versão distribuída.

Há uma diferença documental observável: o vídeo menciona 12 provedores internos e 15 externos prontos, enquanto a página consultada diz “9 providers”. Não se reconciliou versão ou escopo dessas contagens; não é correto combinar os números como se fossem o mesmo estado do produto. A página inicial consultada não detalha read-along ou assistente sem spoilers: esses dois pontos permanecem documentados apenas no vídeo, sem concluir que foram removidos. “Offline” aparece no cartão, mas não houve teste de leitura, áudio, autenticação ou IA sem rede. Auto-hospedagem não comprova que integrações e recursos opcionais sejam totalmente locais.

## Utilidade e proposta de avaliação

É candidato para organizar um acervo pessoal ou de equipe com diferentes formatos, especialmente quando o objetivo é retomar leitura em mais de um dispositivo. A utilidade depende da qualidade da organização, compatibilidade dos arquivos e fidelidade da sincronização. O material não mede latência, conflitos, consumo de recursos ou qualidade do assistente.

Um piloto futuro pode usar livros de domínio público ou arquivos próprios: importar um ebook, um PDF, um quadrinho e um par ebook/audiolivro, abrir em dois dispositivos e conferir posição, destaques e conflitos após uso offline. Read-along precisa de um par compatível; o vídeo não autoriza supor alinhamento perfeito de qualquer edição. O assistente sem spoilers deve ser avaliado separadamente com perguntas cujo conteúdo posterior ao ponto de leitura seja conhecido, registrando respostas sem assumir garantia de ausência de spoilers. São propostas, não testes executados.

Antes de operar para uma equipe, conferir documentação de instalação, atualização, backup/restauração, acesso e permissões por usuário. Integrações de metadados, IA e entrega de arquivos devem ser verificadas individualmente quanto a dados enviados e serviços exigidos. Não foram ativados downloads de títulos, contas ou integrações; o acervo de teste deve ter autorização de uso.

## Conclusão e proveniência

BookOrbit tem identidade estabelecida por nome, domínio legível e link oficial do repositório. É candidato a biblioteca digital auto-hospedada com sincronização anunciada. Não há teste funcional, validação de segurança, implantação ou confirmação de funcionamento offline. A recomendação é avaliação limitada antes de adoção; o conteúdo promocional não fornece prova suficiente para prometer retomada infalível, alinhamento de áudio ou ausência de spoilers.

Pacote privado: `8af8ec7e11fd55897a88bc81e6ac1b3ed3a41d8d072cc6d0bc2b06392ade8e16`. Prancha E000–E009 em 0,000; 2,759; 5,517; 8,275; 11,034; 13,793; 16,551; 19,309; 22,068 e 24,827 segundos. ASR integral A0000–A0006, 0,02–27,02 s. Capturas e manifestos preservados; nenhum link de demonstração com token ou URL assinada de mídia é publicado aqui.

SHA-256 do HTML oficial consultado: `6373b9502e279b4cb890f9251f05e9df7069719f28496dffbe2238c46e4261f0`.
