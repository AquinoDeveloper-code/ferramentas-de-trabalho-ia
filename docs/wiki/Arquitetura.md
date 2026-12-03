# Arquitetura e integração

[Wiki inicial](../../README.md)

## O que existe hoje

```mermaid
flowchart LR
  F[Foto e texto] --> C[Editor de capas]
  C --> P[PNG]
  R[Roteiro e configuração] --> M[Remotion]
  M --> V[MP4]
  E[Ações e testemunhas] --> N[Núcleo NPC]
  N --> S[Memórias e decisões]
  S --> J[Save JSON]
```

São projetos independentes. Não há backend compartilhado, integração de contas, pipeline automático de pesquisa ou geração visual.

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

O [fluxo de análise visual](Analise-de-Video.md) precede a recriação. Uma skill externa pode coletar frames e transcrição; o relatório precisa identificar o que foi de fato inspecionado e os limites da amostragem. Essa integração não foi implementada no editor de capas ou no Remotion.
