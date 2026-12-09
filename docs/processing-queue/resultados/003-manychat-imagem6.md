# Item 3 — Seis aplicações de Claude, com foco na sexta imagem: ManyChat

**Estado:** análise documental revisada pelo coordenador em 09/12/2026. Imagem 6 conferida; nenhuma automação ou conta configurada nesta entrega.

**Fonte:** https://www.instagram.com/p/DgY0sVDkbhc/?img_index=6
**Identificador:** `DgY0sVDkbhc`, com **zero** após `Y`.
**Perfil indicado pela página pública:** @guilhermemorais.ia.
**Data indicada:** 30/11/2026. Consulta em 09/12/2026.

## Cobertura e distinção de índice

Foram obtidas e inspecionadas **oito imagens** pelos itens públicos de `edge_sidecar_to_children`, na ordem publicada. A sexta imagem solicitada está acessível e foi conferida diretamente; não foi inferida a partir de `og:image`.

**A imagem 6 é o cartão numerado “05”, sobre ManyChat.** A capa ocupa a posição 1; portanto, o sexto exemplo do autor (“bio que qualifica o lead”) está na **imagem 7**, não na imagem solicitada.

Esta análise cobre o carrossel de imagens; não há áudio acessível para transcrever. Os arquivos `01.jpg` a `08.jpg`, `page.html`, `embed.html`, `caption.txt` e `image-urls.json` ficam como evidência privada e não devem ser redistribuídos no pacote público.

## Mapa do carrossel

| Imagem | Conteúdo apresentado | Estado da evidência |
|---|---|---|
| 1 | Capa anunciando aplicações criadas com Claude | Imagem acessada |
| 2 / exemplo 01 | Escritório visual com 55 agentes e departamentos | Alegação e captura de interface; operação não auditada |
| 3 / exemplo 02 | Base de conhecimento descrita como “cérebro”, com notas e ligações | Contagens e leitura integral são alegações do autor |
| 4 / exemplo 03 | Página de vendas de um produto derivado dessa base | Captura e relato; código e implantação não acessados |
| 5 / exemplo 04 | Tarefa agendada que entrega carrosséis no Drive | Horário e entrega são relatados, não executados aqui |
| **6 / exemplo 05** | **ManyChat: saudação em DM, resposta e encaminhamento** | **Foco solicitado, imagem conferida integralmente** |
| 7 / exemplo 06 | Página da bio com dois caminhos de interesse | Captura de página; qualificação não medida |
| 8 | Resumo e oferta de comunidade por comentário | Chamada comercial; não houve interação |

Não foi obtido repositório, workflow exportado, prompt, acesso à comunidade ou código das aplicações. Uma captura não comprova que 55 agentes estejam operando em paralelo nem que todos os dados sejam lidos em cada resposta.

## O que a sexta imagem aborda

O cartão diz que o Claude ajudou a montar e corrigir um fluxo ManyChat. O relato descreve alguém começando a seguir a conta, recebendo uma saudação por DM, respondendo o que procura e sendo encaminhado a um caminho adequado. O diagrama inferior sugere múltiplos blocos e ramificações, mas os detalhes do fluxo não são legíveis/obtidos como especificação executável.

A mecânica geral é **gatilho → mensagem inicial → interação → classificação de intenção → encaminhamento**. Claude pode auxiliar a planejar mensagens, condições e implementação, mas não é o canal de entrega em si. ManyChat e a conexão autorizada com Instagram são partes distintas. O cartão não informa como o Claude foi conectado nem demonstra uma API ou ferramenta específica de automação do editor.

## Fonte oficial consultada

**ManyChat Help Center — “Follow to DM on Instagram: Say Hi to New Followers [BETA]”**, página indicando atualização em 29/10/2026:

https://help.manychat.com/en/articles/17741911-follow-to-dm-on-instagram-say-hi-to-new-followers-beta

A página oficial confirma um recurso de mensagem a novos seguidores, mas com condições importantes:

- Está em **beta** e não disponível para todas as contas. A elegibilidade é determinada pela Meta, não simplesmente pelo plano ManyChat.
- O artigo descreve a conexão pelo novo fluxo unificado de Instagram; contas conectadas por métodos antigos podem precisar de reconexão pelo fluxo suportado.
- O gatilho roda uma vez por seguidor. A fonte também informa limite de uma mensagem Follow to DM por usuário por semana entre contas que usam o recurso; se a pessoa seguir várias, não se deve presumir recebimento em todas.
- A continuação depende de interação adequada com a primeira mensagem. Resposta ou botão de interação, excluindo botão somente de URL, abre uma janela de 24 horas descrita no artigo. **Seguir o perfil, sozinho, não equivale a liberar conversa ilimitada.**
- A documentação cita opções para Free e Pro, com recursos que podem exigir Pro. Não foi feita cotação e não se garante que todo fluxo do cartão esteja incluído gratuitamente.
- A página descreve template de saudação, prévia, ativação e possibilidade de expandir para Flow Builder. Isso confirma um caminho documentado do produto, não que a conta do usuário tenha acesso ou que o fluxo do autor tenha sido reproduzido.

O artigo foi lido, mas nenhuma conta foi conectada e nenhum gatilho ou envio foi testado. Disponibilidade e regras podem mudar; conferir a versão atual antes de ativar.

## Passo a passo próprio para um piloto

### 1. Definir a finalidade

Começar com uma tarefa pequena: identificar se a pessoa procura aprender ou avaliar uma solução para a empresa. Não rotular alguém como lead qualificado apenas porque apertou um botão. Definir critérios de interesse e o próximo passo que uma pessoa da equipe pode assumir.

### 2. Conferir elegibilidade e conexão

Na própria conta autorizada, verificar se o template Follow to DM aparece e se a conexão é compatível. Se não estiver disponível, registrar a limitação e escolher outro gatilho suportado conforme a necessidade; não simular um gatilho de novos seguidores por coleta não autorizada.

Esta etapa é proposta. Não houve acesso à conta do usuário ou tentativa de reconexão nesta análise.

### 3. Escrever a saudação e uma pergunta clara

Exemplo original de briefing:

“Olá! Obrigado por acompanhar. Quer receber informações sobre aprender IA ou avaliar uma aplicação para sua empresa?”

O texto é um exemplo, não uma mensagem enviada. A interação precisa usar o mecanismo suportado pela ferramenta e respeitar a janela documentada. Não adicionar sequências de promoção ilimitadas após o simples evento de seguir.

### 4. Definir caminhos curtos

| Interesse informado | Próxima etapa proposta |
|---|---|
| Aprender | Mostrar opções de material/aula que realmente existam e sejam autorizadas |
| Aplicar na empresa | Perguntar qual processo deseja melhorar e oferecer encaminhamento humano ou página de diagnóstico, se houver |
| Outro / dúvida | Encaminhar a uma pessoa ou permitir encerrar sem forçar classificação |

Não inventar disponibilidade, preço, resultado, equipe ou material. Não usar uma pergunta para coletar dados que não são necessários para o encaminhamento.

### 5. Modelar estados antes de automatizar

Proposta de estados: `new_event`, `opening_prepared`, `opening_sent`, `awaiting_interaction`, `intent_recorded`, `routed`, `handed_to_human`, `closed` e `failed`.

Registrar identificador do evento/contato permitido, estado e horário. Deduplicar o evento para evitar envio repetido se houver reprocessamento. Qualquer envio depende da conexão e dos limites reais do provedor; esse modelo não é um workflow importável do ManyChat.

### 6. Construir e revisar no ambiente autorizado

Usar a ferramenta nativa e a documentação atual para criar os blocos. Claude pode ajudar a revisar textos e a consistência dos caminhos. Não pressupor que um prompt sozinho publique ou configure o fluxo. Se houver integração/API, conferir endpoints, autorização e limites correspondentes antes de implementar.

### 7. Testar com dados fictícios e destinatários de teste autorizados

Casos mínimos a planejar:

- Conta sem elegibilidade para o gatilho.
- Seguidor que não interage com a abertura: não avançar indiscriminadamente.
- Interação válida dentro da janela aplicável.
- Clique apenas em URL, quando não contar como opt-in na regra descrita.
- Evento repetido: não duplicar mensagem.
- Intenção não reconhecida: encaminhamento humano ou saída clara.
- Erro/timeout: confirmar status remoto antes de repetir um envio.

São critérios propostos. Nenhum envio ou teste funcional desses casos foi executado aqui.

### 8. Definir a aprovação e a ativação concreta

Revisar destinatários, textos, caminhos, links, permissões e tratamento de falhas antes de ativar. Ativar uma automação muda comportamento externo; esse relatório não realiza essa ação. A oferta comercial do carrossel não substitui configuração ou consentimento da conta.

### 9. Medir o que ocorreu

Depois de um piloto real, registrar mensagens entregues, interações, encaminhamentos e correções humanas com denominadores e janela definidos. Não inventar taxa de qualificação ou receita. A tela de um fluxo é evidência de desenho, não de conversão ou satisfação.

## Relação com os demais exemplos

O carrossel reúne produtos diferentes e os atribui a conversas com Claude. Isso pode inspirar um fluxo de trabalho, mas cada caso exige especificação própria:

- Uma interface com agentes precisa de tarefas, responsabilidades e execução reais; nomes e mesas visuais não bastam.
- Uma base de notas precisa de estrutura, acesso e recuperação adequados; “lê tudo” não foi verificado.
- Carrosséis agendados precisam de geração, revisão, armazenamento e agendamento configurados; uma captura de pasta não comprova o processo completo.
- Uma página de bio pode separar interesses, mas a qualidade do lead deve ser avaliada, não presumida.

O estudo solicitado na sexta imagem não transforma os seis exemplos em uma suíte integrada nem acessa código privado da oferta.

## Prompt original reutilizável

> Quero planejar um fluxo ManyChat de saudação e triagem, inspirado apenas na mecânica geral da referência. Primeiro confira a elegibilidade e os gatilhos disponíveis na minha conta, sem assumir que Follow to DM esteja liberado. Descreva conexão, mensagem inicial, interação que permite continuar, janela aplicável e critérios de encaminhamento. Proponha caminhos curtos para aprender, avaliar aplicação empresarial ou falar com uma pessoa. Não invente material, oferta ou qualificação. Inclua deduplicação, tratamento de falhas e critérios de teste com dados fictícios. Entregue primeiro o plano e os textos; não publique, reconecte conta ou envie mensagem automaticamente. Diferencie o que foi documentado, configurado e efetivamente testado.

## Entregue e pendente

**Entregue nesta etapa:** acesso e inspeção das oito imagens, foco correto na sexta, contexto dos seis exemplos, conferência da documentação oficial Follow to DM e proposta original de piloto.

**Revisão do coordenador:** relatório e foco da imagem conferidos; análise documental concluída, com limitações mantidas.

**Não executado:** login, conexão Instagram/ManyChat, comentário, DM, API, importação de fluxo, teste de destinatários, agendamento de mensagens, reprodução dos seis produtos, validação de número de agentes/notas ou análise de leads reais. As imagens do autor e os textos integrais da documentação permanecem fora de eventual pacote público.
