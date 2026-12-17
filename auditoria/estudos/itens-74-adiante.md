# Estudos da rodada manual — itens74em diante

Relatórios próprios preparados para leitura no Obsidian. Este arquivo no GitHub não comprova cópia no diretório do Mac. Evidências privadas e limites constam nos relatórios.



## Item74 — Páginas de produto interativas: referência visual e cinco ferramentas

Fonte recebida: https://www.threads.com/share/BCRiwg0Za3 . O redirecionamento público resolveu para https://www.threads.com/@mazharadesign/post/Dg3hU6BD9TD, de @mazharadesign. Escopo desta análise: examinar a mídia pública real, identificar o que ela mostra e separar a referência visual das ferramentas sugeridas na legenda. Não houve instalação, criação de contas, comentário ou DM.

### Mídia e cobertura

Foi recuperado um vídeo de **9,00 segundos, 720×858 pixels e 30fps**, com **um stream de vídeo e nenhum stream de áudio** segundo FFprobe. Não há transcrição de fala a apresentar. A ausência de stream de áudio foi verificada tecnicamente; não se inferiu silêncio a partir de ASR vazio.

Foram inspecionados nove quadros distribuídos aproximadamente em0–8s, em prancha de contato, além de detalhes em1s e5s. A mídia é uma montagem com **oito interfaces em uma grade de duas colunas por quatro linhas**, e cada interface muda de aparência/produto ao longo do trecho. As posições e os tempos abaixo são referências para localizar exemplos, não uma alegação de inspeção de todos os270frames.

O post mostra exemplos de páginas, mas não uma sessão de edição, prompt, código-fonte ou execução identificável de cada ferramenta da legenda. A lista de ferramentas é uma sugestão do autor para construir esse tipo de resultado; o vídeo sozinho não comprova que cada exemplo tenha sido produzido por essas cinco ferramentas.

### O que aparece no vídeo

Na primeira linha, a interface da esquerda alterna consoles/produtos de jogos e cores fortes. Há referências visuais a PlayStation, Xbox, Nintendo e Steam Deck, com o objeto principal à frente de tipografia muito grande e outros elementos flutuantes. A interface da direita mostra uma composição de pratos de comida sobre uma bandeja circular, alterando nomes, cores e posicionamento; aparecem títulos como Bibimbap, Ramen e Momo.

Na segunda linha, a esquerda mostra uma página de vestuário de inverno: figura com casaco volumoso, paisagem montanhosa e etiquetas explicativas sobrepostas. No detalhe de1s aparece um casaco verde; no de5s, um casaco azul com óculos de proteção. À direita, uma página de molho muda a cor do fundo, a garrafa e os ingredientes. O detalhe de1s é verde com “Mild”, enquanto o de5s é vermelho com “Hot”.

A terceira linha reúne uma página de chocolates e outra de bebidas. O chocolate aparece ampliado, com embalagem, pedaços de produto, nome de sabor e cores coordenadas. Entre os exemplos legíveis estão Raspberry Rose, Blood Orange e Dark Sea Salt. Na página de bebidas, o copo fica entre partes de uma palavra em letras grandes; aparecem Hojicha, Matcha e Yuzu. O trecho alterna copos e títulos; não permite medir preparo, composição ou atributos comerciais dos produtos.

Na última linha, a esquerda apresenta uma motocicleta com “Cafe Racer” como título e controles aparentes para configurações. À direita aparece um veículo de três rodas em uma página rosa, com variações de enquadramento, textos promocionais e um preço ilustrativo. A gravação permite observar a mudança visual, mas não confirma que controles, compra, reserva, carrinho ou pagamento estejam operacionais.

Ao longo dos nove segundos, predominam tipografia em escala grande, produtos recortados ou renderizados em primeiro plano, transições cromáticas, rotação/deslocamento de objetos e elementos de interface ao redor. Como o material final é um vídeo achatado, não é possível concluir quais objetos são3D em tempo real, quais são imagens animadas e quais são sequências previamente renderizadas.

### As cinco ferramentas sugeridas e o que foi conferido

**PrettySites — https://prettysites.io.** A legenda sugere templates interativos, prompts e código. A página pública consultada respondeu HTTP200 e se apresenta como um catálogo de prompts para ferramentas de programação com IA, incluindo estrutura, arquivos de origem e mídia para adaptação. Seu fluxo anunciado é escolher um design, copiar o prompt e usá-lo em um construtor com IA. Isso confirma a proposta documental do catálogo, não o recebimento de um template específico, a licença de cada recurso ou sua execução local.

**Gemini — https://gemini.google.com.** A legenda o associa à geração de imagens de produto. A página pública respondeu HTTP200 e identificou o serviço Google Gemini. Nenhuma imagem foi gerada nesta análise. Não foram verificados modelo exato, plano, custo, direitos dos resultados ou qualidade de recorte/consistência de uma geração.

**Spline — https://spline.design.** A legenda o indica para objetos3D interativos. A página pública respondeu HTTP200 e descreve criação de3D para sites/aplicativos no navegador, integração com agentes e publicação/exportação. Essa documentação é mais ampla que a evidência visual deste post. Não foram criadas cenas, exportados arquivos nem testados desempenho, licença dos ativos ou compatibilidade com dispositivos.

**Motion — https://motion.dev.** A legenda o associa a animações suaves e scroll. A consulta automatizada à página retornou HTTP403. O nome e essa finalidade permanecem atribuídos à legenda; não se afirma validação documental atual ou versão específica com base nessa resposta.

**Claude Code — https://claude.com/product/claude-code.** A legenda o sugere para transformar prompts em sites funcionais. A consulta automatizada à página também retornou HTTP403. Não houve chamada autenticada, projeto gerado ou teste do agente nesta análise. O vídeo não registra uma sessão de Claude Code.

As páginas oficiais são evidência de apresentação dos serviços, não auditoria de implementação. Não foi localizado ou confirmado um repositório público específico para o conjunto dos oito exemplos. Também não foi verificada uma licença que permita redistribuir esses designs, fontes, marcas, modelos ou imagens. A referência visual não deve ser rotulada automaticamente como software open source ou pacote gratuito.

### Como transformar a referência em um piloto próprio

Um piloto pequeno pode usar uma única categoria de produto, uma página e uma interação central. Primeiro, definir hierarquia de conteúdo e um produto próprio ou licenciado. Preparar fundo, imagem e tipografia sem copiar marcas ou peças do vídeo. Registrar a origem e permissão de uso de cada ativo.

A implementação pode começar em HTML/CSS/JavaScript com uma troca de variante que altere imagem, título, cor e descrição. Só adicionar3D quando uma rotação ou configuração interativa trouxer utilidade ao usuário. Para mera mudança de cor e deslocamento, imagens2D animadas podem atender; essa é uma escolha de arquitetura proposta, não a técnica comprovada dos exemplos.

Separar o estado do produto dos efeitos visuais. A variante selecionada deve continuar compreensível por texto e funcionar com teclado. Prever comportamento de movimento reduzido, contraste, foco visível e alternativa para navegador/dispositivo sem aceleração3D adequada. Se houver preço e ação comercial, conectar a um fluxo real e distinguir claramente protótipo de compra funcional.

Depois, medir carregamento, tamanho dos arquivos e responsividade em celular comum. Conferir se transições mantêm o texto legível e se a página funciona sem animação. Guardar capturas antes/depois e testes de interação como evidência. Esses passos não foram executados aqui: são um método de reprodução a partir dos padrões observados.

### Aplicações e limites

O padrão visual pode servir a apresentação de catálogo, comparação de variantes, demonstração de embalagem e portfólio. Ele não demonstra aumento de conversão, velocidade, acessibilidade, funcionamento de pagamento ou adequação comercial. O vídeo é uma vitrine curta; não mostra jornada completa, código, processo de geração ou indicadores de resultado.

A análise do item74 está baseada em mídia real e pode ser concluída para esse escopo público. Continuam não verificados os arquivos originais dos exemplos, a combinação efetivamente usada para produzi-los, licenças individuais e qualquer execução local das ferramentas. HTML, mídia, frames e hashes são mantidos em armazenamento privado; o repositório recebe somente este relatório próprio. Entrega no Mac/Obsidian ou no Hub exige recibo separado.

