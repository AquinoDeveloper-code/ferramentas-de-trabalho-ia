# ADR 0001 — Acesso externo à Central da Pagguro

**Data** 2026-12-11

**Estado** Requisito confirmado. Arquitetura proposta.

## Contexto

O usuário confirmou que precisa usar a Central fora da rede local. A Central serve o catálogo e os pedidos na porta 8765 e chama o Claude Code no Mac para renderizar. O Firebase Hosting serve o vault cifrado. Na verificação, um Quick Tunnel da Cloudflare apontava para a Central. No código atual, a senha por chamada protege executar e parar. A leitura de estado e as rotas de pedido e feedback precisam de controle de acesso na entrada externa.

## Proposta

Usar a Central existente como ponto de entrada, ligada ao vault e à fila de análises publicada. Colocar a Central atrás de uma entrada HTTPS com endereço estável e autenticação para leitura e escrita. As execuções continuam passando pelo controle de senha da Central e pelo executor no Mac. A implementação da entrada externa exige definir o endereço e o provedor de autenticação.

## Validação

- Em rede móvel, testar entrada autenticada, catálogo, fila, criação de pedido e controles de execução.
- Verificar que uma sessão anônima não consegue ler catálogo, mídia ou pedidos, nem escrever pedidos ou feedback.
- Verificar que o endereço permanece válido após reiniciar o túnel e que a indisponibilidade do Mac fica visível para quem usa a Central.

[Contexto operacional](../../notas/Contexto%20do%20hub%20Pagguro%20Tech.md) · [Snapshot JSON](../pagguro-hub/estado.json)
