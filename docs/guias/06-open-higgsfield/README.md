# OPEN HIGGSFIELD SKILLS — GUIA PARA PLANEJAR UM PRIMEIRO VÍDEO

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DgXrkXXhdmJ/
Duração: aproximadamente 75 segundos. Conferência: 01/12/2026.
Este guia traz resumo por tempo e recomendações próprias, sem reproduzir
integralmente a fala do autor. Não é o kit enviado pelo autor via direct.

1. RESUMO POR TEMPO
00:00–00:20 — Compara uma plataforma comercial de geração com alternativas.
00:20–00:31 — Menciona um desafio comunitário e disputa envolvendo o nome.
Essas alegações jurídicas não foram verificadas neste guia.
00:31–00:47 — Apresenta um conjunto de skills que organiza história,
imagens, animação, voz e legendas.
00:47–01:02 — Menciona agentes compatíveis e execução com GPU ou Colab.
01:02–01:15 — Convite para pedir o kit comentando HIGGS.
Nenhum comentário ou mensagem foi enviado. Preços comerciais citados
no vídeo não foram tratados como tabela atual de preços.

2. PROJETO IDENTIFICADO E DOCUMENTAÇÃO

https://github.com/mojomast/open-higgsfield-skills

É um pacote comunitário, não o serviço Higgsfield nem seus modelos
proprietários liberados. O README descreve 37 skills, incluindo
video-director, e execução por workflows do ComfyUI. Pesos são baixados
separadamente e possuem licenças próprias.

Configuração publicada: servidor ComfyUI acessível por HTTP, skills do
agente e preflight para conferir nós e modelos. A variável é COMFY_URL.
As faixas estimadas são 16/24/40 GB de VRAM; 16 GB não atende todas as rotas.
Há execução via Colab, sujeita à disponibilidade e ao custo de computação.
O projeto se declara inicial: não trate todos os workflows como validados
integralmente. Código original MIT não substitui licenças dos modelos.

3. COMO ISSO FUNCIONARIA NO SEU MACBOOK

Use o Mac para escrever o briefing, revisar cenas e organizar resultados.
Antes de escolher geração local, confira chip, memória e compatibilidade
dos modelos e nós usados. Memória unificada de um Mac não equivale a uma
GPU NVIDIA com a mesma quantidade de VRAM. Não foi comprovado neste guia
que o fluxo completo rode no seu Mac.

Para começar, recomendo um piloto pequeno com ComfyUI em GPU remota,
se você não tiver hardware local compatível. O Mac pode controlar o fluxo;
a geração pesada ocorre no servidor. Colab não garante GPU gratuita,
sessão contínua ou capacidade para todas as rotas.

4. PASSO A PASSO DE PREPARAÇÃO

1) Crie em Documentos a pasta Filme piloto e abra-a no seu agente.
2) Confira Python, FFmpeg, espaço livre e como acessará o ComfyUI.
3) Obtenha o projeto oficial, por exemplo no Terminal:

git clone https://github.com/mojomast/open-higgsfield-skills

4) Peça ao agente para ler o README atual e instalar as pastas de skills
no local adequado, preservando todas as skills existentes. Confira
conflitos de nomes antes de copiar arquivos.

No Claude Code, o README aponta .claude/skills/ no projeto ou
~/.claude/skills/ no usuário; no Codex, .agents/skills/ ou ~/.agents/skills/.
Confirme esses caminhos na versão do agente que você utiliza.

5) Configure o endereço real do ComfyUI na variável COMFY_URL. Se o
servidor rodar em outra máquina, localhost no Mac não aponta para ele.
Não publique um endpoint de controle aberto; use a conexão protegida do
seu provedor e mantenha tokens fora de arquivos compartilhados.

6) Solicite comfyui-preflight antes de enviar trabalhos. Instale somente
os modelos e nós necessários ao piloto. Estime download, armazenamento,
memória e tempo. Não baixe todos os modelos de uma vez sem necessidade.

7) Use video-director para propor roteiro, plano de cenas e orçamento.
No Claude Code, a documentação menciona /video-director. No Codex, mencione
$video-director. Você também pode pedir a skill pelo nome em linguagem natural.

8) Escolha primeiro uma imagem e um plano curto de vídeo. Revise rosto,
mãos, objetos, iluminação e composição antes de animar várias cenas.

9) Só execute a geração após revisar o plano e o limite de gasto. Guarde
prompts, sementes e versões dos modelos para tentar reproduzir resultados.
Não foi autorizada nem iniciada computação paga nesta conversa.

10) Revise o resultado completo e finalize a montagem. Para o Instagram,
planeje enquadramento vertical desde o início, em vez de depender apenas
de recorte. Adicione os títulos finais com tipografia controlada no
Remotion ou editor de capas, evitando letras defeituosas na imagem gerada.

5. PROMPT ORIGINAL PARA UM PILOTO

Use a skill video-director para planejar um vídeo de tecnologia de
10 segundos, vertical, sem exibir meu nome, idade ou profissão.
Conceito: uma ideia abstrata se transforma em um produto digital.
Visual: azul profundo, preto e luz ciano; três planos simples.
Sem narração nesta primeira versão.

Primeiro faça preflight do ComfyUI e informe os modelos e nós ausentes,
compatibilidade com a GPU, armazenamento e estimativa de consumo.
Não baixe pesos nem inicie renderizações pagas sem minha confirmação.

Proponha roteiro e storyboard. Depois, gere uma única imagem de referência
para revisão. Após aprovação, faça um teste curto de movimento antes
de produzir o vídeo inteiro. Preserve os parâmetros do teste.

Defina movimento, luz, câmera e som por plano. Evite texto dentro das
imagens geradas; deixe espaço para adicionarmos títulos no Remotion.
Entregue os clipes, configurações e uma montagem de prévia.
Liste falhas e verificações não realizadas, sem prometer consistência facial.

6. RELAÇÃO COM OS PROJETOS QUE JÁ FIZEMOS

Open Higgsfield Skills: geração de imagens e clipes com modelos.
Remotion: montagem, tipografia, animação por código e exportação.
Editor de capas: composição de fotos e textos em PNG.
Last30Days: pesquisa de temas antes do roteiro.

Fluxo proposto: pesquisa -> roteiro -> imagens/clipes -> revisão ->
Remotion -> capa. Ainda não há integração automática entre essas partes.
Este pacote não adiciona geração de IA ao editor offline de capas.

7. CUSTOS E LIMITES

Sem créditos do Higgsfield não significa sem despesas. Podem existir
custos do agente, GPU remota, armazenamento e tráfego. A quantidade de
skills também não garante que todas funcionem na mesma configuração.
As seções de status do README contêm descrições de teste diferentes;
valide a rota exata do seu piloto antes de planejar uma produção.

Este material não inclui pesos, ComfyUI, servidores, instalação no Mac,
o kit do autor ou um vídeo gerado com esse projeto. Inclui guia e prompts
originais. Confira licenças dos pesos escolhidos para uso comercial.

FONTE OFICIAL DO PROJETO
https://github.com/mojomast/open-higgsfield-skills
```
