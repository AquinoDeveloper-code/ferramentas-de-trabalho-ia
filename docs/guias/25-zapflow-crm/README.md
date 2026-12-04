# ZapFlow CRM WhatsApp

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
ZAPFLOW OS — WHATSAPP, CRM E AGENTES
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgdJoWRu7Hf/

1. IDENTIFICAÇÃO

A legenda de radaropensource descreve um CRM de WhatsApp aberto, com atendimento, funil, agenda e IA. A pesquisa encontrou matheusmongarde/zapflow, cuja descrição corresponde; a associação é inferida, pois a legenda consultada não identifica o repositório. Vídeo e áudio não foram verificados.

Foram consultados README, package.json e licença. Não houve auditoria completa, instalação, login ou conexão a número de WhatsApp. As capacidades do projeto são declarações documentais, não testes locais desta entrega.

2. COMO O MODELO FUNCIONA

Um canal recebe a mensagem, associa o remetente a um contato e mostra a conversa no atendimento. O CRM relaciona esse contato a oportunidades e compromissos. Regras ou um agente podem sugerir respostas ou executar ações se a integração e suas permissões permitirem.

A presença de IA não cria conhecimento confiável sobre o negócio. Um agente precisa de informações atualizadas, limites e transferência para humano. Mensagem recebida, resposta gerada, envio aceito e entrega confirmada são eventos diferentes.

3. PONTOS CONFERIDOS NO PROJETO

O package.json exige Node >=22.13 e lista scripts start, test, typecheck e build. O README apresenta instalação local, chaves próprias para provedores de IA e duas vias de WhatsApp: Baileys por QR, não oficial, e Meta Cloud API.

O README registra correção em 02/12/2026 para rotas com maiúsculas que permitiam acesso sem login. Se você já operava uma versão exposta afetada, siga a orientação do mantenedor sobre atualização e troca de credenciais. Isso é um aviso específico do projeto, não uma auditoria nossa nem prova de ausência de outros problemas.

Licença declarada: MIT. Nenhum código ou instalador do ZapFlow está incluído nesta coleção.

4. PILOTO NO MACBOOK

Crie uma pasta de trabalho separada. Com Git instalado:

git clone https://github.com/matheusmongarde/zapflow.git
cd zapflow

Registre git rev-parse HEAD. Leia a documentação e os scripts da revisão escolhida antes de executá-los. O caminho rápido indicado pelo mantenedor para Mac/Linux usa ./instalar.sh e depois npm start. O instalador pode instalar ou atualizar Node: confira suas ações antes de usar num Mac de trabalho.

O endereço local documentado é http://127.0.0.1:4180 . Ele só servirá depois de o processo iniciar no computador em questão. Este guia não abriu esse endereço nem iniciou o servidor.

Não trate o clone como instalação concluída. Confirme dependências, build, processo e funcionamento da interface, seguindo os comandos reais do projeto. Se houver erro, registre a mensagem e as versões em vez de executar correções genéricas que alterem outros projetos.

5. VALIDAR O CRM ANTES DE CONECTAR CANAIS

Use dados fictícios para testar cadastro, busca e alteração de contatos. Crie um funil pequeno e confira se mover uma oportunidade preserva seu histórico. Cadastre um compromisso fictício e confira fuso, duração e conflito.

Depois, revise usuários, acessos, política de dados e backup. Somente então escolha um canal e conta de teste. Não importe toda a base de clientes para aprender a interface.

6. QR E API OFICIAL NÃO SÃO EQUIVALENTES

Pareamento por QR via Baileys não é a Meta Cloud API. Não presuma garantias de disponibilidade ou autorização iguais. Confira os requisitos, termos e limites do canal escolhido e não use disparos indiscriminados como teste.

Para a API oficial, siga o onboarding atual da Meta e a configuração do projeto. Há requisitos de conta, permissões, webhooks e mensagens que precisam ser conferidos na documentação vigente; uma interface local não elimina essas etapas.

Não publique QR, arquivos de sessão ou tokens em repositórios, prints de suporte ou logs. Uma integração deve registrar origem e ID da mensagem para impedir processamento duplicado e conciliar falhas de entrega.

7. IA COM LIMITES CLAROS

Comece com sugestões revisadas por humano. Configure uma base pequena de fatos: produtos, preços autorizados, horários e regras de encaminhamento. Defina uma resposta para informação desconhecida e um critério de transferência.

Não permita que a mensagem do cliente altere as instruções do sistema ou revele dados de outros contatos. Separe texto recebido de comandos internos. Restrinja acesso a ações como mudar preço, confirmar pagamento, cancelar pedido ou alterar agenda.

Escolha o provedor e orçamento antes de ativar o modelo. Chave própria implica uso cobrado conforme o serviço contratado; “sem mensalidade do CRM” não significa IA, WhatsApp e servidor sem custo.

8. TESTES PROPOSTOS

Conversa: receber duas mensagens seguidas e verificar sua associação ao contato correto.
Deduplicação: repetir o mesmo evento e conferir que não cria contato, resposta ou ação duplicados.
Handoff: intervenção humana deve impedir resposta automática indevida até devolução explícita.
Envio: erro do canal deve ser visível, sem marcar como entregue.
Agenda: confirmar fuso e conflito com eventos fictícios.
Acesso: usuário sem permissão não deve consultar outro conjunto de dados.
Reinício: dados necessários devem persistir e o sistema deve recuperar estados pendentes.

Esses cenários são recomendações de avaliação, não testes executados aqui. Os scripts de teste presentes no projeto também não foram rodados nesta entrega.

9. HOSPEDAGEM E DADOS

Para operação contínua, o processo precisa permanecer ativo. Um servidor remoto e o Mac local são máquinas diferentes; abrir o navegador não mantém um backend desligado funcionando. Considere atualização, backup e restauração como parte da operação.

Não exponha a instalação na internet antes de conferir a revisão corrigida, autenticação e configuração de deployment. Use as instruções oficiais para domínio, HTTPS e persistência. Um teste local não comprova prontidão para produção.

Planeje retenção, exportação e exclusão dos dados e evite colocar conteúdo pessoal desnecessário em prompts externos. Ao usar provedores de IA, revise quais mensagens serão enviadas para processamento fora da máquina.

10. PROMPT ORIGINAL

Avalie matheusmongarde/zapflow na revisão identificada para meu negócio. Primeiro leia README, package.json, licença e histórico recente, registrando limitações e correções relevantes. Proponha um piloto local em pasta separada, com dados fictícios e sem conectar WhatsApp ou IA de produção. Explique o que o instalador altera antes de executá-lo. Diferencie Baileys por QR de Meta Cloud API. Planeje testes de contatos, funil, agenda, deduplicação, handoff e falhas de envio. Não importe clientes, envie mensagens ou exponha o servidor nesta fase. Separe evidências documentais de testes realmente executados e estime custos de infraestrutura e serviços externos.

11. FONTES E ESTADO

Legenda pública do Reel: referência editorial, associação ao projeto inferida.
Projeto: https://github.com/matheusmongarde/zapflow
README: https://github.com/matheusmongarde/zapflow/blob/main/README.md
Manifesto: https://github.com/matheusmongarde/zapflow/blob/main/package.json
Licença: https://github.com/matheusmongarde/zapflow/blob/main/LICENSE
Meta, plataforma WhatsApp: https://developers.facebook.com/docs/whatsapp/

ESTADO: guia de avaliação e piloto proposto. Sem código de terceiros redistribuído, instalação, teste funcional, conexão WhatsApp, importação de contatos ou mensagem enviada.

```
