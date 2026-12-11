---
tipo: app
area: estudio
tags: [app, area/app]
atualizado: 2026-12-11
---
# Estúdio

Voltar para [[Home]]. Resumo tirado do README da branch `feat/app-plug-and-play`; o código do app **não está nesta branch** (ver o mapa em [[Decisões e arquitetura]]). Desde 11/12/2026 o ramo também está no GitHub de ferramentas (`origin/feat/app-plug-and-play`, commit `bc54563`), fora da `main` e sem PR. Foi sucedido pela [[Central]]. Registro de auditoria da conversa que o criou: `Consultoria/auditoria/registros/2026-12-11 Plataforma de ferramentas, Estúdio e portal (Claude 09e45015).md`.

## O que é

App único de pedidos: você envia um vídeo de referência ou um link, escreve o que quer (ou escolhe um prompt dos guias), escolhe a engine, revisa o prompt completo e só então executa. Quem faz o trabalho é o Claude Code deste Mac; o resultado aparece na página com player, download e histórico.

## Como subir

- `./iniciar.command` sobe a página de pedidos, os guias e um endereço público temporário (`--local` não abre o endereço público).
- `./parar.command` derruba tudo.
- A senha fica em `apps/estudio/.senha` (ignorada pelo Git).

## Como funciona

- `apps/estudio/server.mjs` serve tudo na porta 4323 e recebe upload de até 95 MB.
- A referência é amostrada em quadros com FFmpeg.
- O Claude Code roda numa worktree à parte: `../ferramentas-de-trabalho-ia-estudio`, branch `exec/estudio`.
- O vídeo sai por `apps/estudio/render.mjs`, que usa o Chrome instalado.

## Limites declarados

- Nada é servido sem senha, só roda um pedido por vez e não há push.
- O agente não acessa a web; links do Instagram normalmente não baixam sem login.
- O áudio usa só as trilhas de `tools/motion-remotion/public`.
- O endereço da Cloudflare muda a cada vez que o app sobe.

## Ligações

- Engines disponíveis: [[Ferramentas]].
- Prompts prontos vêm dos [[Guias]].
- Pendências do app: [[Roadmap e backlog]].
- Render: [[Render com o Chrome instalado]]. Senha e dados fora do Git: [[Segredos e runtime fora do Git]].
- O [[Portal]] sobe junto.
- A [[Central]] é a interface em uso hoje e tem executor próprio.
