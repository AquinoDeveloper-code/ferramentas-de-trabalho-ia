# Proposta de plataforma

A proposta foi aprovada em 04/12/2026 e a fase 1 (Portal) está em `apps/portal`. Os três documentos abaixo registram a análise que levou à decisão.

| Arquivo | Conteúdo |
|---|---|
| [01-inventario.md](01-inventario.md) | O que o repo tem, duplicações medidas e o agrupamento em 12 funcionalidades com variações |
| [02-opcoes-produto-arquitetura.md](02-opcoes-produto-arquitetura.md) | Três definições de produto (Portal, Estúdio, Kit para agentes), stack, estrutura, prós e contras |
| [telas.html](telas.html) | Wireframes das telas com as opções lado a lado; abra no navegador, marque e copie o resumo. Pelo Estúdio (`./iniciar.command`), fica em `/proposta/telas.html` |

## Em uma frase

O repo tem 3 ferramentas e 25 guias; os guias estão quadruplicados em formato e vários tratam do mesmo assunto. A proposta junta tudo em 12 funcionalidades com variações e recomenda começar por um portal estático que já nasce pronto para virar um estúdio com backend.

## Decisões tomadas

Escolha do usuário: **A evoluindo para B, com as opções recomendadas**.

| Decisão | Escolha | Situação |
|---|---|---|
| Produto | Portal agora, Estúdio depois | Fase 1 implementada em `apps/portal` |
| Navegação | Início por objetivo ("Quero…") | Implementada |
| Conteúdo parecido | Comparador lado a lado | Implementado |
| Biblioteca | Cartões agrupados por funcionalidade | Implementada, com filtros |
| Página do guia | Duas colunas com prompt fixo | Implementada |
| Estúdio de motion | Galeria de estilos | Implementada; só PULSO tem código |
| NPC Lab | Dentro, em "Labs" | Implementado |
| Guias de WhatsApp, fiscal e Mac | Só leitura na biblioteca | Implementado |

## Decisões ainda abertas

Estas não tinham opção recomendada. Na fase 1 usei o padrão indicado; todas podem mudar sem retrabalho.

1. **Render do vídeo:** local na fase 1 (única possibilidade sem backend). Servidor fica para a fase 2.
2. **Editor de capas:** a tela atual foi embutida sem mudanças. Falta escolher os acréscimos (templates, arrastar, recorte automático no navegador ou no servidor).
3. **Pipeline de produção:** quadro por etapa ou calendário. Só importa na fase 2.
4. **Quem usa:** o portal é um site aberto, sem contas. Ainda não foi publicado em lugar nenhum.

## Pontos a confirmar antes de implementar

- Licença do Remotion para o uso pretendido (comercial ou render em servidor).
- A fase 2 usa LLM; segui a regra do monorepo (Gemini com Ollama de reserva) em vez de Claude API.
- O código das três ferramentas está minificado e precisa ser reformatado antes de evoluir.
