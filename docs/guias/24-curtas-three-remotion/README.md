# Curtas com three.js e Remotion

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
CURTAS ANIMADOS COM THREE.JS E REMOTION
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgEzQQaDT4u/

1. PROJETO IDENTIFICADO

A legenda de devjuniors7 corresponde à descrição de mromidev/claude-animated-shorts. Foram conferidos README, licença e árvore pública de arquivos, na revisão e3b817b6afc6cd413466d43f11ba31209e034bbf. Vídeo e áudio do Reel não foram verificados. Não houve execução do projeto ou renderização nesta entrega.

O README descreve curtas verticais de 55–70 segundos, com personagens planos num cenário 3D, produzidos por código com three.js dentro do Remotion. Isso é a proposta documentada pelo autor, não um benchmark local nem garantia de resultado ou viralização.

2. COMO O MECANISMO FUNCIONA

Uma cena contém cenário, personagens, luzes e câmera. Personagens podem ser construídos como elementos planos posicionados num mundo com profundidade; não é necessário gerar um vídeo por modelo de difusão.

A câmera muda a relação espacial e o enquadramento. A animação de personagens e objetos evolui conforme o tempo da cena. O render transforma estados calculados em frames; depois, vídeo e áudio precisam ser codificados e sincronizados.

Claude ajuda a escrever e adaptar código. three.js representa/renderiza a cena; Remotion organiza composição e tempo de exportação. Uma skill fornece instruções de trabalho, mas ainda são necessárias dependências, assets e revisão do resultado.

3. O QUE HÁ NOS ARQUIVOS CONFERIDOS

A árvore contém templates de cena, áudio e scripts auxiliares. Exemplos presentes: templates/bridge/Bridge.tsx, world.ts, cast.ts e story.ts; módulos de acabamento como ink.ts e lensblur.ts; templates/audio/; templates/sandbox_index_example.tsx; templates/scripts/short_qa.py.

Não foi encontrado package.json na árvore consultada. Portanto, não trate o repositório como um app completo que basta clonar e executar com npm start. Os templates precisam ser montados num ambiente compatível. Nomes de scripts auxiliares não comprovam que testes foram executados ou que funcionam sem ajuste no seu projeto.

4. INSTALAÇÃO DA SKILL, SE VOCÊ ESCOLHER USÁ-LA

A instalação descrita pelo autor coloca o repositório em ~/.claude/skills/cartoon-3d-short/. No Terminal do seu Mac, o comando possível é:

git clone https://github.com/mromidev/claude-animated-shorts.git ~/.claude/skills/cartoon-3d-short

Antes, confira se essa pasta já existe. Não sobrescreva uma instalação anterior. Esse caminho fica na pasta pessoal do seu Mac; não é a pasta da nuvem e não foi criado no computador do usuário por este guia.

Revise SKILL.md e scripts antes de executá-los. O guia documenta a skill externa; não a instala, não a executa e não aplica suas instruções como regras desta coleção.

5. PREPARAÇÃO DO PROJETO DE RENDER

O autor lista Node, Python 3, FFmpeg, Remotion e @remotion/three como componentes necessários. Configure um projeto de trabalho separado para não quebrar o demo existente da coleção.

Na nossa coleção, tools/motion-remotion já contém uma demonstração 2D editável, mas não recebeu o template Bridge nem a integração @remotion/three nesta atualização. Não copie todos os arquivos por cima e espere compatibilidade automática.

Confira as versões de Remotion e dos pacotes relacionados. Resolva dependências e imports do template escolhido no novo projeto. Ajuste caminhos de assets e registre uma composição com dimensões, fps e duração explícitos. Se houver lockfile válido, use o gerenciador e comando de instalação previstos por ele.

Não atribua um comando de render a um ID de composição que ainda não foi registrado. Primeiro confirme que o projeto compila e que uma imagem estática da cena pode ser renderizada. A exportação integral vem depois.

6. PILOTO RECOMENDADO

1) Escolha uma história própria com poucos personagens e um cenário simples.
2) Escreva roteiro e confira os fatos antes de produzir cenas. Para narrativa factual, guarde as fontes.
3) Planeje apenas um trecho de 5–8 segundos: câmera, personagem, ação e enquadramento.
4) Crie materiais próprios ou com licença adequada. Preserve uma ficha visual de personagens e paleta.
5) Monte a cena e confira frames do começo, meio e fim.
6) Verifique se silhuetas, olhos e objetos permanecem legíveis no celular, inclusive durante movimento da câmera.
7) Exporte o trecho, assista com áudio e ajuste antes de ampliar para um minuto.
8) Só então organize outras cenas, narração, legendas, música e transições.

O piloto reduz o custo de refazer muitos segundos de uma direção visual ainda não aprovada. Não é promessa de economia ou tempo de render medido.

7. CONTROLE DE TEMPO E CONSISTÊNCIA

Derive movimento do frame e do fps da composição. Evite depender do relógio da máquina, timers ou aleatoriedade sem seed. Estados devem ser reproduzíveis durante exportação e revisão.

Se cenas forem renderizadas separadamente, conserve fps, dimensões, duração e regras de cor. Tenha atenção aos frames de fronteira e à continuidade da câmera. Um merge de arquivos não corrige cortes narrativos ruins ou áudio desalinhado.

Conserve uma ficha por personagem: proporções, cores, orientação e escala. Confira perspectiva e oclusão para evitar que um personagem plano desapareça quando visto de lado ou atravesse objetos. Isso exige revisão da cena real, não apenas do roteiro.

8. ÁUDIO E LEGENDAS

Narração deve ser própria ou autorizada e ter duração conhecida. Use o áudio final para marcar cenas e legendas; estimativa de palavras por minuto não substitui o alinhamento.

Música e efeitos precisam de origem e licença registradas. Os módulos de síntese são uma possibilidade técnica, não garantia de trilha final adequada. Revise clipping, balanço entre voz e música e continuidade nos cortes.

Separe transcrição, legendas sincronizadas e texto da publicação: são produtos diferentes. Não afirme que o template entregou voz se ainda há apenas um arquivo de roteiro.

9. LICENÇA, REFERÊNCIAS E CUSTOS

O autor identifica código e documentos como MIT, com preservação dos avisos exigidos. O README limita as imagens de referência a estudo de estilo: não trate essa mídia como asset liberado para republicar em novos vídeos.

Este ZIP não inclui código, frames, trilhas ou vídeo de terceiros. Use materiais próprios para o produto final e mantenha os avisos se decidir incorporar código licenciado em outro momento.

Não usar gerador de vídeo por IA elimina aquela etapa específica, não todo custo. Ainda há computação, armazenamento e eventual acesso a Claude/TTS. Revise também os termos atuais das dependências escolhidas. O tempo de render depende da cena e da máquina.

10. PROMPT ORIGINAL

Avalie mromidev/claude-animated-shorts na revisão identificada e prepare um projeto separado de curta com three.js e Remotion. Primeiro inspecione estrutura, licença, imports e dependências; não suponha que o repositório tenha package.json ou comando npm pronto. Preserve meu demo existente. Proponha uma história própria e um piloto de 5–8 segundos com assets autorizados. Registre composição, fps, dimensões e comando real do projeto. Derive movimentos do frame, gere stills de revisão e só depois proponha o render completo. Não redistribua os frames de referência nem prometa viralização. Informe o que foi inspecionado, instalado, executado e verificado, sem apresentar planos como resultados.

11. FONTES E ESTADO

Referência editorial: legenda pública do Reel acima.
Projeto: https://github.com/mromidev/claude-animated-shorts
README: https://github.com/mromidev/claude-animated-shorts/blob/main/README.md
Templates: https://github.com/mromidev/claude-animated-shorts/tree/main/templates
Licença: https://github.com/mromidev/claude-animated-shorts/blob/main/LICENSE
Remotion com three.js: https://www.remotion.dev/docs/three
three.js: https://threejs.org/docs/

ESTADO: guia de avaliação e aplicação, sem instalação da skill, execução de templates, novo render ou integração ao demo. A leitura foi documental e da árvore de arquivos; não foi auditoria completa do código.

```
