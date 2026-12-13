# Estado e limitações

[Wiki inicial](../../README.md)

| Entrega | Disponível | Validação | Pendente |
|---|---|---|---|
| Verification Store | SQLite privado, hashes, eventos, afirmações, revisão e exportação | Cinco testes e coleta/exportação reais no Cloud | Análise semântica autônoma, publicador Git e sincronização Obsidian |
| Story Loop original | Skill textual, exemplo e plano de comparação | Documentos conferidos; sem resultados inventados | Instalação em cliente e teste de eficácia com público |
| UI Polish Lab | Dez exemplos, temas, ajuste de raio e exportação CSS | Chromium real, controles, download e viewport de 390 px | Safari/iOS, auditoria completa de acessibilidade e aplicação no projeto de destino |
| Three Tornado Lab | Cena 3D, controles, PNG e captura MP4 | Chromium/WebGL e exportação de seis segundos reais | Safari/iOS, GPUs diferentes e narrativa/áudio |
| Processing Queue | SQLite, drenagem serial, lease, retentativa e handoff; processador ChatGPT pausado | 13 testes, incluindo drenagem sem mensagens e conexões concorrentes | Não corrige servidor Codex; agenda externa depende de acesso/Cloud |
| URL Research Lab | CLI, evidências, frames, PDF/ZIP e PR opcional | 8 testes, FFmpeg e coleta HTTP/PDF reais | IA, Whisper e PR reais não executados de ponta a ponta nesta entrega |
| Editor de capas | Foto, texto, recorte fornecido, PNG e configurações | Sintaxe | Teste interativo completo; IA e recorte automático |
| Remotion | Projeto e demo original de 15 s | MP4 renderizado, frames conferidos e arquivo decodificado | Novos estilos dos guias e edição de gravações reais |
| NPC Memory Lab | Regras, painel, eventos e save | Testes determinísticos do núcleo e sintaxe | QA interativo, sensores, engine, combate e navegação |
| Guias do catálogo | Documentos e prompts | Leitura dos materiais e fontes na data indicada | Instalação de ferramentas externas e atualização de versões |

## O que os testes não provam

Passar testes do núcleo NPC não valida navegação, multiplayer ou comportamento em um jogo completo. Conferir um MP4 não valida todas as configurações de Mac. Ter um guia não significa possuir licença ou instalador de um produto comercial.

## Documentos históricos

Os textos originais preservam contexto de uma conversa de desenvolvimento. Frases como “já entregue”, “nosso MVP” e referências a ZIPs antigos apontam para esse histórico. Para caminhos atuais, use o README deste repositório e os READMEs em `tools/`.

## Contexto atual e ambientes

[Estado para Orca](../context/ESTADO_ATUAL.md) · [ADRs](../adr/README.md) · [JSON](../context/orca.json)

Em 11/12/2026, após nova rodada manual, a fila Cloud tem 49 itens: 45 concluídos e quatro pendentes (42, 43, 48, 49), sem bloqueados ou ativos. A conclusão histórica de 29 itens e a coleta posterior antecedem esta rodada. A agenda periódica do processador permanece pausada; Radar é coleta separada. O job macOS/Codex CLI foi entregue e testado com agente simulado, sem validação de instalação ou execução no Mac. O Obsidian conectado ao repo foi informado pelo usuário, sem sincronização observada. Orca recebe arquivos de contexto, não uma integração executável.

## Atualização de 12/12/2026

[Rodada manual concluída](../processing-queue/CONCLUSAO_2026-12-12.md):56itens concluídos, zero pendentes/bloqueados/ativos. Os11novos resultados incluem nove Reels com mídia real e dois perfis de cobertura inicial delimitada. Contagens anteriores são históricas. Agenda pausada, Hub/Mac sem confirmação de entrega.

## Atualização de13/12/2026

[Rodada60–68](../processing-queue/CONCLUSAO_60_68.md) concluída após recuperação de interrupção.69itens:68concluídos e novo69pendente; zero ativos/bloqueados/retentativas. Agenda pausada e entregas Mac/Hub sem recibos.

## Rodada69–73

[Conclusão](../processing-queue/CONCLUSAO_69_73.md):74itens,73concluídos e1novoThreads pendente74. Sem ativos/bloqueados/retentativas. Duas publicações com todas as imagens e três Reels analisados. Agenda pausada; Mac/Hub sem recibo de entrega.
