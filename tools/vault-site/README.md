# Site de vault cifrado

Código recebido da atualização remota `4e93722` durante a integração de 11/12/2026. A presente execução preservou os arquivos, sem montar ou publicar o site, testar criptografia, configurar senha ou confirmar endereço hospedado.

- `montar.mjs`: descreve montagem com Quartz e geração de saída cifrada.
- `porta/`: interface de entrada e service worker.
- `quartz.config.ts` e `quartz.layout.ts`: configuração do site.
- `publicar.sh` e `firebase.json`: roteiro/configuração de publicação, não comprovante de deploy.
- `servir.mjs`: servidor auxiliar.

Os scripts da raiz expõem `montar-vault` e `publicar-vault`. Consulte o código e configure os recursos necessários antes de executar. Senha, sal e regras privadas ficam fora do Git conforme `.gitignore`. A existência do código não confirma segurança criptográfica, autenticação remota ou sincronização do cofre Obsidian do Mac.

A atualização remota também acrescentou composições e MP4s em [Motion Remotion](../motion-remotion/README.md). Não foram renderizados novamente nesta integração. Veja [contexto Orca](../../ORCA.md) para a distinção entre arquivo disponível e comportamento verificado.
