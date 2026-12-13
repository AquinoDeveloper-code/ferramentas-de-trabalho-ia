# Auditoria da colaboração

[Orca](https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia/blob/main/ORCA.md) · [Diário](manifest.json) · [Política](POLITICA.md) · [Hub e destinos](DESTINOS.md)

Esta pasta guarda sínteses Markdown sanitizadas de pedidos recebidos, decisões, mudanças, validações e pendências. Não é gravação integral da conversa nem intercepta mensagens que a plataforma não entregou. Conteúdo pessoal, credenciais, mídia e evidências brutas permanecem fora do Git público.

Destino solicitado no Mac: `~/Documents/Lucas/Consultoria/auditoria`. O usuário forneceu o caminho absoluto; a configuração exata fica no ambiente privado, e a forma portável evita gravar o nome da conta macOS no catálogo público.

Quando o clone fica em outra pasta, a cópia gerada usa `auditoria/repo-ferramentas-ia/` dentro do destino para não misturar notas manuais. Se a fonte já for a pasta de auditoria solicitada, o script apenas verifica os arquivos no lugar e emite o recibo. No Terminal do Mac, no clone atualizado:

```bash
python3 scripts/sync_auditoria_mac.py
```

O comando preserva versões divergentes em `.historico`, verifica hashes e grava um recibo privado local. Não apaga notas, não faz pull/push, não muda o cofre aberto e não envia dados ao Hub. A sincronização ainda não foi executada no Mac por esta sessão Cloud.

Para registrar uma decisão nesta colaboração, use `python3 scripts/audit_journal.py record --title ... --summary ... --decision ... --artifact caminho/real`. Confira com `python3 scripts/audit_journal.py check`. Os agentes devem registrar também escopo não executado e falhas, sem declarar entrega sem recibo.

## Atualização local recorrente

Opcional, no Terminal do Mac dentro do clone atualizado:

```bash
python3 scripts/sync_auditoria_mac.py --install-job
```

Cria um LaunchAgent separado, que observa a pasta de auditoria e também verifica a cada300segundos. Não reativa a fila de análises e não busca GitHub por conta própria: o clone precisa receber os commits pelo sincronizador Git já configurado. Logs e recibos ficam em `~/Library/Application Support/FerramentasIA/`. Nenhum job desse tipo foi instalado no Mac por esta sessão Cloud. Para remover sem apagar arquivos: `python3 scripts/sync_auditoria_mac.py --remove-job`.
