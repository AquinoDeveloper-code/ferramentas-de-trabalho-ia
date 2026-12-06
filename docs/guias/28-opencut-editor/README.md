# OpenCut editor

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
OPENCUT — EDITOR ABERTO, CLASSIC E REESCRITA
Data: 05/12/2026
Referência: https://www.instagram.com/reel/DgktNLzBewr/

1. IDENTIFICAÇÃO

O Reel de bentoads foi acessado: aproximadamente 43,67 segundos, áudio com transcrição automática e frames amostrados a cada dois segundos. Não houve inspeção de todos os quadros. O nome OpenCut aparece na tela; repositório e site oficiais foram conferidos.

O vídeo apresenta uma alternativa aberta ao CapCut. Não foi verificada a afirmação de engenharia reversa nem equivalência de funções. Código aberto e interface semelhante não demonstram que um programa resulta de engenharia reversa de outro.

2. QUAL VERSÃO ESCOLHER

Na documentação atual, OpenCut está sendo reescrito. O README principal direciona quem quer usar hoje para classic, servido em opencut.app, e separa a reescrita em new.opencut.app. O repositório classic se identifica como arquivado e sem manutenção.

API de editor, plugins, MCP e modo headless aparecem no roteiro da reescrita. Não conte com essas integrações como prontas apenas porque foram anunciadas. O guia não comprova funcionamento de qualquer versão.

3. COMO AVALIAR SEM INSTALAR UM AMBIENTE DE DESENVOLVIMENTO

Comece pelo site oficial https://opencut.app/ e pelo acesso à beta oferecido ali. Confira a versão apresentada, permissões e condições atuais. Use um clipe próprio curto, sem conteúdo sensível.

Piloto proposto: importar dez segundos de vídeo, cortar um trecho, reorganizar dois clipes, adicionar um título simples, ajustar áudio quando disponível e tentar exportar. Se uma função não estiver presente na versão escolhida, registre a ausência; não presuma que esteja escondida ou que outro plano a libere.

Assista ao arquivo exportado num player independente e confira duração, resolução, áudio, legibilidade e reprodução no celular. Uma prévia correta não garante exportação correta. Não foi feito esse teste funcional nesta entrega.

4. INSTALAÇÃO LOCAL DA CLASSIC PARA ESTUDO

O README classic lista Bun e Docker/Compose; Docker é opcional para certos trabalhos de frontend, mas o fluxo completo documenta banco e Redis. Para estudar, obtenha o repositório separado:

git clone https://github.com/opencut-app/opencut-classic.git
cd opencut-classic

Registre git rev-parse HEAD e confira README e arquivos de configuração dessa revisão. O fluxo documentado inclui:

cp apps/web/.env.example apps/web/.env.local
docker compose up -d db redis serverless-redis-http
bun install
bun dev:web

O endereço de desenvolvimento informado é localhost:3000. Só estará disponível na máquina que executou o projeto, depois que o processo estiver ativo. Não sobrescreva um .env.local existente; confira seus valores e dependências antes de usar.

Esses comandos não foram executados nesta entrega. Instalar dependências de um projeto arquivado não prova compatibilidade com seu sistema atual. Não assuma que clonar fornece um aplicativo macOS pronto para abrir.

5. REESCRITA PARA QUEM QUER DESENVOLVER

Use o repositório principal OpenCut-app/OpenCut para estudar a arquitetura nova. Confira seus arquivos de ferramentas e requisitos atuais antes de preparar o ambiente. Não misture comandos, pacotes ou diretórios entre classic e reescrita.

O caminho documentado da reescrita usa proto e moon, diferente do fluxo Bun da classic. Exemplos do README incluem proto use e moon run web:dev; o primeiro pode instalar ferramentas fixadas pelo projeto. Não é um comando para executar dentro da pasta classic.

Não é necessário iniciar uma migração ou compilar a versão desktop para saber se o editor atende a uma edição básica. Valide primeiro o seu caso de uso e só invista em desenvolvimento se houver necessidade concreta.

6. COMO COMPARAR COM SEU EDITOR ATUAL

Monte uma tabela própria com funções essenciais: formatos de entrada, cortes, títulos, legendas, áudio, efeitos, projeto editável, exportação e recuperação de trabalho. Marque cada linha como testado, ausente ou não verificado na versão escolhida.

Use o mesmo material e objetivo de exportação. Compare resultado e tempo real de trabalho, sem assumir que popularidade ou número de estrelas significa maturidade. Não generalize uma demonstração bem-sucedida para arquivos longos, codecs diferentes ou todo hardware.

Verifique como o projeto é salvo e recuperado. Dados do navegador podem depender de perfil e armazenamento; confirme as opções atuais de exportação/backup antes de limpar dados ou mudar de computador.

7. AUTOMAÇÃO E IA

Um editor de timeline e um gerador por código são ferramentas diferentes. OpenCut é apresentado como editor; o demo Remotion desta coleção usa composição programada. Nenhum está integrado ao outro nesta entrega.

MCP é uma interface para expor ações a agentes, não garantia de que o editor automatize qualquer pedido em linguagem natural. A existência de roadmap não equivale a servidor MCP instalado e acessível.

Se futuramente integrar um agente, descreva operações permitidas, preserve o projeto original e valide a exportação. Não deixe um texto livre ser interpretado como autorização ampla para apagar arquivos ou publicar mídia.

8. LICENÇA E LIMITES

Os repositórios apontam licença MIT. Confira o arquivo da revisão que você efetivamente usar e preserve avisos ao incorporar código. Marca, fontes, mídia e dependências podem ter termos próprios.

Este ZIP não redistribui o código do OpenCut, mídia do Reel ou instaladores. Não promete ausência permanente de custos ou equivalência completa ao CapCut. Hospedagem e serviços externos, se usados, continuam tendo requisitos próprios.

9. CHECKLIST DO PILOTO

Entrada importou corretamente? Corte preservou áudio? Título apareceu na exportação? O resultado tem a duração esperada? É possível reabrir o projeto? Há diferença entre prévia e arquivo final? A versão utilizada está identificada? Quais funções continuam não verificadas?

Registre erros e contexto antes de procurar soluções: sistema, navegador, versão/revisão, tamanho do arquivo e formato. Não execute comandos de instalação de fontes não identificadas para “liberar” funções ausentes.

10. PROMPT ORIGINAL

Ajude a avaliar o OpenCut para meu fluxo de edição. Primeiro diferencie classic e reescrita com base na documentação atual e registre a revisão escolhida. Não apresente recursos de roadmap como implementados nem afirme equivalência total ao CapCut. Proponha um piloto com mídia própria e teste importação, corte, título, áudio, exportação e reabertura. Se houver necessidade de ambiente local, explique requisitos e comandos da versão correta antes de executá-los. Preserve originais, não sobrescreva configurações existentes e separe leitura documental de testes reais. Não conecte serviços nem publique mídia nesta fase.

11. FONTES E ESTADO

Reel: vídeo acessado, transcrição automática e frames a cada dois segundos; sem análise de todos os quadros.
Site: https://opencut.app/
Reescrita: https://github.com/OpenCut-app/OpenCut
README atual: https://github.com/OpenCut-app/OpenCut/blob/main/README.md
Classic: https://github.com/opencut-app/opencut-classic
README classic: https://github.com/opencut-app/opencut-classic/blob/main/README.md

ESTADO: guia de avaliação. Não houve instalação do editor, teste funcional, integração MCP ou exportação no OpenCut. Somente documentação própria no pacote público.

```
