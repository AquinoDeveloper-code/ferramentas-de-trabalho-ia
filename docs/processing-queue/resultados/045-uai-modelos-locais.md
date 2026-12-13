# uai: seleção e configuração de modelos locais

Vídeo: https://www.instagram.com/reel/DgzriySifNM/ — Radar Open Source. A análise de 11/12/2026 cobriu o MP4 público integral de 28,351 segundos, com áudio em português, transcrição local e quadros distribuídos pela duração. O projeto apresentado é all-uncensored-ai, cuja documentação corresponde a https://github.com/51bodila/all-uncensored-ai, também chamado uai. O vídeo percorre principalmente o README e cartões explicativos; não mostra uma instalação completa em uma máquina identificável.

## Observação do conteúdo

De 0 a 5 segundos, o narrador promete instalar uma IA “sem censura” adequada ao computador com um comando. Entre 5 e 14 segundos, atribui ao projeto a leitura de GPU, memória e espaço livre, a escolha do modelo e a configuração automática do Ollama. Entre 14 e 21 segundos, menciona ajuste do contexto ao hardware, celular e ausência de envio à nuvem. De 21 a 25 segundos, destaca respostas diretas e privacidade; o final pede comentar “OFFLINE” para receber o link. Não houve comentário nem contato privado.

Os cartões acrescentam comparação de duas IAs lado a lado e teste de recusas a perguntas comuns. As imagens exibem o nome do projeto, linguagem Python e documentação em inglês, além de um exemplo de desempenho numa RTX 3060. Esses elementos identificam o produto e suas promessas, mas não demonstram que qualquer hardware receberá a mesma velocidade, precisão ou ausência de recusas.

## O que a fonte primária sustenta

O README público descreve detecção de GPU, RAM e disco, escolha entre modelos modificados e originais, instalação do Ollama e criação de um modelo chamado `my-ai`, com contexto entre 8K e 64K segundo a memória disponível. Lista `uai compare` para respostas lado a lado e `uai test` para 20 perguntas que os autores classificam como inofensivas. A licença do aplicativo é MIT, copyright 2026 de 51bodila. Isso não substitui a licença individual dos pesos escolhidos.

Há instaladores documentados para Windows e macOS/Linux, e alternativa Python 3.9+. O instalador pode acrescentar Python se ausente. A documentação afirma expressamente que o funcionamento offline ocorre **depois do setup**: downloads de programa, Ollama e modelos exigem rede. Assim, o anúncio condensa etapas importantes, e “privacidade total” não foi comprovada por auditoria de tráfego nesta análise.

O suporte a celular segue outro caminho. PHONE.md orienta escolher um GGUF pela RAM e importá-lo no aplicativo PocketPal AI em iPhone ou Android. Não se trata de executar automaticamente o mesmo fluxo do Ollama no telefone. O README admite que os números medidos vêm de Windows 11 com RTX 3060 de 12 GB, e que Mac, Linux e celulares ainda não foram medidos. Seu exemplo de 38,5–41 tokens/s e 20 respostas em 20 é relato dos autores, não benchmark reproduzido aqui. “Melhor modelo” depende da classificação utilizada; poucas recusas não medem correção factual.

## Avaliação e próximos passos fundamentados

Para uma avaliação posterior, identificar GPU/RAM/disco e consultar os requisitos do modelo, sua licença e a revisão do instalador antes de executá-lo. O fluxo documentado permite selecionar o modelo recomendado ou indicar um modelo próprio, instalar/configurar e conversar via `ollama run my-ai`. Uma avaliação útil compararia respostas, uso de memória e desempenho com perguntas representativas do trabalho, verificando também o comportamento desconectado depois dos downloads. No celular, seguir o guia específico e conferir espaço e memória disponíveis.

Não executei instaladores, Ollama, modelos, comandos do projeto ou testes de recusa; não instalei ferramentas nem configurei contas ou pontes externas. O resultado cobre o vídeo completo e a checagem documental, sem certificar privacidade, compatibilidade universal ou qualidade das respostas.

Fontes: https://github.com/51bodila/all-uncensored-ai/blob/main/README.md ; https://github.com/51bodila/all-uncensored-ai/blob/main/PHONE.md ; https://github.com/51bodila/all-uncensored-ai/blob/main/LICENSE .
