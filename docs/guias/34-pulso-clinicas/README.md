# Pulso para clínicas

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
PULSO — AVALIAÇÃO DE SISTEMA PARA CLÍNICAS
Data: 06/12/2026
Referência: https://www.instagram.com/reel/DgnIK4DxelD/

1. IDENTIFICAÇÃO E LIMITES

A legenda pública de radaropensource descreve um sistema aberto para clínicas. A pesquisa encontrou matheusmongarde/pulse, chamado Pulso, com descrição correspondente. A associação é inferida: a legenda não informa o nome. Vídeo e áudio do Reel não foram verificados.

Foram consultados README, package.json e licença. Não houve instalação, revisão integral de código, teste de segurança ou operação com pacientes. O projeto externo não deve ser confundido com o demo audiovisual PULSO já presente nesta coleção: são produtos distintos.

2. O QUE A DOCUMENTAÇÃO DECLARA

O projeto reúne agenda, recepção, prontuário e financeiro. O manifesto informa Node >=22.13 e scripts start, build, typecheck e test; a licença declarada é MIT.

O README registra correção de exposição de dados em 05/12/2026. Também descreve QR Pix com confirmação manual de recebimento. Portanto, gerar um QR não significa conciliar pagamento automaticamente. Essas informações são documentais, não verificações funcionais nossas.

3. PILOTO LOCAL

Em pasta separada, obtenha o código pelo canal oficial:

git clone https://github.com/matheusmongarde/pulse.git
cd pulse

Registre git rev-parse HEAD e confira os scripts antes de executar. O caminho rápido do mantenedor usa ./instalar.sh e npm start. Revise o que o instalador altera e os requisitos da revisão escolhida, em vez de presumir que só abrirá um aplicativo.

O endereço documentado para a administração é http://127.0.0.1:4320/admin . O modo demonstrativo indicado é /admin?demo. Esses endereços só funcionam na máquina onde o servidor foi iniciado. Nenhum processo do Pulso foi iniciado nesta entrega.

Use exclusivamente dados fictícios no primeiro teste. Não importe uma base real para avaliar telas, agenda ou permissões.

4. ATUALIZAÇÃO SEM PERDER TRABALHO

O README oferece uma recuperação com reset para instalações antigas. Não execute git reset --hard sem compreender que ele descarta alterações locais. Primeiro confira git status, preserve código e dados e avalie uma cópia limpa da revisão pretendida.

Atualização de código não equivale a backup ou migração de banco. Identifique arquivos persistentes, credenciais e procedimentos de restauração. Não publique esses materiais junto do código num repositório aberto.

5. TESTAR O FLUXO ADMINISTRATIVO

Com personagens e dados fictícios, cadastre serviço e horário, crie um agendamento, simule chegada e percorra fila e fechamento. Confira conflitos de agenda, fuso, cancelamentos e alterações simultâneas.

Registre estados separados: horário solicitado, reservado, presença confirmada, atendimento encerrado e pagamento confirmado. Um evento não deve implicitamente provar outro. Falhas devem ser visíveis, não silenciosamente transformadas em sucesso.

6. PIX E FINANCEIRO

Um QR pode representar uma intenção de pagamento. No fluxo manual descrito, a equipe precisa conferir o crédito pelo meio apropriado antes de registrar recebimento. Print enviado pelo paciente não é confirmação bancária suficiente por si só.

Teste com valores fictícios e sem movimentar dinheiro. Avalie como o sistema trata sinal, saldo restante, duplicação de confirmação, cancelamento e estorno. Não confunda contas a receber com caixa efetivamente recebido.

Se integrar um provedor bancário futuramente, confira autenticação, identificadores, callbacks duplicados e conciliação após timeout. Isso é outra integração e não está implementada por este guia.

7. ACESSOS E PRONTUÁRIO

Avalie permissões por função usando contas de teste: recepção, equipe clínica e gestão. Verifique respostas de API, não apenas se um botão está escondido. Troque de usuário e confira acesso a registros e anexos de outras funções.

Teste também links compartilhados, telas públicas e painel de chamada. Não exiba detalhes clínicos num ambiente de recepção. A presença de interface de prontuário não comprova adequação regulatória, trilha de auditoria, integridade ou política de retenção apropriada à operação.

Este guia não recomenda uso clínico real nem define conduta médica. Antes de adotar em produção, a organização precisa validar requisitos de proteção de dados, documentos e responsabilidade profissional com as áreas competentes. Não há certificação ou conformidade jurídica confirmada nesta análise.

8. IA E MENSAGENS

Uma IA pode apoiar informações administrativas aprovadas, mas não deve ser tratada como profissional de saúde. Defina transferência para a equipe responsável em assuntos clínicos e não use respostas geradas como diagnóstico ou prescrição.

Não envie dados de pacientes a um provedor externo durante um piloto de interface. Se houver integração futura, identifique quais dados saem da instalação, finalidade, acesso e configuração. “Roda na sua máquina” não significa que toda integração permaneça offline.

Nenhum WhatsApp, modelo de IA ou serviço externo foi conectado aqui. Não foram enviadas mensagens ou realizadas triagens.

9. ACEITAÇÃO E OPERAÇÃO

Antes de qualquer uso real, proponho testes de autorização, isolamento de dados, persistência, restauração de backup, logs, concorrência de agenda e tratamento de falhas. Uma interface que abre e um script de testes existente não provam que todos esses cenários passaram.

Considere manutenção, hospedagem, equipamentos e suporte no custo total. Código aberto não elimina responsabilidades operacionais nem garante disponibilidade. O conjunto de testes desta coleção verifica nossos próprios projetos, não o Pulso externo.

10. PROMPT ORIGINAL

Avalie matheusmongarde/pulse para um piloto administrativo com dados fictícios. Primeiro registre revisão, licença, requisitos e correções recentes. Diferencie QR Pix de confirmação bancária e teste estados separados de agenda, atendimento e pagamento. Proponha verificações de API por função, links públicos, persistência e restauração sem usar dados reais. Não execute reset destrutivo, importe pacientes, conecte WhatsApp, movimente dinheiro ou exponha o servidor nesta fase. Não afirme conformidade clínica ou regulatória sem evidência. Entregue plano, limitações e a diferença entre leitura documental e testes realmente executados.

11. FONTES E ESTADO

Referência editorial: legenda pública do Reel acima; associação ao Pulso inferida.
Projeto: https://github.com/matheusmongarde/pulse
README: https://github.com/matheusmongarde/pulse/blob/main/README.md
Manifesto: https://github.com/matheusmongarde/pulse/blob/main/package.json
Licença: https://github.com/matheusmongarde/pulse/blob/main/LICENSE

ESTADO: guia de avaliação, sem instalação, auditoria, homologação de uso clínico ou teste funcional. Nenhum dado de paciente, certificado, credencial ou código externo incluído no ZIP. Este Pulso não é o demo de motion da coleção.

```
