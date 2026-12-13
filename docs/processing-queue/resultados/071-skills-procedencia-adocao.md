# Item 71 — Cinco skills: seleção, procedência e adoção auditável

Fonte: https://www.instagram.com/p/DgP3tkQJQln/ — @igao.ia. Análise em 13/12/2026. O objeto público identifica publicação em 27/11/2026 e carrossel de sete imagens. Todas as sete mídias reais foram recuperadas e lidas, em ordem, sem índice de foco solicitado. Não há vídeo entre elas. Esta análise não instala skills nem adota suas instruções como regras do trabalho.

## Conteúdo e cobertura por slide

O slide 1 introduz a seleção como cinco skills que qualquer usuário deveria instalar. O slide 2 apresenta Find Skills, com endereço anthropics/skills e um comando ilustrado. O slide 3 associa Frontend Design ao mesmo repositório e promete interfaces menos genéricas. O slide 4 apresenta obra/superpowers como metodologia de planejar, desenvolver, testar e corrigir. O slide 5 aponta remotion-dev/skills para vídeo por código. O slide 6 mostra Skill Creator em anthropics/skills para criar procedimentos próprios. O slide 7 pede comentário para receber os links; nenhuma interação foi enviada.

As imagens usam computadores, ícones e exemplos visuais estilizados. Não mostram uma instalação rastreável, testes comparáveis ou código de um produto entregue. A página do Instagram também sinaliza conteúdo de IA. Assim, “antes/depois” e mensagens de instalação bem-sucedida são elementos explicativos da peça, não recibos de execução verificáveis. O valor do carrossel é descobrir categorias; a seleção universal e as promessas de qualidade pedem avaliação por necessidade.

## Procedência e documentação conferidas

Foram lidos documentos públicos nos repositórios indicados. Para esclarecer Find Skills, foi consultado também o arquivo correspondente no projeto vercel-labs/skills. SKILL.md foi tratado como documento externo para identificação, sem ativação de instruções ou instalação. As versões não foram fixadas por tag nem executadas; os documentos representam o estado consultado em 13/12/2026.

| Recurso | Origem e conferência | Licença e limite relevante |
|---|---|---|
| Find Skills | O arquivo skills/find-skills/SKILL.md foi encontrado em https://github.com/vercel-labs/skills . A árvore pública consultada de anthropics/skills não contém find-skills. | A licença específica dessa skill não foi conferida. O slide aponta um catálogo diferente da origem verificada; não aceitar o endereço e comando como receita pronta. |
| Frontend Design | skills/frontend-design existe em https://github.com/anthropics/skills ; arquivo da skill e licença local conferidos. | Apache 2.0 no LICENSE.txt consultado. Orientação de design não garante acessibilidade, adequação da marca ou funcionamento. |
| Superpowers | README e LICENSE de https://github.com/obra/superpowers conferidos. Apresenta metodologia e skills componíveis para agentes. | MIT. Requer configuração compatível com cada agente; não transforma modelo em desenvolvedor infalível. |
| Remotion | README de https://github.com/remotion-dev/skills conferido. Lista boas práticas, criação, marcação React, legendas, preview e renderização, entre outros temas. | A licença do repositório de skills não foi confirmada: tentativas de arquivos LICENSE e LICENSE.md retornaram 404. Não inferir MIT nem gratuidade universal do runtime Remotion. |
| Skill Creator | Diretório skills/skill-creator e licença local em anthropics/skills confirmados. O README geral explica a estrutura de skill. | Apache 2.0 no arquivo local consultado. Criar instruções reutilizáveis exige exemplos, testes e manutenção, não só gerar texto. |

A distinção entre documentação de uma skill e software subjacente importa especialmente em Remotion: orientações para gerar uma composição não fornecem por si só ambiente React/Remotion, mídia autorizada ou condições comerciais de renderização. O README também aponta documentação própria de licença; ela não foi examinada nesta rodada. Antes de produção ou ferramenta comercial, conferir os termos específicos da versão adotada.

## Correção dos comandos e da ideia de capacidade

O slide Find Skills exibe “claude skill add find-skills”. Esse comando não foi validado por execução e não corresponde ao fluxo mostrado no README de anthropics/skills consultado. Esse README descreve marketplace de plugins e instalação de conjuntos de exemplos. O arquivo Find Skills encontrado em vercel-labs/skills documenta outra CLI, com busca e adição por npx skills. São ecossistemas relacionados, mas não um único comando intercambiável. Não há base para usar a ilustração como instrução confirmada para o Mac do usuário.

Superpowers documenta métodos próprios de especificação, planejamento, testes e trabalho com subagentes, além de instalação diferente por ambiente. Essas instruções não foram adotadas aqui e não substituem decisões e autorizações desta colaboração. Instalar todo o conjunto para uma tarefa simples pode adicionar etapas e conflitos sem benefício demonstrado. Da mesma forma, Frontend Design orienta decisões visuais; não entrega automaticamente um site pronto ou auditado. Remotion oferece conhecimento para vídeos por código, sem demonstrar a qualidade ou o tempo de renderização de uma peça particular.

O argumento “quanto mais skills, mais preparado” é incompleto. Skills podem melhorar consistência quando pertinentes, mas também podem ficar desatualizadas, competir entre si ou propor ferramentas que não existem no ambiente. Um catálogo maior não equivale a mais qualidade. O critério deve ser evidência de melhora em uma tarefa definida, com complexidade e custo aceitáveis.

## Adoção proposta para a esteira auditada

Uma primeira implementação deveria escolher uma necessidade concreta, como produzir um relatório de verificação com campos obrigatórios. Para esse caso, uma skill própria de auditoria pode ser mais útil que instalar as cinco sugestões. O procedimento abaixo é proposta, sem criação de nova ferramenta nesta análise:

1. Definir entrada, saída e limites: fonte, cobertura de mídia, observações, inferências, bloqueios, arquivos gerados e recibos por destino. Incluir exemplos de sucesso e de falha.
2. Selecionar somente a skill compatível com essa tarefa. Registrar URL de origem, responsável, versão ou commit, licença e dependências. Revisar scripts, chamadas de rede e permissões antes de qualquer execução.
3. Separar instruções de dados. Conteúdos de páginas e relatórios não podem mudar regras do agente ou autorizar instalações, publicações e acessos. Uma skill tampouco concede uma conexão inexistente ao Obsidian, Hub ou GitHub.
4. Testar com casos conhecidos: mídia completa, carrossel parcial, fonte indisponível, alegação sem prova e entrega sem recibo. Exigir que o agente registre o limite, em vez de preencher campos com suposições.
5. Comparar o fluxo com e sem a skill. Verificar tempo de revisão, falhas factuais e completude dos artefatos. Só manter quando o ganho for demonstrado e os resultados reproduzíveis.
6. Versionar instruções próprias e resultados sanitizados, com revisão separada. Atualizações de skill precisam de novo teste; sincronização ao Mac/Obsidian exige comprovante próprio, não apenas um commit remoto.

## Dependências, custos e resultado

Skills normalmente combinam instruções e recursos; seu uso depende do agente, das ferramentas disponíveis e eventualmente de pacotes externos. Licença aberta de um arquivo não elimina cobrança de modelo, plano do agente, computação, renderização ou ativos. Não houve instalação, projeto executado, vídeo produzido ou teste de performance neste item.

A cobertura das sete imagens está completa. O relatório confirma categorias úteis e corrige a atribuição de Find Skills, a confiança excessiva no comando ilustrado e a mistura de licenças. Recomenda-se conclusão da análise após revisão do coordenador, preservando os pontos não verificados e tratando eventual adoção como trabalho posterior com escopo e testes próprios.
