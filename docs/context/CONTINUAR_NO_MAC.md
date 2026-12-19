# Continuidade deste trabalho no Mac / Codex CLI

Referência: 15/12/2026. Este é um resumo operacional sanitizado, não exportação integral do chat nem importação de uma sessão nativa do Codex. Para obter a conversa bruta, use a opção de exportação disponível no produto de origem e mantenha o arquivo privado; este repositório público não é o destino da conversa integral.

## Atualização do Mac em 15/12/2026

O ambiente local já foi usado para comparar cinco vídeos. Depois de uma interrupção do sistema, o perfil padrão passou a usar Gemma 3 4B e Whisper Small. Foi possível extrair evidências dos cinco vídeos sem usar o Ollama. A comparação dos relatórios completos com o novo perfil continua pendente. Preserve o trabalho de outros processos e a pausa da fila. Em caso de disputa pelo Ollama, consulte o [modo de extração local](../../tools/ollama-video-lab/README.md) e a [ADR-0013](../adr/0013-fila-local-ollama.md). Não inicie um segundo servidor para contornar o limite.

## Pedido de instalação original

Instalar e executar localmente no Mac o processo de análise dos pendentes com Ollama, mantendo evidências, revisão antes de concluir, auditoria Markdown e entregas separadas GitHub/Obsidian. O usuário autorizou acesso SSH, mas não forneceu host/usuário/porta e não foi localizada configuração SSH disponível no Cloud. Nunca inventar conexão ou afirmar instalação sem recibo.

## Leia primeiro

- [ORCA.md](../../ORCA.md)
- [AGENTS.md](../../AGENTS.md)
- [Estado atual](ESTADO_ATUAL.md)
- [Ollama Video Lab](../../tools/ollama-video-lab/README.md)
- [Decisão de integração](../adr/0013-fila-local-ollama.md)

Último snapshot público: **123 itens: 92 concluídos e 30 pendentes; 1 ativos, 0 bloqueados e 0 em retentativa**. A automação antiga permanece pausada. O novo pedido autoriza preparar/rodar esta fila local, não reativar agenda permanente. O banco privado Cloud não é o banco Mac; importar com preservação de IDs e nunca fundir SQLite por cópia cega. Os itens74em diante estão em rodada manual finita de vídeos; consulte a fila atual para estados. Não reabra concluídos. O post93 ainda requer coletor de imagens: o trabalhador atual não substitui carrossel por vídeo.

## Passagem para o Terminal

No clone existente do repo no Mac, preserve alterações locais e execute `git pull --ff-only`. Se falhar, revise a divergência sem reset/force. Na raiz do clone, execute:

```sh
codex "Leia AGENTS.md, ORCA.md e docs/context/CONTINUAR_NO_MAC.md. Continue a instalação e validação local do Ollama Video Lab. Verifique chip, RAM, Ollama, modelos e o diretório real do Obsidian. Não reative agendas e não marque análises como concluídas sem revisar evidências."
```

Esse comando inicia uma nova sessão com contexto em arquivos. Não transfere automaticamente o histórico nativo desta conversa. Se o Orca já usa outra sessão/CLI, peça para ele ler estes mesmos arquivos, sem presumir comandos específicos do Orca.

## Executar no próprio Mac

Abra `tools/ollama-video-lab/Instalar-Mac.command`, depois `Rodar-Pendentes.command`. O instalador requer Homebrew e baixa dependências/modelos; o launcher executa uma rodada finita. Se houver limitação de memória, ajuste modelos no arquivo privado `~/Library/Application Support/Orca/video-queue/models.json` após verificar quais estão instalados e suas capacidades. Não publique esse diretório.

Leia os relatórios privados gerados. Para conclusão, sanitização, entrega ao diretório do cofre e push verificado, siga o README da ferramenta. Registre chip/RAM, versões/digests, uma análise real e recibos de cada destino. Testes sintéticos no Cloud não substituem essa validação no Mac.

Destino solicitado: `~/Documents/Lucas/Consultoria/auditoria`, a confirmar como diretório do cofre real. O Hub Pagguro é outro destino; esta ferramenta não envia dados a ele. Sem recibo próprio, mantenha pendente.

Retomada77resolvida: relatório Tuff reutilizado após conferência e concluído com lease válida. Usuário autorizou fechar a lista atual até123; consulte snapshot para progresso. Não reativa agendamento.

Para reduzir contexto, leia [CUSTO_E_CONTEXTO](../processing-queue/CUSTO_E_CONTEXTO.md) e o contrato curto do analista. Pacotes ficam privados; não enviar conversa inteira ou HTML ao modelo por padrão. Não há economia faturada medida nem Ollama/Mac confirmado.
