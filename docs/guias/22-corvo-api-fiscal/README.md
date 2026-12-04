# Corvo API fiscal

Estudo baseado na legenda pública. Não é transcrição nem integração funcional.

```text
CORVO NFS-E — API FISCAL E INTEGRAÇÃO COM AGENTES
Data: 04/12/2026
Referência: https://www.instagram.com/reel/DgfueGit7a-/

1. IDENTIFICAÇÃO E EVIDÊNCIAS

A legenda pública de radaropensource anuncia uma API fiscal aberta com MCP. A pesquisa encontrou corvo-technology/corvo-nfse, cuja descrição corresponde ao anúncio; a associação é uma inferência, pois a legenda consultada não contém o nome ou link do projeto. Vídeo e áudio não foram verificados. Este guia não é transcrição nem teste de emissão.

Fonte do projeto: https://github.com/corvo-technology/corvo-nfse

Na documentação consultada, NFS-e é o produto em produção. NF-e e NFC-e estão disponíveis em teste e a produção permanece bloqueada por padrão. São documentos com fluxos e requisitos distintos; não interprete a menção aos três como cobertura universal de emissão em produção.

2. MECANISMO

O projeto documenta REST, MCP, processamento assíncrono e consulta de status. O recebimento de uma solicitação não é autorização fiscal. Sua aplicação precisa acompanhar o resultado final e distinguir erro, rejeição e autorização.

O agente é uma interface para pedir operações; não se torna responsável por determinar corretamente o enquadramento fiscal apenas por usar MCP. Uma simulação de tributos também não significa documento emitido nem comprova conformidade para toda operação.

3. CAMINHO DE AVALIAÇÃO LOCAL

O início rápido do projeto exige Docker com Compose v2 e Node.js 24. Os comandos de obtenção e configuração descritos pelo mantenedor são:

git clone https://github.com/corvo-technology/corvo-nfse.git
cd corvo-nfse
node scripts/setup-env.mjs

Antes de executar, confira os arquivos da revisão escolhida. Registre git rev-parse HEAD e leia README, SELF_HOSTING.md, deploy/README.md e docs/fiscal/limitations.md. A branch principal pode mudar depois desta análise.

O ambiente local documentado é iniciado com:

docker compose --env-file deploy/.env.local -f deploy/docker-compose.yml -f deploy/docker-compose.local.yml up -d --build --wait --wait-timeout 180

Esse comando baixa dependências e inicia vários serviços. Não foi executado nesta entrega. Não cole os comandos em uma pasta de outro projeto nem altere arquivos de ambiente que não conferiu.

4. TESTE SIMULADO VERSUS HOMOLOGAÇÃO

O projeto distingue provedor fake, que simula, de integração com sistemas de teste governamentais. Para NFS-e, o provedor sefin é o padrão e exige certificado A1 mesmo em teste. Confira NFSE_TEST_PROVIDER e as demais configurações no SELF_HOSTING.md antes de iniciar qualquer fluxo.

Para uma primeira avaliação, proponho usar apenas simulação local com dados fictícios. Configure explicitamente o provedor fake conforme a revisão escolhida e confirme, no código e nas configurações efetivas dos serviços, que não haverá envio externo. Não basta presumir que o nome “teste” significa ausência de comunicação com órgãos fiscais.

Simulação verifica comportamento da aplicação. Homologação verifica integração num ambiente próprio de testes. Nenhuma das duas comprova, sozinha, correção fiscal de operações reais.

5. COMO INTEGRAR AO SEU SOFTWARE

Um adaptador no backend deve receber uma intenção de negócio e produzir uma solicitação fiscal com versão, identificador e dados validados. Evite ligar diretamente um texto livre do agente a uma operação de emissão.

Fluxo sugerido: operação comercial → validação dos dados → prévia de cálculo → revisão dos parâmetros → aprovação da solicitação exata → envio → acompanhamento → arquivo do resultado.

Mantenha o ambiente e a empresa emissora explícitos em cada registro. A aprovação proposta deve corresponder ao conteúdo exato: emitente, destinatário, valores, serviço/produtos e ambiente. Qualquer alteração relevante exige nova revisão antes do envio.

Se houver timeout, consulte o estado da solicitação antes de tentar novamente. Use a idempotência conforme o contrato da versão e mantenha o vínculo entre pedido comercial e documento fiscal. Um status HTTP de aceitação ou item em fila não pode ser mostrado ao usuário como nota autorizada.

6. MCP PARA AGENTES

Antes de conectar um cliente MCP, confira autenticação, ferramentas expostas e ambiente de destino. Comece por leitura e simulação. Mantenha operações que alteram dados separadas das consultas e identificadas na interface.

Não entregue certificado, senha do certificado ou chave de produção ao modelo em texto livre. O backend deve gerir credenciais e acessos. A existência de MCP não exige que qualquer agente possa emitir ou cancelar sem limites.

Esta coleção não configura MCP para o Corvo. Os guias de skills da Anthropic também não instalam esse servidor automaticamente.

7. MATRIZ DE ACEITAÇÃO PROPOSTA

Dados inválidos: devem ser rejeitados com erro compreensível, sem avanço indevido de estado.
Reenvio: uma repetição da mesma intenção não deve gerar documento duplicado.
Timeout: resultado desconhecido deve ser conciliado antes da retentativa.
Webhook repetido ou fora de ordem: não deve regredir um estado final sem regra explícita.
Consulta: deve distinguir simulado, aguardando processamento, rejeitado e autorizado.
Isolamento: uma empresa/conta não deve acessar documentos de outra sem autorização.
Arquivos: conferir relação entre pedido, resposta, XML e representação visual disponíveis.
Cancelamento: testar separadamente os estados e regras suportados, sem assumir que toda nota pode ser cancelada a qualquer momento.

São cenários sugeridos para implementação e teste; nenhum foi executado contra o projeto nesta entrega.

8. PARÂMETROS FISCAIS E OPERAÇÃO REAL

Não há neste guia indicação de alíquota, classificação ou procedimento fiscal para uma empresa concreta. Antes de usar dados reais, valide a operação, o regime, o município/UF e os campos exigidos com seu responsável contábil e a documentação oficial aplicável. A cobertura declarada por um software não substitui essa validação.

Homologação e produção devem ter configuração, registros e credenciais identificáveis. Guarde documentos e trilhas de eventos conforme as obrigações aplicáveis ao seu caso. Redija logs para diagnóstico sem expor certificados, senhas ou dados pessoais desnecessários.

9. LICENÇA E CUSTO

O repositório identifica licença AGPL-3.0-only. Ela não equivale à MIT desta coleção. Antes de modificar, distribuir ou oferecer uma versão em rede, examine os termos da licença e suas obrigações de disponibilização de código correspondentes. Este guia não incorpora código do projeto.

Mesmo com hospedagem própria, estime servidor, armazenamento, backups, monitoramento, atualizações e manutenção. Licença de código aberto não elimina custo operacional nem cria suporte contratado.

10. PROMPT ORIGINAL

Estude a revisão identificada de corvo-technology/corvo-nfse para possível integração ao meu backend. Primeiro informe o commit, a licença e as limitações atuais por tipo de documento e ambiente. Leia README, SELF_HOSTING, deployment e limitações fiscais. Proponha apenas um piloto local com dados fictícios e provedor simulado, sem certificados ou envio governamental. Descreva contratos, estados, idempotência, conciliação após timeout, isolamento entre empresas e autenticação de webhooks/MCP. Não recomende alíquotas para uma operação real sem dados e fontes adequados. Não instale dependências, conecte produção ou emita/cancele documentos nesta fase. Diferencie documentação, leitura de código e testes realmente executados.

11. FONTES E ESTADO

Legenda pública do Reel: referência editorial, associação ao Corvo inferida.
Projeto: https://github.com/corvo-technology/corvo-nfse
Início e capacidades: https://github.com/corvo-technology/corvo-nfse/blob/main/README.md
Hospedagem: https://github.com/corvo-technology/corvo-nfse/blob/main/SELF_HOSTING.md
Deployment: https://github.com/corvo-technology/corvo-nfse/blob/main/deploy/README.md
Limitações: https://github.com/corvo-technology/corvo-nfse/blob/main/docs/fiscal/limitations.md
Licença: https://github.com/corvo-technology/corvo-nfse/blob/main/LICENSE
Portal oficial de documentação NFS-e: https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica

ESTADO: guia e arquitetura de avaliação. Não houve clone executável, instalação, revisão integral do código, teste funcional, conexão MCP, cálculo validado ou emissão fiscal. Nenhum segredo, dado de contribuinte ou código do Corvo está incluído no pacote.

```
