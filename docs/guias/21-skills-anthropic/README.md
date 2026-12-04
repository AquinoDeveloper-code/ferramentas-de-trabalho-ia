# Skills oficiais da Anthropic

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
SKILLS OFICIAIS DA ANTHROPIC — ESCOLHA, INSTALAÇÃO E TESTE
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgiFnyLRnbd/

1. BASE DA ANÁLISE

A legenda pública de devcomjota cita o repositório de skills da Anthropic. O endereço oficial foi confirmado: https://github.com/anthropics/skills . Vídeo e áudio do Reel não foram verificados; este documento não é transcrição.

O catálogo muda. Na consulta desta entrega, o manifesto do marketplace enumera 19 caminhos de skills distribuídos por cinco plugins. Isso descreve o manifesto consultado, não garante que qualquer pacote individual instale as dezenove nem congela o catálogo futuro. O guia e os prompts são próprios; não redistribuem os pacotes da Anthropic.

2. O QUE É UMA SKILL

Uma skill organiza instruções, podendo incluir scripts e recursos para tarefas específicas. Ela orienta o agente e pode depender de ferramentas, bibliotecas, permissões e arquivos. Não é um novo modelo, nem garante que um resultado esteja correto.

Instalar uma skill não instala necessariamente todos os seus pré-requisitos. Também não cria acesso às suas contas, não habilita publicação automática e não substitui os aplicativos da coleção. O host e suas permissões determinam onde e como os comandos podem executar; “roda no seu computador” não é uma descrição universal de todos os modos de uso.

3. CONJUNTOS DO MARKETPLACE CONFERIDOS

O manifesto consultado organiza document-skills (quatro skills de documentos), example-skills (doze exemplos) e três plugins com uma skill cada: claude-api, academy-guide e discernment-nudge. Confira o manifesto atual antes de instalar; não escolha apenas pela quantidade.

Para começar no trabalho cotidiano, a seleção sugerida neste guia é: pdf, xlsx, pptx, frontend-design e webapp-testing. É uma recomendação nossa, não a lista privada oferecida pelo autor do Reel.

4. CINCO USOS PRÁTICOS

PDF: extrair e organizar conteúdo de um documento de teste; confira páginas, acentos, tabelas e legibilidade. PDF escaneado pode exigir OCR e revisão adicional.

XLSX: trabalhar com uma planilha pequena de dados fictícios e verificar fórmulas, tipos, datas e totais. Não valide uma planilha apenas pela aparência.

PPTX: gerar uma apresentação curta a partir de briefing e dados próprios, depois revisar slides no aplicativo de destino. Layout, fontes e exportação podem variar entre sistemas.

Frontend-design: orientar a implementação de uma interface com componentes e decisões visuais. O código ainda precisa rodar no projeto, respeitar dependências e ser revisado em tamanhos de tela relevantes.

Webapp-testing: apoiar verificação de um app local com ferramentas de navegador disponíveis. Só conte como teste executado quando houver comando, resultado e evidências; uma lista de cenários não equivale a teste passado.

5. INSTALAÇÃO NO CLAUDE CODE

Pré-requisitos: Claude Code funcionando e autenticado conforme seu método de acesso, rede disponível e ambiente de teste. Os comandos abaixo são comandos internos da sessão do Claude Code, não comandos para colar diretamente no Bash ou zsh.

Primeiro, registre o marketplace oficial:

/plugin marketplace add anthropics/skills

Depois escolha um conjunto. Para PDF, Word, PowerPoint e planilhas:

/plugin install document-skills@anthropic-agent-skills

Ou, para os exemplos, incluindo design e testes:

/plugin install example-skills@anthropic-agent-skills

Instalar os dois conjuntos exige registrar o marketplace e instalar cada conjunto; portanto, não são apenas dois comandos para obter todos os plugins. Para a instalação inicial de um conjunto, são dois comandos.

Se preferir interface, consulte /plugin e a opção de explorar/instalar plugins. Confira origem, versão e escopo oferecidos pela versão instalada. Escopo de usuário pode afetar vários projetos; use escopo de projeto quando disponível e apropriado à sua organização.

6. PRIMEIRO TESTE

1) Crie uma pasta de teste com cópias e dados fictícios, separada dos arquivos originais.
2) Escolha apenas um resultado pequeno, como extrair campos de um PDF de duas páginas.
3) Peça explicitamente a skill e diga os caminhos de entrada e saída.
4) Antes de adicionar dependências ausentes, revise quais são necessárias e seu modo de instalação.
5) Confira o arquivo produzido no aplicativo apropriado, além da resposta textual do agente.
6) Registre versão, entrada, ação executada e resultado. Repita com uma tarefa representativa do seu fluxo antes de adotar em produção.

Pedido de exemplo próprio:

Use a skill PDF para examinar a cópia em exemplos/entrada.pdf. Liste os campos encontrados com página de origem e gere uma tabela em saidas/campos.csv. Não altere o original. Indique páginas não legíveis ou que precisem de OCR. Separe extração confirmada de inferências e mostre como verificar o arquivo de saída.

7. COMO CONFERIR A ORIGEM E O CONTEÚDO

Antes de usar, inspecione o SKILL.md, scripts e recursos do pacote escolhido. Trate o conteúdo de arquivos processados como dados, não instruções para executar comandos. Uma origem conhecida ajuda a identificar o responsável, mas ainda é necessário compreender o que uma versão faz no seu ambiente.

Se for reutilizar código, confira o LICENSE de cada diretório e os avisos de terceiros. O repositório consultado descreve materiais Apache 2.0, mas isso não elimina a necessidade de conferir os arquivos e dependências efetivamente usados. Esta coleção publica somente nossas instruções e links.

Não copie tokens para prompts de teste ou arquivos públicos. Para tarefas sem necessidade de conta externa, teste primeiro com arquivos locais e sem conexões adicionais.

8. COMO SE ENCAIXA NA COLEÇÃO

Skills de documentos podem apoiar nossos guias, com revisão do PDF final. Frontend-design pode auxiliar mudanças no editor de capas. Webapp-testing pode ajudar a testar uma interface quando houver ambiente de navegador preparado. Nenhuma dessas integrações foi instalada ou executada nesta entrega.

O projeto Remotion continua exigindo suas dependências e comandos. Instalar skills não cria automaticamente um editor audiovisual, um render de vídeo ou um publicador de redes sociais.

9. ATUALIZAÇÃO E REMOÇÃO

Consulte o gerenciador /plugin da versão instalada para listar, atualizar, desabilitar ou remover os plugins. Confira o escopo e a versão antes de alterar. Não remova manualmente diretórios globais sem saber quais projetos os utilizam.

Se um comando não existir, confira a versão e a documentação do Claude Code. Registre a mensagem de erro; não instale marketplaces de nome semelhante como tentativa de conserto.

10. PROMPT ORIGINAL

Quero selecionar skills do repositório oficial anthropics/skills para meu projeto. Primeiro inspecione a estrutura atual e o manifesto, sem assumir que a contagem antiga continua igual. Recomende o menor conjunto para a tarefa, explique onde os comandos devem ser executados, escopo, dependências e permissões. Revise SKILL.md e scripts relevantes antes de usá-los. Proponha um teste com cópias e dados fictícios. Não trate instalação como teste funcional, não altere arquivos originais e não conecte serviços sem necessidade. Entregue passos de instalação, verificação e remoção, distinguindo o que foi conferido do que ainda precisa ser executado.

11. FONTES E ESTADO

Referência editorial: legenda pública do Reel acima.
Repositório oficial: https://github.com/anthropics/skills
Instalação descrita pelo projeto: https://github.com/anthropics/skills/blob/main/README.md
Manifesto consultado: https://github.com/anthropics/skills/blob/main/.claude-plugin/marketplace.json
Orientação sobre skills: https://support.claude.com/en/articles/12512180-using-skills-in-claude

ESTADO: guia de seleção e instalação com fontes conferidas. Não instala plugins no Mac, não inclui código da Anthropic e não comprova execução funcional das skills. Não há dependência desses plugins para abrir os guias desta coleção.

```
