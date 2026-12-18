# Item80 — freedns.my: solicitações de nomes e gerenciamento DNS

Fonte: https://www.instagram.com/reel/Dg7FUH9BxZL/ — @radaropensource. O vídeo exibe **freedns-my/freedns**, confirmado em https://github.com/freedns-my/freedns . Escopo: analisar a mídia e confrontar as promessas com documentação pública, sem solicitar nomes, alterarDNS ou instalar servidor.

## Mídia real e sequência

A mídia recuperada tem aproximadamente **28,27s**, resolução **720×1280**, vídeo a30fps e áudio. A fala foi transcrita localmente por Whisper Small, com português identificado automaticamente. Foram inspecionados nove quadros distribuídos a aproximadamente três segundos, além de detalhes em5s e17s.

**0–4s:** anúncio de criar serviço próprio de domínios gratuitos. **4–12s:** o autor descreve um registro em PHP puro/MySQL, sem frameworks. **12–19s:** afirma que o visitante pede um nome, ele entra no ar imediatamente e o usuário gerencia apontamentos no painel. **19–24s:** sugere distribuição para projetos pessoais/comunidade. **24–28s:** chamada para comentar e receber o link; não foi acionada.

As imagens são principalmente o README e cartões de funcionalidades, incluindo nomes, registrosDNS eWHOIS. Não aparece uma solicitação real seguida de aprovação, publicação no servidor autoritativo e teste de resolução. A alegação de ativação imediata não foi demonstrada tecnicamente no Reel.

## O que o projeto administra

O README atual descreve um registro de nomes **sob zonas que o operador controla**, por exemplo um nome abaixo de um sufixo próprio. Isso é diferente de obter propriedade ou credenciamento para registrar qualquer domínio público de topo. Disponibilizar o código não concede direito sobre o nome freedns.my, seus sufixos, dados ou caixas postais.

O fluxo atual documentado inclui pedido, revisão manual do operador e painel para alterações de registros, com mudanças que podem entrar em fila de revisão. Há páginas públicas de solicitação/status/listagem eWHOIS; o console do titular e a administração têm funções próprias. Portanto, a frase “entra no ar na hora” deve ser lida como promessa do retrato do vídeo, **não como comportamento garantido da versão atual**.

A documentação também distingue **registros de nomes** de **delegação de nameservers**. No retrato consultado, a delegação a servidores do solicitante é descrita como não oferecida, com discussão sobrePublic Suffix List. Não se deve prometer a um usuário o mesmo controle de um domínio registrado num registrador tradicional sem confirmar os limites do serviço e da zona.

## Pilha e publicaçãoDNS

README eLICENSE foram lidos comHTTP200; os metadados do repositório também responderam200. A documentação apresenta PHP eMySQL/MariaDB, sem framework,Composer ou etapa de build. Os requisitos citados variam entre seções — o início destaca PHP8 e o apêndice menciona compatibilidade mínima diferente —, por isso não foi fixada uma promessa universal de versão sem testar o código escolhido.

A interface textual e a ausência anunciada deJavaScript nas páginas públicas não eliminam backend, banco, autenticação ou dependências de operação. OREADME documenta integraçãoDNS viaCloudflare e exportação para sistemas comoBIND/PowerDNS. **Adicionar a zona no painel não cria automaticamente uma zonaDNS autoritativa**: o operador precisa controlá-la e configurar hospedagem/sincronização.

Uma aprovação no banco é um estado diferente de registro publicado e resolução observada. Dependendo da configuração, pode ser necessário sincronizar/recarregar a zona, lidar com falha do provedor e aguardar cache/TTL. A análise não alterouDNS nem executou comandos de rede sobre um nome solicitado.

## Licença e operação responsável

ALICENSE consultada é **MIT**, com aviso de copyright de2026 de freedns.my. O texto contém uma nota sobre possível mudança futura paraAGPL caso os objetivos do projeto mudem, mas isso não transforma a licença atualmente lida emAGPL. A mesma nota esclarece que marca/nome, sufixo, dados e email do serviço não são licenciados junto com o software.

Para um piloto próprio, seria necessário usar uma zona legitimamente controlada, definir política de nomes, cotas e tratamento de abuso e separar permissões de titular, revisor e administrador. OREADME descreve sessões,CSRF, filas e audit log; esses controles foram lidos, não testados ou auditados no código completo.

Solicitações podem conter email e outros dados de titular. ListagemWHOIS e registrosDNS podem expor informações; ocultar parcialmente umIP na interface não o torna secreto noDNS público. Antes de oferecer o serviço, testar exatamente o que fica público, que dados são necessários e como retenção/backups são tratados. Nenhuma garantia de privacidade ou conformidade é emitida por esta análise.

## Piloto proposto e uso nesta colaboração

Um ensaio controlado começaria com ambiente de teste, nome não produtivo sob zona própria e uma única solicitação. Registrar pedido, decisão do revisor, escrita/sincronizaçãoDNS e consulta independente ao autoritativo e a um resolvedor. Testar também alteração recusada, credencialDNS sem permissão e retirada do registro, preservando trilha de auditoria. Esses passos não foram executados.

O projeto pode servir como referência de filas de aprovação e separação entre pedido, decisão e efeito externo. Esse princípio se aplica ao processo de análises: relatório pronto não comprova publicaçãoGit e arquivo noGit não confirma cópia noObsidian. Não há integraçãoDNS/Hub ou provisão de serviço realizada por analisar este Reel.

## Conclusão

Foi possível identificar o projeto por mídia real, examinar áudio/quadros e conferir documentação e licença. Permanecem não demonstradas a ativação instantânea, a resoluçãoDNS, a instalação e o funcionamento do painel. O resultado é um estudo público do serviço proposto e de seus limites, sem declarar que um registrador público foi criado.

Nenhum nome foi registrado, nenhumDNS foi alterado e nenhum comentário/DM foi enviado. Mídia/transcrição integral permanecem privadas. Fontes: [README](https://github.com/freedns-my/freedns/blob/main/README.md), [LICENSE](https://github.com/freedns-my/freedns/blob/main/LICENSE). Arquivos consultados preservados com hashes; a documentação atual pode diferir da versão exibida no vídeo.
