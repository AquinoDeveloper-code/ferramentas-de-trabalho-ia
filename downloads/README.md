# Downloads

[Catálogo](../README.md)

## Pelo GitHub

- **Code → Download ZIP:** baixa o código e a documentação, sem dependências.
- **Releases:** depois de publicadas, reúnem ZIPs por ferramenta e a coleção pública completa.
- **Actions → Pacotes → Run workflow:** produz os ZIPs como artefatos para download por usuários com acesso ao workflow.

## Gerar localmente

Na raiz, com Python 3:

```bash
python3 scripts/package.py
```

São criados `editor-de-capas.zip`, `motion-remotion.zip`, `npc-memory-lab.zip`, `url-research-lab.zip`, `story-loop-original.zip`, `ui-polish-lab.zip`, `three-tornado-lab.zip`, `processing-queue.zip`, `guias-e-prompts.zip` e `colecao-publica-completa.zip`, com caminhos preservados e sem arquivos pessoais. `manifest.json` contém tamanho e SHA-256.

Os ZIPs são ignorados pelo Git. O workflow de pacotes os envia como artefatos, e o comando de Release pode anexá-los. Não execute um pacote direto de dentro do ZIP: extraia antes.
