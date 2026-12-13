# Contexto consolidado da colaboração

[Estado atual](ESTADO_ATUAL.md) · [Linha do tempo](linha-do-tempo.json) · [ADRs](../adr/README.md)

## Objetivos e escopo acumulado

O usuário envia referências do Instagram para estudar conteúdo, transcrever quando há fala acessível, inspecionar frames/imagens e produzir passos próprios para aplicar ferramentas, formatos visuais, produção de vídeo, automação e mecânicas de jogo. Também solicitou MVPs, pacotes ZIP, organização para Mac e publicação pública no GitHub com documentação semelhante a uma wiki.

As referências cobrem capas com pessoa recortada e texto em profundidade; vídeo por código com Remotion/Three.js; cenas e comerciais; roteiros e Stories; ferramentas de edição; marketing e funis; agentes, skills e software aberto; memória de NPCs. Os documentos específicos, e não uma generalização sobre todos os posts, sustentam cada conclusão.

As primeiras solicitações de imagem usaram referências pessoais e depois pediram remoção de informações pessoais. A continuidade pública conserva apenas decisões de produto e links de referência, sem fotos pessoais, dados biográficos, credenciais ou transcrição bruta da conversa. Este contexto é uma síntese verificável, não um arquivo completo de mensagens.

## Mapa das entregas

- [README e ferramentas](../../README.md): dez diretórios de ferramentas, com validação específica em cada README, requisitos e estado de cada um.
- [Catálogo histórico](../guias/README.md) e [catálogo JSON](../catalogo.json): 55 grupos de estudos, guias, prompts e referências.
- [Wiki](../wiki/Inicio.md): navegação por finalidade, arquitetura, estado e limites.
- [Fila e resultados](../processing-queue/FILA.md): 49 registros operacionais, 45 com análise revisada e quatro pendentes.
- [Downloads](../../downloads/README.md): gerador de ZIPs e forma de baixar pelo GitHub. Links antigos de anexos com falha de servidor não demonstram arquivo disponível no Mac.
- [Obsidian](../wiki/Obsidian.md): leitura de Markdown no clone/cofre informado pelo usuário; conexão e sincronização local não observadas.

## Evolução da fila

Falhas de turno ativo e pedidos intercalados com automações motivaram a fila persistente, deduplicação e separação de responsabilidades. SQLite reserva atomicamente um único item; gestor registra/encaminha, analista reúne evidências e coordenador revisa/publica. Retentativas preservam pedidos, leases recuperam interrupções e snapshots não expõem tokens. O erro do servidor Codex não é corrigido pelo banco.

Houve autorização de avanço automático e agenda de dez minutos. Posteriormente o usuário pediu desligamento e a agenda foi pausada. Depois autorizou uma rodada manual para concluir todos os pendentes/bloqueados. Foram resolvidos bloqueios de mídia por navegação pública e concluídos os itens até 29. Uma coleta posterior acrescentou os itens 30–35, sem executá-los. O estado atual prevalece sobre as instruções históricas de drenagem automática.

## Evidência e conclusão

Concluído significa escopo documental revisado, não reprodução técnica integral de toda oferta. Não se conclui um vídeo pela capa se falta a mídia solicitada. Fala musical, ausência de segmentos de transcrição e texto na tela são distinguidos. Para carrosséis, conferir ordem real e índice solicitado. Números comerciais, estrelas, seguidores e alegações de algoritmo são atribuídos às fontes, sem tratá-los como auditoria ou causalidade.

Algumas fontes só divulgam material por DM; nenhum comentário ou DM foi enviado. Métodos não expostos permanecem não identificados, mesmo quando a análise pública está concluída. Pilotos e recomendações próprias são rotulados; instalações e testes externos não realizados não viram entregas fictícias.

## GitHub, Mac e publicação

O usuário autorizou publicação pública no repositório AquinoDeveloper-code/ferramentas-de-trabalho-ia. Wiki significa Markdown versionado, não Wiki nativa ativada. Credenciais fornecidas na conversa foram usadas transitoriamente para publicação autorizada, nunca incorporadas aos arquivos. O repositório não deve armazenar SQLite, tokens, mídia de terceiros ou capturas pessoais.

O job Mac foi solicitado com Codex CLI. A implementação usa LaunchAgent, banco privado local, lock, execução serial e relatórios em revisão humana. Não é o processador do ChatGPT nem sincroniza automaticamente as filas. Nenhum acesso ao Mac foi confirmado nesta sessão Cloud.

## Pendências de produto e validação

Continuam válidos os limites específicos em [Estado](../wiki/Estado.md) e [Roadmap](../../ROADMAP.md): QA no Mac/Safari, integração de NPC à engine, geração e recorte IA no editor, novos estilos e conectores. O serviço genérico, sincronização bidirecional, aprovação/publicação automática do worker Mac e integração executável com Orca ainda não foram implementados.

## Mensagens recuperadas de capturas

Os links 39 e 40 e o pedido de pasta única foram recuperados após falha de turno. [Centralização no Mac](CENTRALIZACAO_MAC.md) documenta o destino sugerido e os limites do preparo, sem afirmar movimentação de arquivos.

## Ferramenta de verificação e esteira

O usuário pediu registro neste computador e agentes para melhorar criação, contexto e publicação auditada. [Verification Store](../../tools/verification-store/README.md) foi implementada e testada no Cloud: coleta via URL Research Lab, índice privado, hashes, eventos, afirmações, revisão e exportação condicionada. [Seis papéis](../agents/README.md) foram especificados; orquestração completa, publicador integrado e sincronização Obsidian não foram implantados.

## Nova rodada manual concluída

O pedido “Rode os vídeos pendentes”, seguido de “Continue” e de um novo link, levou à conclusão dos itens30–41. O registro privado indexou as41análises; uma coleta HTTP de teste ficou separada e sem revisão. Limites técnicos de fontes não localizadas continuam nos relatórios35/39. A agenda não foi reativada.

## Integração de mudanças remotas

A publicação encontrou o commit remoto4e93722, que acrescenta composições/MP4s de marketing e nichos, presets e código de site de vault cifrado. As alterações foram mescladas preservando ambos os trabalhos; nenhum deploy, renderização ou teste criptográfico remoto foi presumido. [Estado do código de vault](../../tools/vault-site/README.md).

## Regra permanente de auditoria e destinos

O usuário confirmou PagguroHub e destino de auditoria Lucas/Consultoria/auditoria. Diário Markdown por interação e agente auditor passaram a ser exigidos. Foram implementados registro sanitizado, manifesto, bloqueio de revisão retroativa e preparo de cópia Mac com recibo. Hub não recebeu dados nesta execução e Mac não foi acessado; [matriz de destinos](../../auditoria/DESTINOS.md).
