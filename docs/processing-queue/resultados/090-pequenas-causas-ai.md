# 090 — Processa Já / pequenas-causas-ai

Fonte: https://www.instagram.com/reel/Dg8YJKpuYTS/ . Vídeo público real coletado em 18/12/2026, com 27,5 s, resolução 720×1280 e áudio. Captura Chromium, respostas de mídia e streams preservados privadamente.

## Identificação e proposta

O quadro ampliado aos 3 s identifica **donavanfadel/pequenas-causas-ai**, título **Processa Já**, com descrição “Abra uma ação no Juizado Especial Cível com IA — Claude Code + Playwright MCP”. O identificador de proprietário/projeto está legível no vídeo; a API pública do GitHub foi consultada e respondeu HTTP 200, confirmando https://github.com/donavanfadel/pequenas-causas-ai e a descrição exibida. A API identifica licença AGPL-3.0; o texto da licença não foi auditado. O cartão mostra Python e zero estrelas, valores históricos exibidos, sem validação atual.

A proposta é conversar com a IA sobre um caso, organizar os fatos, realizar triagem, buscar jurisprudência, gerar petição PDF e automatizar o preenchimento do peticionamento no tribunal. A documentação filmada e a fala reservam a conferência e o clique final em “Protocolar” ao usuário. Não houve protocolo ou interação com tribunal nesta análise.

## Evidências de mídia

Foram examinados nove quadros na prancha e o detalhe ampliado da documentação. Os seis blocos ASR foram lidos integralmente: 0–4 s anuncia que Claude poderia abrir ação; 4–8 s delimita pequenas causas em SP; 8–16 s descreve triagem, decisões reais e PDF; 16–21 s fala em preenchimento até a tela final; 21–23 s exige conferência/protocolo; 23–27 s pede comentário “processo” para receber link. Nenhum comentário ou mensagem foi enviado.

O aviso visível na documentação estabelece requisitos que a chamada inicial simplifica: certificado digital A1/e-CPF ICP-Brasil, cadastro “Jus Postulandi” no eproc do TJSP e autenticador com verificação em duas etapas; diz que conta gov.br não basta. Também afirma que, sem certificado, o projeto ainda prepara triagem, entrevista, jurisprudência e PDF para protocolo presencial. Esses são requisitos alegados no material, sem conferência independente das regras atuais do tribunal. O selo “testes passing” é imagem da documentação, sem execução verificada.

## Avaliação

O interesse técnico está na combinação de assistente conversacional, recuperação de fontes jurídicas, geração de documento e automação de navegador. O Reel mostra essencialmente documentação e cartões promocionais; não demonstra um caso completo, decisões recuperadas, PDF resultante nem uma sessão real no portal. “Jurisprudência real” e funcionamento do preenchimento permanecem alegações. A abertura “abre uma ação por você” precisa ser lida junto da etapa humana de revisão/protocolo e dos requisitos mostrados.

É candidato para estudo de automação documental, com validação cuidadosa antes de qualquer uso real: conferir escopo e regras oficiais do Juizado, origem e vigência das decisões citadas, fidelidade da petição aos documentos, tratamento de dados pessoais e comportamento da automação antes do envio. Este relatório não avalia mérito jurídico de casos. Não foram instalados Claude Code, MCP ou o projeto, nem usados certificados, credenciais ou dados de processo. O texto da licença, dependências e segurança não foram auditados.

## Rastreabilidade

Evidências em `/workspace/.state/ferramentas-ia/analyses/90/`: vídeo, metadados ffprobe, ASR Whisper small, `contato.png`, `detalhe3.png`, captura/rede, relatório privado e hashes. Pacote lido integralmente: `79cd96f97cd67163ab12db9972b9d9b59ca06c097b8550f7f55f64c04ab3c4a7`. Coleta pública efetuada com execução autorizada fora da restrição local. Revisão independente pendente.

Verificação externa: resposta pública da API preservada em `fonte-repositorio.json`, HTTP 200 em 18/12/2026; projeto não arquivado, branch padrão main. Não houve execução do código.
