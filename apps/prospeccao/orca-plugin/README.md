# Prospecção local · painel do Orca

O painel "Prospecção" mostra no Orca o app de `apps/prospeccao`: o estado dos agentes, o formulário de novo lead, o andamento de cada etapa e as mensagens prontas para copiar. Também mostra a lista de possíveis clientes vinda da triagem.

- O worker (`src/worker.ts`) fala com o app em `http://127.0.0.1:4330`. O endereço pode ser trocado em Settings, no ajuste "Endereço do app de prospecção".
- Nada é guardado no plugin: os leads ficam só na memória do app.
- Para instalar, rode `orca plugin install apps/prospeccao/orca-plugin`. O Orca pede aprovação, porque o worker roda código Node com o acesso da sua conta.
- Para conferir, rode `orca plugin check apps/prospeccao/orca-plugin --json`.
