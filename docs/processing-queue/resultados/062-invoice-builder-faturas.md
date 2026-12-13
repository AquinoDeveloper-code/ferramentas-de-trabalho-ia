# Item62 — Invoice Builder: faturas e orçamentos com banco próprio

Fonte: https://www.instagram.com/reel/Dg2QXchMwTj/ — @radaropensource. Analisado vídeo público real de **31,50 segundos**, 720×1280 e 30 fps, com áudio/transcrição automática em português. O contêiner unido indica 31,55 segundos. Foram examinados contato local e **11 quadros distribuídos de 0 a 30,30 segundos** pelo VideoUnderstanding, usado somente para imagens. Fontes técnicas: API pública, README e arquivo de licença de [piratuks/invoice-builder](https://github.com/piratuks/invoice-builder). Nenhum código do projeto foi executado.

## O que o Reel mostra

A narração apresenta um aplicativo de faturas e orçamentos sem assinatura, com uso offline, editor visual, prévia PDF, controle de pagamentos e conversão de orçamento aprovado em fatura. As telas percorrem o README, screenshots da interface e cartões de recursos; não mostram instalação, uma edição completa ou a gravação de um pagamento real.

Entre aproximadamente 3 e 10 segundos aparecem listas de documentos e prévias. De 12 a 18 segundos, cartões resumem criação de PDF, conversão de orçamentos e relatórios. Entre 21 e 27 segundos, a página filmada exibe requisitos/plataformas e um aviso de atualização. O encerramento pede comentário para receber o link; nenhum comentário ou DM foi enviado.

O nome, as imagens, os textos e o domínio de documentação exibidos correspondem ao repositório identificado. A contagem de estrelas varia: o Reel mostra 1.729, e a API consultada retornou 1.737. Popularidade não comprova qualidade, segurança ou adequação fiscal.

## Funcionalidades documentadas e mecânica

O README confirma uma aplicação **offline-first** para emitir e administrar invoices e quotes, clientes, itens e registros financeiros em banco próprio, sem conta ou assinatura obrigatórias. O editor de layouts permite organizar visualmente o documento, com prévia em tempo real e formatos A4/Letter. Orçamentos aceitos podem ser convertidos em faturas, mantendo um fluxo entre proposta e cobrança.

Também são documentados descontos, acréscimos, frete, impostos inclusivos/exclusivos, pagamentos parciais, estados dos documentos e relatórios por moeda/período. Cadastros possuem importação/exportação XLSX; existem backup/restauração do banco, intercâmbio JSON e snapshots por documento para preservar dados históricos. “Controlar pagamentos” aqui não significa integração bancária ou recebimento automático comprovados: o material consultado não demonstra conciliação com uma conta financeira.

A stack declarada é **Electron + React**, com servidor Web Node.js opcional. O desktop usa SQLite; a modalidade Web/Docker pode usar SQLite ou PostgreSQL. Há builds anunciados para Windows, Linux e macOS. A API e o arquivo LICENSE identificam **MIT**, com os termos de copyright/permissão a preservar. A análise não auditou dependências, binários ou compatibilidade com um Mac específico.

## Offline, privacidade e custos

O armazenamento local é uma opção arquitetural, não uma comprovação de que toda instalação nunca faça conexões externas. Não houve captura de tráfego, auditoria de código ou teste de atualizações. No desktop, os dados ficam no dispositivo conforme a documentação; no self-hosting, ficam no servidor/banco configurado. Expor o servidor muda a responsabilidade por acesso, rede, backup e operação.

A demonstração pública indicada pelo README é **compartilhada e efêmera**: o próprio projeto informa que bancos podem ser acessíveis a outros visitantes e desaparecer. Não se deve confundir essa demo com uma instalação privada. Nenhum dado real foi enviado ou aplicativo aberto na demo nesta análise.

“Sem assinatura” não elimina equipamento, manutenção, hospedagem ou trabalho de implantação. A fonte permite consultar o código e usar o aplicativo sob MIT, mas não oferece uma garantia de custo total zero ou suporte contínuo.

## Fatura não é automaticamente documento fiscal brasileiro

O README menciona exportação XML UBL 2.1/Peppol BIS Billing 3.0 e XRechnung. Isso não comprova emissão de NF-e/NFS-e, integração com prefeitura/SEFAZ, certificação, regras tributárias brasileiras ou conformidade universal. Um PDF com valores e impostos é um documento comercial; sua validade fiscal depende da jurisdição e do processo adotado. Não foram realizadas validação contábil, transmissão fiscal ou verificação de assinatura digital.

## Piloto próprio com critérios de aceitação

1. **Definir a finalidade.** Separar orçamento, fatura comercial, recibo e documento fiscal. Escolher quem utilizará e quais campos são necessários; não substituir o emissor fiscal existente só pela aparência do PDF.
2. **Escolher a modalidade.** Para uso individual local, avaliar o desktop; para vários dispositivos, avaliar hospedagem própria e acesso controlado. Consultar [Releases oficiais](https://github.com/piratuks/invoice-builder/releases) e documentação da versão antes de instalar. Nenhuma instalação foi executada aqui.
3. **Começar com dados fictícios.** Criar empresa, cliente e dois itens; escolher moeda e condições. Usar um banco de teste e registrar sua localização. Não colocar notas pessoais, senhas ou dados de clientes em uma demo pública.
4. **Conferir cálculos determinísticos.** Exemplo criado aqui:2 unidades a R$100, desconto R$20, sem frete ou imposto, total R$180. Depois testar impostos, arredondamento, moeda e pagamentos parciais conforme as regras da versão. Não aceitar apenas a prévia bonita como validação de valores.
5. **Validar orçamento→fatura.** Aprovar um orçamento fictício, converter e conferir itens, cliente, valores, identificadores e estados. Registrar a ligação para evitar cobrança duplicada ou perda da versão aceita.
6. **Revisar layout e exportações.** Testar textos longos, acentos, múltiplas páginas, margens e impressão. Abrir o PDF em outro leitor. Para formatos eletrônicos específicos, validar com ferramenta/regras do destino antes de enviar.
7. **Ensaiar backup e restauração.** Exportar o banco de teste, restaurar em um ambiente separado e conferir documentos e snapshots. Uma exportação concluída não comprova recuperação até ser testada.
8. **Planejar atualização e operação.** O README traz aviso específico: antes de migrar para 3.0.2, salvar backup e completar migrações até 2.10.0; bancos incompletos não são atualizados pela cadeia consolidada. Conferir as instruções vigentes, sem aplicar uma atualização sobre dados reais por tentativa. Em Docker, planejar persistência, acesso e recuperação.

## Limites e proposta de ferramenta

Uma ferramenta própria poderia registrar checklist, versão, modalidade, banco, casos de cálculo, amostra de PDF e teste de restauração, sem copiar o código do aplicativo. Isso seria um verificador de implantação, não um novo emissor fiscal. Nenhum teste operacional desse tipo foi implementado nesta análise.

A conclusão confirma que a apresentação corresponde a um projeto público e às funções descritas no README. Não confirma segurança, funcionamento offline observado, migração bem-sucedida, exportação válida, pagamento recebido ou adequação fiscal. Áudio foi transcrito automaticamente e imagens inspecionadas por amostragem; mídia, páginas e hashes ficam preservados privadamente.
