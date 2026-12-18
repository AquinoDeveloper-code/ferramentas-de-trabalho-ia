# 091 — TelemetryCleaner

Fonte: https://www.instagram.com/reel/Dg8sbD4BUwO/ . Mídia pública real coletada em 18/12/2026: 28,524 s, 720×1280 e áudio. Vídeo e streams preservados, com ASR Whisper small.

## Identificação e fonte

O vídeo identifica **Eynnzerr/TelemetryCleaner**, app Android em Kotlin que usa **Shizuku** para gerenciar componentes pré-instalados sem root. A API pública https://api.github.com/repos/Eynnzerr/TelemetryCleaner respondeu HTTP 200, confirmou o identificador e descrição centrada em SystemHelper/RegService de Android de fabricantes chineses, e identificou licença MIT. Resposta preservada em `fonte-repositorio.json`; texto da licença e código não auditados. As 656 estrelas mostradas são um valor do vídeo, sem atualização nesta análise.

## O que foi observado

Prancha de nove quadros e detalhe ampliado aos 3 s mostram documentação em chinês e telas de componentes/permissões. A interface lista SystemHelper e CTAutoRegist, estado instalado e controles de remoção; um painel mostra permissões de localização. Os cartões alegam detectar módulos de operadoras, remover telemetria sem root e restaurar componentes usando o APK do sistema. A descrição visual delimita o foco em componentes de operadoras pré-instalados em firmware Android chinês; não demonstra detectar todo rastreador de qualquer Android.

Todos os sete blocos ASR foram lidos: 0–5 s promete remover rastreadores sem root; 5–15 s descreve serviços de fábrica e coleta de localização/lista de apps; 15–22 s menciona permissões e desinstalação/desativação em lote; 22–24 s promete restauração; 24–27 s aponta link na bio. O ASR escreve “Shizuco”; a grafia Shizuku é confirmada pelo texto legível no quadro e pela descrição pública do repositório.

## Avaliação e limites

O interesse é oferecer uma interface para inventário e gerenciamento de pacotes específicos usando permissões disponibilizadas pelo Shizuku. O Reel mostra documentação e capturas de interface, sem demonstrar remoção/restauração completa em aparelho nem medição de tráfego antes/depois. A existência de permissão de localização não prova que um componente esteja transmitindo dados naquele momento. “Remove rastreadores” e “restaura com um toque” permanecem afirmações do material; o escopo real depende de firmware, pacote e mecanismo de restauração.

É candidato para avaliação em dispositivo de teste compatível. Uma validação útil deve confirmar a lista exata de pacotes suportados, distinguir desativação/remoção para usuário de remoção da imagem do sistema, verificar quais componentes são necessários à operadora e testar recuperação antes de aplicar em aparelho principal. Não houve instalação, conexão ADB, uso de Shizuku, alteração de pacote ou teste de telemetria. Não foi demonstrado que a ferramenta elimina toda coleta de dados do Android. Nenhuma mensagem ou comentário foi enviado.

## Rastreabilidade

Privados em `/workspace/.state/ferramentas-ia/analyses/91/`: vídeo, ffprobe, ASR, `contato.png`, `detalhe3.png`, captura/rede e fonte GitHub, relatório e hashes. Pacote lido integralmente: `f66668f74476b7e005a789258da365c57ce3fda2611fbe07d47910c151a240a3`. A coleta pública usou execução autorizada fora da restrição local. Revisão independente pendente.
