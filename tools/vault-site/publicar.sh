#!/usr/bin/env bash
# Monta o site cifrado do vault e publica no Firebase Hosting.
# Projeto: variável VAULT_FIREBASE_PROJECT ou arquivo tools/vault-site/.projeto (obrigatório).
set -euo pipefail
cd "$(dirname "$0")"
FB=(npx -y firebase-tools@latest)
PROJETO="${VAULT_FIREBASE_PROJECT:-$( [ -f .projeto ] && tr -d '[:space:]' < .projeto || true )}"
[ -n "$PROJETO" ] || { echo "Defina o projeto do Firebase em VAULT_FIREBASE_PROJECT ou em tools/vault-site/.projeto"; exit 1; }

node montar.mjs

if "${FB[@]}" login:list 2>&1 | grep -q "No authorized accounts"; then
  echo "Firebase sem login neste Mac. Rode: npx -y firebase-tools@latest login"
  exit 1
fi
# Se o projeto não existir na conta, o deploy falha e diz o motivo.
# Criar: npx -y firebase-tools@latest projects:create <id>, e gravar o ID em tools/vault-site/.projeto
"${FB[@]}" deploy --only hosting --project "$PROJETO"

URL="https://$PROJETO.web.app"
pagina="$(curl -fsS "$URL/notas/Hubs")"
echo "$pagina" | grep -q "Acesso restrito" || { echo "A tela de senha não apareceu em $URL"; exit 1; }
if echo "$pagina" | grep -q "page-title"; then echo "Conteúdo em claro em $URL"; exit 1; fi
echo "Publicado em $URL (tela de senha no ar, sem conteúdo em claro). Senha em tools/vault-site/.senha"
