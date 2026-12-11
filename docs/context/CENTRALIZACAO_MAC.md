# Pasta única de consultoria no Mac

**Atualização posterior:** a diretiva confirmada agora é `~/Documents/Lucas/Consultoria/auditoria`, que substitui o exemplo antigo com Luca. Consulte a [política e sincronizador de auditoria](../../auditoria/README.md). O histórico abaixo preserva a origem da proposta anterior.

[Orca](../../ORCA.md) · [Obsidian](../wiki/Obsidian.md) · [ADR-0007](../adr/0007-centralizacao-consultoria.md)

Pedido recuperado da captura: centralizar informações em uma pasta como `Dir/Documents/Luca/Consultoria`. O prefixo `Dir` não identifica um caminho absoluto verificado. A proposta operacional é **`~/Documents/Luca/Consultoria`**, relativa ao usuário do Mac; ajuste se a pasta desejada for outra. A localização real e a existência dessa pasta não foram observadas.

## Preparar um clone

No Terminal do Mac, dentro do clone atual do repositório, execute:

```bash
bash scripts/preparar-consultoria-mac.command
```

Opcionalmente passe um caminho absoluto como argumento. O script cria o destino somente se ele não existir. Se encontrar o mesmo clone, informa e não faz alterações; se encontrar outra pasta, interrompe sem sobrescrever. Não move notas, não altera o cofre aberto, não instala jobs, não faz commit/push e não transfere o SQLite.

Se seu Obsidian já usa um clone funcional em outro lugar, mudar sua localização exige conferir o caminho e os arquivos locais primeiro. Não execute o preparo como migração de um cofre existente: ele cria um novo clone do GitHub e não contém notas locais não publicadas. Escolha um único clone como local principal após essa conferência para evitar versões divergentes.

## Estrutura dentro do clone

- `ORCA.md`: entrada de continuidade.
- `docs/context/`: estado, contexto, JSON, decisões e linha do tempo.
- `docs/adr/`: registros de decisões.
- `docs/wiki/`: navegação de estudos, compatível com Markdown do Obsidian.
- `docs/processing-queue/`: snapshot sanitizado, tabela e relatórios próprios.
- `tools/`, `examples/`, `scripts/`: código, exemplos e utilitários.

Abra a pasta do clone como cofre no Obsidian somente quando decidir usá-la como local principal. Não acrescente fotos pessoais, credenciais ou banco privado à pasta versionada. O worker Mac mantém seu banco separado em `~/Library/Application Support/FerramentasIA/`.

## Recuperação das mensagens

As capturas também mostraram dois links que não haviam sido recebidos como mensagens processáveis: `DgyOVl9RqRC` e `DduaSWyBNiY`. Ambos foram confirmados por embed público e registrados como itens 39 e 40, sem análise. `DgzkkvcpUbS` e `DgEK3zuiaOj` já eram os itens 37 e 38; não foram duplicados.

O erro `turn already active for thread` é do serviço/plataforma e indica conflito com um turno ativo. O registro durável preserva pedidos recebidos e permite recuperar URLs legíveis das capturas, mas não corrige esse erro no servidor. Esta atualização não reativa o processador periódico.
