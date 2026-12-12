# Prospecção com agentes locais (Ollama)

App que prepara a abordagem de leads do Instagram e do LinkedIn com modelos que rodam no seu computador. Os agentes leem o perfil, dão a nota, escrevem as mensagens e ensaiam a mensagem com um "lead simulado". **Nenhum agente envia mensagem**: você revisa, copia e envia à mão.

## Como usar

```bash
ollama pull qwen3:14b && ollama pull gemma3:12b && ollama pull bge-m3
cp apps/prospeccao/perfil.exemplo.json apps/prospeccao/perfil.json   # edite com a sua empresa
node apps/prospeccao/server.mjs                                      # abre em http://127.0.0.1:4330
```

Ou dê dois cliques em `apps/prospeccao/iniciar.command`.

A tela é uma lista de leads com o detalhe ao lado (no celular, uma coisa de cada vez):

1. **+ Analisar lead:** cole o link e o texto do perfil (ou use o favorito, abaixo). O lead aparece na lista com "Analisando agora" e depois com a nota.
2. **Para revisar:** cada lead mostra a nota, o resultado do ensaio e quantos pontos há a conferir. Ao abrir, vêm primeiro os pontos a conferir, depois as mensagens, que podem ser editadas e copiadas. **Salvar edição** atualiza também a linha da planilha.
3. **✓ Aprovar** ou **Descartar**. Filtros por prioridade e "Precisa de ajuste" ajudam a escolher.
4. **Aprovados:** **Copiar linhas para a planilha** copia todas de uma vez; cole na planilha e toque em **Já colei na planilha**.
5. **Encontrados:** os resultados das buscas, com a nota de encaixe de cada perfil.

## Descobrir clientes e mandar perfis com um clique

- **Descobrir:** informe o nicho e a cidade. O app abre no seu navegador uma busca do Google por perfis do Instagram, por empresas no LinkedIn ou por decisores no LinkedIn. Na página de resultados, clique no favorito **Mandar para a Prospecção**: os agentes fazem a triagem dos perfis, com nota de encaixe de 0 a 10 e motivo. Também marcam quem já está na sua planilha (`planilha_copia`) e quem está em `nao_contatar`.
- **Mandar para a Prospecção:** é um favorito (bookmarklet) que você arrasta para a barra de favoritos a partir do app. Num perfil do Instagram ou do LinkedIn, ele envia ao app o texto que está na tela e a análise começa sozinha. Ele não clica, não segue e não manda mensagem.
- **Por que não é automático:** buscadores bloqueiam robôs com desafios, e não se contorna desafio. Instagram e LinkedIn proíbem coleta automática e punem a conta. Por isso a busca e a abertura dos perfis ficam com você, no seu navegador; a leitura, a nota e a redação ficam com os agentes.

## Painel no Orca

`orca-plugin/` é um plugin do [Orca](https://github.com/stablyai/orca) com o painel "Prospecção": mostra o estado do app, analisa um lead, acompanha as etapas e mostra as mensagens para copiar. Para instalar, rode `orca plugin install apps/prospeccao/orca-plugin`. O Orca pede aprovação, porque o worker roda código Node para falar com o app em `127.0.0.1`.

## Os agentes

| Etapa | Modelo padrão | O que faz |
|---|---|---|
| Leitor | `qwen3:14b` (com prints: `gemma3:12b`) | Extrai nome, segmento, cidade, decisor, contato comercial e os sinais de dor do material |
| Cofre | `bge-m3` | Busca nas suas notas em Markdown (por exemplo, um cofre do Obsidian) os trechos que combinam com o lead |
| Pontuador | `qwen3:14b` | Dá de 1 a 5 em cada critério do `perfil.json`; a soma e a prioridade A, B ou C são calculadas em código |
| Redator | `qwen3:14b` | Escreve a dor provável, a oferta de entrada, dois follow-ups, a prévia da solução e o próximo passo, e as três partes da primeira mensagem: observação, hipótese e pergunta. O código monta a mensagem com a saudação e a apresentação (`apresentacao`) e garante a pergunta no fim. Os `exemplos` e `exemplos_ruins` do perfil guiam o tom. No LinkedIn, também o convite de conexão |
| Ensaio | `gemma3:12b` | Faz o papel do dono do negócio, que recebe muita mensagem de vendedor, e diz se responderia, com nota de 0 a 10 |
| Conferente | código | Confere linhas, caracteres, link, travessão, número que não está no material, palavras proibidas, apresentação, convite que repete a mensagem e follow-up sem pergunta |
| Revisão | os mesmos | Se a nota fica abaixo de `ensaio.nota_minima` ou alguma regra é quebrada, reescreve uma vez e ensaia de novo. Fica a melhor versão |

O Ensaio usa um modelo diferente do Redator de propósito: assim um não só concorda com o outro. O Ensaio é uma simulação que serve para pegar o que soa mal; ele não prevê a resposta real do lead.

## Configuração (`perfil.json`)

- **`empresa`, `remetente`, `o_que_vende`, `oferta_entrada`, `regras`, `proibidas`:** o que os agentes sabem da sua empresa e o que nunca podem dizer.
- **`canais.instagram` e `canais.linkedin`:** como escrever e os limites de linhas e caracteres; no LinkedIn também `max_nota_conexao`.
- **`pontuacao`:** os critérios, as faixas de A e B e se lead C recebe mensagem.
- **`modelos`:** qual modelo do Ollama faz cada papel.
- **`contexto.sempre`:** notas lidas inteiras em toda análise.
- **`contexto.busca`:** notas ou pastas indexadas para busca. Caminho relativo conta a partir da pasta do `perfil.json`, e `~` funciona.
- **`colunas_planilha`:** a ordem das colunas na linha copiada.
- **`pasta_analises`:** pasta privada onde cada análise vira um arquivo JSON, com a situação (para revisar, aprovado, descartado, na planilha). Vazio: os leads ficam só na memória e somem ao fechar o app. Escolha uma pasta fora do Git.

O `perfil.json` e a pasta `dados/` ficam fora do Git. Outro caminho pode ser passado em `PROSPEC_PERFIL`.

## Segurança e privacidade

- O app escuta só em `127.0.0.1`. Para abrir na rede, é preciso definir `PROSPEC_HOST` e `PROSPEC_SENHA`, esta com 16 caracteres ou mais.
- **Sem `pasta_analises`, os leads não são gravados em disco.** Ficam só na memória enquanto o app está aberto. Com ela, só o resultado da análise é gravado (arquivos com permissão 600 numa pasta 700); o texto colado e os prints nunca são gravados e saem da memória assim que a análise termina.
- Instagram, LinkedIn e outras redes não são abertos pelo app: eles pedem login e os termos proíbem coleta automática. O app usa só o que você colar.
- Os sites são lidos com tempo limite de 15 s e até 600 KB, só a página inicial.
- Texto do perfil que pareça instrução é tratado como dado.
- Uma análise roda por vez, com fila de até 10.

## Changelog

### 12/12/2026 · reescrever com Ollama e lista paginada
- **Como funcionava?** Quando o ensaio de um lead saía ruim depois da única rodada de revisão, o jeito era editar a mensagem à mão ou analisar o perfil de novo do zero. A lista mostrava todos os leads de uma vez.
- **Como está funcionando?** Cada lead tem o botão "Reescrever com Ollama", e a lista oferece reescrever de uma vez os leads com ensaio ruim (o lead simulado não diria "sim", ou daria nota abaixo de 5). A reescrita parte da versão escolhida e da reação a ela, faz até `ensaio.rodadas_reescrita` rodadas (2 se não houver) de Redator e Ensaio e fica com a melhor de todas as versões, inclusive a antiga. A situação do lead não muda. A lista mostra 10 leads por página.
- **Por que está assim agora?** O ensaio só ajuda se der para agir em cima dele. Refazer a análise inteira gastava uns 4 minutos lendo de novo o que já estava guardado. Com muitos leads, a lista sem páginas ficou comprida demais para revisar.

### 12/12/2026 · tela nova: lista de leads, revisão e cópia em lote
- **Como funcionava?** Uma página longa com formulário, andamento e histórico empilhados. Só dava para ver um lead por vez, o histórico ficava no fim da página e tudo sumia ao reiniciar o app.
- **Como está funcionando?** A tela virou uma lista de leads com abas (para revisar, aprovados, na planilha, descartados, encontrados), filtros e o detalhe ao lado. Cada lead mostra o que conferir antes de enviar, as mensagens editáveis e os botões de aprovar, descartar e copiar. Os aprovados são copiados para a planilha de uma vez. Com `pasta_analises`, as análises ficam guardadas.
- **Por que está assim agora?** A tela anterior foi considerada difícil de usar: o trabalho real é revisar vários leads, comparar e passar os bons para a planilha, e isso pedia uma lista, não um formulário.

### 12/12/2026 · descoberta, captura com um clique, mensagens montadas e painel do Orca
- **Como funcionava?** Era preciso copiar e colar o texto de cada perfil. O redator escrevia a mensagem inteira e às vezes esquecia a apresentação ou a pergunta no fim.
- **Como está funcionando?** O app ganhou a descoberta por busca no navegador com triagem pelos agentes, o favorito "Mandar para a Prospecção" e a mensagem montada em código a partir de observação, hipótese e pergunta, guiada por exemplos. Também ganhou o painel no Orca.
- **Por que está assim agora?** Nos testes, o lead simulado achava as mensagens genéricas, e as regras simples falhavam mesmo depois da reescrita. Buscadores e redes bloqueiam robôs, então a parte do navegador fica com a pessoa.

### 12/12/2026 · primeira versão
- **Como funcionava?** A prospecção era feita à mão ou com um agente pago na nuvem. Não havia como rodar a leitura, a nota e a redação localmente.
- **Como está funcionando?** É um app local com seis papéis em cima do Ollama: Leitor, Cofre, Pontuador, Redator, Ensaio e Revisão. Atende Instagram e LinkedIn e entrega a linha pronta para a planilha.
- **Por que está assim agora?** Para prospectar sem custo por uso e sem dado de lead saindo do computador, mantendo o envio manual que as redes exigem.
