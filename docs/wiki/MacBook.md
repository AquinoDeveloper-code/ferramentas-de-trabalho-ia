# Primeiros passos no MacBook

[Wiki inicial](../../README.md)

## Baixar e organizar

No GitHub, use **Code → Download ZIP**, extraia e renomeie a pasta para **Ferramentas de IA** se quiser. Arraste para **Mesa**. O caminho usual é:

```text
~/Desktop/Ferramentas de IA/
```

A Mesa pode estar sincronizada com iCloud conforme as configurações do macOS. Para projetos com muitas dependências, uma pasta local fora da sincronização pode simplificar a instalação; você pode manter na Mesa apenas um atalho.

## Sem Terminal

- Editor de capas: `tools/editor-de-capas/index.html`.
- Laboratório NPC: `tools/npc-memory-lab/index.html`.
- Vídeo pronto: `examples/motion-remotion/mvp.mp4`.
- Guias: abra os PDFs ou arquivos TXT em `docs/guias`.

HTML local precisa dos arquivos JS/CSS ao lado. Não abra `index.html` diretamente de dentro de um ZIP.

## Projeto Remotion

Com Node/npm instalados, abra Terminal na pasta do projeto:

```bash
cd tools/motion-remotion
npm ci
npm run studio
```

Depois de revisar:

```bash
npm run render
```

Leia [as instruções do projeto](../../tools/motion-remotion/README.md). A primeira instalação baixa dependências; renderização pode exigir download de navegador compatível.

## Ferramentas externas

Os guias não instalam programas automaticamente. Não misture dependências de projetos diferentes na mesma pasta. Configure chaves apenas nos mecanismos locais ou de secrets indicados por cada serviço. Não cole tokens em issues ou documentação.

## Problemas frequentes

- **HEIC não abre no editor:** converta para PNG/JPEG no Pré-Visualização.
- **Configuração reabriu sem foto:** o JSON do editor não contém a imagem.
- **Save NPC sumiu ao trocar de navegador:** use exportação/importação JSON.
- **Comando não encontrado:** confira a instalação da dependência no Terminal.
- **Falha no download grande:** use ZIP por ferramenta, gerado em `downloads`, ou faça um clone Git.
