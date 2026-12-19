# Ferramentas de Trabalho IA

**Laboratório de ferramentas locais, produção de conteúdo e mecânicas de jogos assistidas por IA.**

Histórico **v0.46.0 · 09/12/2026**: [Processamento contínuo](docs/processing-queue/EXECUCAO_CONTINUA.md), drenagem serial e antigo acionamento automático a cada 10 minutos (pausado em 10/12/2026). [Histórico](CHANGELOG.md).

**11/12/2026:** [retomada manual concluída](docs/processing-queue/CONCLUSAO_2026-12-11.md): 29 itens naquela rodada histórica; a [nova rodada concluiu até41](docs/processing-queue/CONCLUSAO_ATE_41.md), sem pendências ao encerrar aquela rodada. [Notas no Obsidian](docs/wiki/Obsidian.md).

**Contexto para o Orca:** [entrada](ORCA.md), [estado atual](docs/context/ESTADO_ATUAL.md), [ADRs](docs/adr/README.md) e [JSON consolidado](docs/context/orca.json).

Código utilizável, guias em português e exemplos organizados por finalidade. O repositório foi preparado para [AquinoDeveloper-code](https://github.com/AquinoDeveloper-code).

> Comece por uma ferramenta. Os programas de terceiros citados nos guias precisam de instalação própria; não formam uma suíte integrada. Não há geração por IA habilitada apenas por baixar esta pasta.

**Auditoria e destinos:** [diário Markdown](auditoria/README.md), [política](auditoria/POLITICA.md), [Hub/Mac](auditoria/DESTINOS.md). [Canal Radar e estudos](docs/channels/radaropensource.md). Estado após novos pedidos: **123 itens: 95 concluídos e 27 pendentes; 1 ativos, 0 bloqueados e 0 em retentativa**. [Rodada manual](docs/processing-queue/CONCLUSAO_2026-12-12.md).

## Navegação da wiki

| Página | O que você encontra |
|---|---|
| [Início e mapa](docs/wiki/Inicio.md) | Como escolher um caminho e localizar os arquivos |
| [Primeiros passos no Mac](docs/wiki/MacBook.md) | Download, organização na Mesa e execução local |
| [URL Research Lab](docs/wiki/URL-Research-Lab.md) | URLs, frames, transcrição, análise opcional e PR no GitHub |
| [Editor de capas](tools/editor-de-capas/README.md) | Foto, textos, cores, profundidade e PNG |
| [Vídeos com Remotion](tools/motion-remotion/README.md) | Prévia, configuração e renderização MP4 |
| [NPC Memory Lab](tools/npc-memory-lab/README.md) | Memória, relações e encontros persistentes |
| [WhatsApp em lote](tools/whatsapp-lote/README.md) | Envio de lista aprovada, com intervalo e limite por dia |
| [Catálogo de guias](docs/guias/README.md) | 55 grupos de estudos com PDF, TXT e prompts |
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
| [Tipografia e geometria](docs/wiki/Motion-Tipografico.md) | Texto, formas e composição por frames |
| [Documentário animado](docs/wiki/Documentario-Animado.md) | Pesquisa, voz, cenas e piloto curto |
| [Escolha de nicho](docs/wiki/Nichos-Canal-Sem-Rosto.md) | Matriz editorial e limites de monetização |
| [Prompts de comercial](docs/wiki/Prompts-Comercial.md) | Briefing, continuidade e geração por plano |
| [MoneyPrinterTurbo](docs/wiki/MoneyPrinterTurbo.md) | Instalação e revisão editorial |
| [Animação Buzzy](docs/wiki/Buzzy-Animacao.md) | Personagens, imagens, clipes e piloto original |
| [Cinco repositórios](docs/wiki/Cinco-Repos-Agentes.md) | Escolha por tarefa e pilotos propostos |
| [Descobrir skills](docs/wiki/Find-Skills.md) | Busca, escopo e teste de candidatas |
| [Resumo e chat com vídeo](docs/wiki/Resumo-Chat-Video.md) | Evidências, timestamps e flashcards |
| [Formatos narrativos](docs/wiki/Tres-Formatos-Narrativos.md) | Causa, investigação e exploração |
| [Ferramentas por etapa](docs/wiki/Ferramentas-Video-Etapas.md) | Modelos, serviços, agentes e infraestrutura |
| [Outliers YouTube](docs/wiki/Outliers-YouTube.md) | Mediana, transcrição e adaptação original |
| [Equipe de agentes](docs/wiki/Equipe-Agentes-Empresa.md) | Ciclos, aprovação e piloto independente |
| [Influenciadora Buzzy MCP](docs/wiki/Influenciadora-Buzzy-MCP.md) | Referência visual, conexão e clipes em lote |
| [Dashboard por conversa](docs/wiki/Dashboard-Conversa.md) | Estudo parcial, briefing e dados fictícios |
| [Roteiros e aberturas](docs/wiki/Story-Loop-Roteiros.md) | Skill original, revisão e comparação exploratória |
| [Dez ajustes CSS](docs/wiki/UI-Polish-Lab.md) | Demonstrações, snippets e limites de aplicação |
| [Toca do coelho editorial](docs/wiki/Toca-Coelho-Editorial.md) | Núcleo, variações e avaliação de resultados |
| [Animação com Three.js](docs/wiki/Threejs-Animacao-Claude.md) | Cena original, captura e MP4 demonstrativo |
| [Auditoria de 42 recursos](docs/wiki/Auditoria-42-Recursos-Claude.md) | Endereços, tipos e alternativas oficiais |
| [Lista de processamento](docs/processing-queue/README.md) | Pedidos, gestor e encaminhamento individual |
| [Atualizações](docs/wiki/Atualizacoes.md) | Novidades por versão |
| [Perguntas frequentes](docs/wiki/FAQ.md) | Conta, internet, chaves, custos e privacidade |
| [Downloads](downloads/README.md) | Pacotes locais e geração de ZIPs |

Essas páginas vivem no próprio Git: os links funcionam no GitHub e depois do download. Não dependem de ativar o recurso GitHub Wiki.

## Ferramentas disponíveis

[Verification Store](tools/verification-store/README.md): evidências, hashes, histórico, afirmações e revisão; [esteira de agentes](docs/agents/README.md).

| Projeto | Uso | Requisito para começar | Estado |
|---|---|---|---|
| [Processing Queue](tools/processing-queue/) | Persistir pedidos e reservar uma análise por vez | Python 3.10+ | SQLite e concorrência testados; encaminhamento feito por agente |
| [Three Tornado Lab](tools/three-tornado-lab/) | Explorar cena 3D e capturar quadros/MP4 | Python para servidor; navegador WebGL; captura opcional Node/FFmpeg | App Chromium verificado e MP4 próprio renderizado |
| [UI Polish Lab](tools/ui-polish-lab/) | Explorar dez técnicas de CSS e exportar snippets | Navegador atual; abrir index.html | Interface local verificada em Chromium; iOS/Safari pendentes |
| [Story Loop original](tools/story-loop-original/) | Revisar roteiros e propor aberturas | Assistente que aceite instruções ou documentos | Skill textual; sem experimento de retenção |
| [URL Research Lab](tools/url-research-lab/) | Estudar URLs e vídeos; gerar passo a passo e ZIP | Python 3.10+; FFmpeg/Whisper e chave de IA opcionais | CLI utilizável; integrações e limites no manual |
| [Editor de capas](tools/editor-de-capas/) | Montar capas com foto e texto | Navegador; abrir `index.html` | MVP local; sem geração IA ou recorte automático |
| [Narrar Reel](tools/narrar-reel/) | Narrar vídeo curto com fala contínua e cenas no tempo da fala | Python 3.10+, FFmpeg e edge-tts | Testado com vídeo sintético e com dois Reels reais; voz avaliada só de ouvido |
| [Motion Remotion](tools/motion-remotion/) | Produzir vídeos com código | Node/npm; instalar dependências | Demonstração de 15 s renderizada |
| [NPC Memory Lab](tools/npc-memory-lab/) | Simular memória e consequências de ações | Navegador; abrir `index.html` | Núcleo testado; integração com engines pendente |
| [WhatsApp em lote](tools/whatsapp-lote/) | Enviar pelo WhatsApp uma lista aprovada, uma mensagem por vez | Node 18+, Google Chrome; QR Code no celular | Conexão por QR e validações testadas; envio real depende do número conectado |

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

## Atualização de pedidos — 10/12/2026

A consulta automática da fila está **pausada**. [Estado e últimos pedidos](docs/processing-queue/ATUALIZACAO_2026-12-10.md): relatório 12 revisado; quatro links preservados como pendentes; proposta de serviço ainda sem escopo confirmado.

[Estudos detalhados57–59](docs/processing-queue/CONCLUSAO_57_59.md) · [Nota completa para Obsidian](auditoria/estudos/itens-57-59.md). Sincronização no Mac ainda não confirmada.

[Mac Agent Bridge](tools/mac-agent-bridge/README.md): conversas persistentes pelo Terminal e consultas ao Obsidian via SSH; instalação no Mac pendente.

[Rodada60–68 concluída](docs/processing-queue/CONCLUSAO_60_68.md) · [Nota completa para Obsidian](auditoria/estudos/itens-60-68.md). Novo post69pendente.

[Rodada69–73 concluída](docs/processing-queue/CONCLUSAO_69_73.md) · [Nota completa para Obsidian](auditoria/estudos/itens-69-73.md). Novo compartilhamentoThreads74pendente.

[Context Data Bridge](tools/context-data-bridge/README.md): canalHTTPS para contextos/verificações do Mac com Cloudflare/Supabase. Código e testes concluídos; produção e instalaçãoMac pendentes.

[Ollama Video Lab no Mac](tools/ollama-video-lab/README.md): instalador, fila serial, analista local separado, revisão e entregas verificadas. [Continuar este trabalho no Codex CLI do Mac](docs/context/CONTINUAR_NO_MAC.md). Instalação e inferência reais no Mac ainda não confirmadas.
