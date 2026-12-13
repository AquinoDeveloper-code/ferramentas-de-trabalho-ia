# Verification Store

[Esteira de agentes](../../docs/agents/README.md) · [Contexto Orca](../../ORCA.md)

Ferramenta de terminal para coletar evidências públicas, indexar verificações existentes, registrar afirmações e revisões e exportar relatório próprio com proveniência. Python 3.10+, Mac/Linux; SQLite e núcleo sem pacotes extras. Está utilizável neste Cloud, sem instalação no Mac confirmada.

## Dados armazenados

Cada execução tem ID, URL sem tracking, índices de carrossel, data UTC, pasta privada, manifesto SHA-256 e estado. Eventos têm sequência, hash do evento anterior e hash do conteúdo. Afirmações são rotuladas como observado, alegação da fonte, documentado, proposto ou executado e ligadas a arquivos do manifesto. Revisão é uma ação separada com justificativa, decisão e hash do relatório.

A cadeia permite detectar inconsistências, mas não é assinatura externa nem proteção contra um administrador que reescreva todo o banco. Metadados e arquivos coletados não comprovam verdade, inspeção visual ou eficácia. Nenhum estado de revisão é concedido pelo coletor automaticamente.

## Usar neste computador

Na raiz do repositório:

```bash
python3 tools/verification-store/verify.py --store /workspace/.state/ferramentas-ia/verifications list
python3 tools/verification-store/verify.py --store /workspace/.state/ferramentas-ia/verifications audit
```

No Mac, escolha uma pasta privada fora do clone para `--store`; o padrão é `~/.local/share/ferramentas-ia/verifications`. O banco `verifications.sqlite3` é separado do SQLite da fila e não altera jobs.

## Coletar

```bash
python3 tools/verification-store/verify.py collect 'https://www.instagram.com/reel/CODIGO/' --download --transcribe --language pt --research
```

Substitua pela URL real. O comando tenta extrair contexto do embed e usa [URL Research Lab](../url-research-lab/README.md) para página, download opcional, frames, áudio e transcrição. As dependências opcionais FFmpeg, yt-dlp e Faster Whisper seguem seu manual. Referências adicionais usam `--reference URL`; mídia disponível localmente usa `--media /caminho/video.mp4`.

`collect` não usa conta/cookies, não envia DMs, não executa código do autor e não envia conteúdo a APIs de IA. A coleta não tem fallback Chromium automatizado nesta versão; se o embed ou yt-dlp falhar, registra parcial. A recuperação com navegador usada pelo analista nesta colaboração continua sendo uma etapa independente. Carrosséis registram ordem dos IDs e foco solicitado; o download e a inspeção dos slides não são automaticamente certificados. Para essas evidências, importe a pasta já produzida pelo analista.

Uma coleta só de páginas pode terminar `awaiting_review` sem mídia: esse estado significa apenas aguardar revisão, nunca vídeo analisado. Falhas ficam no registro e em `collector.log`; processos interrompidos podem ficar `collecting`, devendo ser preservados e repetidos como uma nova execução. Coleta por vez no processo; não há daemon instalado.

## Importar, conferir e revisar

```bash
python3 tools/verification-store/verify.py import-run 'https://www.instagram.com/p/CODIGO/?img_index=4' --folder /pasta/privada/da/analise
python3 tools/verification-store/verify.py show ID --check-files
python3 tools/verification-store/verify.py claim ID --kind source_claim --text 'A fonte declara determinado resultado; não auditado.' --evidence RELATORIO.md
python3 tools/verification-store/verify.py review ID --decision approved --note 'Escopo audiovisual e limites conferidos; sem teste funcional.' --report /pasta/privada/da/analise/RELATORIO.md
```

Substitua `ID`, `CODIGO` e caminhos. A importação referencia os arquivos originais sem copiá-los; remover/mover/alterar a pasta quebra a conferência. Guarde-a num local persistente. Relatório precisa estar no manifesto e ter pelo menos 100 bytes; isso verifica existência, não qualidade. A decisão pode ser `approved`, `partial` ou `rejected`. Nova afirmação invalida aprovação anterior até nova revisão. Coletor, modelo ou arquivo com nome RELATORIO não devem se passar por revisor humano.

## Exportar para publicação

```bash
python3 tools/verification-store/verify.py export ID --out /pasta/nova/publicavel
```

Exige revisão aprovada atual, manifesto íntegro e cadeia consistente. Exporta somente `RELATORIO.md` e `verification.json`, sem mídia, banco, URLs CDN ou caminhos de evidências. O relatório passa por detecção básica de credenciais e caminhos privados; isso não substitui revisão de conteúdo/direitos. `verification.json` inclui URL, foco, data de revisão, hash do relatório e âncora do evento, sem notas privadas.

O comando **não faz commit/push nem sincroniza Obsidian**. O publicador da esteira confere exportação, testes, diff e credenciais fora dos arquivos antes de publicar no repositório autorizado. GitHub é a fonte compartilhada; o clone Obsidian precisa sincronizar e confirmar o commit no Mac. Esses passos não estão implementados como serviço autônomo nesta ferramenta.

## Validar

```bash
python3 -m unittest discover -s tools/verification-store -p 'test_*.py'
```

Testes cobrem foco, ausência de aprovação automática, evidência alterada, quebra da cadeia, invalidação de revisão e exportação sanitizada. Coleta HTTP real testada no Cloud em 11/12/2026, sem mídia nesse teste. Transcrição e inspeção dos vídeos da colaboração foram operações separadas, indexadas depois; o teste não prova download em qualquer URL ou funcionamento no Mac.
