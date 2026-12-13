# Item 51 — Cap: gravação de tela, edição local e compartilhamento

Fonte: https://www.instagram.com/reel/Dg0-57TPSuA/ — @radaropensource. Analisado vídeo público de26,60segundos, áudio/transcrição automática em português, contato local e8frames distribuídos pelo VideoUnderstanding. Fontes técnicas: API pública e README`main` de [CapSoftware/Cap](https://github.com/CapSoftware/Cap). Evidências privadas: mídia720×1280, HTML/observações do navegador, transcrição, frames, `repository-check.json` e `README-fonte.md`. Nenhum aplicativo foi instalado ou executado.

## O que faz e como funciona

O Reel apresenta Cap como alternativa aoLoom para gravar tela, webcam e microfone, editar no computador e compartilhar por link. Cita aplicativos paraMac,Windows eLinux e importação de vídeos existentes doLoom. As telas percorrem o README e destacam funções; não demonstram uma gravação completa, upload ou edição real em andamento.

O README confirma dois fluxos que devem ser distinguidos:

- **InstantMode:** envia a gravação enquanto ela ocorre e fornece um link quando termina. Portanto, o compartilhamento imediato depende de serviços e conectividade configurados.
- **StudioMode:** grava localmente, abre o editor e permite ajustar fundo, zoom, cortes, legendas e exportação. É o fluxo indicado pela documentação para uma apresentação mais elaborada.

A plataforma documenta armazenamento local, CapCloud, bucketS3compatível e hospedagem própria. O aplicativo desktop captura e edita; a plataformaWeb,API,banco,servidor de mídia e armazenamento sustentam a experiência hospedada. Para self-hosting, o README apontaDockerCompose e conexão do desktop pela opção `Settings > Cap Server URL`. Isso não significa que rodar um servidor grave automaticamente a tela de outro computador.

Há comentários, transcrições, análises, equipes e importaçãoLoom na documentação. Os cartões do Reel também anunciam resumos/capítulos comIA; recursos, processamento e custos dependem da configuração e não foram testados. A documentação de self-hosting inclui configuração de provedores deIA, entre outros serviços.

## Licenciamento

A API identifica uma licença composta como“Other”. O README esclarece que as famílias de crates`cap-camera*` e`scap-*` usamMIT; componentes terceiros preservam suas próprias licenças; o restante éAGPLv3. Não é correto resumir todo o projeto comoMIT. Código aberto também não elimina despesas de armazenamento, servidor ou serviços opcionais.

## Passo a passo próprio para testar no Mac

1. **Escolher o objetivo.** Para um tutorial revisado e mantido localmente, começar emStudioMode. Para atualização rápida compartilhada por link, avaliarInstantMode e seu destino de armazenamento.
2. **Consultar a versão oficial.** O README direciona a [cap.so/download](https://cap.so/download). Conferir requisitos doMac e permissões de captura, câmera e microfone antes de gravar. Isso é uma orientação, não uma instalação realizada aqui.
3. **Gravar um piloto curto.** Selecionar uma janela de teste, câmera e microfone desejados; ocultar notificações e dados de terceiros. Conferir se as fontes selecionadas aparecem e se o áudio foi capturado.
4. **Revisar a edição.** Remover pausas, aplicar zoom somente onde ajuda a leitura e conferir legendas. Exportar e reproduzir o arquivo final para verificar resolução, sincronização e cortes.
5. **Validar o compartilhamento separadamente.** Conferir quem pode acessar o link e testar como destinatário. Se optar por servidor próprio, planejar persistência,backup,email,SSL e armazenamento seguindo a [documentação oficial](https://cap.so/docs/self-hosting).
6. **Testar migração com um item.** Usar um vídeoLoom autorizado e verificar mídia, metadados e acesso após importar, antes de mover uma biblioteca inteira.

## Limites

Não foram testados download, capturaMac, exportação, importaçãoLoom,IA ou hospedagemDocker. A rapidez do link é um comportamento documentado, não uma medição nesta análise. Não houve comentário/DM para solicitar material privado. Transcrição automática e inspeção visual são amostrais. O relatório explica a ferramenta e um piloto possível; não entrega uma instância configurada nem confirma equivalência integral aoLoom.
