# QUATRO PROJETOS PARA EDITAR VÍDEOS COM AGENTES DE IA

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DgXrxoChJEQ/
Duração: aproximadamente 54 segundos. Conferência: 01/12/2026.
Resumo por tempo e guia original; não é transcrição literal integral
nem o material que o autor oferece por direct.

1. RESUMO POR TEMPO
00:00–00:07 — Propõe quatro repositórios para edição com Claude Code/Codex.
00:07–00:21 — Apresenta Herk Edit Kit para revisar gravações, cortes e legendas.
00:21–00:30 — Mostra OpenFilm como edição assistida com controle da timeline.
00:30–00:38 — Cita OpenMontage no reaproveitamento de conteúdos longos.
00:38–00:49 — Destaca HyperFrames para animações e elementos gráficos.
00:49–00:54 — Convite para solicitar os links.
Nenhum comentário ou mensagem foi enviado.

2. LINKS ORIGINAIS E DIFERENÇAS

HERK EDIT KIT — https://github.com/nateherkai/herk-edit-kit
Kit de edição orientada por transcrição, com skills de cortes, narrativa,
legendas e motion. Usa HyperFrames; não é um editor independente completo.
O README pede Node 22+, Git, FFmpeg/ffprobe e Chrome/Chromium. Serviços
como ElevenLabs e Kie.ai são opcionais e podem exigir créditos.

OPENFILM — https://github.com/openfilm/openfilm
Edição compartilhada entre pessoa e agente, com timeline e ajustes visuais.
Há aplicativo desktop oficial e opção de skill. A instalação por agente
pede Node 22.2+ e FFmpeg. Geração por serviços externos pode custar à parte.

OPENMONTAGE — https://github.com/OpenMontageInc/OpenMontage
Sistema de produção com vários pipelines; vai além de cortar vídeos longos.
O README publica Python 3.10+, FFmpeg e uma linha atualizada de Node.
A escolha dos provedores e das fontes define os custos e recursos.
A documentação ainda contém URLs antigas sob calesthio, que redirecionam
para o projeto atual. Use o repositório original, não downloads de terceiros.

HYPERFRAMES — https://github.com/heygen-com/hyperframes
Criação e edição com HTML/CSS/JavaScript renderizados para vídeo. A CLI
pede Node 22.19+ e FFmpeg. Há skills, prévia e renderização local, além de
serviços opcionais. É alternativa de composição ao Remotion, não requisito
para continuar editando o MVP React que já entregamos.

3. POR ONDE COMEÇAR — MINHA RECOMENDAÇÃO

Se quer editar você falando para a câmera: teste Herk Edit Kit primeiro.
Se quer revisar tudo visualmente na timeline: avalie OpenFilm.
Se quer uma operação com várias etapas e provedores: avalie OpenMontage.
Se quer vídeos de animação e gráficos: teste HyperFrames.

Você não precisa dos quatro para produzir um vídeo. O kit Herk já usa
HyperFrames, e o MVP anterior já usa Remotion. Comece com um piloto e
adicione outra ferramenta somente se resolver uma necessidade concreta.

4. PREPARAÇÃO NO MACBOOK

Crie em Documentos a pasta Estudio de Video. Dentro dela, separe:
Originais/       suas gravações, preservadas.
Referencias/     exemplos e identidade visual.
Projetos/        cada ferramenta em sua própria pasta.
Exportacoes/     arquivos para revisão e versões finais.

Confira node -v, npm -v, git --version, ffmpeg -version e ffprobe -version.
Para OpenMontage, confira também Python. As versões mínimas diferem;
siga a documentação atual do projeto escolhido e mantenha o lockfile.
Nenhuma instalação ou alteração no seu Mac foi feita nesta conversa.

5. INSTALAÇÃO — ESCOLHA UMA OPÇÃO POR VEZ

A. HERK EDIT KIT
No Terminal, a partir da pasta Projetos:

git clone https://github.com/nateherkai/herk-edit-kit.git
cd herk-edit-kit
npm ci
npm run setup
npm test

Para testar o exemplo sem suas gravações:
npm run demo
cd video-projects/demo
npx hyperframes lint
npx hyperframes preview

Após conferir a prévia, encerre com Ctrl+C. O README fornece:
npx hyperframes render --quality draft --output renders/demo.mp4

B. OPENFILM
Aplicativo oficial e documentação: https://openfilm.dev/
Ou, no Terminal, instale a skill pelo comando publicado:
npx skills add openfilm/openfilm

No modo interativo do Claude Code, a alternativa publicada é:
/plugin marketplace add openfilm/openfilm
/plugin install openfilm

Escolha o fluxo que combina com sua instalação; não é obrigatório usar
aplicativo e plugin ao mesmo tempo.

C. OPENMONTAGE
Obtenha o original na pasta Projetos e siga o README:
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup

Se não houver make ou alguma dependência falhar, consulte a alternativa
manual no README. Não misture instruções de um fork com o original.
Configure apenas os provedores que deseja usar, sem expor chaves.

D. HYPERFRAMES
Para criar um projeto pela CLI:
npx hyperframes init meu-video
cd meu-video
npx hyperframes preview

Depois de revisar e encerrar a prévia:
npx hyperframes render

Para ensinar o agente, o README também publica:
npx skills add heygen-com/hyperframes

No seletor interativo, comece pelas Core Skills. Confira a documentação
para a variante de instalação específica da versão do seu agente.

6. FLUXO DO BRUTO AOS VÍDEOS CURTOS

1) Grave uma fala curta com uma mensagem principal e áudio inteligível.
2) Copie a gravação para Originais e trabalhe com arquivos derivados.
3) Peça transcrição com tempos e revise nomes e termos técnicos.
4) Peça proposta de cortes: pausas, repetições e erros. Preserve o sentido.
5) Escolha os trechos por mensagem completa, não apenas por duração.
6) Revise enquadramento vertical, tamanho das legendas e espaço para UI.
7) Adicione gráficos só quando ajudarem a entender a mensagem.
8) Confira todos os cortes e o áudio, inclusive transições e volume.
9) Exporte rascunho e depois versão final. Publicar é uma etapa separada.

7. QUATRO PROMPTS ORIGINAIS

HERK — EDIÇÃO
Use edit-video para analisar [ARQUIVO]. Faça transcrição com tempos e
proponha cortes de pausas e repetições, preservando os exemplos e o sentido.
Mostre a lista antes de renderizar. Use gravações existentes e não gere
assets pagos sem me consultar. Salve um rascunho em Exportacoes.

OPENFILM — AJUSTES VISUAIS
Monte um vídeo vertical de 30 segundos com [ARQUIVOS]. Proponha a sequência,
organize clips, legendas e áudio em um projeto editável. Mostre o rascunho
antes de exportar. Quero poder mover títulos e ajustar cortes na timeline.
Não altere os originais nem publique o resultado.

OPENMONTAGE — REAPROVEITAMENTO
Analise [VIDEO LONGO] e proponha três trechos de 20 a 45 segundos, com
início, fim, gancho fiel e mensagem completa. Identifique os tempos na
fonte e explique cada escolha. Primeiro confira qual pipeline e quais
provedores realmente estão disponíveis. Não ative serviços pagos sozinho.

HYPERFRAMES — GRÁFICOS
Crie um trecho vertical de dez segundos para explicar [CONCEITO], usando
texto curto, um gráfico simples e movimento intencional. Use dados que
eu fornecer, sem inventar estatísticas. Mostre storyboard, valide a
composição e entregue MP4 e projeto editável após revisar áudio e imagem.

8. COMO ISSO SE ENCAIXA NO NOSSO MVP

O MVP Remotion já entregue continua sendo a base funcional de animação.
Podemos reutilizar seu roteiro, cores e assets nas outras ferramentas,
mas os formatos de projeto não são todos equivalentes.
Não houve migração nem integração automática nesta análise.

A sequência recomendada agora é pegar uma gravação sua, testar a edição
com uma ferramenta e comparar qualidade, tempo e facilidade de correção.
Só depois vale decidir se mantemos Remotion ou adicionamos outro editor.

LIMITES E CONTEÚDO DO PACOTE
Este ZIP contém guia PDF/TXT e prompts, sem os quatro repositórios ou
instaladores. Os comandos foram conferidos nos READMEs, não executados
no MacBook. Recursos e instalação podem mudar. Ter código aberto não
significa que agentes, renderização na nuvem e serviços de mídia sejam
gratuitos. O vídeo é uma seleção de ferramentas, não uma lista exclusiva
de tudo que alguém precisa para editar.
```
