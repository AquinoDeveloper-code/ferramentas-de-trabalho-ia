# MIROFISH — COMO EXPLORAR REAÇÕES A UMA IDEIA COM IA

> Análise e instruções de referência. Confira os requisitos atuais do projeto original antes de instalar.

```text
Reel: https://www.instagram.com/reel/DgOAWC8SXPQ/
Referência citada na postagem: @ofelipemart
Duração: aproximadamente 51 segundos.
Conferência do projeto: 01/12/2026.

Este guia contém resumo por tempo e recomendações próprias. Não é uma
transcrição literal integral nem uma simulação executada.

1. RESUMO DO REEL POR TEMPO

00:00–00:10 — Apresenta MiroFish como simulador de reações a uma ideia.
A alegação de posição no ranking do GitHub é do autor; não foi verificada.
00:10–00:20 — Descreve a criação de personagens artificiais a partir do
contexto da ideia e suas interações em ambientes sociais simulados.
00:20–00:31 — Apresenta relatórios e conversas com esses personagens.
00:31–00:44 — O próprio vídeo ressalta que os participantes são IA e que
mudar o modelo pode mudar as opiniões; recomenda explorar perspectivas.
00:44–00:51 — Convite para compartilhar e pedir instruções de instalação.
Nenhum comentário ou mensagem foi enviado.

2. COMO FUNCIONA, SEGUNDO O PROJETO

Repositório original: https://github.com/666ghj/MiroFish

O fluxo reúne material inicial, constrói relações, configura agentes,
simula interações e gera um relatório. Há conversa posterior com agentes.

Requisitos publicados: Node.js 18+, Python 3.11 ou 3.12 e uv.
A configuração requer uma API de modelo compatível com OpenAI e Zep Cloud.
Variáveis: LLM_API_KEY, LLM_BASE_URL, LLM_MODEL_NAME e ZEP_API_KEY.
O README recomenda começar abaixo de 40 rodadas pelo consumo elevado.
O código aberto não elimina custos de API. O repositório usa AGPL-3.0.

3. PASSO A PASSO DE INSTALAÇÃO NO MACBOOK

Estas instruções combinam a obtenção do repositório com os comandos do
README oficial. Não foram executadas no seu MacBook.

1) Confira Git, Node/npm, Python compatível e uv no seu Mac.
2) Abra o Terminal e execute uma linha de cada vez:

cd ~/Documents
git clone https://github.com/666ghj/MiroFish.git
cd MiroFish
cp .env.example .env

3) Edite o arquivo .env localmente, conforme as instruções do projeto,
com as suas credenciais. Não compartilhe esse arquivo nem coloque chaves
no código público. Provedor e modelo precisam existir na sua conta.

4) Instale dependências e inicie:

npm run setup:all
npm run dev

5) Abra http://localhost:3000 no navegador do Mac.
O backend publicado no README usa a porta 5001.
Esses endereços são locais ao computador onde você iniciar o programa.

Se uma porta estiver ocupada, ajuste a configuração conforme o projeto.
Não confunda o original com forks que substituem provedores ou banco.
As instruções e os requisitos podem mudar: confira o README antes de instalar.

4. ROTEIRO DE UM PRIMEIRO EXPERIMENTO — RECOMENDAÇÃO ORIGINAL

Objetivo: encontrar objeções e situações de uso de uma ferramenta de
software antes de preparar entrevistas com clientes.

A) Escreva uma página com problema, público, solução, preço hipotético,
alternativas existentes e limitações. Marque o que é fato e o que é suposição.
B) Acrescente evidências reais, como entrevistas e reclamações públicas,
sem inventar pesquisas nem incluir dados pessoais desnecessários.
C) Defina um cenário curto e um orçamento de teste. Comece pequeno e
confira o consumo antes de aumentar agentes ou rodadas.
D) Peça um relatório de objeções, dúvidas e divergências.
E) Mude uma variável por vez, por exemplo público ou preço.
F) Se possível, repita com outra configuração ou modelo e compare quais
conclusões dependem das escolhas feitas.
G) Leve as hipóteses a pessoas reais por entrevista, demonstração ou teste
de oferta. Use comportamento observado para decidir o próximo investimento.

5. PROMPT ORIGINAL DE EXPERIMENTO

Quero explorar possíveis reações a uma ideia de software, sem tratar
agentes de IA como clientes reais.

Ideia: [DESCREVA A SOLUÇÃO].
Público: [QUEM ENFRENTA O PROBLEMA].
Preço hipotético: [VALOR E FORMA DE COBRANÇA].
Alternativas atuais: [COMO RESOLVEM HOJE].
Evidências disponíveis: [LINKS OU DOCUMENTOS].

Antes de iniciar, apresente as suposições, o número de agentes, as rodadas,
as limitações e a estimativa de consumo, quando disponível. Proponha
um piloto pequeno e aguarde minha confirmação desse orçamento.

Inclua perfis favoráveis, indiferentes e céticos, fundamentados nos
materiais fornecidos. Não invente dados de mercado para preencher lacunas.

No relatório, separe:
- Objeções e dúvidas geradas na simulação.
- O que está apoiado nos documentos fornecidos.
- Hipóteses sensíveis ao modelo, à população e ao preço assumidos.
- Cinco perguntas para entrevistar pessoas reais.
- Um teste simples de interesse e um de disposição a pagar.

Se mostrar percentuais, identifique-os como resultados exclusivos desta
simulação. Não interprete como intenção de compra da população real.

6. COMO ISSO SE ENCAIXA NOS NOSSOS PROJETOS

Fluxo recomendado:
Last30Days -> evidências e problemas observados -> MiroFish para explorar
objeções -> teste com clientes reais -> roteiro -> vídeo no Remotion.

Cada etapa tem uma função: pesquisa traz evidência externa; simulação
gera hipóteses; teste real verifica comportamento; vídeo comunica a oferta.
As ferramentas continuam separadas, sem integração automática.

7. COMO LER OS RESULTADOS

Mil agentes sintéticos não equivalem a mil entrevistas. Uma grande
quantidade de opiniões geradas não torna a amostra representativa.
Variações do modelo, dos perfis e dos documentos mudam a simulação.
Use o resultado para descobrir perguntas melhores, não para anunciar que
milhares de clientes validaram a ideia.

8. ARQUIVOS E FONTES

Este pacote contém guia em PDF/TXT e prompt copiável. Não inclui instalação,
credenciais, o código do MiroFish ou um relatório de clientes reais.
Fonte do vídeo: https://www.instagram.com/reel/DgOAWC8SXPQ/
Projeto original: https://github.com/666ghj/MiroFish
```
