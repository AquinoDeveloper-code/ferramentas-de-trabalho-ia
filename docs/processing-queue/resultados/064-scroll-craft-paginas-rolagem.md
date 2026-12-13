# Item64 — scroll-craft: páginas em que a rolagem conduz a narrativa

Fonte: https://www.instagram.com/reel/Dg26bhyPNVd/ — @radaropensource. Analisada mídia pública real de **27,63 segundos**, 720×1280 e 30 fps, com transcrição automática em português. O contêiner unido indica 27,71 segundos. Foram examinados contato local e **12 quadros distribuídos de 0 a 27,5 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README, licença e referência de verificação de [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft), lidas como documentos, sem instalar a skill ou executar seus scripts.

## Resultado apresentado e correspondência da fonte

O Reel contrapõe páginas genéricas geradas por IA a sites com identidade e interações próprias. A narração menciona vídeo controlado por rolagem, profundidade e tipografia. A montagem percorre o README e exemplos de páginas com paisagens, ambientes e produtos. Não mostra o agente construindo uma página do início ao fim, seu código sendo executado ou testes reais de dispositivo.

Entre 2,5 e 7,5 segundos aparecem prévias de sites dentro da página de documentação. De 10 a 15 segundos, cartões anunciam sites controlados por scroll, sincronização de vídeo e auditoria de contraste/erros. Depois, a montagem retorna às descrições e exemplos. Nome, textos e prévias correspondem ao repositório identificado. A API e o arquivo LICENSE confirmam licença **MIT**. As contagens de estrelas no próprio vídeo variam; não foram usadas como evidência de desempenho ou originalidade.

## Mecânica documentada

O projeto é uma skill para agentes de programação capazes de ler instruções, editar arquivos, executar comandos e inspecionar navegador. Inclui fluxo de design, referências, motor, modelos e ferramentas de verificação; também oferece empacotamento de plugin para Claude Code. O README declara uso com Codex e outros agentes, mas isso não significa que esteja instalado nesta conta ou conectado ao Mac.

A ideia central é tratar a **rolagem como linha do tempo**. O progresso pode avançar um vídeo, manter uma seção fixa enquanto o argumento muda, deslocar uma galeria lateralmente, revelar títulos ou mudar a cor de fundo. O motor publica uma propriedade CSS `--sc-p` para comportamentos específicos. Isso exige definir estados de abertura, meio e saída, além de organizar conteúdo: movimentar elementos não substitui navegação ou informação útil.

Para evitar repetição, a documentação descreve oito “gramáticas” de página e um registro de características. Um novo projeto deve diferir dos anteriores em pelo menos quatro de seis dimensões, como navegação, hero e encerramento. Esse é um mecanismo editorial interno, não prova de que a página seja única na internet ou adequada ao negócio. O primeiro projeto começa com registro vazio; a tabela de exemplos do autor é ilustrativa, não uma obrigação de copiar layouts.

A versão 0.3.0 anunciada no README incorpora um processo de coleção de dez sites. Materiais de marca e dados privados de formulários não são incluídos como assets livres para reprodução. Licença do código não concede automaticamente direito às marcas, pessoas e imagens mostradas nos exemplos.

## Requisitos, custos e limites de plataforma

O README exige **Node 18+**, um ffmpeg completo e **playwright-core + Chrome** para verificação. Uma chave de serviço de geração é opcional: usar materiais próprios é um caminho documentado sem essa chamada paga. Isso não elimina custos de hospedagem, trabalho, modelos usados pelo agente ou produção dos materiais.

Há uma ressalva importante na própria fonte: o processo havia sido executado somente em Windows; os scripts procuram ferramentas em Windows, macOS e Linux, mas nenhum build no Mac é declarado. Encontrar um caminho de executável ou citar uma plataforma não equivale a compatibilidade testada. Não foram rodados doctor, instalação de dependências, geração de assets ou build nesta análise.

## Acessibilidade e desempenho: intenção e teste são diferentes

A referência `verify.md` descreve captura em diferentes posições de rolagem, contraste da página composta, elementos que nunca ficam opacos e vídeos que parecem travados. Também prevê modo de movimento reduzido, composição móvel e inspeção por teclado. O objetivo é útil, mas a documentação reconhece limites: amostragem pode não capturar o quadro mais claro; quadros que avançam não provam movimento suave; o navegador headless não reproduz integralmente decodificação iOS, toque ou modo de economia de energia.

Um relatório automatizado aprovado, portanto, não substitui testes em telefone real, leitura do conteúdo e navegação. Contraste, foco, semântica e alternativa sem movimento precisam continuar funcionais ao longo da experiência, não apenas no primeiro screenshot. A análise do Reel não executou essas verificações nem certifica acessibilidade ou performance de uma página específica.

## Plano próprio para um piloto

1. **Definir tarefa e conteúdo.** Escolher uma única história de produto ou serviço com fatos verificados, ação final e público. Planejar primeiro uma página que faça sentido sem animação. Não inventar números de clientes ou painéis para preencher a apresentação.
2. **Selecionar uma estrutura apropriada.** Comparar narrativa editorial, galeria ou apresentação de produto conforme o conteúdo real. Registrar a escolha e a razão; não usar a regra de diferenciação para prejudicar familiaridade ou clareza.
3. **Preparar assets e estados.** Registrar direitos de imagem, fonte, vídeo e marca. Desenhar abertura, ponto central e saída de cada seção, incluindo o estado estático para movimento reduzido e falha de mídia.
4. **Construir a versão sem efeitos.** Validar ordem de leitura, títulos, links, navegação e formulário. Confirmar destino de cada ação e tratamento de dados antes de adicionar uma camada visual complexa.
5. **Adicionar uma interação central.** Usar progresso de rolagem para um efeito que explique algo, como transformação de uma peça. Evitar longos trechos em que o usuário rola sem informação nova. A interação deve poder ser substituída por conteúdo estático compreensível.
6. **Planejar mídia para dispositivos.** Reduzir peso e resolução conforme a finalidade, testar carregamento e usar fallback. Enquadrar telefone separadamente em vez de apenas cortar a cena desktop. Não presumir reprodução automática ou decodificação igual em todos os navegadores.
7. **Validar por posições e modalidades.** Conferir início, transições e fim; teclado, foco visível, contraste sobre o quadro real, movimento reduzido e ausência de conteúdo escondido. Testar tela estreita e um telefone real. Guardar capturas e erros, sem tratar um contato visual como teste de interação completo.
8. **Revisar e publicar somente após aceite.** Conferir pacote final, links, arquivos, assets e logs. Documentar versão, limitações e recibo de implantação. A existência de um site em preview não garante funcionamento após publicação ou melhoria de conversão.

## Ferramenta possível e limites finais

Uma ficha própria pode reunir briefing, estrutura, inventário de materiais, estados, checklist de acessibilidade e resultados por dispositivo. Seria um registro de produção e revisão, não promessa automática de design original. Nenhuma página, pacote ou ferramenta nova foi construída neste relatório.

A conclusão confirma o projeto público e o fluxo documentado; não confirma que os exemplos tenham sido produzidos sem intervenção humana, que qualquer agente sempre obtenha o mesmo acabamento ou que o conjunto funcione no Mac. Transcrição é automática e a inspeção visual amostrada. Não houve comentário/DM para receber material, compra de créditos ou publicação de site. Fontes, mídia e hashes permanecem privados.
