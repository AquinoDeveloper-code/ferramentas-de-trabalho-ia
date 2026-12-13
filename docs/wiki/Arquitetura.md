# Arquitetura e integração

[Wiki inicial](../../README.md)

## O que existe hoje

```mermaid
flowchart LR
  U[URL ou mídia] --> L[URL Research Lab]
  L --> D[Evidências, relatório e ZIP]
  D --> PR[Branch e PR opcionais]
  F[Foto e texto] --> C[Editor de capas]
  C --> P[PNG]
  R[Roteiro e configuração] --> M[Remotion]
  M --> V[MP4]
  E[Ações e testemunhas] --> N[Núcleo NPC]
  N --> S[Memórias e decisões]
  S --> J[Save JSON]
```

São projetos independentes. O URL Research Lab implementa coleta e pesquisa limitada de READMEs, com análise multimodal opcional. Não há backend compartilhado ou geração visual integrada entre os projetos.

## Produção de conteúdo proposta

Pesquisa com fontes → pauta → roteiro → storyboard → assets → composição → revisão → exportação. Last30Days pode ajudar na pesquisa; serviços de geração podem produzir assets; Remotion/HyperFrames compõem. Essas conexões são propostas de fluxo de trabalho, não conectores já implementados.

## Adaptar o NPC ao seu game

O arquivo `engine.js` não depende do DOM e pode ser usado em JavaScript. Unity, Unreal e Godot exigem um adaptador ou port das regras. Defina antes:

1. Quem produz eventos e garante que não serão processados duas vezes.
2. Como sensores decidem quem viu, ouviu ou reconheceu uma ação.
3. Como a identidade é mantida ao carregar/descarregar cenas.
4. Como uma decisão se torna diálogo, movimento, combate ou missão.
5. Como saves são migrados; em multiplayer, onde fica a autoridade.

Leia o [contrato do núcleo](../../tools/npc-memory-lab/INTEGRACAO.txt).

## Recriar referências visuais

Separe conteúdo de aparência. Mesmos fatos e roteiro podem receber estilos diferentes. Mas uma paleta em JSON não implementa geometria, materiais ou câmera. Os guias de motion registram o que foi observado e o que é proposta técnica própria.

## Evidência de vídeo

O [fluxo de análise visual](Analise-de-Video.md) precede a recriação. O [URL Research Lab](URL-Research-Lab.md) pode coletar frames e transcrição; o relatório precisa identificar o que foi de fato inspecionado e os limites da amostragem. Essa integração não foi implementada no editor de capas ou no Remotion.

## Continuidade, decisões e ambientes

[ADRs retrospectivos](../adr/README.md) · [Orca](../../ORCA.md)

```mermaid
flowchart LR
  Cloud[Fila privada Cloud] --> Revisao[Revisão documental]
  Revisao --> Git[Markdown e JSON sanitizados no GitHub]
  Git --> Cofre[Clone/cofre Obsidian informado pelo usuário]
  Git --> Contexto[Pacote de contexto para Orca]
  Snapshot[Snapshot público] --> Importacao[Importação inicial do worker Mac]
  Importacao --> Mac[SQLite local independente]
```

As setas para Obsidian/Orca indicam forma de consumo, não sincronização ou ingestão comprovadas. Não há conexão implementada entre os dois bancos. O worker Mac não faz push, não lê esta conversa e não conclui relatórios sem revisão humana. O serviço genérico e sincronização bidirecional continuam propostas sem escopo fechado.

## Proveniência e revisão

[Verification Store](../../tools/verification-store/README.md) registra execuções e evidências num SQLite privado separado da fila, com manifesto, cadeia de eventos, afirmações tipadas e revisão explícita. Reutiliza coleta do URL Research Lab; não executa a análise semântica automaticamente. [Esteira](../agents/README.md) define contratos de seis papéis. Exportação pública aprovada não equivale a push ou sincronização do Obsidian; essas etapas ainda precisam de executor e confirmação próprios.
