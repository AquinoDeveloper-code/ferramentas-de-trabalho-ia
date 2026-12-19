# Estado atual — 14/12/2026

[Entrada Orca](../../ORCA.md) · [JSON](orca.json) · [Decisões](../adr/README.md)

## Fonte operacional e contagens

Snapshot público: [estado da fila](../processing-queue/estado.json). **123 itens: 101 concluídos e 21 pendentes; 1 ativos, 0 bloqueados e 0 em retentativa** na exportação desta consolidação. O SQLite privado no Cloud é a fonte operacional; o JSON é um retrato, não uma API em tempo real. Há 55 grupos de estudos históricos em [catálogo](../guias/README.md), separados da fila operacional.

A [rodada manual](../processing-queue/CONCLUSAO_2026-12-11.md) encerrou os itens 1–29. Depois, a [coleta Radar](../processing-queue/coletas/2026-12-11.md) registrou seis URLs sem análise. Uma nova autorização “Rode os vídeos pendentes” e o pedido “Continue” executaram depois os itens 30–41; não houve reativação do daemon.

## Execução e agendamentos

- Processar fila de análises no ChatGPT: **pausado** por pedido explícito; última alteração confirmada na conversa em 10/12. Não reativar sem pedido.
- Radar open source: coleta diária às 06h de Brasília, separada; coleta de12/12 executada sem reservar itens ou lançar analistas; duas URLs novas foram analisadas depois, nesta rodada manual.
- Job macOS: código LaunchAgent/Codex CLI entregue e teste com agente simulado realizado. Instalação e execução no Mac **não confirmadas**; consulta local prevista a cada 600 segundos somente após instalação.
- Cloud, GitHub, clone/Obsidian do Mac e SQLite local são camadas diferentes. Não há sincronização implementada dos bancos. O worker Mac importa snapshot uma vez; não consome mensagens desta conversa nem faz push automático.

## Entregas e limites

Relatórios públicos próprios, wiki, código de ferramentas locais e guias estão no repositório. As análises podem usar mídia, transcrição automática, frames e documentação pública; seus limites constam em cada relatório. A recuperação dos vídeos dos itens 9 e 11 resolveu os antigos bloqueios. Os focos 4 do item 22 e 6 do item 26 foram verificados nas mídias reais do carrossel.

O pedido de serviço para receber/analisar links foi registrado, mas escopo e implantação não foram confirmados. A menção “claude rc” ficou sem esclarecimento. Não existem, por esse motivo, serviço remoto, dashboard integrado ou configuração do Claude Remote Control entregues.

## Próximos passos possíveis

1. Registrar futuros links e seguir sua autorização de análise; a rodada manual de 12/12 encerrou todos os 11 pendentes; novos pedidos exigem autorização própria de análise.
2. Confirmar no Mac o caminho do clone/cofre, instalação do job e estado do SQLite local, sem presumir que sejam iguais ao Cloud.
3. Definir serviço/integração Orca e sincronização entre filas antes de implementar ou publicar um backend.
4. Atualizar este estado e o JSON quando os fatos mudarem; preservar a história dos ADRs.

Novo pedido humano de 11/12/2026: item 36, https://www.instagram.com/reel/Dgyqud1MRo_/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 37, https://www.instagram.com/reel/DgzkkvcpUbS/ , registrado sem análise.

Novo pedido humano de 11/12/2026: item 38, https://www.instagram.com/reel/DgEK3zuiaOj/ , registrado sem análise.

Pedidos recuperados das capturas: itens 39 e 40, inicialmente sem análise e agora concluídos nesta rodada. [Pasta única proposta para o Mac](CENTRALIZACAO_MAC.md); preparo do clone entregue, migração não executada.

## Rodada e ferramenta de verificação

Os itens 30–41 foram analisados e revisados nesta continuação. O item 35 tem escopo audiovisual concluído e verificação da origem técnica ainda parcial; o item 39 também não teve domínio/licença da biblioteca confirmados. Esses limites constam dos relatórios, sem inventar instalador ou URL.

[Verification Store](../../tools/verification-store/README.md) está utilizável neste Cloud. O banco privado contém 56 análises indexadas e uma coleta de teste independente, que não equivale a análise revisada. [Resumo sanitizado](verificacoes-resumo.json). O registro é separado da fila operacional.

[Esteira de seis papéis](../agents/README.md): contratos definidos, núcleo de registro/revisão/exportação implementado. Publicador Git e sincronização Obsidian não são autônomos na ferramenta; nesta colaboração o coordenador publica após validar. Instalação no Mac e leitura do Orca não foram confirmadas.

Após a rodada encerrada, novo link humano registrado como42: https://www.instagram.com/reel/DgxnS6CtoTX/ . Não analisado; agenda continua pausada.

Novo link humano: item43, https://www.instagram.com/reel/Dg0Z1rVhDCC/ , registrado sem análise.

## Canal, auditoria e destinos atuais

O [mapa do Radar](../channels/radaropensource.md) reúne24URLs conhecidas:12vídeos analisados, seis novos pendentes e seis referências antigas com metadados apenas. A amostra pública de seis vídeos não constitui histórico integral do perfil. Os itens44–47 foram analisados em11/12 e50/51 em12/12;42/43 e48/49 também foram revisados na rodada de12/12.

A regra atual exige [diário Markdown sanitizado](../../auditoria/README.md) para interações e decisões, auditoria por agentes, GitHub para entregas autorizadas e recibos separados por destino. O destino Mac agora é `~/Documents/Lucas/Consultoria/auditoria`, substituindo o exemplo antigoLuca. Sincronizador manual entregue com proteção a symlinks/recursão, preservação de versões e recibo de hashes/commit local. Não foi executado no Mac.

Hub confirmado: https://pagguro-hub.firebaseapp.com/#/leads . Frontend público inspecionado; autenticação Firebase e áreas de acervo/decisões observadas. Sem sessão autenticada, nenhuma escrita/coleção privada acessada. [Destinos e pendências](../../auditoria/DESTINOS.md).

O diário Markdown de auditoria está implementado, com guarda de histórico e recibos separados. O sincronizador Mac tem instalação opcional de LaunchAgent; nada foi instalado neste destino durante a sessão Cloud. O outbox do Hub é um plano de referências ainda não enviado.

## Consolidação de 12/12/2026

A [rodada manual](../processing-queue/CONCLUSAO_2026-12-12.md) concluiu42,43 e48–56. Trechos acima sobre o recebimento desses links preservam a cronologia; seus estados atuais constam no snapshot. Foram nove Reels com mídia real e dois perfis com apresentação e amostra de três legendas, sem cobertura integral dos canais. Nenhum bloqueio permaneceu. O Radar agora cataloga18URLs, sendo12Reels analisados e6referências históricas com metadados apenas. O diário registra a revisão e os limites; Hub/Mac continuam sem recibo de entrega.

Após encerrar a rodada manual, novo Reel recebido como57: https://www.instagram.com/reel/Dg029r5R0Ej/ . Registrado pendente, sem nova análise automática.

Novo Reel registrado como58: https://www.instagram.com/reel/DgtvjElS_N8/ . Sem análise iniciada. Pedido sobre produzir vídeos continua sem escopo definido entre produção e análise.

Novo Reel registrado como59: https://www.instagram.com/reel/Dg3VM68NbRW/ . Sem análise iniciada.

## Rodada detalhada57–59 encerrada

Os três novos Reels foram analisados após autorização explícita. [Conclusão e escopo](../processing-queue/CONCLUSAO_57_59.md), [nota completa preparada para Obsidian](../../auditoria/estudos/itens-57-59.md). Os registros acima de recebimento como pendentes são históricos. O Verification Store contém59análises revisadas e uma coleta de teste não revisada. Sem sessão Mac conectada, o cofre segue sem recibo de entrega; agenda permanece pausada.

Novo Reel recebido após a rodada detalhada: item60, https://www.instagram.com/reel/Dg3ZzsSx93Y/ . Registrado pendente, sem análise iniciada.

## Ponte de consulta ao Mac

[Mac Agent Bridge](../../tools/mac-agent-bridge/README.md) implementa chat CLI, histórico privado, aliases fixados, inventário de cofres/Git/recibo e agente Codex somente leitura. Não acessa sessões fixadas do aplicativo. Testes locais e modo facts passaram; SSH/Codex autenticado no Mac ainda não observados. Host SSH solicitado, sem conexão disponível nesta sessão. Novo Reel61 registrado pendente: https://www.instagram.com/reel/Dg3dkKuhx80/ .

## Coleta Radar13/12

[Seis URLs confirmadas](../processing-queue/coletas/2026-12-13.md) registradas como62–67, sem análise ou reserva. Catálogo agora24URLs conhecidas,12vídeos analisados e12referências com metadados/pendência. Amostra limitada a seis, sem inferir cobertura integral.

Novo Reel humano registrado como68: https://www.instagram.com/reel/Dg3by43EU8G/ . Pendente, sem análise iniciada.

## Rodada60–68 concluída

[Conclusão e recuperação de interrupção](../processing-queue/CONCLUSAO_60_68.md): nove Reels com mídia real, relatos próprios e revisão.69itens totais,68concluídos e novo69pendente. O Verification Store contém68análises aprovadas documentalmente e uma coleta de teste independente aguardando revisão. O mapa Radar tem24URLs:18vídeos analisados e6referências históricas só com metadados. [Nota Obsidian completa](../../auditoria/estudos/itens-60-68.md) pronta no repo, sem recibo local. As contagens anteriores neste documento são históricas.

Novo Reel registrado como70: https://www.instagram.com/reel/Dg3VIBVy3OT/ . Pendente, sem análise iniciada.

Novo post registrado como71: https://www.instagram.com/p/DgP3tkQJQln/ . Pendente, sem análise iniciada.

Novo Reel registrado como72: https://www.instagram.com/reel/DgM3aHPOvpO/ . Pendente, sem análise iniciada.

Novo Reel registrado como73: https://www.instagram.com/reel/DcpRPPhPl0v/ . Pendente, sem análise iniciada.

## Rodada69–73 e Threads

[Cinco análises concluídas](../processing-queue/CONCLUSAO_69_73.md), com carrosséis completos2/2 e7/7e três Reels. A lease73expirada foi recuperada pelaCLI e uma nova análise real concluída.74itens:73concluídos e novo74Threads pendente, zero ativos/bloqueados/retentativas. [Normalização Threads](../adr/0011-threads-compartilhamento-fila.md) registra compartilhamento sem resolver destino. Verification Store:73análises documentais e1coleta de teste independente não revisada. [Nota Obsidian completa](../../auditoria/estudos/itens-69-73.md), sem recibo local. Contagens anteriores são históricas.

## Coleta Radar de 14/12

[Seis URLs confirmadas](../processing-queue/coletas/2026-12-14.md), registradas como75–80 sem análise ou reserva. O catálogo Radar reúne30URLs conhecidas:18vídeos analisados,6referências históricas com metadados e6novos pendentes. A amostra pública de seis não cobre todo o perfil. Threads74segue pendente.

Novo Reel registrado como81: https://www.instagram.com/reel/Dg5JZmOt-Ft/ . Pendente, sem análise iniciada.

Novo Reel registrado como82: https://www.instagram.com/reel/Dg6aT5ZM58A/ . Pendente, sem análise iniciada.

Novo Reel registrado como83: https://www.instagram.com/reel/Dg58x3IhlRh/ . Pendente, sem análise iniciada.

Novo Reel registrado como84: https://www.instagram.com/reel/DgGePOlCt2H/ . Pendente, sem análise iniciada.

## Ponte HTTPS — código concluído em14/12

[Context Data Bridge](../../tools/context-data-bridge/README.md) implementada por agentesCodex e revisada: Worker, migraçãoSupabase, coletorMac, clienteCLI, allowlist, pedidos/leases/recibos e contexto com frescor.32testes novos e integrações locaisHTTPS/Postgres passaram. Produção Cloudflare/Supabase não foi ativada e Mac não recebeu instalação. Continuidade não equivale a Obsidian ou Hub sincronizados. [ADR-0012](../adr/0012-contexto-https-cloudflare-supabase.md).

Novo Reel registrado como85: https://www.instagram.com/reel/DfDBJfGvKWM/ . Pendente, sem análise iniciada.

Novo Reel registrado como86: https://www.instagram.com/reel/Dg5XXc0pCmE/ . Pendente, sem análise iniciada.

Usuário informou que o Orca está ligado no CLI e pediu transferência de conversas. Pacote de continuidade é viável; comando/interface e ingestão ainda não verificados. Exportação da conversa bruta não foi realizada.

## Extração local com Ollama no Mac

Usuário confirmou destino Mac. [Ollama Video Lab](../../tools/ollama-video-lab/README.md) implementa extração de frames, Whisper local, visão e síntese Ollama com evidências privadas e revisão pendente. Sem acesso confirmado ao Mac, RAM ou inferência real: código testado em Linux com vídeo sintético e modelos simulados. Não instala agenda nem consome a fila.

## Continuidade local — 15/12/2026

[Handoff para o Mac/Codex CLI](CONTINUAR_NO_MAC.md): usuário autorizou integrar e instalar a fila local Ollama. Coordenador com importação de IDs, analista subprocesso, recuperação, revisão e recibos GitHub/Obsidian implementado; execução real no Mac não confirmada. SSH autorizado, mas sem endereço de conexão disponível. [ADR-0013](../adr/0013-fila-local-ollama.md). Nenhuma agenda reativada e nenhum pendente promovido por teste sintético.

## Novo pedido preservado — item93

https://www.instagram.com/p/DfsnifUjD_8/ registrado sem tracking, pendente. O pedido “Continue” mantém a preparação local; SSH segue autorizado, mas sem host disponível. Launcher agora calcula o tamanho da rodada pela fila atual, com teto de100; posts/carrosséis ainda requerem coletor próprio, sem conclusão simulada.

Novo Reel100: https://www.instagram.com/reel/Dg7UwLwRS7x/ . Registrado sem tracking, pendente, sem análise iniciada.

Novo Reel101: https://www.instagram.com/reel/DhAWgKkNOMZ/ . Registrado sem tracking, pendente, sem análise iniciada.

Novo Reel102: https://www.instagram.com/reel/DgNW_XRvJiz/ . Registrado sem tracking, pendente, sem análise iniciada.

Novo post108: https://www.instagram.com/p/Dg8bt2nkYgc/ . Registrado sem tracking, pendente, sem análise iniciada.

Novo Reel109: https://www.instagram.com/reel/DhB7P2mxQhg/ . Registrado sem tracking, pendente, sem análise iniciada.

## Retomada coletora e preservação

Novo Reel110 DhAkixqBQ_m registrado; Radar adicionou111–116sem análise. A rodada manual publicou74–76. Relatório77Tuff preservado e publicado, mas sua reserva expirou antes de encerrar a fila: CLI recuperou para retry_wait/lease_expired, sem nova reserva neste acionamento somente coletor. Reutilizar relatório e evidências na retomada manual, sem repetir acesso. Não há analista ativo.

Novo post117: https://www.instagram.com/p/DhERq76JYBx/ . Registrado sem tracking, pendente, sem análise iniciada.

## Fechamento manual autorizado77–117

Usuário solicitou continuar até fechar a lista atual.77reutilizado/concluído com lease válida,78encaminhado. Sem limite anterior de15min nesta nova autorização manual; serialização, revisão e publicação incremental permanecem. Não reativa agenda.

## Custo e retomada compacta

Novos links118–123preservados; usuário pediu continuar e reduzir tokens mantendo qualidade. [Modo compacto](../processing-queue/CUSTO_E_CONTEXTO.md) implementado, dez testes e revisão independente.83concluído reaproveitando mídia/ASR;84em análise. A quota anterior interrompeu o analista, não invalidou seus arquivos. A lista manual atual se estende até123; nenhuma agenda reativada.
