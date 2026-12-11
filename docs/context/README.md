# Contexto para Orca e outros agentes

[Entrada](../../ORCA.md) · [Estado atual](ESTADO_ATUAL.md) · [Narrativa](CONTEXTO.md) · [ADRs](../adr/README.md)

- `orca.json`: inventário e estado derivados das fontes versionadas.
- `orca.schema.json`: contrato estrutural JSON Schema 2020-12.
- `decisoes.json`: índice legível por máquina dos ADRs retrospectivos.
- `linha-do-tempo.json`: acontecimentos com fonte, sem datas exatas inventadas para histórico remoto.

Para atualizar o contexto após mudar a fila ou o catálogo:

```bash
python3 scripts/orca_context.py
python3 scripts/orca_context.py --check
```

Os comandos partem da raiz do repositório e não acessam o SQLite privado. Edite também `ESTADO_ATUAL.md` e os registros pertinentes quando o significado mudar; a geração não transforma fatos desconhecidos em confirmados. O `--check` valida referências, consistência com fontes e atualização do arquivo gerado. A validação estrutural do JSON Schema pode ser feita com um validador compatível, além dessa conferência semântica.

O contexto é um snapshot público consolidado, não memória integral da conversa nem mecanismo de sincronização. A entrega não prova que o Orca já leu os arquivos ou que o Mac está atualizado.

[Pasta única de consultoria no Mac](CENTRALIZACAO_MAC.md) — pedido recuperado das capturas, preparo de clone e limites de migração.
