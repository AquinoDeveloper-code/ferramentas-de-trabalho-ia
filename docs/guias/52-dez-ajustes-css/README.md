# Dez ajustes CSS e UI Polish Lab

Reel acessado, frames inspecionados e transcrição automática realizada. [Laboratório original executável](../../../tools/ui-polish-lab/README.md), independente do material privado do autor. Verificado em Chromium; Safari/iOS não testado.

```text
DEZ AJUSTES DE CSS E UI POLISH LAB
Estudo da referência e laboratório original — 08/12/2026

1. EVIDÊNCIAS

Referência: https://www.instagram.com/reel/Df5pCOhmYuP/
Página pública atribuída a @fabianocarvalhojr, em 18/11/2026. Vídeo acessado com duração aproximada de 48,72 segundos. Frames a cada cinco segundos inspecionados. Áudio transcrito automaticamente em português com Faster Whisper small, sujeito a erros; não houve audição humana integral.

A transcrição contém erros como “rex”, “HCL” e “degrader”; legenda e interface contextualizam hexadecimal, HSL e degradê. A explicação deste guia é paráfrase técnica, não transcrição literal corrigida na íntegra.

O autor oferece código por comentário JV3NR. Esse material privado não foi obtido, não houve comentário ou contato. Nosso laboratório, snippets e guia foram escritos de forma independente. Mídia e transcrição integral não são redistribuídas no GitHub.

2. RESUMO POR TRECHO

0–6 s: raios de cantos arredondados concêntricos.
6–11 s: bordas com transparência em vez de cor sólida fixa em todos os contextos.
11–17 s: paletas em OKLCH.
17–22 s: interpolação de degradê em OKLCH.
22–26 s: espessura do traço de ícone em relação ao peso visual do texto.
26–30 s: máscara nas extremidades de carrossel.
30–34 s: desfoque breve na troca de ícones.
34–37 s: superfícies mais claras para indicar camadas em tema escuro.
37–41 s: unidade dinâmica dvh em layout móvel.
41–45 s: mistura multiply para integrar fundo branco de imagem.
45–49 s: chamada para receber material do autor por comentário.

3. AS DEZ TÉCNICAS E SUAS CONDIÇÕES

1 — Raios concêntricos. Em uma geometria simples com recuo uniforme, raio interno = max(0, raio externo − distância entre as curvas). No laboratório: 32 px externos, 12 px de padding, 20 px internos. Se houver borda, some sua espessura ao recuo relevante. Não é uma regra universal para raios elípticos, padding desigual ou qualquer encaixe de elementos.

2 — Borda translúcida. Uma cor com alfa permite participação do fundo. Por exemplo, rgb(255 255 255 / .5). A adequação depende da superfície; uma borda fixa hexadecimal não é intrinsicamente errada. Confira distinção visual, estados e contraste quando a borda for necessária para identificar um controle.

3 — OKLCH. Oferece parâmetros de luminosidade perceptual, croma e matiz. É útil para construir variações, mas não garante por si só contraste acessível, mesma aparência em telas ou cores dentro do gamut. Tenha fallback e meça combinações de texto e fundo.

4 — Degradê em OKLCH. A sintaxe linear-gradient(90deg in oklch, corA, corB) muda o espaço de interpolação. Compare o caminho de matiz e as cores intermediárias; nem toda combinação ficará mais adequada. Mantenha declaração anterior de fallback para navegadores sem suporte.

5 — Peso de ícone. Ajuste stroke-width, tamanho e alinhamento de um SVG à tipografia. Font-weight 600 não se converte em uma espessura universal: a avaliação depende do desenho, tamanho e densidade de cada conjunto de ícones. Use ícone decorativo com texto visível ou nome acessível quando representar uma ação.

6 — Máscara nas beiradas. mask-image com linear-gradient pode suavizar as extremidades. Adicione padding suficiente, preserve rolagem e teste teclado. A máscara também afeta texto e anel de foco; não a aplique sem revisão em controles importantes. Se não houver suporte, o conteúdo deve continuar rolável e utilizável.

7 — Desfoque na troca. filter: blur e opacity podem suavizar um estado breve. Não esconda a informação apenas no movimento; ofereça texto de status e respeite prefers-reduced-motion. Desfoque grande ou aplicado em áreas extensas pode prejudicar legibilidade e desempenho.

8 — Camadas escuras. Diferencie fundo e superfícies com luminosidades e bordas. Sombra ainda pode ser útil em alguns contextos; superfícies claras não substituem hierarquia e contraste. O laboratório inclui um conjunto escuro fixo para comparar níveis.

9 — dvh. min-height: 100vh seguido de min-height: 100dvh oferece fallback e acompanha o viewport dinâmico em navegadores compatíveis. min-height permite crescimento do conteúdo. A unidade não resolve automaticamente teclado virtual, áreas seguras ou todos os comportamentos do Safari: teste em aparelho real. svh ou lvh podem atender melhor a outros objetivos.

10 — multiply. A mistura multiplica cores com o fundo; branco tende a deixar o fundo aparecer. Isso altera pixels coloridos/claros e não cria um canal alfa. Se precisar remover o fundo de verdade, use recorte com transparência. O exemplo isola a composição e usa uma ilustração SVG própria, não foto de produto externo.

4. FONTES TÉCNICAS CONFERIDAS

MDN — OKLCH:
https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
MDN — mix-blend-mode:
https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode
MDN — unidades de comprimento e viewport:
https://developer.mozilla.org/en-US/docs/Web/CSS/length

As páginas foram consultadas para conferir sintaxe e conceitos. Isso não equivale a validar os snippets em todos os navegadores. As demais técnicas foram implementadas em exemplos próprios e verificadas no Chromium. Não foram copiados os arquivos oferecidos pelo autor.

5. USAR O LABORATÓRIO NO MAC

Baixe ui-polish-lab.zip na release e extraia. Abra ferramentas-de-trabalho-ia/tools/ui-polish-lab/index.html em navegador atual. A ferramenta não precisa de login, IA, internet ou instalação de dependências.

O controle de recuo modifica o primeiro exemplo e seu snippet. O botão de tema alterna claro/escuro. No exemplo de troca de ícone, clique para mudar o estado. Use Copiar CSS para copiar o trecho; se a área de transferência não estiver disponível, o código é selecionado para Cmd+C. Baixar snippets.css exporta todos os exemplos como arquivo local.

Se seu navegador gerenciado bloquear arquivos locais, abra o Terminal na pasta e execute python3 -m http.server 8765 --bind 127.0.0.1. Depois acesse http://127.0.0.1:8765. Ctrl+C encerra o servidor. Não é necessário publicar a ferramenta em servidor externo.

6. APLICAR SEM QUEBRAR O SITE

Passo 1 — Escolha um componente com problema concreto e registre o estado anterior.
Passo 2 — Copie apenas a regra pertinente. Adapte classes para evitar conflitos com seu CSS.
Passo 3 — Confirme as dimensões reais de raio, padding e borda; não reutilize números do laboratório sem medir.
Passo 4 — Valide fallback antes de adicionar o recurso mais recente.
Passo 5 — Confira texto, foco, teclado, contraste, rolagem e movimento reduzido.
Passo 6 — Compare em temas claro e escuro e em uma largura de celular.
Passo 7 — Teste no navegador e aparelho de destino, especialmente barras e teclado para dvh.
Passo 8 — Só então aplique o padrão a outros componentes, preferencialmente usando tokens de design.

O laboratório ajuda a visualizar e copiar CSS. Ele não analisa seu site, aplica correções automaticamente nem certifica acessibilidade.

7. VERIFICAÇÃO EXECUTADA

Um teste real em Chromium headless via servidor local verificou: dez cartões; alteração do recuo e limite zero do raio interno; atualização do snippet; alternância de tema; troca de estado; prefers-reduced-motion; carregamento da ilustração própria; aplicação de máscara e multiply; seleção alternativa de cópia; download de snippets.css; ausência de overflow horizontal a 390 px; ausência de erros JavaScript e requisições externas durante o teste.

A navegação file:// foi bloqueada pela política do Chromium deste ambiente, portanto a verificação foi feita por HTTP local. Não foi realizado teste de Safari/iOS, teclado virtual real, renderização em todas as telas ou auditoria completa de acessibilidade. O suporte de cópia direta depende do navegador/contexto.

8. LIMITES IMPORTANTES

Os dez ajustes não são regras absolutas de bom design. A utilidade depende de conteúdo, marca, contexto, acessibilidade, desempenho e manutenção. OKLCH não substitui contraste; multiply não substitui recorte; dvh não corrige todo layout; máscara não deve esconder ações.

O download contém implementação original independente. Não é acesso ao material do autor e não inclui ferramenta de IA. A ferramenta funciona localmente e não modifica automaticamente outros projetos da coleção.

9. ARQUIVOS

tools/ui-polish-lab: index.html, style.css, app.js e README.md.
Guia 52: explicação técnica, PDF, prompt e checklist próprio.
Downloads: ui-polish-lab.zip para a ferramenta, guias-e-prompts.zip para os estudos e colecao-publica-completa.zip para a coleção.

10. PROMPT ORIGINAL

Revise um componente do meu projeto usando estes princípios apenas quando forem adequados. Calcule raios internos pela distância real entre curvas, incluindo bordas; use alfa conforme o fundo; avalie OKLCH e interpolação com fallback; confira traço e tamanho dos ícones; preserve foco e rolagem ao usar máscaras; respeite movimento reduzido; diferencie superfícies no tema escuro; teste min-height com dvh no aparelho de destino; trate multiply como mistura, não recorte. Explique cada mudança, preserve a funcionalidade e proponha validação visual e acessível. Não aplique todos os efeitos indiscriminadamente nem prometa compatibilidade universal. Faça uma alteração pequena por vez e mostre o resultado verificável.

11. ESTADO

Entregues: laboratório local executável, CSS reutilizável, guia, PDF, prompt e checklist próprios. Reel acessado, transcrição automática realizada, frames inspecionados e três referências MDN consultadas. Verificação Chromium executada. Não há login, comentário no Instagram, código privado obtido ou integração automática com sites do usuário.

```
