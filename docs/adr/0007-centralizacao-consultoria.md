# ADR-0007 — Centralização proposta no Mac sem migração presumida

- Estado: aceito para documentação e preparo de clone; instalação/migração não confirmada.
- Registrado em: 11/12/2026.

## Contexto

Uma captura mostra o pedido de pasta única como `Dir/Documents/Luca/Consultoria`, interrompido por erro de turno ativo. O usuário já informou Obsidian conectado ao repo, mas seu caminho local não foi verificado.

## Decisão

Propor `~/Documents/Luca/Consultoria` como destino do clone e oferecer preparo que não sobrescreve diretórios existentes. Usar o próprio repositório como estrutura central, com ORCA.md, contexto, ADRs, wiki, fila e ferramentas; não duplicar os documentos numa segunda árvore interna.

## Consequências

Criar clone não migra notas locais ou o cofre aberto. A mudança de local principal e eventual remoção do clone anterior dependem de conferir caminhos e alterações no Mac. SQLite e credenciais permanecem fora do Git. O contexto registra proposta e código entregue, sem alegar ação remota concluída.

## Fontes

- [Preparo no Mac](../context/CENTRALIZACAO_MAC.md)
- [Script](../../scripts/preparar-consultoria-mac.command)
- [Separação de ambientes](0004-cloud-mac-obsidian.md)
