#!/usr/bin/env bash
# Monta o site cifrado do vault e publica no Firebase Hosting.
# Projeto: variável VAULT_FIREBASE_PROJECT ou arquivo tools/vault-site/.projeto (padrão: pagguro-vault).
set -euo pipefail
cd "$(dirname "$0")"
FB=(npx -y firebase-tools@latest)
PROJETO="${VAULT_FIREBASE_PROJECT:-$( [ -f .projeto ] && tr -d '[:space:]' < .projeto || echo pagguro-vault )}"

node montar.mjs

if "${FB[@]}" login:list 2>&1 | grep -q "No authorized accounts"; then
  echo "Firebase sem login neste Mac. Rode: npx -y firebase-tools@latest login"
  exit 1
fi
if ! "${FB[@]}" projects:list 2>/dev/null | grep -qw "$PROJETO"; then
  echo "A conta logada não tem o projeto '$PROJETO'."
  echo "Crie com: npx -y firebase-tools@latest projects:create $PROJETO"
  echo "Se o nome já estiver em uso, crie com outro e grave o ID em tools/vault-site/.projeto"
  exit 1
fi

"${FB[@]}" deploy --only hosting --project "$PROJETO"

URL="https://$PROJETO.web.app"
pagina="$(curl -fsS "$URL/notas/Hubs")"
echo "$pagina" | grep -q "Acesso restrito" || { echo "A tela de senha não apareceu em $URL"; exit 1; }
if echo "$pagina" | grep -qiE "pagguro|hub|prospec"; then echo "Conteúdo em claro em $URL"; exit 1; fi
echo "Publicado em $URL (tela de senha no ar, sem conteúdo em claro). Senha em tools/vault-site/.senha"
