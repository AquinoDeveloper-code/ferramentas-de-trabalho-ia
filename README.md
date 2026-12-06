# Ferramentas de Trabalho IA

**Laboratório de ferramentas locais, produção de conteúdo e mecânicas de jogos assistidas por IA.**

Atualização documental **v0.23.0 · 06/12/2026**: [apresentadora virtual para veículos](docs/guias/35-apresentadora-virtual-veiculos/README.md) e [histórico](CHANGELOG.md).

Código utilizável, guias em português e exemplos organizados por finalidade. O repositório foi preparado para [AquinoDeveloper-code](https://github.com/AquinoDeveloper-code).

> Comece por uma ferramenta. Os programas de terceiros citados nos guias precisam de instalação própria; não formam uma suíte integrada. Não há geração por IA habilitada apenas por baixar esta pasta.

## Estúdio (app pronto para usar)

Um comando sobe tudo: a página de pedidos, os guias e um endereço público temporário para usar pelo celular.

```bash
./iniciar.command          # ou duplo clique no Finder; --local não abre endereço público
./parar.command            # derruba tudo
```

O script mostra os endereços e a senha (fica em `apps/estudio/.senha`). Na página: envie um vídeo de referência ou cole um link, escreva o que quer (ou escolha um prompt pronto dos guias) escolha a engine (Motion com Remotion, capa ou imagem, edição com FFmpeg, roteiro pelos guias, código do repo, ou Automático, em que o agente escolhe e o app mostra qual foi e por quê) e toque em **Ver o prompt**. O app mostra o texto completo que vai para o Claude Code, editável e com botão de copiar; só então você toca em **Executar**. O prompt usado fica guardado em cada pedido do histórico. O Claude Code deste Mac faz o trabalho, e o resultado aparece na própria página com player, botão de baixar e histórico.

Precisa de Node 22+, Claude Code com login feito, FFmpeg e Google Chrome (render do Remotion). `cloudflared` é opcional, para o endereço público; `yt-dlp` é opcional, para baixar o vídeo de um link.

| Pergunta | Resposta |
|---|---|
| Como funcionava? | Portal, telas da proposta e executor subiam separados, cada um com seu comando, e o executor só aceitava texto. |
| Como está funcionando? | `apps/estudio/server.mjs` serve tudo numa porta (4323), recebe upload de até 95 MB, amostra quadros da referência com FFmpeg e roda o Claude Code numa worktree à parte (`../ferramentas-de-trabalho-ia-estudio`, branch `exec/estudio`). O vídeo sai por `apps/estudio/render.mjs`, que usa o Chrome instalado. |
| Por que está assim agora? | Para funcionar sem montagem manual e fora de casa. Como o endereço público executa o Claude Code, nada é servido sem senha, só roda um pedido por vez, não há push e o shell do agente fica restrito ao render e a comandos de leitura. |

Limites: o agente não acessa a web; links do Instagram normalmente não baixam sem login (envie o arquivo); o áudio usa só as trilhas de `tools/motion-remotion/public`; o endereço da Cloudflare muda a cada vez que o app sobe.

## Portal

O portal em `apps/portal` reúne os guias e as ferramentas numa navegação só. Ele lê `docs/guias`, `tools/` e `examples/` no build; nada é copiado para dentro dele no Git.

```bash
cd apps/portal
npm install
npm run dev      # desenvolvimento, sem busca
npm run build    # gera dist/ e o índice de busca
npm run preview
```

Requer Node 22.12 ou superior. Para publicar em subpasta, defina `BASE_PATH` (por exemplo `/ferramentas-de-trabalho-ia`) antes do build. Ao criar um guia novo em `docs/guias`, registre-o em `apps/portal/src/data/catalogo.js`; o build falha se faltar.

- **Como funcionava?** A navegação era por pastas do GitHub. Cada guia existia em TXT, README e PDF, o prompt em duas pastas, e quatro índices eram mantidos à mão.
- **Como está funcionando?** Um site estático com início por objetivo, biblioteca agrupada por funcionalidade, comparador lado a lado das variações, página de guia com o prompt sempre visível, galeria de estilos de motion, editor de capas e NPC Lab embutidos e busca no texto.
- **Por que está assim agora?** É a fase 1 da [proposta de plataforma](proposta/README.md): resolve a duplicação sem backend nem custo e prepara o conteúdo para o estúdio da fase 2.

## Navegação da wiki

| Página | O que você encontra |
|---|---|
| [Início e mapa](docs/wiki/Inicio.md) | Como escolher um caminho e localizar os arquivos |
| [Primeiros passos no Mac](docs/wiki/MacBook.md) | Download, organização na Mesa e execução local |
| [Editor de capas](tools/editor-de-capas/README.md) | Foto, textos, cores, profundidade e PNG |
| [Vídeos com Remotion](tools/motion-remotion/README.md) | Prévia, configuração e renderização MP4 |
| [NPC Memory Lab](tools/npc-memory-lab/README.md) | Memória, relações e encontros persistentes |
| [Catálogo de guias](docs/guias/README.md) | Trinta e cinco grupos de estudos com PDF, TXT e prompts |
| [Biblioteca de prompts](docs/prompts/README.md) | Pedidos por assunto e ferramenta |
| [Arquitetura e integração](docs/wiki/Arquitetura.md) | O que se conecta hoje e o que ainda é proposta |
| [Estado e limitações](docs/wiki/Estado.md) | Entregue, testado e pendente |
| [Análise visual de vídeo](docs/wiki/Analise-de-Video.md) | Evidências, frames, transcrição e recriação |
| [Recorte e profundidade](docs/wiki/Recorte-e-Profundidade.md) | Máscaras, tracking e sincronização das camadas |
| [Comerciais de produto](docs/wiki/Comerciais-de-Produto.md) | Assets, composição e 2,5D versus 3D |
| [Vocabulário de motion](docs/wiki/Vocabulario-Motion.md) | Técnicas, parâmetros e aplicação em Remotion |
| [Produção com aprovação](docs/wiki/Producao-com-Aprovacao.md) | Pipeline, revisão e publicação por plataforma |
| [FFmpeg: compatibilidade](docs/wiki/FFmpeg-Compatibilidade.md) | Diagnóstico, pré-requisitos e migração de scripts |
| [Adaptação de referências](docs/wiki/Adaptacao-de-Referencias.md) | Evidências, estrutura e roteiro original |
| [Utilitários para Mac](docs/wiki/Utilitarios-Mac.md) | AltTab, Maccy, Stats e MonitorControl |
| [Skills oficiais](docs/wiki/Skills-Anthropic.md) | Seleção, instalação e testes de uso |
| [API fiscal e MCP](docs/wiki/Corvo-API-Fiscal.md) | Simulação, ambientes e integração proposta |
| [Recados para tarefas](docs/wiki/Recados-para-Tarefas.md) | Captura, classificação e deduplicação |
| [Curtas 2D em 3D](docs/wiki/Curtas-Three-Remotion.md) | Templates, projeto de render e piloto próprio |
| [CRM de WhatsApp](docs/wiki/ZapFlow-CRM.md) | Piloto local, canais e IA com revisão |
| [Giro e motion blur](docs/wiki/Premiere-Giro-Motion-Blur.md) | Basic 3D, sombra e zoom com Transform |
| [Storyboard e interface](docs/wiki/Storyboard-Motion-Interface.md) | Estados, cursor e apresentação comparativa |
| [OpenCut](docs/wiki/OpenCut.md) | Avaliação do editor e distinção de versões |
| [Avaliação de ganchos](docs/wiki/Virality-Predictor.md) | Previsão, comparação e métricas reais |
| [OpenMotion](docs/wiki/OpenMotion.md) | Referência, marca e projeto editável |
| [Edição assistida](docs/wiki/Modo-Editor-IA.md) | Oferta comercial e piloto independente |
| [Comercial de açaí](docs/wiki/Comercial-Acai.md) | Roteiro próprio e produção proposta |
| [Planejamento de Stories](docs/wiki/Planejamento-Stories.md) | 60 rascunhos em CSV e fluxo de revisão |
| [Pulso para clínicas](docs/wiki/Pulso-Clinicas.md) | Piloto fictício, acessos e limites documentais |
| [Apresentadora virtual](docs/wiki/Apresentadora-Virtual.md) | Personagem própria, assets e revisão comercial |
| [Atualizações](docs/wiki/Atualizacoes.md) | Novidades por versão |
| [Perguntas frequentes](docs/wiki/FAQ.md) | Conta, internet, chaves, custos e privacidade |
| [Downloads](downloads/README.md) | Pacotes locais e geração de ZIPs |

Essas páginas vivem no próprio Git: os links funcionam no GitHub e depois do download. Não dependem de ativar o recurso GitHub Wiki.

## Ferramentas disponíveis

| Projeto | Uso | Requisito para começar | Estado |
|---|---|---|---|
| [Editor de capas](tools/editor-de-capas/) | Montar capas com foto e texto | Navegador; abrir `index.html` | MVP local; sem geração IA ou recorte automático |
| [Motion Remotion](tools/motion-remotion/) | Produzir vídeos com código | Node/npm; instalar dependências | Demonstração de 15 s renderizada |
| [NPC Memory Lab](tools/npc-memory-lab/) | Simular memória e consequências de ações | Navegador; abrir `index.html` | Núcleo testado; integração com engines pendente |

### Quero testar agora

1. Baixe o repositório em **Code → Download ZIP** e extraia.
2. Abra `tools/editor-de-capas/index.html` para montar uma capa.
3. Ou abra `tools/npc-memory-lab/index.html` e clique em **Exemplo guiado**.
4. Para assistir ao vídeo pronto, abra [o MP4 original de demonstração](examples/motion-remotion/mvp.mp4).

[![Storyboard do MVP original](examples/motion-remotion/storyboard.jpg)](examples/motion-remotion/mvp.mp4)

Para editar o vídeo:

```bash
cd tools/motion-remotion
npm ci
npm run studio
# Depois de revisar e encerrar a prévia:
npm run render
```

O resultado fica em `tools/motion-remotion/output/mvp.mp4`. Os textos e cores ficam em `src/config.js`; a composição e os tempos ficam em `src/index.jsx`.

## Conteúdos da biblioteca

- **Produção e animação:** Remotion, Lemo-Opuscar, HyperFrames, Herk Edit Kit, OpenFilm e OpenMontage.
- **Pesquisa:** Last30Days para examinar discussões recentes e apoiar pautas.
- **Simulação:** MiroFish para explorar hipóteses com agentes sintéticos.
- **CAD:** Text-to-CAD e um roteiro para protótipos simples.
- **Geração visual:** Open Higgsfield Skills e planejamento com ComfyUI.
- **Referências criativas:** motion azul/branco, anúncio com celular, quatro direções visuais e antes/depois.
- **Análise visual:** Watch, amostragem de frames e transcrição, com distinção entre evidência e interpretação.
- **Produtos comerciais citados:** análises separadas de qualquer pacote privado, licença ou instalador.

Os guias são documentos históricos com data de conferência. Leia a fonte oficial antes de executar comandos: versões, serviços e licenças mudam.

## Organização

```text
.
├── tools/
│   ├── editor-de-capas/       # HTML/Canvas, sem backend
│   ├── motion-remotion/       # React + Remotion
│   └── npc-memory-lab/        # Núcleo JS e painel de simulação
├── docs/
│   ├── wiki/                 # Manual de uso e decisões
│   ├── guias/                # Estudos por assunto, PDFs e texto
│   └── prompts/              # Pedidos originais por tema
├── examples/motion-remotion/ # MP4 e storyboard próprios
├── scripts/                  # Validação, pacotes e publicação
├── downloads/                # Instruções e pacotes gerados
└── .github/workflows/         # Verificações automáticas
```

## Validar e gerar pacotes

Com Node.js e Python 3 disponíveis, a partir da raiz:

```bash
node scripts/check.cjs
python3 scripts/package.py
```

A validação executa testes do núcleo NPC, checagem de sintaxe e links locais da documentação. Ela **não equivale a teste interativo da interface ou integração em Unity, Unreal ou Godot**.

Os ZIPs gerados em `downloads/` contêm o código publicável e documentação. Dependências, saves pessoais, credenciais e gravações de referência não entram. Um workflow manual também produz os pacotes como artefatos do GitHub Actions.

## Privacidade e direitos

- Nenhum token deve ser incluído no repositório ou enviado em issues.
- Fotos pessoais e capas com rosto foram retiradas da edição pública.
- Reels baixados, áudio, frames e transcrições integrais de terceiros não são redistribuídos; os guias preservam links de referência.
- O código do enRAGE estudado não está incluído. O NPC Memory Lab é uma implementação independente.
- Produtos comerciais citados não são distribuídos neste repositório.

Veja [publicação e conteúdo excluído](docs/wiki/Publicacao.md), [segurança](SECURITY.md) e [licenças](NOTICE.md).

## Próximas etapas

Consulte o [roadmap](ROADMAP.md). As prioridades são validar as interfaces no navegador, integrar o núcleo NPC na engine escolhida e testar edição de uma gravação real. Geração de imagens por IA e recorte automático do editor de capas continuam pendentes.
