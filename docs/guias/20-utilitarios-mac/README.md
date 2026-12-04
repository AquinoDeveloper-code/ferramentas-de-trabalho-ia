# Quatro utilitários para Mac

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
QUATRO UTILITÁRIOS PARA MAC — INSTALAÇÃO E USO
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgiASaPATVd/

1. BASE DA ANÁLISE

A legenda pública de qint.space recomenda AltTab, Maccy, Stats e MonitorControl. Vídeo e áudio do Reel não foram verificados. Este guia contém instruções próprias com consulta aos sites e repositórios oficiais, não uma transcrição do Reel.

São aplicativos de terceiros para produtividade no macOS, não novas ferramentas de IA criadas nesta coleção. Seus instaladores e códigos não estão incluídos no ZIP. Nenhum deles foi instalado ou testado no MacBook do usuário; o ambiente desta análise é Linux.

2. ESCOLHA PELO PROBLEMA

AltTab: alternar entre janelas, inclusive do mesmo aplicativo.
Maccy: recuperar itens anteriores da área de transferência.
Stats: acompanhar uso de recursos na barra de menus.
MonitorControl: ajustar brilho e volume de telas compatíveis.

Não é necessário instalar todos. Comece pelo problema que mais atrapalha o trabalho e configure um aplicativo por vez.

3. ANTES DE INSTALAR

Confira a versão do macOS em menu Apple → Sobre Este Mac. Veja os requisitos da release escolhida, não apenas o nome do app. Maccy informa macOS 14 ou superior; as páginas atuais de AltTab e Stats informam macOS 12 ou superior. Confira também os requisitos atuais do MonitorControl no seu repositório.

Baixe pela página oficial ou pelas releases vinculadas ao repositório oficial. Se um DMG oferecer arrastar para Aplicativos, faça isso e ejete a imagem de disco. Abra o app em Aplicativos, seguindo o fluxo normal de segurança do macOS. Não desative a proteção do sistema para contornar um arquivo de origem incerta.

Se já utiliza Homebrew, os projetos oferecem ou têm distribuição por casks conhecidos; confira cada pacote antes de instalar. Este guia prefere links diretos, não executa instalador remoto e não instala Homebrew no seu computador.

O local habitual dos aplicativos é /Applications, apresentado como Aplicativos no Finder. O ZIP de documentação pode ficar em ~/Desktop/Ferramentas de IA. Essa pasta de documentos não é o local obrigatório dos apps.

4. ALTTAB

Fontes: https://alt-tab.app/ e https://github.com/lwouis/alt-tab-macos

1) Baixe a release pelo canal oficial e coloque o aplicativo em Aplicativos.
2) Abra suas preferências e escolha o atalho de alternância. Confira conflitos com atalhos que já usa.
3) Conceda somente as permissões explicadas pelo app, como Acessibilidade para interação e gravação/captura de tela para prévias, quando solicitadas. Os nomes dos controles podem variar por versão do macOS.
4) Abra duas janelas de um mesmo aplicativo e outra de um segundo app.
5) Acione o atalho e confira se consegue escolher a janela desejada.
6) Se quiser uso contínuo, configure iniciar na sessão após confirmar o funcionamento.

A página atual descreve núcleo gratuito e recursos Pro opcionais. Portanto, “tudo grátis” não significa que toda função atual do produto esteja liberada sem pagamento. Consulte os termos da versão antes de escolher recursos extras.

Se não aparecerem prévias, revise as permissões e reinicie o app quando solicitado. Não conclua que uma tela protegida ou janela sem prévia é necessariamente defeito do alternador.

5. MACCY

Fontes: https://maccy.app/ e https://github.com/p0deje/Maccy

1) Use maccy.app como ponto de partida oficial. O próprio site alerta sobre páginas falsas.
2) Escolha um canal de download oferecido pelo projeto e confira condições/preço: uma distribuição em loja pode ter condições diferentes de uma release gratuita. Código aberto não determina preço de toda distribuição.
3) Abra o app, configure o atalho do histórico e limite de armazenamento conforme sua rotina.
4) Copie três textos sem dados sensíveis, abra o histórico, pesquise um item e cole num editor.
5) Configure as opções de exclusão/ignorar aplicativos disponíveis na sua versão, especialmente para conteúdo que não deseja guardar.
6) Aprenda a apagar itens ou limpar o histórico antes de usar com material de trabalho.

O site informa armazenamento local, mas isso não significa que seja adequado guardar qualquer segredo. O histórico pode reter conteúdo copiado; não use tokens ou senhas como material de teste. Inspecione as opções de privacidade da versão instalada. Este pacote não lê nem migra sua área de transferência.

6. STATS

Fonte: https://github.com/exelban/stats

1) Baixe a release oficial, abra o DMG e mova o app para Aplicativos.
2) Comece com poucos indicadores, por exemplo CPU e memória, para evitar excesso na barra.
3) Abra seu projeto de trabalho e observe a mudança durante uma tarefa real, como renderizar um vídeo.
4) Consulte temperatura e outros sensores somente se disponíveis no seu hardware; o nome de um sensor não identifica necessariamente a temperatura de um núcleo específico.
5) Se o app estiver aberto mas os ícones não aparecerem, confira as permissões da barra de menus quando sua versão de macOS tiver esse controle.

A disponibilidade dos indicadores varia com o Mac e o sistema. Monitorar não acelera o render nem comprova a causa de um gargalo sozinho. Deixe controles de ventoinha nos padrões se seu objetivo é apenas observar.

O projeto também documenta um módulo remoto. Para o caso deste guia, use a instalação local comum; não é necessário habilitar envio remoto de métricas.

7. MONITORCONTROL

Fonte: https://github.com/MonitorControl/MonitorControl

1) Baixe uma release oficial e instale em Aplicativos.
2) Conecte o monitor e confira no menu da própria tela se há DDC/CI, habilitando-o quando necessário.
3) Abra o app e selecione a tela correta antes de ajustar brilho ou volume.
4) Teste mudanças pequenas e confira o resultado no monitor. Use sliders ou atalhos configurados.
5) Se não funcionar, registre modelo do Mac, versão do sistema, modelo do monitor, cabo, adaptador e porta utilizada.

Controle de hardware depende do monitor e do caminho de conexão. Alguns docks, conexões HDMI e telas virtuais limitam DDC. Escurecimento por software altera a imagem e não equivale necessariamente a reduzir a luz física do painel. O volume também depende do suporte da tela e do caminho de áudio. Consulte as limitações oficiais antes de trocar equipamento.

Não atribua compatibilidade universal só porque o app abre. Se já usa outro utilitário para as mesmas teclas ou controles de tela, desative a função concorrente e teste novamente.

8. TESTE DE ACEITAÇÃO

AltTab: selecionar individualmente duas janelas do mesmo app.
Maccy: recuperar e colar um texto de teste anterior, depois limpar o item.
Stats: observar mudança de CPU/memória durante uma tarefa conhecida.
MonitorControl: ajustar a tela correta e distinguir controle de hardware de escurecimento por software.

Anote versão do app e do macOS em qualquer problema. Faça alterações uma por vez; só depois escolha quais devem abrir automaticamente na sessão. Não há teste funcional desses apps nesta entrega porque não há um Mac conectado.

9. REMOÇÃO E ORGANIZAÇÃO

Encerre o app antes de removê-lo. Prefira as instruções oficiais de desinstalação, principalmente se houver componente auxiliar. Revise itens de início da sessão e permissões remanescentes em Ajustes do Sistema. Não execute comandos amplos apagando pastas da Biblioteca sem identificar a origem.

Mantenha uma lista com: app, finalidade, versão, origem do download e atalho. Evite guardar instaladores antigos junto de documentos de referência sem identificar a versão. O arquivo deste guia pode ficar na pasta Ferramentas de IA da Mesa; os aplicativos ficam no local escolhido durante a instalação.

10. PROMPT ORIGINAL

Ajude a configurar AltTab, Maccy, Stats e MonitorControl no meu Mac. Primeiro peça ou confira versão do macOS, arquitetura, necessidades e monitor/conexão, sem presumir acesso ao computador. Use apenas fontes oficiais e verifique os requisitos atuais. Recomende um app por vez, explique permissões e diferenças entre recurso gratuito e opcional pago. Proponha um teste simples sem dados sensíveis. Não prometa compatibilidade DDC universal nem acesso a todos os sensores. Não instale ou altere configurações sem instrução correspondente. Registre o que foi apenas recomendado e o que foi realmente executado e conferido.

11. FONTES E ESTADO

Referência editorial: legenda pública do Reel acima.
AltTab: https://alt-tab.app/
Código e releases AltTab: https://github.com/lwouis/alt-tab-macos
Maccy: https://maccy.app/
Código e releases Maccy: https://github.com/p0deje/Maccy
Stats: https://github.com/exelban/stats
MonitorControl: https://github.com/MonitorControl/MonitorControl

ESTADO: guia de seleção, instalação e uso. Links consultados em 04/12/2026; preços, requisitos e funcionalidades podem mudar. Nenhum binário redistribuído e nenhuma alteração feita no Mac do usuário.

```
