# Item 110 — Dez projetos para vídeo com agentes de programação

Fonte solicitada: https://www.instagram.com/reel/DhAkixqBQ_m/  
Reel de 15,536 s, 720 × 1280, com trilha AAC estéreo. Análise da mídia existente, overview, transcrição vazia, prancha de seis quadros e três detalhes. A amostragem original saltava cartões; foram extraídos localmente quadros adicionais a 1 fps, sem novo download, e examinados dez deles para completar os dez nomes e a chamada final.

## Resultado

O vídeo é uma lista editorial intitulada “10 repositórios grátis do GitHub que transformam o Claude no seu editor de vídeo”. Apresenta cartões de ferramentas, skills, bibliotecas e um catálogo. Não mostra instalação, execução de comando, edição de uma mídia de entrada ou exportação produzida por qualquer dos dez projetos. O resultado é um inventário de candidatos, sem validação funcional ou confirmação geral de gratuidade.

A trilha existe e contém sinal de áudio: a análise local de volume registrou média de −18,2 dB e pico de −0,7 dB. O ASR retornou `[]`, sem segmentos; o log registra detecção de inglês com probabilidade aproximada de 0,353. Isso é **áudio inconclusivo para transcrição**, não prova de silêncio ou de ausência de fala. Não se atribui narração ao autor nem se inventa conteúdo falado. A análise semântica abaixo se apoia exclusivamente no texto visual legível.

## Inventário completo observado

As descrições são alegações dos cartões e das capturas incorporadas, sem teste independente. Os tempos indicam quadros de referência aproximados, não limites exatos de cada cartão.

| Ordem / referência | Nome visual | Promessa exibida e limite |
|---|---|---|
| 1 / ~2,6 s | **Ghost Editor**, `ghost-editor` | Transformar gravação crua em Reel de 30 s “com cara de editor pago”. Captura descreve editor aberto para Claude Code, 21 estilos e renderização no Mac; não se vê a transformação acontecer. |
| 2 / ~3,5 s | **FFmpeg Skill**, `ffmpeg-skill` | Cortar, legendar e ajustar áudio “sem chave de API”. Captura diz usar FFmpeg local, Python e atender Claude Code, Cursor, Codex ou cliente MCP. A frase sobre chaves não prova que o agente de programação dispense conta, modelo ou custo. |
| 3 / ~4,5–5,2 s | **Claude Shorts**, `claude-shorts` | Encontrar melhores momentos de vídeo longo e cortar clipes verticais. Captura lista `/shorts transcribe`, `detect`, `analyze`, `render` e `export`; não há exemplo de seleção de trechos ou qualidade do recorte. |
| 4 / ~5,5 s | **MotionClone** | Refazer animação de referência em projeto editável. Captura diz reconstruir texto, formas e animação com Codex + ChatGPT e exibe Windows, Python 3.11+ e Node 22+. A compatibilidade visível não foi testada. |
| 5 / ~6,5 s | **Motion Skills** | Texto animado, gráficos em movimento e vídeo explicativo. Captura menciona skills, Remotion, animação em canvas e sobreposições. Nome genérico sem caminho canônico legível. |
| 6 / ~7,8–8,5 s | **yt-dlp** | Baixar vídeo do YouTube e centenas de sites. Captura descreve ferramenta de linha de comando para áudio/vídeo e menciona milhares de sites. É função de obtenção de mídia, não edição ou integração comprovada com Claude. |
| 7 / ~9,5 s | **Whisper** | Converter fala em legenda para editar vídeo pelo texto. Captura descreve reconhecimento de fala, tradução e identificação de idioma. Transcrever e editar vídeo por texto são etapas diferentes; a segunda depende de uma integração não demonstrada. |
| 8 / ~10,4–10,5 s | **Three.js Skills**, `threejs-skills` | Dar ao Claude recursos de cena, iluminação e movimento de câmera 3D. Captura de repositório mostra “Three.js Skills for Claude Code”. Não se observa geração de cena ou renderização. |
| 9 / ~11,5 s | **HyperFrames** | “O editor da HeyGen feito pra agente de IA: o HTML vira vídeo pronto”. Captura mostra “Write HTML. Render video. Built for agents”, opções de navegador e download Mac/Windows/Linux. Autoria HeyGen é atribuição do cartão, sem consulta externa nesta análise. |
| 10 / ~12,9 s | **Awesome Claude Video Skills** | “Centenas de outros repositórios de vídeo e motion com IA”. Captura apresenta categorias Frameworks & toolkits, Promo & demos e Explainers, com contagens de 128, 129 e 119 repos. Essas contagens não foram auditadas, nem indicam itens únicos ou qualidade dos projetos. |

A lista combina funções distintas: edição orientada por agente, recortes, geração de motion/3D, download, transcrição e descoberta de projetos. Não estabelece um único pacote integrado ou que instalar os dez seja necessário. Um título de catálogo também não corresponde a um editor executável.

## Fontes, licença e o sentido de “grátis”

Os nomes acima são confirmados nos cartões e nas capturas do próprio Reel. Não há URLs públicas completas suficientemente legíveis para atribuir com segurança os dez repositórios canônicos. Não foram consultadas fontes externas nem preenchidos nomes de mantenedores por suposição. Rótulos de licença visíveis são evidência da captura, sem equivaler a uma leitura atual do arquivo LICENSE: `MIT` aparece em Ghost Editor, FFmpeg Skill e Motion Skills; a captura Three.js Skills também mostra MIT; HyperFrames mostra Apache 2.0; yt-dlp mostra Unlicense. Não se generaliza licença aos dez, às dependências ou aos materiais produzidos.

“Grátis” no título é alegação promocional sobre os repositórios. Não comprova ausência de custos de Claude/ChatGPT, infraestrutura, armazenamento, renderização ou serviços auxiliares. “Sem chave de API” é frase específica do cartão FFmpeg Skill e não deve ser estendida a toda a lista. A data/versão e os selos de estrelas/downloads das capturas não foram auditados.

A chamada final pede curtir e comentar **EDIT** para receber os dez links por Direct. Ela foi observada em quadro adicional; nenhum comentário ou mensagem foi enviado.

## Aplicação proposta e decisão

**Proposta, não execução:** avaliar um fluxo mínimo com vídeo próprio ou autorizado: transcrever, selecionar trechos, cortar/legendar, revisar sincronia e exportar. Escolher um projeto de edição para o piloto, em vez de instalar toda a lista. Para motion e 3D, comparar separadamente edição por HTML/código e reconstrução por referência, medindo editabilidade, fidelidade, tempo de renderização e facilidade de correção.

Antes de instalar, obter o endereço canônico de cada candidato, ler licença e requisitos, identificar serviços externos e conferir comandos/arquivos que a skill executa. Em um teste reproduzível, guardar mídia de entrada, instrução, versão e saída; avaliar a qualidade editorial com revisão humana, porque escolher “melhores momentos” e produzir “cara de editor pago” são julgamentos que o Reel não mede.

**Decisão:** registrar os dez nomes como inventário visual para triagem. A lista é útil para separar tarefas de um pipeline de vídeo, mas não sustenta promessa de editor automático completo, compatibilidade geral ou custo zero. A ausência de transcrição impede analisar eventuais qualificações faladas; o conteúdo visual, incluindo os dez cartões e a chamada final, está coberto.

## Proveniência e limites

Pacote `56047df4afa6009f8d17cff5e773d1407a9a92f2408ac3fdbfd882e51f574a79`. Overview lido; não há bloco ASR com fala a interpretar, e `transcricao.json` contém lista vazia. O status do pacote é `asr_empty_inconclusive`. Quadros adicionais são derivações locais do mesmo `video.mp4`, preservadas em privado junto ao registro de volume. A amostragem de seis quadros não foi tratada como cobertura suficiente de dez cartões.

`source_binding: operator_supplied_requires_review` indica origem atribuída pela coleta/coordenador; o pacote sozinho não autentica o vínculo URL/arquivo. Originais foram preservados e não se publicam capturas, tokens ou URLs temporárias. Não houve instalação, teste dos projetos, alteração de fila ou publicação pelo analista. Artefatos entregues para revisão independente.
