# ADR-0011 — Preservar links de compartilhamento do Threads

Estado: aceito para registro de pedidos; análise e resolução de destino separadas.

## Contexto e decisão

Durante a execução dos itens69–73, o usuário enviou um link público `threads.com/share/ID`. A fila aceitava somente Instagram. Acrescentar ao normalizador o tipo `threads_share`, mantendo o identificador e descartando tracking/fragmento. O novo pedido recebe ID e posição na mesma fila, sem expandir a autorização da rodada já iniciada.

Somente os hosts `threads.com` e `www.threads.com`, caminho `share/ID`, HTTP/HTTPS e URLs sem credenciais são aceitos. Outras rotas do Threads não são suportadas nesta alteração. Não seguir redirecionamento por suposição ou inventar uma URL de post; conservar o link recebido até verificação futura.

## Consequências e validação

Repetições do mesmo identificador deduplicam. Dois compartilhamentos diferentes podem apontar ao mesmo conteúdo, sem que isso seja conhecido neste estágio. Registro não comprova acesso à mídia, conteúdo, autor, data ou conclusão. Reserva única, leases, revisão, restore e política de privacidade continuam iguais.

Dois testes novos verificam normalização/deduplicação/restauração e rejeição de hosts, caminhos, credenciais e portas indevidas. A suíte completa da fila contém15testes. O link novo foi registrado como74, pendente; não foi analisado pelo trabalhador dos itens69–73.

Fontes: [normalizador e CLI](../../tools/processing-queue/manager.py), [testes](../../tools/processing-queue/test_queue.py) e [escopo de URLs](../../tools/processing-queue/README.md).
