# 103 — lgpd-skills: auditoria e engenharia de privacidade assistidas por IA

Fonte: https://www.instagram.com/reel/DhAj2-9A5ar/  
Formato: Reel vertical de 27,372 segundos, 720 × 1280, com áudio. Foram examinados o overview, todos os seis segmentos ASR, a prancha de dez quadros e os três detalhes existentes de início, meio e fim. As evidências foram reutilizadas, sem nova coleta.

## Conclusão

O Reel apresenta **lgpd-skills — LGPD Privacy Engineering Toolkit**, um conjunto de instruções para assistentes de programação, com a proposta de apoiar diagnóstico de privacidade, implementação de controles e produção de documentos. A página mostrada descreve uma skill orquestradora (`lgpd-audit`) e 18 sub-skills; essa estrutura explica a contagem anunciada de 19, mas não comprova 19 ferramentas executáveis independentes.

O material mostra texto de apresentação, um exemplo de código com CPF e email em logs e cartões de funcionalidades. Não mostra uma auditoria em execução, achados produzidos, correção aplicada ou rota de exclusão funcionando. É uma apresentação de capacidades alegadas, sem validação operacional ou jurídica. Pode servir como pista para avaliação de um projeto, mas não sustenta a promessa de que o assistente garante conformidade com a LGPD.

## Evidências e sequência

| Trecho | Observação e fala automática | Alcance da evidência |
| --- | --- | --- |
| 0–4,76 s; E000–E001 | ASR diz “Cloud Code consegue auditar a LGPD no seu código”. A página visual identifica `lgpd-skills` e cita **Claude Code**, além de Codex, Gemini CLI, Cursor e OpenCode. | “Cloud Code” é leitura automática imprecisa; o visual sustenta Claude Code. Compatibilidade é declarada no texto exibido, não testada. |
| 4,76–9,60 s; E002–E003 | Fala anuncia 19 ferramentas. Texto em inglês descreve uma orquestradora e 18 sub-skills. | A contagem é coerente com a descrição; não há inspeção dos arquivos ou inventário completo das 19 skills. |
| 9,60–15,80 s; E004–E005 | Fala promete varrer repositório e avisar sobre CPF em log. Cartões anunciam encontrar dados sensíveis e gerar ROPA, RIPD e políticas. | Cartões promocionais, sem entrada, saída ou documento gerado. O exemplo de código aparece em outros quadros e contém `logger.info` com `cpf: user.cpf` e `email: user.email`, destacados em amarelo. |
| 15,80–19,88 s; E006–E007 | Fala diz que monta rotas para pedidos de exclusão. Cartão anterior menciona implementar rotas de direitos do titular; página cita DSAR endpoints. | Não há endpoint, requisição HTTP, autenticação, execução ou confirmação de remoção demonstrados. |
| 19,88–23,28 s; E008 | Fala enquadra o projeto para quem cria sistemas e quer respeitar a lei. Página inclui LGPD, ANPD e ECA Digital em sua descrição. | Escopo jurídico alegado pelo projeto, sem verificação de atualização, interpretação ou cobertura normativa. |
| 23,28–26,12 s; E009 | Chamada para comentar “AUDITORIA” e receber link no Direct. | O link de destino não integra as imagens examinadas. Não houve comentário ou contato. |

## Identificação e proveniência

O nome `lgpd-skills` é legível no cabeçalho e no título completo. Os elementos gráficos exibem **TypeScript**, **378 estrelas**, um badge **MIT** e um badge **CI passing**. Esses são indicadores reproduzidos pelo vídeo, sem consulta ao repositório original: não confirmam linguagem predominante, popularidade atual, licença efetiva ou sucesso de testes. Não se atribuiu organização, autor ou URL GitHub por semelhança de nome.

A descrição visual menciona mapeamento de dados, bases legais, canais DPO/ATPP, ROPA, RIPD, consentimento, atendimento aos titulares, incidentes, retenção/exclusão, fornecedores e transferências internacionais. O índice visível oferece seções de instalação, uso, “As 19 skills”, artefatos em `.lgpd/`, cobertura normativa e qualidade/testes. São referências presentes na apresentação, não documentação original consultada nem evidência de execução desses recursos. As datas e referências normativas da página permanecem alegações não verificadas.

Não há URL técnica exata legível nos quadros examinados. Por isso não foi feita consulta pública por um endereço adivinhado. O perfil `@radaropensource` aparece na arte como divulgador, sem estabelecer autoria ou manutenção do software.

## Interpretação técnica e limites jurídicos

O trecho `logger.info` ilustra exposição de dados pessoais em logs. O vídeo não demonstra como a ferramenta encontra esse padrão, se acompanha fluxo de dados, se reconhece mascaramento ou se produz falsos positivos. CPF e email são dados pessoais no contexto mostrado; chamá-los automaticamente de “dados pessoais sensíveis” no sentido jurídico da LGPD seria impreciso. O cartão usa “sensíveis” de forma ampla, sem demonstrar o tratamento de categorias especiais.

Uma skill de assistente pode orientar revisão e gerar código ou documentos, mas o resultado depende de acesso ao contexto, qualidade das instruções, modelo e validação humana. Não há evidência de que esse conjunto execute varredura determinística, intercepte logs em tempo real ou seja uma funcionalidade nativa recém-lançada do Claude Code. A expressão “avisa na hora” não é acompanhada de medição ou demonstração.

Gerar uma rota de exclusão não prova atender corretamente a todos os pedidos: é preciso verificar identidade/autorização, localizar dados e sistemas relacionados, tratar retenções justificadas, filas e cópias, registrar o atendimento e validar o resultado. ROPA, RIPD e políticas exigem informações reais da operação; um texto gerado não prova conformidade. Esses são critérios propostos para avaliação, não funcionalidades confirmadas do projeto nem parecer jurídico.

## Aplicação proposta

Para avaliar o recurso em contexto de desenvolvimento, primeiro obter o endereço original e conferir autoria, arquivos de licença, versões, conteúdo das skills e dependências. Ler instruções antes de habilitá-las em um assistente; não conceder acesso a dados reais por causa do vídeo.

Em um repositório de teste com dados sintéticos, comparar exemplos com log de dado pessoal exposto, mascarado e ausente. Verificar se o diagnóstico aponta arquivo e linha, explica o risco e evita afirmar que todos os casos estão cobertos. Para geração de rotas, revisar autorização, escopo de exclusão, erros e evidência do resultado. Documentos devem ser confrontados com os processos reais e revisados pelas pessoas responsáveis por privacidade e assessoria jurídica. Esse roteiro não foi executado nesta análise.

## Limitações e veredito

Nenhum software foi instalado, integrado ou testado; nenhum repositório foi clonado e nenhuma fonte técnica externa foi consultada. A amostragem de dez quadros não cobre cada quadro do vídeo, e o ASR pode conter erros. O pacote registra `source_binding: operator_supplied_requires_review`: o vínculo entre mídia e URL é fornecido pelo operador, não estabelecido por nova coleta nesta análise. O áudio tem transcrição automática, não ausência de fala.

**Veredito:** conjunto de skills de privacidade identificável pelo nome e potencialmente útil como apoio de engenharia. As 19 skills, a compatibilidade, a licença MIT, os testes e a cobertura jurídica são declarações visuais ainda sem verificação na fonte original. Detecção de dados e implementação de exclusão não foram demonstradas em funcionamento. Relatório pronto para revisão independente; conclusão da fila e publicação cabem ao coordenador.
