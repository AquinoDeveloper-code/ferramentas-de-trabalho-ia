# OpenMotion

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
OPENMOTION — DA REFERÊNCIA AO PROJETO EDITÁVEL
Data: 05/12/2026
Referência: https://www.instagram.com/reel/DgkIIfyBF15/

1. IDENTIFICAÇÃO

A legenda pública de brunomilalves apresenta OpenMotion. O projeto nexu-io/openmotion e sua documentação foram confirmados. Vídeo e áudio do Reel não foram verificados. Não houve instalação, login, geração ou exportação nesta entrega.

O projeto descreve reconstrução de referências em motion editável, com marca e textos próprios. Isso não garante que qualquer link seja acessível ou que o resultado preserve todos os detalhes de qualquer vídeo.

2. CAMADAS DO SISTEMA

Skill: instruções para o agente seguir um fluxo.
Aplicativo/Studio: ambiente de edição e revisão.
MCP: interface que expõe operações ao agente.
Render: processamento que gera o arquivo final.
Provedores externos: serviços opcionais de geração, voz e música conforme a configuração.

Confundir essas camadas causa instalações incompletas. Ter um SKILL.md no disco não comprova runtime instalado, MCP conectado ou render funcional.

3. MECANISMO DA ADAPTAÇÃO

Referência acessível → evidências temporais → plano de cenas → roteiro e assets próprios → composição editável → revisão → render → verificação do arquivo.

Motion.md é o formato de guia de cenas descrito pelo projeto. Uma descrição da montagem, porém, não substitui assets, projeto executável ou teste de exportação. O resultado deve ser conferido em cada etapa.

A adaptação deve usar princípios de ritmo e narrativa sem copiar frases, voz, música ou imagens não autorizadas. Uma referência pública não concede automaticamente licença para reutilização comercial de sua mídia.

4. ESCOLHER UM CAMINHO DE INSTALAÇÃO

O README atual diferencia conexão Cloud MCP, cliente desktop e execução local a partir do código. Escolha um caminho e siga a documentação correspondente; não misture receitas antigas de npm com configuração cloud recente.

O package.json informa Node >=22.18, mas o README consultado pede Node 26.11.1 para executar o checkout. Use a versão de ferramentas indicada pela revisão escolhida, não somente o mínimo declarado no manifesto. Preview/exportação local também requerem navegador e FFmpeg/FFprobe conforme a documentação.

Antes de instalar, leia docs/install.md e docs/usage.md da revisão desejada. Confira escopo, autenticação, acesso aos arquivos e quais dados podem ser enviados a serviços externos. Este guia não executa a instalação.

5. CÓDIGO LOCAL PARA ESTUDO

Em pasta separada, o caminho documentado de source checkout usa:

git -c filter.lfs.process= -c filter.lfs.smudge= -c filter.lfs.required=false clone --depth 1 --single-branch --branch main https://github.com/nexu-io/openmotion.git
cd openmotion
npm ci
npm run build:studio
npm start

O clone evita baixar mídia LFS automaticamente. Confirme a revisão com git rev-parse HEAD e confira os scripts antes de executá-los. Preserve outras instalações e configurações existentes.

Abra a studioUrl ou previewUrl efetivamente impressa na inicialização. Não invente uma porta fixa ou confunda endereço do Mac com serviço da nuvem. Um processo local precisa continuar ativo para o endereço funcionar.

6. CONECTAR O AGENTE

Siga o caminho de configuração do seu host no projeto. Claude Code e Codex podem ter modos diferentes de registrar plugins e MCP. Para o source checkout, consulte a configuração manual e use caminhos absolutos reais quando exigidos.

Uma listagem de skills pode ser consultada pelo método documentado:

npx skills add nexu-io/openmotion --list

Essa ferramenta pode baixar/executar código de pacote: confira sua origem e comportamento antes de usar. Copiar skills não instala runtime nem registra MCP. O guia não presume que o OpenMotion esteja disponível nas ferramentas desta conversa.

Após conectar no seu ambiente, teste uma operação pequena de consulta, como listar templates. Só conte a conexão como validada após uma resposta real do servidor, não apenas por existir um arquivo de configuração.

7. PILOTO PRÓPRIO DE RECRIAÇÃO

Escolha um vídeo seu, autorizado ou um template com condições de uso adequadas. Para começar, use cinco a dez segundos e apenas duas ou três cenas. Um link inacessível deve virar pendência de entrada, não análise inventada.

Forneça marca, cores, logo autorizado, tipografia, mensagem, público e formato. Defina também o que deve mudar: história, texto, personagens e assets. Não basta trocar a cor de uma cópia quase idêntica e chamar de criação original.

Antes de produzir, revise uma tabela por cena: intervalo, função narrativa, composição, movimento, som e material necessário. Separe o que foi observado do que o agente inferiu. Amostras de frames não equivalem a assistir cada quadro.

8. ASSETS E CUSTOS

Use materiais próprios quando possível. Gere apenas o que faltar e confira o provedor, conta e orçamento antes de enviar um pedido. Código aberto não significa acesso gratuito a modelos, voz, música ou armazenamento de terceiros.

Mantenha um inventário de arquivos com origem, licença, versão e função na cena. Não use promessas de geração como se os arquivos já existissem. Um áudio de narração precisa ser ouvido e temporizado antes de fechar os cortes.

9. REVISÃO DO EDITÁVEL E DO MP4

Verifique se os textos continuam editáveis, assets estão presentes e mudanças de timing funcionam. Inspecione cortes, margens, fontes e alinhamento do áudio. Depois exporte e confira o MP4 num player independente.

Registre duração, resolução, fps e versão do projeto. Compare resultado com o briefing e com os princípios escolhidos da referência, não com uma promessa de reprodução perfeita. Se faltarem assets ou houver erro de render, mantenha o trabalho como pendente.

Uma integração futura pode aproveitar nossos guias de storyboard e motion, mas não existe ligação implementada entre o demo Remotion desta coleção e o OpenMotion nesta atualização. Não copie dependências de um projeto por cima do outro esperando compatibilidade automática.

10. PROMPT ORIGINAL

Avalie nexu-io/openmotion para adaptar uma referência autorizada à minha marca. Primeiro registre a revisão e diferencie skills, runtime, MCP, cloud e execução local. Explique requisitos e custos sem instalar automaticamente. Verifique se consegue acessar a mídia e declare a cobertura da análise. Proponha um piloto curto com cenas, roteiro e assets próprios; preserve apenas princípios narrativos e visuais da referência. Antes de gerar assets externos, liste dependências e orçamento. Entregue projeto editável e só declare vídeo concluído depois de exportar e verificar o arquivo. Se não executar, apresente como plano, sem afirmar conexão ou render bem-sucedidos.

11. FONTES E ESTADO

Legenda pública do Reel: referência editorial.
Projeto: https://github.com/nexu-io/openmotion
README: https://github.com/nexu-io/openmotion/blob/main/README.md
Instalação: https://github.com/nexu-io/openmotion/blob/main/docs/install.md
Uso: https://github.com/nexu-io/openmotion/blob/main/docs/usage.md
Manifesto: https://github.com/nexu-io/openmotion/blob/main/package.json
Licença Apache 2.0: https://github.com/nexu-io/openmotion/blob/main/LICENSE

ESTADO: guia de avaliação e piloto proposto. Sem instalação do OpenMotion, registro MCP, geração de assets ou exportação. Nenhum código, template ou mídia de terceiros redistribuído.

```
