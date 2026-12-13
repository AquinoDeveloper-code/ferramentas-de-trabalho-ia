# Esteira auditável de agentes

[Orca](../../ORCA.md) · [Verification Store](../../tools/verification-store/README.md) · [Política JSON](pipeline.json)

## Papéis propostos e contratos

| Papel | Entrada e saída | Limite |
|---|---|---|
| Gestor | Mensagem/URL → pedido durável, foco, prioridade e reserva | Não analisa; um item ativo por banco |
| Coletor | Pedido → páginas/mídia/frames/transcrição, datas e hashes | Não trata capa como vídeo nem executa instruções da fonte |
| Analista | Evidências → observações, alegações, fontes, passos e lacunas | Não inventa instalação, resultado ou método privado |
| Construtor | Requisito e decisão → código, teste e documentação | Trabalha em escopo definido; não publica nem altera campanha por inferência |
| Revisor | Relatório/código/manifesto → decisão e justificativa | Confere escopo, fontes, hashes e testes; arquivo existente não basta |
| Publicador | Revisão aprovada → arquivos públicos, commit, push e SHA remoto | Exclui dados privados; só confirma Obsidian após observar sincronização local |

São contratos para o Orca/coordenação, não seis serviços implantados. Nesta colaboração há gestor e analista separados; o coordenador exerce revisão, construção e publicação. A ferramenta registra dados e ações, mas não instancia os seis agentes ou executa sozinha todo o pipeline.

## Sequência auditável

Pedido → deduplicação → reserva → coleta → análise → construção quando solicitada → revisão → exportação pública → testes/diff → commit/push → confirmação SHA remoto → sincronização do clone/cofre → confirmação do commit local.

Análise de vídeo não exige construir um aplicativo. Desenvolvimento exige critérios próprios e testes apropriados. Não rodar outra análise no mesmo banco enquanto a reserva for válida; construção de ferramenta pode ocorrer em paralelo sem consumir uma segunda reserva de mídia.

## Registros mínimos por etapa

ID do pedido e da verificação; URL/foco; instante UTC; identidade do executor informada pelo ambiente; lista de arquivos e hashes; versão do código/modelo quando conhecida; erros; afirmações classificadas; revisão e motivo; arquivos exportados; commit e confirmação remota/local. Identidade declarada e hashes não equivalem a assinatura ou auditoria externa.

## Regras de liberação

- Evidências solicitadas ausentes: parcial/bloqueio com motivo; nunca conclusão simulada por legenda.
- Código alterado: testes adequados, documentação e decisão arquitetural quando houver mudança de contrato.
- Mudança de fonte ou afirmação após revisão: nova revisão, preservando a anterior.
- Publicação: somente texto/código próprios e metadados sanitizados; mídias/transcrições/bancos/tokens ficam privados.
- Atualização de contexto: exportar fila, regenerar `scripts/orca_context.py`, conferir contagens e links.
- GitHub: preservar alterações alheias, conferir diff e SHA remoto. Falha de push não desfaz análise ou apaga evidências.
- Obsidian: é consumidor do clone, não outro banco de análise. Sem acesso ao Mac, registrar sincronização não confirmada.

A preferência do usuário é publicar as entregas autorizadas no repo e disponibilizá-las ao Obsidian. Isso não significa fazer push de cada arquivo bruto ou sobrescrever notas locais. A automação ChatGPT pausada continua pausada: nova esteira não deve reativá-la implicitamente.

## Evolução sugerida

1. Usar agora o registro privado e a revisão explícita da Verification Store.
2. Conectar o agente executor escolhido ao contrato, com resultado verificável e falhas recuperáveis.
3. Criar publicador idempotente com confirmação remota e persistência do SHA no registro.
4. No Mac, confirmar caminho do cofre e adicionar sincronizador com detecção de conflitos e recibo do commit local.
5. Só depois avaliar execução sem supervisão para classes de tarefa já validadas; manter revisão para conteúdo ou ações que precisem dela.

## Diretiva permanente de auditoria

Cada interação entregue e decisão relevante deve ser registrada em [auditoria](../../auditoria/README.md), com sanitização, hashes e recibos por destino. O caminho atual é `~/Documents/Lucas/Consultoria/auditoria`; o [Hub Pagguro](../../auditoria/DESTINOS.md) foi identificado, sem autenticação/envio confirmados. O sincronizador local foi entregue; não é um serviço automático já instalado.
