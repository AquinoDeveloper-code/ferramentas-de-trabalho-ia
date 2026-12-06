// Fonte única dos metadados do portal. Os textos dos guias continuam em docs/guias;
// aqui fica só o que os arquivos não dizem: a qual funcionalidade pertencem e como comparar as variações.

export const ESTADOS = {
  implementado: 'Implementado',
  especificacao: 'Especificação',
  analise: 'Análise',
};

// Cada guia: f = funcionalidade, v = nome curto da variação, grupo opcional dentro da funcionalidade.
export const guias = {
  '01-animacao-e-lemo-opuscar': { f: 'motion', grupo: 'direcao', v: 'Direção de animação', estado: 'analise',
    paraQue: 'Planejar a direção antes de pedir a animação ao agente', exige: 'Node 20+, FFmpeg 7+, Python 3.11+ ou uv' },
  '16-vocabulario-motion': { f: 'motion', grupo: 'direcao', v: 'Vocabulário de motion', estado: 'analise',
    paraQue: 'Doze técnicas com parâmetros para pedir movimento preciso', exige: 'Projeto Remotion da coleção' },
  '09-motion-azul-e-branco': { f: 'motion', grupo: 'estilo', v: 'Azul e branco', estado: 'especificacao',
    paraQue: 'Motion limpo de 20 s em seis cenas, azul sobre branco', exige: 'Adaptar config.js, index.jsx e trilha' },
  '10-motion-promocional': { f: 'motion', grupo: 'estilo', v: 'Promocional vermelho e preto', estado: 'especificacao',
    paraQue: 'Anúncio de 15 s com celular e telas do produto', exige: 'Telas e assets próprios' },
  '11-um-tema-quatro-estilos': { f: 'motion', grupo: 'estilo', v: 'Um tema, quatro estilos', estado: 'especificacao',
    paraQue: 'O mesmo roteiro em volume, papel, linhas e pontos', exige: 'SVG/Canvas; volume pede 3D real' },
  '12-antes-e-depois': { f: 'motion', grupo: 'estilo', v: 'Antes e depois', estado: 'especificacao',
    paraQue: 'Montagem de transformação com pares de clipes alinhados', exige: 'Gravações próprias em pares' },
  '15-comercial-notebook': { f: 'motion', grupo: 'estilo', v: 'Comercial de produto', estado: 'analise',
    paraQue: 'Comercial conceitual de 15 s em torno de um objeto', exige: 'Fotos ou renders autorizados; 3D opcional' },
  '24-curtas-three-remotion': { f: 'motion', grupo: 'estilo', v: 'Curta 2D em cenário 3D', estado: 'analise',
    paraQue: 'Personagens planos em cena three.js, renderizada no Remotion', exige: 'Node, Python 3, FFmpeg, @remotion/three' },

  '07-quatro-editores': { f: 'edicao', grupo: 'kit', v: 'Quatro editores', estado: 'analise',
    paraQue: 'Cortes, timeline e reaproveitamento de gravações longas com projetos prontos', exige: 'Node 22+, FFmpeg, Chrome' },
  '14-seis-ferramentas-edicao': { f: 'edicao', grupo: 'kit', v: 'Seis ferramentas por código', estado: 'analise',
    paraQue: 'Montar o fluxo peça a peça: transcrição, máscara, profundidade e composição', exige: 'Python, modelos locais; conferir cada projeto' },
  '08-edit-ia-pro': { f: 'edicao', grupo: 'kit', v: 'Edit IA Pro', estado: 'analise',
    paraQue: 'Pacote comercial de edição para usar com IA', exige: 'Compra; sem repositório público verificável' },
  '18-ffmpeg-compatibilidade': { f: 'edicao', grupo: 'ffmpeg', v: 'FFmpeg: compatibilidade (vigente)', estado: 'analise',
    paraQue: 'Diagnosticar a instalação e migrar scripts antigos', exige: 'FFmpeg instalado; testado no 7.1.5' },
  '05-ffmpeg': { f: 'edicao', grupo: 'ffmpeg', v: 'FFmpeg: novidades (histórico)', estado: 'analise',
    paraQue: 'Primeira leitura das novidades; corrigida pelo guia 18', exige: 'FFmpeg instalado' },

  '13-watch-analise-de-video': { f: 'referencia', v: 'Analisar vídeo (Watch)', estado: 'analise',
    paraQue: 'Extrair frames, transcrição e mapa temporal de uma referência', exige: 'Skill Watch instalada no agente' },
  '19-referencia-video-original': { f: 'referencia', v: 'Da referência ao original', estado: 'analise',
    paraQue: 'Transformar a estrutura da referência em roteiro e storyboard próprios', exige: 'Uma análise com evidências (guia 13)' },

  '02-last30days': { f: 'pauta', v: 'Tendências dos últimos 30 dias', estado: 'analise',
    paraQue: 'Levantar assuntos recentes e ideias de vídeo com fontes', exige: 'Node/npm; algumas fontes pedem chave' },
  '03-mirofish': { f: 'pauta', v: 'Simular reação a uma ideia', estado: 'analise',
    paraQue: 'Explorar hipóteses de reação com agentes sintéticos', exige: 'Node 18+, Python 3.11/3.12, uv, API de modelo e Zep Cloud' },

  '17-producao-semanal-agentes': { f: 'producao', v: 'Produção semanal com aprovação', estado: 'analise',
    paraQue: 'Encadear pesquisa, roteiro, montagem, revisão e publicação', exige: 'Integrações e credenciais por serviço' },

  '06-open-higgsfield': { f: 'assets', v: 'Clipes e imagens (Open Higgsfield)', estado: 'analise',
    paraQue: 'Planejar um piloto de vídeo gerado com ComfyUI', exige: 'ComfyUI com GPU, local ou remota' },
  '04-text-to-cad': { f: 'assets', v: 'Peças 3D (Text-to-CAD)', estado: 'analise',
    paraQue: 'Ir da descrição a um protótipo imprimível', exige: 'Medidas reais; impressora ou serviço' },

  '23-whatsapp-muse-claude': { f: 'whatsapp', v: 'Recados para tarefas', estado: 'analise',
    paraQue: 'Capturar recados no WhatsApp e organizá-los em tarefas', exige: 'Muse, uma conta de e-mail e tarefas agendadas' },
  '25-zapflow-crm': { f: 'whatsapp', v: 'CRM de atendimento (ZapFlow)', estado: 'analise',
    paraQue: 'Atendimento, funil e agenda com IA sob revisão', exige: 'Node 22.13+; número de WhatsApp para teste' },

  '21-skills-anthropic': { f: 'agentes', v: 'Skills oficiais da Anthropic', estado: 'analise',
    paraQue: 'Escolher, instalar e testar skills para documentos e desenvolvimento', exige: 'Claude Code' },
  '22-corvo-api-fiscal': { f: 'agentes', v: 'API fiscal com MCP (Corvo)', estado: 'analise',
    paraQue: 'Avaliar emissão de NFS-e por REST e MCP em ambiente simulado', exige: 'Docker com Compose v2 e Node 24' },

  '20-utilitarios-mac': { f: 'mac', v: 'Quatro utilitários para Mac', estado: 'analise',
    paraQue: 'AltTab, Maccy, Stats e MonitorControl para o dia a dia', exige: 'macOS 12 ou 14, conforme o app' },

  '26-premiere-giro-motion-blur': { f: 'edicao', grupo: 'kit', v: 'Premiere: giro e motion blur', estado: 'analise',
    paraQue: 'Giro com sombra e zoom com motion blur em um editor tradicional', exige: 'Adobe Premiere Pro' },
  '28-opencut-editor': { f: 'edicao', grupo: 'kit', v: 'OpenCut', estado: 'analise',
    paraQue: 'Avaliar o editor aberto nas versões classic e reescrita', exige: 'Node e navegador; conferir o estado do projeto' },
  '31-modo-editor-ia': { f: 'edicao', grupo: 'kit', v: 'Modo Editor IA', estado: 'analise',
    paraQue: 'Avaliar a oferta comercial e montar um fluxo próprio equivalente', exige: 'Compra opcional; fluxo próprio usa FFmpeg e agente' },
  '27-storyboard-motion-interface': { f: 'motion', grupo: 'direcao', v: 'Do storyboard ao motion de interface', estado: 'analise',
    paraQue: 'Planejar quadro a quadro antes de animar telas de produto', exige: 'Telas próprias; projeto Remotion da coleção' },
  '32-comercial-acai': { f: 'motion', grupo: 'estilo', v: 'Comercial de açaí', estado: 'analise',
    paraQue: 'Roteiro e produção de um comercial conceitual de alimento', exige: 'Imagens ou clipes próprios do produto' },
  '30-openmotion': { f: 'referencia', v: 'Referência para projeto editável (OpenMotion)', estado: 'analise',
    paraQue: 'Converter uma referência em projeto de motion editável', exige: 'Conferir licença e instalação do OpenMotion' },
  '29-virality-predictor': { f: 'pauta', v: 'Avaliar ganchos (Virality Predictor)', estado: 'analise',
    paraQue: 'Comparar ganchos antes de gravar, conhecendo os limites da previsão', exige: 'Roteiros ou ganchos escritos' },
  '33-planejamento-stories': { f: 'producao', v: 'Sessenta Stories planejados', estado: 'analise',
    paraQue: 'Calendário de Stories com rascunhos originais em CSV', exige: 'Revisão humana antes de publicar' },
  '35-apresentadora-virtual-veiculos': { f: 'assets', v: 'Apresentadora virtual', estado: 'analise',
    paraQue: 'Anúncio de loja de veículos com apresentadora gerada', exige: 'Serviço de avatar; fotos reais dos veículos' },
  '34-pulso-clinicas': { f: 'agentes', v: 'Sistema para clínicas (Pulso)', estado: 'analise',
    paraQue: 'Avaliar um sistema de clínica com piloto fictício', exige: 'Dados fictícios; nunca dados reais de pacientes' },
};

// Guia novo sem entrada acima ainda aparece no portal, em "Novos guias", até ser classificado.
export const PADRAO = { f: 'novos', v: null, estado: 'analise', paraQue: 'Guia recém-adicionado, ainda sem classificação', exige: 'Ver o guia' };

// Ferramentas com código. `rota` aponta para a página do portal.
export const ferramentas = {
  motion: { nome: 'Motion Remotion', rota: 'motion/', resumo: 'Vídeo por código. Um estilo pronto (PULSO); render local.' },
  capas: { nome: 'Editor de capas', rota: 'ferramentas/capas/', resumo: 'Foto, título e recorte. Exporta PNG no navegador.' },
  npc: { nome: 'NPC Memory Lab', rota: 'ferramentas/npc/', resumo: 'Simulação de memória e relações entre NPCs.' },
};

export const funcionalidades = [
  { id: 'motion', nome: 'Motion', quero: 'Criar um vídeo animado', ferramenta: 'motion',
    resumo: 'Vídeo por código com Remotion. Os estilos são variações do mesmo estúdio.',
    grupos: { estilo: 'Estilos', direcao: 'Como pedir movimento' } },
  { id: 'edicao', nome: 'Edição de gravações', quero: 'Editar uma gravação',
    resumo: 'Kits para cortar, legendar e compor gravações com um agente.',
    emComum: 'HyperFrames aparece nos kits "Quatro editores" e "Seis ferramentas"; FFmpeg é o executor de todos.',
    grupos: { kit: 'Kits de edição', ffmpeg: 'FFmpeg' } },
  { id: 'referencia', nome: 'Análise de referência', quero: 'Analisar uma referência',
    resumo: 'Duas etapas do mesmo fluxo: coletar evidências e, depois, escrever um roteiro original.',
    emComum: 'Os guias de motion 09, 10 e 15 são exemplos prontos desse fluxo.' },
  { id: 'pauta', nome: 'Pesquisa e pauta', quero: 'Escolher a pauta',
    resumo: 'Descobrir sobre o que falar e testar a ideia antes de produzir.' },
  { id: 'producao', nome: 'Produção com aprovação', quero: 'Planejar a semana',
    resumo: 'O pipeline que encadeia pauta, referência, vídeo, capa e revisão. Vira o eixo do Estúdio na fase 2.' },
  { id: 'capas', nome: 'Capas', quero: 'Montar uma capa', ferramenta: 'capas',
    resumo: 'Capa com foto, tipografia e profundidade.' },
  { id: 'assets', nome: 'Geração de assets', quero: 'Gerar imagens, clipes ou peças',
    resumo: 'Material gerado por IA para usar nos vídeos ou imprimir.' },
  { id: 'whatsapp', nome: 'WhatsApp', quero: 'Organizar o WhatsApp',
    resumo: 'Do recado solto ao atendimento com CRM.' },
  { id: 'agentes', nome: 'Agentes e conectores', quero: 'Conectar agentes',
    resumo: 'Skills e servidores MCP para estender o agente.' },
  { id: 'labs', nome: 'Labs', quero: 'Testar o NPC Lab', ferramenta: 'npc',
    resumo: 'Experimentos fora do eixo de conteúdo.' },
  { id: 'mac', nome: 'Mac', quero: 'Melhorar o uso do Mac',
    resumo: 'Utilitários de produtividade.' },
  { id: 'novos', nome: 'Novos guias', quero: 'Ver os guias novos',
    resumo: 'Guias que entraram no repositório e ainda não foram classificados.' },
];

// Estilos do estúdio de motion. O primeiro é o único com código.
export const estilos = [
  { id: 'pulso', nome: 'PULSO', estado: 'implementado', duracao: '15 s', cores: ['#151612', '#C3F53B', '#F3F1E8'],
    resumo: 'Tipografia em cinco cenas com trilha sintetizada.' },
  { id: 'azul-e-branco', nome: 'Azul e branco', guia: '09-motion-azul-e-branco', duracao: '20 s', cores: ['#ffffff', '#1f5bff', '#0b1f4d'] },
  { id: 'promocional', nome: 'Promocional', guia: '10-motion-promocional', duracao: '15 s', cores: ['#0d0d0d', '#e21b2d', '#ffffff'] },
  { id: 'volume', nome: 'Volume', guia: '11-um-tema-quatro-estilos', duracao: '10 s', cores: ['#e9ecf2', '#6b7cff', '#1c1f24'] },
  { id: 'papel', nome: 'Papel', guia: '11-um-tema-quatro-estilos', duracao: '10 s', cores: ['#f4ecdc', '#d9643a', '#2d2a26'] },
  { id: 'linhas', nome: 'Linhas', guia: '11-um-tema-quatro-estilos', duracao: '10 s', cores: ['#ffffff', '#1c1f24', '#8a93a3'] },
  { id: 'pontos', nome: 'Pontos', guia: '11-um-tema-quatro-estilos', duracao: '10 s', cores: ['#10131a', '#58e0c0', '#ffffff'] },
  { id: 'antes-e-depois', nome: 'Antes e depois', guia: '12-antes-e-depois', duracao: '15 s', cores: ['#22252b', '#f2b84b', '#ffffff'] },
  { id: 'comercial', nome: 'Comercial de produto', guia: '15-comercial-notebook', duracao: '15 s', cores: ['#0f1115', '#9aa4b5', '#ffffff'] },
  { id: 'curta-3d', nome: 'Curta 2D em 3D', guia: '24-curtas-three-remotion', duracao: '5–8 s', cores: ['#1b2333', '#f08a5d', '#f9ed69'] },
];
