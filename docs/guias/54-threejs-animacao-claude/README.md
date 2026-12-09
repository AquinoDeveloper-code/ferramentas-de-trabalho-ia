# Claude e Three.js: da cena 3D ao vídeo

Reel acessado e transcrito automaticamente em inglês; frames inspecionados. [Aplicação original](../../../tools/three-tornado-lab/README.md) e [MP4 próprio de demonstração](../../../examples/three-tornado-lab/demo.mp4) renderizados. Não é cópia dos assets do autor, benchmark ou simulação meteorológica.

```text
CLAUDE E THREE.JS: DA CENA 3D AO VÍDEO
Estudo da referência e Three Tornado Lab original — 09/12/2026

1. EVIDÊNCIAS

Referência: https://www.instagram.com/reel/DgtZh13gAlw/
Página pública atribuída a @adav1a, em 08/12/2026, com legenda #youtubeautomation. Vídeo acessado com aproximadamente 28,12 segundos. Frames a cada cinco segundos inspecionados. Áudio em inglês transcrito automaticamente com Faster Whisper small, sujeito a erros; não houve revisão auditiva integral.

Uma tentativa inicial com idioma português não foi usada como transcrição de referência: a fala é inglesa, e a transcrição foi refeita em inglês. O nome ouvido como “3.js” foi contextualizado pelos textos na tela e pela biblioteca oficial Three.js. Este guia é explicação em português, não transcrição integral.

O vídeo mostra uma comparação rotulada “CURRENT 2D” e “THREE.JS TEST”, com um tornado e uma galeria de exemplos. Não foi obtido o código das cenas do autor, tutorial privado ou projeto específico da comparação. Não houve contato com o perfil.

2. CONTEÚDO POR TRECHO

0–9 s: recomenda pedir ao Claude Code que use Three.js para animações, descrevendo a biblioteca como JavaScript para gráficos.
9–22 s: compara visualmente duas representações, destacando movimento e aparência de um tornado. A comparação não é benchmark controlado e não demonstra que todo projeto 3D supera uma representação 2D.
22–28 s: reforça a recomendação, diz que é grátis e aponta para um tutorial no perfil. A biblioteca tem licença MIT; isso não torna gratuitos Claude, hospedagem, renderização ou serviços externos.

O termo “interativo” do discurso não comprova que o vídeo exportado tenha interação: um MP4 é uma sequência de quadros. Uma cena web pode ter controles enquanto o arquivo final é linear.

3. COMO FUNCIONA

Claude pode escrever ou ajudar a revisar código. Three.js é uma biblioteca para organizar cena, câmera, geometria, materiais, luzes e renderização 3D no navegador. A qualidade final depende das escolhas de direção e implementação, não só do nome da biblioteca.

Uma animação web roda em tempo real. Para transformá-la em vídeo, é preciso capturar quadros ou gravar a saída e codificar. Gravação em tempo real pode variar com desempenho. Para o exemplo desta entrega, usamos a função renderAt(t), instantes definidos e captura quadro a quadro, seguida de FFmpeg.

4. FONTES E DEPENDÊNCIA CONFERIDAS

Manual oficial: https://threejs.org/manual/
Registro npm: https://registry.npmjs.org/three/latest
Pacote usado: https://registry.npmjs.org/three/-/three-0.187.0.tgz

A versão consultada e vendorizada é Three.js 0.187.0, licença MIT. A integridade SHA-512 do arquivo foi comparada ao metadado npm. Os dois módulos utilizados e a licença ficam em tools/three-tornado-lab/vendor; VERSION.json registra origem e hashes.

A biblioteca de terceiros não é autoria nossa. Cena, interface, scripts e guia são próprios. Nenhum asset ou frame do Reel foi usado no projeto ou no MP4 público.

5. O QUE FOI CONSTRUÍDO

Three Tornado Lab: uma cena artística de vórtice, com anéis, pontos em movimento, terreno, luzes e câmera fixa. A posição dos pontos é calculada com sementes fixas e o tempo da cena. Não é simulação meteorológica e não representa velocidades, pressões ou resultados físicos reais.

A interface permite pausar, reiniciar, posicionar o tempo e baixar um PNG. O código disponibiliza window.__tornadoLab.renderAt(segundos) e setPlaying(false) para captura. O modo de movimento reduzido inicia a cena pausada.

A visualização padrão usa canvas de 540 × 960. O piloto MP4 usa 270 × 480, 24 fps e seis segundos, sem áudio. O vídeo exporta o canvas: títulos e controles HTML da interface não fazem parte do MP4. O ciclo reinicia após seis segundos, sem promessa de emenda perfeita entre fim e começo.

6. ABRIR NO MAC

Baixe three-tornado-lab.zip e extraia. Entre na pasta ferramentas-de-trabalho-ia/tools/three-tornado-lab pelo Terminal e execute:

python3 -m http.server 8766 --bind 127.0.0.1

Abra http://127.0.0.1:8766 em navegador atual com WebGL. O servidor é local, só em localhost. Ctrl+C encerra. Não há login, chave ou dependência de rede externa para visualizar a cena: Three.js já está no pacote.

Não abra simplesmente com file://: os módulos JavaScript precisam do servidor no modo suportado. Python 3 precisa estar instalado para esse comando. Se WebGL estiver indisponível, o app informa o problema e desativa os controles; consulte a aceleração gráfica do navegador ou use o MP4 de demonstração.

7. EXPORTAR O MP4

Mantenha o servidor aberto. Em outro Terminal na pasta da ferramenta, com Node/npm e FFmpeg disponíveis:

npm install
npx playwright install chromium
npm run render

O script captura 144 quadros em instantes i/24, renderiza seis segundos e codifica H.264 com FFmpeg. O caminho final aparece no Terminal, dentro de output/render-<data>/demo.mp4. Os quadros também ficam nessa pasta para inspeção. Essas dependências são de desenvolvimento, dispensáveis para apenas visualizar.

A exportação usa Chromium e renderização por software. TORNADO_URL permite mudar a URL local; CHROMIUM_PATH seleciona um navegador instalado. O script incluído foi executado neste ambiente com o Chromium disponível. Requisitos de navegador, GPU e permissões podem variar no Mac.

Aumentar resolução e fps aumenta custo de captura e codificação. A resolução leve foi escolhida para validar o piloto, não como padrão profissional. Para entrega em 1080 × 1920, adapte os limites, tamanho do canvas, captura, composição e desempenho e teste novamente; o app atual limita dimensões de URL a 1080 por eixo.

8. PASSO A PASSO PARA CRIAR OUTRA ANIMAÇÃO COM CLAUDE

Passo 1 — Defina a informação a comunicar. Exemplo: visualizar uma trajetória ou explicar uma relação espacial. Não escolha 3D apenas pelo efeito visual se um diagrama simples comunicar melhor.
Passo 2 — Defina duração, proporção, câmera e uma ação principal. Esboce a composição antes do código. Separe a animação artística de qualquer alegação científica que exija dados ou modelo físico.
Passo 3 — Peça uma cena mínima Three.js, com versão e licença, sem assets externos não autorizados. Comece com geometria simples e uma câmera legível.
Passo 4 — Faça a animação depender de t, em segundos, em vez de acumular aleatoriedade a cada frame. Fixe sementes quando usar variação procedural. Evite depender do relógio real ou de fontes externas para exportação reproduzível.
Passo 5 — Ajuste iluminação, materiais e profundidade. Confira legibilidade na resolução final. Não confunda volume 3D com qualidade de narrativa.
Passo 6 — Teste um instante inicial e outro intermediário. Repetir um tempo deve reproduzir a mesma composição no mesmo ambiente. Isso não garante igualdade de pixels entre diferentes GPUs.
Passo 7 — Verifique controles, pausa, movimento reduzido, fallback de erro e largura móvel. Acessibilidade precisa de análise própria além de uma cena visual.
Passo 8 — Capture um piloto curto. Confira a contagem de frames, a taxa e a duração. Verifique o MP4 num player e decodifique o arquivo para detectar erro técnico.
Passo 9 — Acrescente narrativa, voz e texto como etapas próprias, se forem necessários. O laboratório atual não faz síntese de voz, legendagem ou montagem editorial.
Passo 10 — Só então amplie duração e complexidade. Registre limitações, recursos e o que realmente foi testado. Não prometa views ou monetização porque usou Three.js.

9. VALIDAÇÃO REAL DESTA ENTREGA

Chromium headless com WebGL por software: a mesma função no mesmo instante gerou PNG igual; dois instantes geraram imagens distintas. Pausa, controle de tempo, reinício e download PNG passaram. A largura de 390 px não apresentou overflow horizontal. Não houve erro JavaScript ou requisição a serviços externos no teste. Screenshot desktop inspecionado.

Foram capturados 144 quadros e gerado MP4 de seis segundos em 270 × 480 a 24 fps. Metadados conferidos com ffprobe e arquivo decodificado integralmente por FFmpeg. A versão do script de captura que acompanha o pacote também foi executada.

Safari/iOS e GPUs físicas diferentes não foram testados. Não houve comparação controlada de qualidade com Claude “padrão”, validação física ou auditoria completa de acessibilidade. Não foi usada uma conta Claude para construir esta entrega nem instalado Claude Code na máquina do usuário.

10. PROMPT ORIGINAL

Crie uma cena original usando Three.js para comunicar uma ideia espacial simples. Antes de codificar, descreva composição, câmera fixa ou movimento, duração, proporção e limitações. Use geometria e assets autorizados, preserve licença e fixe a versão. Faça a animação depender de renderAt(t), com sementes determinísticas quando necessárias. Inclua pausa, controle de tempo, fallback para WebGL indisponível e respeito a movimento reduzido. Separe a prévia web da exportação: proponha captura de quadros e codificação MP4, indicando resolução e fps. Teste um piloto curto antes de ampliar. Não copie assets do Reel, não alegue física real sem modelo e não prometa qualidade superior, audiência ou monetização só por usar 3D.

11. ESTADO DA ENTREGA

Entregues: app original, biblioteca MIT vendorizada com integridade conferida, captura opcional, MP4 demonstrativo próprio, preview, guia, PDF e prompt. Reel acessado e transcrito automaticamente em inglês; frames inspecionados.

Não executados: login ou uso de Claude, instalação em Mac do usuário, reprodução exata da cena do autor, tutorial do perfil, geração de áudio, simulação científica, publicação em rede social ou análise de receita. Mídia e transcrição integral do Reel não entram nos ZIPs públicos.

```
