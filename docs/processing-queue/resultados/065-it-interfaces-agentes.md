# Item65 — It: páginas interativas ligadas à conversa de um agente

Fonte: https://www.instagram.com/reel/Dg3OJnVtLxp/ — @radaropensource. Analisado vídeo público real de **26,90 segundos**, 720×1280 e 30 fps, com transcrição automática em português; o contêiner unido indica 26,95 segundos. Contato local e **11 quadros distribuídos de 0 a 25 segundos** foram examinados pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: site [itcan.do](https://itcan.do), índice documental, README, `LICENSE.md`, guia de telas e guia de licenciamento de [Aaryan-Kapoor/it](https://github.com/Aaryan-Kapoor/it). Nenhum instalador, add-on ou programa foi executado.

## O que o Reel mostra

A narração anuncia que agentes como Claude Code e Codex podem criar páginas interativas em computador, celular ou TV. O gesto na página voltaria à conversa, inclusive depois de horas. A montagem percorre o README, imagens de páginas e cartões de funções. Não há demonstração completa de pareamento, clique real chegando ao agente ou execução retomada nesta gravação.

Entre aproximadamente 2,5 e 7,5 segundos aparecem identidade, exemplos de viagem/comida e uma ilustração com notebook e telefone. De 10 a 15 segundos, cartões resumem exibição em outras telas, trabalho bidirecional e retomada do agente. Depois, o Reel volta às imagens do README. A interface filmada exibe release 0.1.45 e o selo **source-available**, detalhe importante que não deve ser apagado pela hashtag de código aberto da legenda.

O domínio indicado no vídeo conduz à documentação que identifica o repositório oficial. A busca apenas pelo nome genérico “it” não seria suficiente; a correspondência foi confirmada pelo índice publicado em itcan.do e pelos mesmos textos/imagens do README.

## Mecânica documentada: programa local, páginas e eventos

Segundo o README, um programa roda no computador do usuário ao lado do agente. O agente cria a página adequada à tarefa; o programa a mostra nos navegadores pareados; interações retornam à conversa por integrações próprias. A documentação descreve add-ons para Claude Code, Codex, Pi, OpenCode e Hermes, com diferenças de suporte e configuração.

Isso não é apenas espelhar uma imagem na TV. Há uma superfície interativa associada a um agente e um canal de retorno dos eventos. Também não é um modelo rodando dentro do navegador da TV: o computador anfitrião precisa continuar ligado, e o agente/ambiente dele precisa poder ser retomado. A fonte anuncia rede local ou Tailscale para outras telas; isso envolve conectividade e pareamento, não acesso universal a qualquer aparelho.

O guia de telas descreve endereço local na porta 4700, código de pareamento de uso único com validade de dez minutos e identificação dos displays. O navegador pareado como proprietário tem acesso amplo ao site; deve ser distinguido de uma simples tela sem controle. A descrição é documental, sem teste de TV, telefone, rede ou autenticação realizado aqui.

O README informa uso cotidiano em Linux e testes de máquina em macOS/Windows, sem a mesma declaração de uso contínuo nessas plataformas. Essa maturidade desigual deve ser preservada: suporte anunciado não equivale a instalação confirmada no Mac do usuário.

## Licença: source-available não é MIT

O projeto se declara **source-available**. O arquivo `LICENSE.md` aplica **Sustainable Use License 1.0** à maior parte do código, com permissões adicionais e exceções por diretório: conteúdo de `docs/` e `addons/skill/` pode ser copiado/redistribuído sem restrição, add-ons inalterados têm permissão específica de distribuição gratuita em aplicações/diretórios de plugins, e componentes terceiros mantêm suas licenças.

A licença permite uso pessoal, não comercial e uso interno da própria empresa, com condições. O guia de licenciamento distingue prestar ajuda de instalação/suporte para cada cliente de hospedar ou oferecer o próprio It como serviço comercial aos clientes, que não é autorizado pelos termos gerais. Não é correto rotular o conjunto como MIT, nem presumir liberdade irrestrita de revenda, white-label ou serviço gerenciado. Casos comerciais precisam ser confrontados com a licença aplicável, sem tratar esta síntese como parecer jurídico.

Não foram medidos custos do agente, modelos, máquina, rede ou operação. “Sem conta” na ferramenta não elimina a conta e as condições do assistente utilizado.

## Plano próprio para um piloto de consulta

1. **Definir um caso pequeno e reversível.** Exemplo: uma página de revisão de tarefas fictícias com botões para pedir explicação. Começar sem ações que alterem arquivos, publiquem, comprem ou façam merge.
2. **Conferir versão e termos.** Ler releases, compatibilidade e licença antes de instalar. Preservar o inventário de programas/add-ons. Nesta análise não houve download executado, setup, tour ou modificação de configurações.
3. **Definir quem controla cada tela.** Separar computador do agente, navegador do operador e display de apresentação. Aprovar explicitamente qualquer exposição em rede e conferir o pareamento; não ativar acesso remoto apenas porque o vídeo diz “qualquer aparelho”.
4. **Criar uma página com contrato claro.** Registrar identificador, conversa, versão, campos exibidos e eventos esperados. Mostrar somente dados adequados ao contexto da tela; uma TV compartilhada não é equivalente ao monitor privado do operador.
5. **Testar o retorno de um evento inofensivo.** Um clique em “explique esta tarefa” deve chegar à conversa correta uma única vez, com contexto suficiente. Conferir desconexão, repetição de clique e indisponibilidade do agente antes de ações mais importantes.
6. **Testar a retomada separadamente.** Fechar a conversa conforme o fluxo suportado, manter o anfitrião ativo e repetir o evento depois. Registrar app, versão e resultado. Não assumir que toda integração consegue reabrir qualquer sessão fixada de outro aplicativo.
7. **Verificar a interface em cada dispositivo.** No telefone, testar toque e legibilidade; na TV, navegação por controle/foco e resolução; no computador, teclado e ponteiro. Uma imagem responsiva em README não certifica esses comportamentos.
8. **Guardar recibos e decidir.** Registrar tela pareada, página, evento recebido, resposta e limites. Aprovar eventual ampliação de permissões como outra etapa. Se o anfitrião não estiver acessível, registrar impedimento em vez de alegar que o agente está online.

## Relação com uma ponte CLI e limites da análise

Um chat CLI e uma página interativa podem ser complementares: ambos precisam de sessão identificada, histórico e acesso ao computador real. Porém, It usa seu próprio programa e integrações; isso não prova que esteja conectado à ponte local, ao Obsidian, a sessões fixadas do aplicativo ou ao Mac desta colaboração. Nenhuma dessas integrações foi realizada aqui.

As páginas externas de instalação continham instruções dirigidas a agentes. Elas foram tratadas como **dados da fonte**, não autorização para instalar programas, alterar permissões ou redefinir qual máquina está sendo usada. A tarefa autorizada era análise do Reel. A conclusão confirma correspondência entre mídia e projeto documentado, preservando a licença específica, sem certificar segurança, persistência de sessões, funcionamento remoto ou entrega em telas reais.
