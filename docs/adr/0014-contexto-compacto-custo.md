# ADR-0014 — Contexto compacto e custo da esteira

- Estado: aceito, com economia de cobrança ainda não medida.

## Contexto

O usuário pediu continuar os pendentes e reduzir o consumo de tokens sem perder qualidade. O analista anterior atingiu quota no83. Reenviar conversa extensa, HTML e relatórios anteriores introduzia contexto repetido; mídia e ASR já existentes não deveriam ser refeitos.

## Decisão

Gerar pacotes privados por conteúdo com metadados selecionados, transcrição integral em blocos limitados e referências/hashes de todas as mídias regulares da pasta. Não executar modelos no gerador. Sessões de análise/revisão começam com instruções curtas e renovam contexto em lotes pequenos, mantendo modelo padrão e evidências disponíveis. Rotinas mecânicas e publicação são feitas por scripts; revisão semântica independente continua antes de concluir.

Cache valida completude por recomposição das fontes, não confia apenas no manifesto fornecido. Alteração de fonte invalida chave; adulteração e symlinks são recusados. Originais e versões são preservados. Pacote não prova autenticidade de origem nem qualidade de uma análise.

## Consequências

Reduz entrada redundante e repetição de coleta. Não garante porcentagem de economia, equivalência universal de qualidade ou restauração de franquia. Há custo de visão/respostas e custo local de hardware. Uso de Ollama depende de runtime real; não confundir código entregue com instalação no Mac.

Implementação: [pacotes](../../tools/ollama-video-lab/evidence_packet.py), [testes](../../tools/ollama-video-lab/test_evidence_packet.py), [fluxo](../processing-queue/CUSTO_E_CONTEXTO.md). Auditor separado revisou inventário recursivo e resistência a manifesto incompleto; dez testes passaram.
