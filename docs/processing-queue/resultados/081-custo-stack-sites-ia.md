# Item81 — Stack de sites com IA e a alegação de custo deUS$20/mês

Fonte: https://www.instagram.com/reel/Dg5JZmOt-Ft/ — @ifernandomonteiro, identificado nos metadados públicos. Escopo: analisar o conteúdo disponível no clipe, suas funções e alegações de custo. Não houve acesso a cofre de prompts, compra, comentário ouDM.

## Mídia e cobertura

O vídeo real tem aproximadamente **10,24s**, resolução **720×1280**,30fps e áudio. Dez quadros distribuídos aproximadamente em0–9s foram inspecionados em `contato.png`, com detalhes em1s,5s e8s. A cena mostra o autor em um ambiente de trabalho, com a mesma lista textual sobreposta durante quase todo o clipe; uma chamada para o “Cofre de Prompts” aparece na parte final.

O áudio existe e tem sinal, mas **não foi obtida uma narração técnica confiável**. Whisper Small com detecção automática/VAD não produziu segmentos; semVAD retornou um fragmento curto em inglês, e forçar português gerou uma variante inconsistente. Esses resultados foram preservados privadamente e não foram tratados como falas do autor ou comprovação de silêncio. A análise das alegações técnicas se fundamenta nos textos integralmente legíveis nos quadros, não em transcrição inventada. A trilha não foi identificada.

## A proposta apresentada

O texto principal associa sites vendidos por **R$3000** a uma stack cujo custo anunciado seria **US$20/mês**. A lista atribui funções a sete produtos:

- **Claude Code:** escrever o código, com valor anunciado de20dólares/mês.
- **VS Code:** ambiente de trabalho/comando, descrito como gratuito.
- **Vercel:** colocar o site no ar, descrita como gratuita.
- **Supabase:** base de dados, descrita como gratuita.
- **Resend:** emails do site, descrito como gratuito.
- **Sentry:** monitorar erros, descrito como gratuito.
- **GitHub:** controle de versão; a linha não apresenta preço próprio, e o total permanece20dólares/mês.

Não aparece um repositório ou site específico com código legível suficiente para reprodução, deploy concluído, cadastro de banco, envio de email, eventoSentry ou histórico de commits. Os monitores ao fundo não comprovam que todas essas integrações estejam funcionando em um projeto entregue. Também não há contrato, pagamento ou evidência contábil das vendas alegadas.

## Funções e dependências

A decomposição é plausível como arquitetura: editor e agente ajudam a desenvolver;Git organiza alterações; hospedagem serve o aplicativo; banco persiste dados; email transacional e observabilidade cumprem funções separadas. Porém, listar produtos não define esquema do banco, autenticação, validação de formulários, acesso a dados, domínios, DNS ou tratamento de falhas.

“Claude Code escreve tudo” é linguagem promocional. Um agente pode gerar e alterar código, mas a entrega continua exigindo especificação, revisão, testes, verificação de permissões e manutenção. A existência de assinatura não demonstra que uma tarefa inteira caiba numa cota ou que o aplicativo resultante esteja correto.

As credenciais deVercel,Supabase,Resend,Sentry eGitHub não são intercambiáveis. Uma implantação real precisa separar segredos de servidor e dados públicos do frontend, limitar permissões e verificar cada integração. Não foi configurada nenhuma chave nesta análise.

## Gratuidade e custo total

Foram consultadas páginas oficiais deVercelHobby,Supabase,Resend,Sentry eGitHub, todas comHTTP200; a página de preçosClaude retornou403 na consulta automatizada. Portanto, **o valorClaude do vídeo permanece atribuído ao autor**, sem validação de plano/cota vigente por essa consulta.

As páginas de plano deixam claro que ofertas gratuitas têm limites e diferenças em relação a planos pagos. Por exemplo, o documentoVercelHobby consultado informa franquias por recurso e suspensão de determinados usos ao exceder limites. Isso não equivale a hospedagem gratuita ilimitada para qualquer volume, função, equipe ou contrato comercial. Os termos e condições de cada serviço precisam ser conferidos para o uso concreto.

O total deUS$20 não contempla automaticamente domínio, impostos/câmbio, trabalho de desenvolvimento, suporte, backups, armazenamento extra, tráfego, excesso de quotas, contas de equipe ou uso adicional deIA. Alguns custos são por workspace, outros por projeto, assento, volume ou consumo. Um único total mensal não deve ser dividido por sites sem verificar essa estrutura.

O valor de vendaR$3000, mesmo que praticado, seria receita bruta por uma entrega definida. Não é margem líquida nem lucro comprovado. Compará-lo diretamente com uma assinatura em outra moeda e periodicidade ignora escopo, horas, responsabilidade de manutenção e despesas operacionais. Nenhum cálculo financeiro ou promessa de rentabilidade foi validado aqui.

## Como converter a referência em uma entrega auditável

Um piloto próprio pode começar com um formulário simples e dados não sensíveis. Especificar entradas/saídas, criar repositório, gerar uma implementação mínima e revisar o código. Em seguida, testar persistência e políticas do banco, envio de email em ambiente de teste, captura de erro de aplicação e restauração de dados. Verificar deploy e domínio separadamente.

O orçamento deve registrar plano escolhido, franquias, custo de ultrapassagem, titular da conta e quem assume cada despesa. Antes de vender, definir o que a entrega inclui, como são tratados defeitos e quais serviços continuam pertencendo ao cliente. Guardar recibos de deploy e testes, sem guardar tokens noGit.

Para esta colaboração, a lista pode ajudar a separar responsabilidades de uma ferramenta futura. Ela não demonstra que oOllamaVideoLab esteja instalado noMac, que os pendentes estejam concluídos ou que uma nota chegou aoObsidian. Cada resultado continua exigindo evidência e recibo próprio.

## Conclusão e limites

O conteúdo público foi analisado com mídia real e cobertura visual de todo o clipe por amostragem. A lista de serviços é uma referência de arquitetura; custo total, geração integral, vendas e integrações funcionais não foram demonstrados. A limitação de áudio foi preservada, sem afirmar transcrição completa ou silêncio.

Nenhum site foi construído/publicado nesta análise, nenhuma conta foi conectada e nenhum material privado foi solicitado ao perfil. Mídia, frames e tentativasASR ficam privados. Fontes de planos: [VercelHobby](https://vercel.com/docs/plans/hobby), [Supabase](https://supabase.com/pricing), [Resend](https://resend.com/pricing), [Sentry](https://sentry.io/pricing/), [GitHub](https://github.com/pricing). Planos/preços podem mudar; os retratos consultados foram preservados com hashes.
