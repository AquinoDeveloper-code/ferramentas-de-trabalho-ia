# 1. Inventário de funcionalidades

[Voltar à proposta](README.md)

Levantamento feito sobre o commit `d10cc77` (v0.13.0, 04/12/2026): 199 arquivos, 12 MB.

## 1.1 O que existe hoje

| Tipo | Quantidade | Onde |
|---|---|---|
| Ferramentas com código | 3 | `tools/` |
| Guias de estudo | 25 | `docs/guias/` (cada um com `GUIA.txt`, `README.md`, PDF e prompt) |
| Prompts | 27 arquivos em 25 pastas | `docs/prompts/` |
| Páginas de wiki | 20 | `docs/wiki/` |
| Especificações JSON de estilo/storyboard | 4 | dentro dos guias 09, 10, 11 e 12 |
| Scripts de validação, pacote e publicação | 3 | `scripts/` |
| Pacotes ZIP descritos | 5 | `downloads/manifest.json` |

O próprio repo declara que as três ferramentas são independentes: não há backend, login, banco nem integração entre elas ([Arquitetura](../docs/wiki/Arquitetura.md)).

## 1.2 Duplicação medida

Estas duplicações são de formato, não de assunto. Na plataforma, cada uma vira **um registro só**.

| Duplicação | Evidência | Como fica na plataforma |
|---|---|---|
| `GUIA.txt` × `README.md` do mesmo guia | 25 de 25 pares com 99% de similaridade | Uma única fonte em Markdown; TXT e PDF passam a ser exportações |
| Prompt em `docs/guias/NN/` × `docs/prompts/NN/` | 27 de 27 arquivos idênticos byte a byte | Prompt é um campo do guia; a "biblioteca de prompts" é só uma visão filtrada |
| PDF de cada guia | 26 PDFs com o mesmo conteúdo do TXT | Gerado sob demanda (botão "Baixar PDF") |
| Wiki × guia | 11 páginas de wiki resumem um guia e apontam para ele | O resumo vira o cabeçalho da página do guia |
| `docs/catalogo.json`, `docs/guias/README.md`, `docs/prompts/README.md`, `docs/wiki/Inicio.md` | Quatro índices mantidos à mão para a mesma lista | Índice gerado a partir dos metadados |

## 1.3 Funcionalidades, com o conteúdo parecido agrupado como variações

Cada linha é **uma funcionalidade** da plataforma. A coluna "Variações" lista o conteúdo do repo que hoje está separado, mas trata do mesmo assunto, e que passa a ser uma opção dentro da mesma tela.

### F1 — Estúdio de motion (vídeo por código)

Base com código: `tools/motion-remotion` (demo PULSO, 15 s, 1080 × 1920, configurável em `src/config.js`).

| Variação (estilo/template) | Origem | Estado |
|---|---|---|
| Tipografia PULSO | `tools/motion-remotion` | Implementado e renderizado |
| Azul e branco | Guia 09 + `estilo_sugerido.json` | Só especificação |
| Promocional vermelho e preto, com celular | Guia 10 + `estilo_sugerido.json` | Só especificação |
| Um tema, quatro estilos (volume, papel, linhas, pontos) | Guia 11 + `estilos_propostos.json` | Só especificação |
| Antes e depois | Guia 12 + `storyboard.json` | Só especificação |
| Comercial de produto (notebook) | Guia 15 + wiki Comerciais de Produto | Só análise |
| Curta 2D em cenário 3D (three.js) | Guia 24 + wiki Curtas | Só análise |

Apoio de direção, na mesma funcionalidade: guia 01 (Animação e Lemo-Opuscar) e guia 16 (Vocabulário de motion) tratam de como pedir movimento. Viram um glossário/assistente de direção ao lado do formulário.

### F2 — Edição de gravações

Três guias descrevem "conjuntos de ferramentas para editar vídeo com agentes", com sobreposição direta (HyperFrames aparece em três deles; FFmpeg em quatro).

| Variação (kit) | Origem | Componentes |
|---|---|---|
| Quatro editores | Guia 07 | Herk Edit Kit, OpenFilm, OpenMontage, HyperFrames |
| Seis ferramentas por código | Guia 14 | WhisperX, FFmpeg, MediaPipe, BEN2, Depth Anything, HyperFrames |
| Edit IA Pro | Guia 08 | Produto comercial; sem repositório verificável |

Subfuncionalidade FFmpeg: os guias 05 (novidades) e 18 (compatibilidade e migração) cobrem o mesmo tema em duas datas, e o 18 corrige o 05 (filtros `whisper` e `drawvg` são das versões 8.0 e 8.1, não da 9). Viram um guia só, com o 18 como versão vigente e o 05 como histórico.

### F3 — Análise de referência

| Variação | Origem |
|---|---|
| Analisar vídeo por frames, áudio e contexto (Watch) | Guia 13 + wiki Análise de Vídeo |
| Da referência ao vídeo original | Guia 19 + wiki Adaptação de Referências |

Os dois descrevem o mesmo fluxo em etapas consecutivas (coletar evidência → roteiro original). Os guias 09, 10 e 15 são exemplos prontos desse fluxo aplicados a um Reel.

### F4 — Pesquisa e validação de pauta

| Variação | Origem |
|---|---|
| Tendências dos últimos 30 dias | Guia 02 (Last30Days) + complemento "Reel viral" |
| Simular reação a uma ideia | Guia 03 (MiroFish) |

### F5 — Pipeline de produção com aprovação

Guia 17 + wiki Produção com Aprovação. Não é variação de outra; é a funcionalidade que **encadeia** F4 → F3 → F1/F2 → F6 → revisão → publicação. Hoje é só texto.

### F6 — Editor de capas

Base com código: `tools/editor-de-capas` (HTML/Canvas; foto, título, três formatos, recorte fornecido pelo usuário, PNG e JSON de configuração).

| Variação (modo de recorte) | Origem | Estado |
|---|---|---|
| Recorte manual (PNG transparente enviado) | `tools/editor-de-capas` | Implementado |
| Recorte automático | Wiki Recorte e Profundidade; BEN2 e Depth Anything no guia 14; roadmap | Pendente |
| Imagem gerada por IA | Roadmap | Pendente |

### F7 — Geração de assets

| Variação | Origem |
|---|---|
| Clipes e imagens (Open Higgsfield Skills, ComfyUI) | Guia 06 (+ 10 ideias de prompt) |
| Peças 3D (Text-to-CAD) | Guia 04 |

### F8 — WhatsApp: recados e atendimento

| Variação | Origem |
|---|---|
| Recados → e-mail → tarefas (Muse + Claude) | Guia 23 + wiki Recados para Tarefas |
| CRM de atendimento (ZapFlow) | Guia 25 + wiki ZapFlow CRM |

### F9 — Agentes, skills e conectores

| Variação | Origem |
|---|---|
| Skills oficiais da Anthropic | Guia 21 + wiki Skills |
| API fiscal com MCP (Corvo NFS-e) | Guia 22 + wiki Corvo |

### F10 — NPC Memory Lab

`tools/npc-memory-lab`: núcleo `engine.js` testado (20 NPCs, 3 regiões, 5 eventos, save JSON) e painel. É de outro domínio (jogos) e não se liga a nenhuma outra funcionalidade.

### F11 — Utilitários para Mac

Guia 20 + wiki. Conteúdo de produtividade, sem relação com as demais; fica só como guia na biblioteca.

### F12 — Biblioteca (transversal)

Catálogo, busca, prompts copiáveis, downloads e histórico de versões. É onde entram as duplicações da seção 1.2.

## 1.4 Resumo do agrupamento

| Antes | Depois |
|---|---|
| 25 guias soltos + 20 páginas de wiki + 25 pastas de prompt | 11 funcionalidades, 1 biblioteca |
| 7 estilos de vídeo em 7 lugares | 1 estúdio com seletor de estilo |
| 3 guias de "kit de edição" + 2 de FFmpeg | 1 tela de edição com comparador de kits |
| 4 índices manuais | 1 índice gerado |

## 1.5 Pontos de atenção encontrados

- O código das três ferramentas está **minificado** (`app.js` com 15 linhas, `engine.js` com 22). Evoluir exige reformatar ou reescrever; o `engine.js` tem testes, as interfaces não.
- Só **um** dos sete estilos de vídeo existe em código. Os outros seis são trabalho de implementação, não de integração.
- Vários guias dizem que vídeo e áudio do Reel **não foram verificados** (só a legenda). A plataforma deve mostrar esse selo de evidência, não escondê-lo.
- Remotion tem licença própria para uso comercial; isso pesa se a plataforma for vendida ou renderizar para terceiros.
- Os guias citam produtos de terceiros que o repo não distribui. A plataforma pode linkar e orientar, não empacotar.
