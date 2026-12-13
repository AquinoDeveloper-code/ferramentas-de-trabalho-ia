# Item 48 — Obscura: navegador headless para agentes

Fonte: https://www.instagram.com/reel/DggKHY4geKK/ — @superpoderes_ia. Análise da mídia pública de37,5segundos, transcrição automática em português, contato local e10frames distribuídos retornados pelo VideoUnderstanding. Consultados a API pública e o README de [h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura), sem instalação ou execução. Evidências privadas: mídia720×1280, HTML/observações, transcrição, frames, `repository-check.json` e `README-fonte.md`.

## Mecânica e verificação

O Reel apresenta Obscura como alternativa ao Chrome para agentes, citando velocidade, compatibilidade com Puppeteer/Playwright, integraçãoMCP e modo stealth. O README confirma um motor headless independente escrito em **Rust**, com execução JavaScript via **V8** e endpoint **Chrome DevTools Protocol(CDP)**. Por esse protocolo, um cliente de automação controla navegação, consultas e captura; MCP expõe ferramentas a clientes de agentes. Não é necessário criar uma interface de navegador para uma pessoa usar cada página.

O repositório está público e a API identifica licença **Apache-2.0**. A contagem consultada foi40.649estrelas, enquanto o vídeo mostra38,7mil: popularidade varia com o tempo e não mede compatibilidade ou confiabilidade. “Grátis” deve ser entendido no contexto do código aberto; infraestrutura, modelos e eventuais serviços não foram orçados.

A documentação lista capturas de tela, PDFs e screencast, mas ressalva diferenças de CSS, WebAPIs, reprodução de mídia, efeitos e fontes em relação ao Chromium. O suporte depende também da variante de build. Portanto, compatibilidade viaCDP não implica substituição integral do Chrome em qualquer aplicação.

## Desempenho: alegação delimitada

O README informa51mscontra~500ms paraHTMLestático; outros exemplos documentados são84mscontra~800ms paraJS+XHR/fetch e78mscontra~700ms para scripts dinâmicos. Há referência a uma suíte de benchmarks separada, não executada nesta análise. No Reel, a fala usa aproximadamente50mscontra meio segundo, enquanto o frame aos24segundos mostra~328ms paraChrome. Esses números têm contextos distintos e não sustentam velocidade universal de10vezes em sites reais.

A afirmação inicial de que quase todos os agentes falham com o navegador convencional não vem acompanhada de amostra ou teste. A opção stealth documentada também não garante acesso, ausência de bloqueio ou permissão para usar um site.

## Passo a passo próprio para um piloto

1. **Definir uma tarefa pública e verificável.** Por exemplo, extrair título e links de uma página própria/de teste, com resultado esperado conhecido. Começar sem login ou ações de escrita.
2. **Registrar a versão e variante.** Consultar requisitos e releases oficiais para o sistema usado. Escolher renderização somente se a tarefa precisar de capturas/PDF; conferir limitações relevantes antes de substituir o navegador atual. Nenhum instalador foi executado aqui.
3. **Escolher uma integração.** A documentação mostra `obscura serve --port 9222` paraCDP, ou `obscura mcp` para um clienteMCP que inicia subprocesso. Configurar um caminho local de execução após instalação revisada; não assumir que isso já esteja conectado ao Claude.
4. **Validar a extração e a apresentação.** Comparar texto, DOM, carregamento de dados e eventual screenshot com o resultado esperado. Testar explicitamente páginas que dependem de APIs ou mídia usadas no seu fluxo.
5. **Medir condições equivalentes.** Registrar máquina, rede, cache, espera de carregamento, falhas e tempos de várias execuções contra o navegador existente. Separar latência de navegação do tempo total do agente.
6. **Manter fallback e recibos.** Se faltar conteúdo ou API, registrar o impedimento e usar uma alternativa compatível e autorizada. Não transformar uma falha silenciosa em resposta inventada.

## Limites

Não foram compilados binários, rodados benchmarks ou testadas integraçãoMCP, compatibilidadeMac, renderização ou stealth. O guia privado oferecido por comentário não foi solicitado. Transcrição e frames são amostrais; a análise verifica mídia e documentação, não audita o código ou valida as promessas de desempenho.
