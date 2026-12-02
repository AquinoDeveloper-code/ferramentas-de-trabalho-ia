#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
owner='AquinoDeveloper-code'
repo='ferramentas-de-trabalho-ia'
command -v gh >/dev/null || { echo 'Instale GitHub CLI antes de publicar.'; exit 1; }
login=$(gh api user --jq .login)
if [ "$login" != "$owner" ]; then
  echo "A conta autenticada deve ser $owner. Nenhum repositório foi criado."
  exit 1
fi
node scripts/check.cjs
if gh repo view "$owner/$repo" --json name >/dev/null 2>&1; then
  echo "O destino $owner/$repo já existe. Revise o remoto e o histórico antes de fazer push."
  exit 1
fi
if [ ! -d .git ]; then
  git init -b main
  git add .
  git commit -m 'Organiza ferramentas locais, guias e wiki inicial'
fi
if [ -n "$(git status --porcelain)" ]; then
  echo 'Há mudanças não commitadas. Revise e faça commit antes de publicar.'
  exit 1
fi
gh repo create "$owner/$repo" --public --description 'Ferramentas locais de IA, vídeo, capas e simulação de NPCs; wiki e guias em português.' --source=. --remote=origin --push
gh repo view "$owner/$repo" --json url --jq .url
