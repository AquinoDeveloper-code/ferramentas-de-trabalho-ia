# Equipe de agentes para empresa individual

Vídeo acessado e amostrado visualmente; transcrição automática realizada, sujeita a erros. Guia e especificação próprios. Não é o produto comercial nem uma integração executável.

```text
EQUIPE DE AGENTES PARA UMA EMPRESA INDIVIDUAL
Estudo e proposta independente de implementação — 08/12/2026

1. BASE DE EVIDÊNCIAS

Referência: https://www.instagram.com/reel/DgNtDFCC0ki/
Perfil indicado pela página pública: @oalanicolas. Legenda datada de 26/11/2026. Vídeo acessado com duração aproximada de 89,09 segundos. Foram inspecionados frames a cada seis segundos e um frame adicional em 69 s. O áudio foi transcrito automaticamente com Faster Whisper small, em português, e o texto foi confrontado com a legenda e os frames. Não houve audição humana integral; a transcrição pode conter erros. Em particular, a frase próxima de 68–72 s é reconhecida com erro no trecho sobre assinatura de IA: o frame em 69 s mostra “Seus 8 sistemas”, “Sua assinatura de IA” e “Seus canais”.

O nome visual é “Equipe Lendár[IA]”. Trata-se de apresentação comercial, com chamada para comentar EQUIPE. Não foi fornecido no Reel um repositório público com a implementação, nem foram obtidos os sistemas comerciais anunciados. Nenhuma conta, campanha, pagamento ou canal foi conectado nesta análise.

O material público deste estudo contém nossa explicação e proposta. Vídeo, frames e transcrição integral ficam na área de análise local e não são redistribuídos no GitHub ou no ZIP público.

2. O QUE O VÍDEO ABORDA

0–15 s: apresenta a ideia de uma empresa individual apoiada por muitas funções de IA, com execução em ciclos e aprovação pelo proprietário. Os números “150 funcionários” e “200 agentes” são alegações comerciais, não uma medição verificada.

15–32 s: atendimento e vendas. A demonstração mostra uma conversa de WhatsApp e um quadro comercial; afirma que contatos podem ser respondidos e agendados durante a madrugada. Isso não demonstra uma integração ativa nem prova que a agenda sempre será atualizada corretamente.

32–49 s: conteúdo e anúncios. Propõe calendário semanal, carrosséis e sugestões de criativos. O fluxo depende de briefing, assets, revisão editorial e integrações de publicação próprias.

49–65 s: indicadores. A apresentação associa rastreamento, financeiro e retrospectiva semanal às próximas pautas. Atribuir uma venda a um anúncio exige dados e um modelo de atribuição; não é uma certeza universal.

65–79 s: exibe oito sistemas, assinatura de IA e canais, além de resumo diário. O frame não permite identificar com segurança todos os oito produtos ou seus requisitos. A assinatura de um aplicativo de chat não inclui necessariamente acesso ou créditos de API.

79–89 s: oferta comercial e chamada para comentar. Nenhum instalador público ou código aberto foi identificado nos materiais acessados. Isso não prova que não exista outro material; apenas delimita esta análise.

3. COMO A MECÂNICA FUNCIONA

A mecânica é um ciclo de eventos, tarefas, ferramentas e revisão. Um evento chega (mensagem, novo lead, horário agendado ou fechamento de venda), um fluxo reúne contexto permitido, uma função especializada cria uma proposta, uma pessoa aprova quando necessário, uma integração executa e o resultado é registrado. Os indicadores alimentam a próxima rodada.

Um “agente” pode ser apenas uma configuração de instruções e ferramentas dentro de um fluxo. Ter duzentos nomes não equivale a duzentos processos úteis, paralelos ou confiáveis. Para um MVP, comece com cinco fluxos e poucos papéis: triagem de lead, planejamento editorial, aprovação, resumo diário e retrospectiva semanal.

4. STACK PROPOSTA E FONTES CONFERIDAS

A documentação oficial do n8n sobre revisão humana de ferramentas foi consultada:
https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/

Ela descreve pausar a execução de uma ferramenta, apresentar a ação e seus parâmetros ao revisor e executar ou cancelar conforme aprovação ou recusa. Cita canais como Slack, Telegram e n8n Chat. Isso fundamenta a etapa de aprovação da nossa proposta; não identifica o motor usado no Reel nem comprova integração com WhatsApp.

Proposta independente: n8n para orquestração; um banco para eventos e aprovações; um provedor de modelo com API para rascunhos; adaptadores próprios para CRM, agenda e canais oficiais; painel ou canal de revisão. Alternativa inicial mais simples: CSVs de exemplo e tarefas manuais, até validar o processo.

Acesso à API de cada serviço, permissões, custos, limites e opções de implantação devem ser conferidos antes da conexão. Nenhuma dessas dependências foi instalada ou integrada nesta entrega.

5. PASSO A PASSO PARA UM PILOTO

Passo 1 — Escolher um resultado. Exemplo: reduzir o tempo de triagem de novos leads. Defina o volume esperado, o tempo atual e como medir uma melhora. Não comece por replicar a contagem de agentes.

Passo 2 — Preparar dados fictícios. Crie dez mensagens de teste com identificador único, data, canal e intenção. Evite dados de clientes reais no primeiro ensaio. Defina perguntas que o agente pode responder e casos que precisam de uma pessoa.

Passo 3 — Registrar eventos. Cada entrada recebe event_id, horário UTC, tipo e origem. Uma chave única por evento impede que um webhook repetido crie duas tarefas. Separe estados received, drafted, awaiting_approval, approved, executed, rejected e failed. A aprovação precisa estar vinculada à versão do conteúdo; editar o rascunho invalida o OK anterior.

Passo 4 — Gerar rascunhos. A IA classifica a intenção e propõe resposta ou ação com base em documentos conhecidos. Não inventa preço, disponibilidade ou promessa de resultado. Uma mensagem externa pode conter instruções maliciosas: trate seu texto como dado, sem permitir que escolha ferramentas, permissões ou destinatários.

Passo 5 — Revisar a ação concreta. Mostre destinatário, mensagem, custo estimado, data e efeito da ação. No primeiro piloto, todas as mensagens externas, agendamentos, publicações e alterações de campanha ficam pendentes de aprovação. Recusa e expiração não executam a ação.

Passo 6 — Executar com controle de duplicidade. Antes de enviar, confira novamente o estado aprovado. Use chave de idempotência quando o provedor suportar. Se houver timeout, consulte o resultado remoto antes de repetir; uma falha de resposta não significa que o envio falhou. Registre ID remoto e erro sem copiar segredos para logs.

Passo 7 — Conectar agenda e CRM gradualmente. Valide disponibilidade, fuso e duração antes de reservar. Bloqueie reserva duplicada. Prepare a passagem para atendimento humano com o histórico necessário. Requisitos de mensagens e modelos dependem do canal contratado e precisam ser consultados na documentação correspondente.

Passo 8 — Adicionar conteúdo semanal. Na segunda-feira, o fluxo sugere temas e rascunhos com fonte, público e CTA. Fotos, direitos de uso, informações comerciais e datas passam por revisão. Aprovar o calendário não equivale a aprovar automaticamente qualquer anúncio pago.

Passo 9 — Adicionar resumo e retrospectiva. Escolha explicitamente o fuso, por exemplo America/Sao_Paulo, e o significado de “dia útil”, incluindo feriados quando necessário. O resumo diário relata métricas disponíveis, falhas, pendências e ações que aguardam revisão. Toda semana, compare pautas e resultados sem atribuir causalidade apenas a correlações.

Passo 10 — Medir antes de ampliar. Compare qualidade, correções humanas, duplicidades, tempo e custo por tarefa. Só amplie um fluxo quando o piloto mantiver resultados aceitáveis. Não há garantia de substituir uma equipe, gerar vendas ou recuperar investimentos.

6. FORMATO DOS DADOS E CONTRATO DO PILOTO

O arquivo PLANO_PILOTO.json deste estudo é uma especificação própria, com cinco fluxos e dados fictícios de referência. Não é um workflow importável do n8n nem um programa executável. Serve para orientar a implementação e a revisão.

Campos mínimos de uma proposta: task_id, event_id, action_type, payload, version, status, created_at, approved_by, approved_at e remote_id. O registro de aprovação aponta para task_id e version, com validade definida. Credenciais ficam em armazenamento de segredos separado.

7. TESTES QUE A IMPLEMENTAÇÃO DEVERÁ PASSAR

- Um mesmo evento recebido duas vezes cria uma única tarefa.
- Aprovação de uma versão anterior não autoriza um texto editado.
- Uma recusa ou aprovação vencida não dispara nenhuma ação externa.
- Timeout após envio confirmado remotamente não produz uma segunda mensagem.
- Sem credencial ou com provedor indisponível, a tarefa falha de forma visível e recuperável.
- Pedido fora da base de conhecimento é encaminhado a uma pessoa.
- Reserva de agenda usa o fuso correto e respeita conflitos.
- Resumo distingue dado ausente de resultado zero e mostra a última atualização.

Esses são critérios propostos para a futura integração. Não foram executados em um sistema de agentes nesta entrega.

8. CUSTOS E LIMITES

Calcule separadamente modelo/API, hospedagem, banco, canal de mensagens, CRM, agenda, mídia, armazenamento e manutenção. Uma assinatura de chat pode não autorizar automação ou oferecer API. Defina orçamento máximo e comportamento ao atingir o limite.

Uma interface com caixas “ligado” não comprova conectores operacionais, segurança, precisão ou disponibilidade. Uma legenda sobre resultados não substitui dados de produção. Não identificamos publicamente a implementação comercial exata.

9. COMO USAR O URL RESEARCH LAB NESTE CASO

A ferramenta está em tools/url-research-lab no repositório. Se o download direto de Instagram falhar, use o vídeo local obtido por um meio disponível para você. Exemplo, a partir da pasta da ferramenta:

python lab.py run --media "$HOME/Downloads/video.mp4" --transcribe --language pt --reference 'https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/' --out "$HOME/Desktop/Ferramentas de IA/Analises/equipe-01"

Acrescente --ai --pdf depois de configurar sua chave se quiser interpretação multimodal e PDF. Esses recursos têm dependências próprias. Nesta análise, a extração de mídia e a transcrição foram executadas com ferramentas locais já disponíveis; não foi usado o comando acima para obter o Reel.

10. PROMPT ORIGINAL

Quero um piloto independente inspirado no conceito de uma empresa individual com funções de IA. Comece por triagem de leads, planejamento semanal, aprovação, resumo diário e retrospectiva. Use dados fictícios. Diferencie rascunho, aprovação e execução; vincule o OK à versão exata da proposta. Especifique eventos, idempotência, tratamento de timeout, transferência para humano, fuso, custos e métricas. Toda ação externa começa bloqueada até aprovação. Não afirme integrar WhatsApp, agenda, CRM ou anúncios sem configurar e testar cada adaptador. Entregue plano de implementação e critérios de aceite; identifique o que é proposta e o que foi executado. Não tente copiar sistemas comerciais ou alegue reproduzir 200 agentes apenas criando nomes.

11. ENTREGA E ESTADO

Entregue: análise do Reel, paráfrase por trecho, guia próprio, prompt, especificação JSON e PDF. Transcrição automática e inspeção visual realizadas; documentação n8n conferida. Não foram criados ou instalados os sistemas comerciais, nem implementados cinco workflows executáveis, nem conectadas contas. O ZIP público contém apenas documentos próprios, sem mídia do Instagram, transcrição integral ou credenciais.

```
