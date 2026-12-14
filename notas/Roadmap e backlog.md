---
tipo: indice
area: roadmap
tags: [indice, area/roadmap]
atualizado: 2026-12-11
---
# Roadmap e backlog

Voltar para [[Home]]. O roadmap oficial do repositório continua em `ROADMAP.md`; aqui fica o backlog de trabalho do dia a dia.

## Hub Pagguro Tech

- [ ] Validar acesso autenticado à Central fora da rede, com endereço estável. Ver [[Acesso externo à Central da Pagguro]].
- [ ] Exibir na Central o acompanhamento da fila de análises do GitHub e ligar a navegação do vault. Ver [[Contexto do hub Pagguro Tech]].

## Publicação

- [ ] **Publicar no Instagram pela API da Meta.** Passos a confirmar na documentação atual da Meta antes de implementar:
	- [ ] Conta profissional do Instagram ligada a um app da Meta com permissão de publicação.
	- [ ] Token de acesso guardado em `.env`, nunca no repositório.
	- [ ] MP4 hospedado numa URL pública estável (o endereço temporário da Cloudflare não serve).
	- [ ] Fluxo em duas etapas: criar o contêiner do Reel e depois publicar.
	- [ ] Aprovação manual antes de cada post.
- [ ] Decidir se Shorts e TikTok entram no mesmo fluxo ou ficam manuais.
- [ ] Escrever legenda e chamada dos vídeos das levas 1 a 4 de [[Vídeos produzidos]] (a leva 5 já tem).
- [ ] **Trocar os horários do calendário da leva 5 pelos dos Insights do perfil.** Os atuais (09:00 Stories, 12:00 Reels, 18:30 Feed) são um ponto de partida, não um dado.
- [ ] **Assinatura nas dicas da leva 5:** decidir o @ e o logo, incluir nas peças e nas legendas, e renderizar de novo.
- [ ] Postar a leva 5 conforme o calendário (08 a 21/12/2026) e marcar cada nota de vídeo.

## Vídeos

- [ ] Ouvir o [[L4-02 Crescer sem inchar o time]] com a trilha aumentada e decidir se o mesmo ajuste vale para os comerciais 01, 03 e 04. Se valer, subir o volume na composição (hoje `.55` em `src/pagguro/index.jsx`) em vez de corrigir cada MP4.
- [ ] Decidir se a versão em 4K do [[L4-01 A conta das horas]] substitui a de 1080×1920 e se as outras peças ganham 4K.

- [ ] Assistir às levas 2 a 5 com som e ajustar as trilhas. Nenhum vídeo das levas 4 e 5 foi ouvido.
- [ ] **Série de projetos da Pagguro Tech ([[Referência Prometheus]]):** levantar mais projetos reais, com número e, se houver, telas de verdade. Hoje só existem dois ([[L4-05 Anúncio do projeto 01 (grupo de mídia)]] e [[L4-06 Anúncio do projeto 02 (plataforma do agro)]]).
- [ ] **Agenda Pagguro:** confirmar o nome do produto e a lista real de integrações antes de anunciar ([[L4-12 Agenda Pagguro (Story)]], [[L4-13 Agenda Pagguro (vídeo)]], [[L4-14 Agenda Pagguro (feed)]]).
- [ ] Decidir se as peças L4-05 a L4-07 ficam como imagem, como vídeo ou nos dois (hoje aparecem duas vezes na Central).
- [ ] Embutir Space Grotesk e Inter no projeto, para o render da leva 4 não depender do Google Fonts.
- [ ] Tornar a paleta um parâmetro da [[Tipografia cinética]], para servir a outras marcas.
- [ ] Ouvir as junções de [[C-01 Corte de 30 s da nutricionista]] e decidir sobre a trilha.
- [ ] Decidir sobre narração (voz própria ou autorizada).
- [ ] Aprovar e começar o [[Plano de agentes para ganhar tempo]] (proposto em 14/12/2026).
- [ ] Rever o terço de baixo vazio nos vídeos da leva 2.
- [ ] Embutir uma fonte com serifa no projeto (o vídeo 5 da leva 3 usa a Georgia do sistema).
- [ ] Próxima leva: definir temas.

## Repositório

- [ ] **[[Site do vault]]:** testar o login na URL publicada e o layout no celular.
- [ ] **[[Site do vault]]:** decidir o que fazer com o projeto `pagguro-cofre` do Firebase, que ficou sobrando com uma cópia do site cifrado (desativar o hosting ou apagar o projeto pelo console).
- [ ] **[[Site do vault]]:** republicar depois de cada leva de notas e atualizar `tools/vault-site/.tunnel` quando o tunnel da Central mudar.
- [ ] **Leads:** Lucas confirmar se o material anterior à regra sai do repositório (CSV, cinco notas de lead, hubs Veículos premium e Joalherias, rota `/prospeccao.csv` da Central). Ver [[Leads só na planilha do usuário]].

- [ ] **Unificar as branches:** trazer [[Estúdio]], [[Portal]] e a leva 1 (`feat/app-plug-and-play`) para a branch em uso, que já tem as levas 2 a 5, a [[Central]] e este vault. Há conflito previsto em `tools/motion-remotion` (README, `package.json`, `src/index.jsx`).
- [ ] Enviar ao GitHub o que for aprovado (nada foi enviado até 08/12/2026).
- [ ] Apagar `feat/comerciais-pagguro` depois de conferir: os commits dela já estão na branch em uso.
- [ ] Decidir se `examples/cortes/` entra no Git (hoje não entra; é material de terceiro).
- [ ] Classificar os guias 36–43 no catálogo do portal (marcados com #revisar em [[Guias]]).
- [ ] Descobrir a causa da falha do navegador headless ([[Render com o Chrome instalado]]).
- [ ] Criar a nota em `notas/guias/` a cada guia novo ([[Uma nota legível por guia]]).

## Central

- [ ] Testar no Brave do notebook e no iPhone (digitação, Executar e Parar foram testados só pela API e no navegador embutido).
- [ ] Trazer para a branch em uso os resultados aprovados de `exec/central`.
- [ ] Endereço público fixo em vez do temporário.
- [ ] Executar corte de vídeo longo pela Central (hoje só vídeo animado e capa).

## Estúdio

- [ ] Endereço público fixo em vez do temporário.
- [ ] Usar no Estúdio as composições das levas 2 e 3 como modelos de pedido.

## Do roadmap oficial

Itens de editor de capas, NPC Memory Lab e validação em outros Macs estão em `ROADMAP.md`.
