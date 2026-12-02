# Edição pública e publicação

[Wiki inicial](../../README.md)

## Conteúdo incluído

- Implementações originais dos três projetos.
- Vídeo e storyboard próprios da marca fictícia PULSO.
- Guias, PDFs, prompts e especificações originais.
- Testes e scripts para gerar pacotes e preparar publicação.

## Conteúdo preservado fora do repositório público

- Retratos pessoais, selfies e capas com rosto.
- Reels baixados, áudios, frames e transcrições integrais de terceiros.
- Repositório decompilado do enRAGE usado no estudo.
- Tokens, sessões, modelos de transcrição e ambientes virtuais.
- Dependências `node_modules`, caches e ZIPs históricos redundantes.

Os arquivos originais continuam no workspace privado da tarefa. Esta edição pública não é uma exportação completa da conversa. Para o primeiro tutorial de organização, há instruções próprias em [Início](Inicio.md), sem redistribuição do audiovisual de origem.

## Publicar pelo GitHub CLI

O repositório foi preparado para `AquinoDeveloper-code/ferramentas-de-trabalho-ia`, com visibilidade pública. A autenticação é requisito e não está embutida.

1. Revogue qualquer token exposto em conversa.
2. Use a conexão GitHub autorizada do ambiente ou `gh auth login` no seu computador.
3. Revise o conteúdo publicável e execute `bash scripts/publish.sh` na raiz.

O script confere o usuário autenticado, cria o repositório público se ainda não existir e faz push da branch `main`. Se o destino já existir, ele interrompe para evitar misturar históricos sem revisão.

Para disponibilizar pacotes em uma Release, depois do push:

```bash
python3 scripts/package.py
gh release create v0.1.0 downloads/*.zip --title 'v0.1.0 — Ferramentas locais e biblioteca' --notes-file RELEASE_NOTES.md
```

A publicação remota só pode ser considerada concluída depois de obter a URL e verificar o commit no GitHub.
