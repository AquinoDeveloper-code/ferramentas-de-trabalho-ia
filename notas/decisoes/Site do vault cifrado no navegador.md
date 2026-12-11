---
tipo: decisao
data: 2026-12-10
tags: [decisao]
---
# Site do vault cifrado no navegador

- **Contexto:** Lucas pediu o vault na web, só leitura e com senha: "Pode ser pelo firebase e manda para mim a senha". O Firebase Hosting não tem senha nativa.
- **Decisão:** O site é gerado pelo Quartz e todos os arquivos são cifrados antes de subir (AES-256-GCM, chave derivada da senha). O navegador decifra com um service worker depois que a senha é digitada. O servidor só guarda arquivos cifrados e a tela de senha.
- **Alternativa descartada:** StatiCrypt. Ele cifra só o HTML; o índice da busca (que traz o texto de todas as notas), as imagens e os vídeos ficariam em claro para quem soubesse o endereço.
- **Por quê:** A proteção precisa valer para tudo o que é publicado, e não só para a página que se vê.
- **Consequências:** O site sai do último commit, não da pasta de trabalho. A senha e o sal ficam fora do Git ([[Segredos e runtime fora do Git]]). Trocar a senha exige republicar, e quem já entrou volta para a tela de senha. Depende de service worker no navegador.
- **Relacionado:** [[Site do vault]] · [[Leads só na planilha do usuário]] · [[Vault na raiz do repositório]]

Índice: [[Decisões e arquitetura]]
