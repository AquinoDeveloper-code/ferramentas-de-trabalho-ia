# Item77 — Tuff: tarefas, documentos, chat e agentes via MCP

Fonte: https://www.instagram.com/reel/Dg5eUZAhvIi/ — @radaropensource. Projeto identificado: **usetuff/tuff**, https://github.com/usetuff/tuff . O título, a proposta de tarefas/documentos/chat, a referência usetuff.com e o conteúdo do README nos quadros coincidem com esse repositório. Existem outros projetos chamados Tuff; esta análise não se refere a um lançador de comandos ou aplicativo de modelos locais com nome semelhante.

## Evidência do vídeo

A mídia real recuperada tem aproximadamente **29,25 segundos**, resolução **720×1280**, vídeo a30fps e áudio. Foi produzida transcrição local automática com Whisper Small, que detectou português. Foram inspecionados dez quadros distribuídos ao longo do vídeo a aproximadamente três segundos de intervalo, além de detalhes em5s e17s. Erros de ASR, como “Cloud” no lugar da referência provável a Claude, não foram usados para inventar nomes de integração.

**0–5s:** título de alternativa gratuita ao Linear, acompanhado da apresentação do Tuff. **5–10s:** o vídeo mostra o README e descreve tarefas, documentos e chat no próprio servidor. **10–15s:** anuncia conectar agentes como Claude/Cursor. **15–21s:** a fala explica assumir tarefas no quadro e pedir decisões por perguntas com opções. **21–25s:** argumento de organizar projetos sem assinatura por usuário. **25–29s:** chamada para comentar e receber o link; não foi acionada.

As telas são sobretudo a página do repositório e cartões de funcionalidades. Aparecem quadro de tarefas, prévias de chat, referências a agentes e sincronização de issues/PRs do GitHub. **Não é mostrado um ciclo verificável de um agente receber tarefa, alterar código, perguntar, obter resposta e entregar uma mudança testada.** As imagens apresentam a proposta; não substituem execução do sistema.

## Documentação específica conferida

README, LICENSE e package.json públicos foram lidos e preservados privadamente com hashes. O README descreve projetos com lista/quadro de tarefas, chat, documentos e outros recursos de organização. A seção de agentes menciona explicitamente **Claude Code, Codex, Cursor e outros clientes MCP**. Documenta que o agente opera com permissões concedidas e registra sua atividade; quando precisa de decisão, formula uma pergunta com opções em “Needs you”.

A distinção entre agente e usuário importa: a documentação permite um agente com identidade própria e projetos autorizados, ou um cliente que atua como o usuário após autorização. Um token/OAuth é uma capacidade de acesso real. Não houve emissão de token, conexão de agente ou teste do isolamento de projetos nesta análise.

A integração GitHub é apresentada como associação de repositório a projeto, ligação de PRs às tarefas e sincronização de issues/tarefas nos dois sentidos, por uma GitHub App própria. Isso requer configuração e acesso autorizado; não aconteceu uma sincronização com o repositório desta colaboração só por analisar o Reel.

O manifesto consultado declara Node.js22 ou superior, pnpm9 e licença AGPL-3.0-only. O README apresenta frontend React, servidor com endpoint MCP e PostgreSQL, com componentes de implantação e armazenamento de arquivos. Uma tentativa de ler `docker-compose.yml` na raiz retornou404; isso foi preservado como ausência desse caminho, não como inexistência de suporte Docker. O README aponta comandos e arquivos próprios para desenvolvimento e instalação.

## Instalação local versus custo real

A opção de teste local documentada requer Docker — Docker Desktop no Mac —, Git, OpenSSL e curl. O guia informa que cria instalação própria e link de configuração em localhost. A instalação de produção tem requisitos adicionais de domínio, HTTPS, persistência e serviços. Nenhum comando do projeto foi executado nesta rodada.

“Grátis” no título deve ser entendido com cuidado. O código pode ser auto-hospedado nos termos da licença, mas servidor, armazenamento, backups, manutenção e serviços externos continuam tendo custo. Agentes conectados podem consumir créditos ou depender de fornecedores de modelos. O serviço hospedado anunciado é separado da instalação própria e é descrito como cobrança pelo workspace, não promessa universal de acesso gratuito.

Tampouco se conclui que Docker no Mac transforma o sistema inteiro em operação offline. Se o cliente MCP usa um modelo remoto, conteúdos e instruções podem passar pelo fornecedor configurado. GitHub, email e armazenamento externo também podem introduzir conexões. Uma decisão de privacidade requer conferir a implantação concreta.

## Licença e controle dos dados

A LICENSE consultada contém **GNU Affero General Public Licensev3**, e o package.json declara **AGPL-3.0-only**. Trata-se de copyleft, com condições relevantes inclusive para versões modificadas usadas por interação de rede. Não deve ser apresentada como MIT/Apache ou como autorização irrestrita para incorporar o código a produto fechado. Antes de distribuir ou adaptar comercialmente, é necessário conferir obrigações aplicáveis à versão e ao uso pretendido.

O README anuncia separação de workspaces por row-level security do PostgreSQL. Isso é uma afirmação documental; não foi auditado o código de autorização, feita tentativa de acesso entre workspaces nem verificado um deploy. O mesmo limite vale para medições de desempenho divulgadas no README: não foram reproduzidas aqui.

Guardar tarefas, anexos e chat no próprio servidor também cria responsabilidade de backup, retenção e restauração. Não basta manter apenas o banco se arquivos ficarem em volume ou bucket separado. O guia menciona backups; esta análise não criou nem restaurou nenhum.

## Como aproveitar a ideia em uma esteira auditada

Um piloto proposto para esta colaboração poderia começar com um único projeto e tarefas sem dados sensíveis. Separar papéis de coleta, análise e revisão; conceder ao analista somente acesso ao projeto e ferramentas necessários. Definir entradas, evidências obrigatórias e critérios de conclusão antes de permitir que um agente altere o estado de uma tarefa.

O chat com opções pode servir para esclarecer um escopo ou uma decisão técnica. Entretanto, uma resposta no chat não é prova de execução. Cada entrega deveria apontar relatório próprio, evidências verificáveis, testes e commit correspondente, com revisão antes de concluir. Em análises de vídeo, isso significa obter a mídia real e cobrir o áudio/quadros pedidos, não completar a tarefa porque há um card ou uma legenda.

Se usado com GitHub e Obsidian, cada destino precisa de verificação própria. Uma issue sincronizada não comprova push de relatório; um arquivo no Git não prova cópia no cofre do Mac. Essa regra continua aplicável mesmo com um painel visual centralizando a atividade.

Essas são propostas de adoção, não funções implementadas nesta análise. O sistema atual de fila SQLite, relatórios Markdown e auditoria permanece sendo o que efetivamente foi usado nesta rodada.

## Conclusão

Foi possível analisar mídia real, fala automática e quadros e confirmar o projeto/documentação/licença. O resultado é um estudo público da proposta do Tuff e de sua relação com agentes MCP. Não confirma instalação, operação de agente, sincronização GitHub, desempenho, isolamento entre usuários ou entrega ao Obsidian/Mac.

Não foram criadas contas, configurados serviços ou enviados comentários/DMs. Mídia e transcrição integral permanecem privadas; o repositório recebe somente este relatório próprio. Fontes consultadas: [README](https://github.com/usetuff/tuff/blob/main/README.md), [LICENSE](https://github.com/usetuff/tuff/blob/main/LICENSE) e [package.json](https://github.com/usetuff/tuff/blob/main/package.json). Os retratos foram preservados com hashes; referências `main` podem mudar.
