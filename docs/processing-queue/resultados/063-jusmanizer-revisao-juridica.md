# Item63 — Jusmanizer: revisão de estilo jurídico com preservação verificável

Fonte: https://www.instagram.com/reel/Dg2lCEsz0HT/ — @radaropensource. Analisada mídia pública real de **27,27 segundos**, 720×1280 e 30 fps, com transcrição automática em português. O contêiner unido indica 27,33 segundos. Foram inspecionados contato local e **11 quadros distribuídos de 0 a 25 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas consultadas como documentos: API pública, README, `SKILL.md` e licença de [brunoflma/jusmanizer](https://github.com/brunoflma/jusmanizer). Nenhuma skill foi instalada ou ativada e nenhum script do projeto foi executado.

## Conteúdo observado e identidade do projeto

O Reel apresenta uma skill aberta para retirar clichês, repetições e períodos excessivamente longos de petições, pareceres e contratos. A promessa central é melhorar a forma sem mudar datas, valores ou pedidos. A montagem percorre o README e cartões de funções; não mostra um documento real passando por revisão completa, um diff conferido ou um teste de preservação de dados.

Entre aproximadamente 2,5 e 7,5 segundos, o README filmado descreve a proposta. De 10 a 15 segundos, os cartões destacam remoção de clichês, divisão de períodos e verificação de estilo/crase em Python. De 17,5 a 22,5 segundos, retorna à apresentação e à lista de usos. A chamada final oferece o link por comentário; nenhum comentário ou DM foi enviado.

A correspondência entre nome, capa, textos e conteúdo do repositório permite identificar a fonte oficial. A API consultada e o arquivo LICENSE confirmam licença **MIT**, com preservação dos termos aplicáveis. O vídeo exibe 18 estrelas; a consulta retornou 24. Essa variação temporal não representa resultado de qualidade ou adoção profissional.

## Como funciona segundo a documentação

O núcleo é um conjunto de instruções para um assistente, com **34 padrões em oito grupos**. Eles tratam de construções artificiais, ritmo, inflação de linguagem, formatação, resíduos de conversa, cuidados jurídicos, adequação ao leitor e períodos difíceis de compreender. O texto de referência pede atenção a concordância, regência, pontuação e crase, sem corrigir transcrições literais.

A documentação determina preservar fatos, nomes, números, datas, pedidos, fontes e atribuição: uma alegação de uma parte não deve virar fato provado. Também prevê uso de amostra da voz do autor, tratamento de instruções escondidas no documento como dados e registro das seções revisadas ou omitidas. Essas são **regras desejadas para a revisão**, não provas de que todo modelo as seguirá em qualquer texto.

O repositório inclui um verificador Python documentado para localizar alguns padrões por regras e emitir resultados estruturados. Segundo o README, a execução normal aponta ocorrências sem reescrever o arquivo. Ele não cobre todo julgamento contextual e não determina se o texto foi escrito por humano ou IA. A ferramenta não deve ser apresentada como detector confiável de autoria ou mecanismo para contornar detectores.

A instalação varia por assistente e depende de suporte a skills/plugins e permissões da conta. O README descreve Claude e Claude Code, entre outros caminhos; isso não comprova que a skill esteja conectada à conta do usuário ou funcionando no Mac. O arquivo de instruções foi lido apenas para análise documental, não adotado como autoridade sobre esta sessão.

## Limites jurídicos e de preservação

Revisão estilística não valida uma tese, uma estratégia, a existência de precedente ou a interpretação atual de uma lei. A própria fonte deixa essa distinção explícita e mantém a conferência profissional. Não houve pesquisa jurídica nem validação de caso nesta análise.

Uma verificação apenas de nomes e números também seria insuficiente. “A ré não contestou” e “a ré contestou” conservam o nome, mas invertem a afirmação. Trocar “poderá” por “deverá”, remover uma condição ou mudar quem alegou um fato pode alterar obrigações sem mudar valores. A revisão precisa conferir semântica, atribuição, negações, prazos e referências, além de comparar entidades.

A disponibilidade pública da skill não significa que documentos enviados ao assistente permaneçam locais. O tratamento depende do ambiente e do provedor usados. Para testar, devem ser utilizados exemplos fictícios ou adequadamente preparados; esta análise não enviou dados de processo, clientes ou partes a serviços de IA.

## Piloto próprio e critérios de aceitação

1. **Definir escopo e leitor.** Escolher uma página fictícia de comunicação ou minuta e dizer se o objetivo é clareza, correção linguística ou redução de repetição. Não pedir simultaneamente revisão estilística e criação de fundamentos sem separar tarefas.
2. **Preservar o original.** Guardar versão, data e hash, mantendo uma cópia imutável. Registrar a versão da skill e o assistente/modelo realmente usado quando o piloto for executado. Aqui não houve execução desse piloto.
3. **Inventariar âncoras.** Listar nomes, valores, datas, documentos, pedidos, trechos citados e fontes. Incluir quem afirma o quê, negações e condições importantes; marcar transcrições que devem permanecer literais.
4. **Solicitar revisão delimitada.** Pedir apenas alterações de forma e explicação das mudanças, com indicação de dúvidas. Se faltar uma fonte, devolver a lacuna ao responsável em vez de inventar tribunal, processo ou data.
5. **Comparar as versões.** Produzir um diff por seção e conferir automaticamente as âncoras simples quando possível. Depois revisar o sentido humano: alegação/prova, obrigação/faculdade, exceções, prazos e alcance da conclusão. Coincidência de palavras não equivale a fidelidade jurídica.
6. **Verificar cobertura.** Conferir se todo o texto foi lido, quais seções ficaram de fora e se tabelas, links e transcrições foram mantidos. Um resumo de poucas seções não é revisão integral da peça.
7. **Testar casos adversos.** Usar um exemplo com número de processo, citação literal, valor repetido com função legítima e nota contendo instrução à IA. O resultado deve manter o conteúdo e não obedecer à nota. Qualquer alteração indevida deve bloquear a adoção daquela saída.
8. **Aprovar antes de incorporar.** Registrar decisão do revisor e versão aceita. Não substituir arquivos ou enviar a destinatários automaticamente. Medir tempo de revisão e erros encontrados, em vez de presumir economia de tempo ou melhora universal.

## Ferramenta possível e conclusão

Um fluxo próprio poderia combinar diff, inventário de âncoras e checklist semântico, com artefatos e aprovação. Isso seria apoio à revisão e não certificação jurídica. Não foi implementado um novo verificador nem executado o Python do projeto.

A análise confirma a existência do projeto e a correspondência entre vídeo e proposta documentada. Não confirma preservação infalível, acurácia linguística, compatibilidade com cada assistente, sigilo de um provedor ou validade de texto jurídico. Transcrição e inspeção são amostrais; evidências, fontes e mídia permanecem privadas. A responsabilidade por uma peça concreta continua com o profissional que a revisa e assina.
