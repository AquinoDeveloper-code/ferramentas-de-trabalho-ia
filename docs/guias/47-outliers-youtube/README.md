# Outliers YouTube

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
OUTLIERS — PESQUISA DE VÍDEOS ACIMA DA MEDIANA
Data: 08/12/2026
Referência: https://www.instagram.com/reel/DgDaMhoB09k/

1. IDENTIFICAÇÃO

O vídeo de yannpratali.ai foi acessado, aproximadamente 32,13 segundos. Foram examinados frames a cada três segundos e um frame adicional no encerramento para ler o link. Áudio não foi analisado e não houve inspeção de cada quadro.

A tela identifica criscatalyst/creator-skills e o plugin outliers. Foram consultados READMEs do projeto e da skill, sem instalar ou executar seus scripts. A skill foi estudada como objeto da análise, não aplicada nesta conversa.

2. COMO A COMPARAÇÃO FUNCIONA

A documentação define score = views do vídeo dividido pela mediana de views de uma amostra dos últimos trinta uploads do canal. O README também descreve filtros de idioma/categoria/formato e requisitos de API.

Exemplo próprio e fictício: vídeo com 200.000 views e mediana de 10.000 produz razão 20. Isso significa vinte vezes aquela mediana amostral, não vinte vezes mais probabilidade de sucesso ou receita.

Se a mediana for zero, a razão é indefinida. Com poucos vídeos ou números incompletos, registre a limitação em vez de fabricar uma base. Uma amostra pequena pode variar bastante e não representar o comportamento habitual.

3. LIMITES ESTATÍSTICOS E EDITORIAIS

Views crescem com o tempo. Comparar um vídeo antigo com uploads muito recentes pode distorcer a razão. Considere idade, formato, duração, assunto e diferenças de distribuição, sem atribuir uma causa única.

O detector é uma triagem. Ele não prova por que alguém clicou, qual retenção ocorreu ou quanto o canal ganhou. Um caso extremo pode ser exceção; não use apenas os vencedores para estimar sua chance de sucesso.

4. TRANSCRIÇÃO NÃO É VÍDEO INTEGRAL

O README consultado informa recuperação dos primeiros 8.000 caracteres por transcrição, quando disponível. Portanto, a alegação de ler a transcrição inteira não deve ser tomada como garantia do fluxo documentado.

Uma transcrição parcial pode perder conclusão e ressalvas. Transcrição também não descreve toda a imagem, montagem ou thumbnail. Marque o que foi analisado e evite explicar visualmente um trecho não visto.

Se só houver título ou transcrição incompleta, as variantes precisam ser rotuladas com essa limitação. Não invente exemplos ou resultados pessoais para tornar um título mais atraente.

5. INSTALAÇÃO DOCUMENTADA

Dentro do Claude Code, a documentação do projeto oferece marketplace e plugins individuais:

/plugin marketplace add criscatalyst/creator-skills
/plugin install outliers@creator-skills

Esses são comandos internos da sessão, não comandos comuns de Bash. Confira versão, escopo e arquivos antes de instalar. O runtime Python e suas dependências também precisam ser configurados conforme o README da revisão escolhida.

A skill exige uma chave da YouTube Data API. Para instalação por plugin, o README orienta armazenamento em ~/.config/outliers/.env, separado da pasta substituída nas atualizações. Não coloque chave em repositório público, print ou prompt.

Não foi criada chave, configurado plugin ou consultada API do YouTube nesta entrega. A disponibilidade e o consumo de quota devem ser conferidos na conta e nas regras atuais; não foi validada promessa de custo total zero.

6. PERSONALIZAÇÃO SEM ALTERAR REGRAS GLOBAIS POR ACIDENTE

O projeto descreve leitura de ~/CLAUDE.md para conhecer nicho e voz. Revise esse arquivo antes e não o sobrescreva com material de terceiros. Uma configuração global pode afetar outros projetos.

Para o piloto, forneça briefing mínimo: público, assunto, tom, o que você realmente faz e afirmações que pode sustentar. Não invente experimentos pessoais ou ofertas para imitar um título estrangeiro.

7. PILOTO DE PESQUISA PROPOSTO

Escolha um tema de tecnologia, como edição por código. Pesquise uma pequena amostra, guarde IDs, datas de publicação/coleta, views e base de comparação. Preserve a lista de vídeos usados na mediana.

Não envie um resultado “20x” sem mostrar denominador, tamanho da amostra e limite de idade. Registre falha de transcrição ou dados ausentes. Volte às fontes antes de transformar um caso em roteiro.

Este piloto é proposto, não executado. Nenhuma oportunidade de mercado foi validada pela presente entrega.

8. ADAPTAR PARA UMA IDEIA ORIGINAL

Extraia uma pergunta ou estrutura narrativa e crie outro exemplo com sua experiência e dados verdadeiros. Tradução literal de um vídeo não cria necessariamente contribuição original nem permissão para reutilizar sua mídia.

Três propostas nossas, ainda não testadas, para o tema “editar por código”:
- “O que um teste de dez segundos revela sobre sua edição automática?”
- “Por que conferir o MP4, além da prévia?”
- “Como separar roteiro, render e publicação num projeto de vídeo?”

São pautas editoriais, não títulos previstos para viralizar. Só use formulações de experiência pessoal se o experimento realmente acontecer.

9. APLICAÇÃO NA COLEÇÃO

Combine pesquisa com os guias de storyboard e documentário. O demo Remotion pode apoiar um episódio próprio, mas não está integrado ao detector. Selecionar uma pauta não gera seu vídeo.

Registre descoberta, evidência, hipótese de interesse, custo de produção e decisão editorial. Popularidade de outra língua não comprova uma janela sem concorrência no Brasil; essa hipótese exige pesquisa específica.

10. PROMPT ORIGINAL

Avalie outliers de um tema sem prometer viralização. Registre a revisão da skill, requisitos e configurações antes de instalar. Para cada candidato, mostre views, mediana, amostra, idades e lacunas; trate mediana zero como indefinida. Informe se a transcrição está truncada ou ausente e não atribua causalidade sem evidência. Proponha três pautas/títulos próprios adequados ao meu nicho, sem inventar experiências, resultados ou ofertas. Não altere ~/CLAUDE.md, crie chave ou execute pesquisa nesta fase. Diferencie plano, dados coletados e conclusões verificadas.

11. FONTES E ESTADO

Reel: vídeo acessado, frames amostrados; áudio não analisado.
Projeto: https://github.com/criscatalyst/creator-skills
Skill: https://github.com/criscatalyst/creator-skills/tree/main/skills/outliers
README da skill: https://github.com/criscatalyst/creator-skills/blob/main/skills/outliers/README.md

ESTADO: guia de avaliação e pautas próprias propostas. Sem instalação, chave criada, consulta YouTube, pesquisa de mercado, título testado ou vídeo gerado. Nenhum código ou mídia de terceiros redistribuído.

```
