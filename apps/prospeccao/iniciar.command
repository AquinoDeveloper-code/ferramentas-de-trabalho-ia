#!/bin/bash
# Abre a Prospecção local: confere o Ollama e os modelos, sobe o app e abre o navegador.
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Instale o Node 20 ou mais novo."; read -r; exit 1; }
command -v ollama >/dev/null || { echo "Instale o Ollama: https://ollama.com"; read -r; exit 1; }
curl -s -m 2 http://127.0.0.1:11434/api/version >/dev/null || { open -a Ollama 2>/dev/null || (ollama serve >/dev/null 2>&1 &); sleep 3; }
[ -f perfil.json ] || { cp perfil.exemplo.json perfil.json; echo "Criei perfil.json a partir do exemplo: edite com os dados da sua empresa."; }
for m in $(node -e "const p=require('./perfil.json');console.log([...new Set(Object.values(p.modelos))].join(' '))"); do
  ollama list | awk '{print $1}' | grep -qx "$m\(:latest\)\?" || { echo "Baixando $m…"; ollama pull "$m"; }
done
PORTA="${PROSPEC_PORTA:-4330}"
if curl -s -m 2 "http://127.0.0.1:$PORTA/api/estado" >/dev/null; then echo "Já está aberto."; else
  node server.mjs > dados.log 2>&1 &
  sleep 1
fi
open "http://127.0.0.1:$PORTA"
echo "Prospecção em http://127.0.0.1:$PORTA (feche esta janela para manter aberto; para parar: pkill -f apps/prospeccao/server.mjs)"
