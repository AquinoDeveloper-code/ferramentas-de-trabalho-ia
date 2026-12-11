---
tipo: ferramenta
pasta: tools/vault-site
tags: [ferramenta, area/ferramentas]
atualizado: 2026-12-11
---
# Site do vault

> Publica este vault na web, só para leitura e atrás de uma senha, pelo Firebase Hosting. Índice em [[Ferramentas]]. A decisão de como proteger está em [[Site do vault cifrado no navegador]].

- **Endereço:** `https://pagguro-vault.web.app` (projeto `pagguro-vault` do Firebase, criado em 10/12/2026 na conta Google de Lucas).
- **Senha:** fica só em `tools/vault-site/.senha`, fora do Git. Nunca escrever a senha em nota, commit ou legenda.
- **Republicar:** `npm run publicar-vault`, na raiz do repositório. O site sai do último commit da branch em uso; nota nova precisa de commit antes.
- **Só montar, sem publicar:** `npm run montar-vault`. O resultado cifrado fica em `tools/vault-site/dist/`.
- **Servir sem o Firebase:** `node tools/vault-site/servir.mjs` sobe o mesmo `dist/` em `127.0.0.1:4331`, com as mesmas regras; serve para expor por um tunnel provisório.

## Como funciona

1. `montar.mjs` exporta o HEAD da branch (não a pasta de trabalho), tira o que não pode sair e ajusta os links.
2. O Quartz 4 (tag `v4.5.2`, baixado em `tools/vault-site/.cache/`) gera o site com wikilinks, grafo, busca e embeds.
3. A conferência procura no site em claro senhas e valores de `.env` da máquina, formatos de token, nomes, perfis e telefones de leads. Se achar algo, para e nada é cifrado nem publicado.
4. Cada arquivo é cifrado com AES-256-GCM, com a chave derivada da senha (PBKDF2, 600 mil iterações), e ganha um nome que não revela o título da nota.
5. No navegador, a tela de senha (`porta/index.html`) confere a senha e um service worker (`porta/sw.js`) decifra as páginas. O link "Sair", no rodapé, apaga a chave do navegador.

## O que fica de fora do site

- Tudo o que fala de leads: a pasta de leads, o índice deles, os dois hubs que nasceram de leads e, nas outras notas, as linhas e seções que os citam. Ver [[Leads só na planilha do usuário]].
- Arquivos ocultos e segredos (`.senha`, `.env`, `.obsidian`), `node_modules`, `dist`, dados de runtime dos apps e código-fonte.
- Vídeos acima de 10 MB: viram link para o tunnel da [[Central]], lido de `tools/vault-site/.tunnel` (fora do Git). Se o tunnel mudar, atualizar esse arquivo e republicar.

Entram: as notas `.md`, imagens, vídeos de até 10 MB, PDF, `.txt` e `.csv`.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `montar.mjs` | Exporta, limpa, gera com o Quartz, confere e cifra |
| `publicar.sh` | Monta, publica no Firebase e testa a tela de senha com curl |
| `servir.mjs` | Servidor local do `dist/` |
| `porta/index.html`, `porta/sw.js` | Tela de senha e decifragem no navegador |
| `quartz.config.ts`, `quartz.layout.ts` | Configuração e layout do Quartz |
| `firebase.json` | Regras do Hosting: `/d/` entrega os arquivos cifrados; o resto devolve a tela de senha |
| `.senha`, `.sal`, `.projeto`, `.tunnel` | Fora do Git: senha, sal da chave, ID do projeto e endereço do tunnel |

## Estado em 11/12/2026

- **Validado:** no emulador do Firebase, com o Chrome: senha errada recusada; com a certa, abriram notas, grafo, busca, imagem e vídeo; "Sair" voltou à tela de senha. Na URL publicada, por curl: qualquer endereço devolve só a tela de senha, sem conteúdo em claro.
- **Não validado:** login pelo navegador na URL publicada; layout em celular.
- **Limite:** depende de service worker; não abre na janela anônima do Firefox.
- **Sobra:** o projeto `pagguro-cofre` foi criado por engano de ordem e tem uma cópia do mesmo site cifrado. Pendência em [[Roadmap e backlog]].
