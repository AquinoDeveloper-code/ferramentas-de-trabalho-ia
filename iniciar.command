#!/bin/bash
# Sobe o Estúdio: servidor local + endereço público temporário (Cloudflare).
# Duplo clique no Finder ou: ./iniciar.command   (use --local para não abrir endereço público)
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
PORT="${PORT:-4323}"
DADOS="apps/estudio/dados"
mkdir -p "$DADOS"

falta() { echo "✗ Falta $1. $2"; FALTOU=1; }
command -v node >/dev/null || falta "o Node.js" "Instale em https://nodejs.org (versão 22 ou mais nova)."
command -v claude >/dev/null || falta "o Claude Code" "Instale e faça login: https://claude.com/claude-code"
command -v ffmpeg >/dev/null || falta "o FFmpeg" "Instale com: brew install ffmpeg"
[ -n "$FALTOU" ] && { echo; read -r -p "Enter para fechar. " _; exit 1; }

# Se o endereço público já está no ar, ele é mantido: só o servidor reinicia.
if [ "$1" != "--local" ] && [ -f "$DADOS/tunel.pid" ] && kill -0 "$(cat "$DADOS/tunel.pid")" 2>/dev/null && [ -s "$DADOS/url.txt" ]; then
  URL="$(cat "$DADOS/url.txt")"; ./parar.command --so-servidor
else
  URL=""; ./parar.command --quieto
fi

if [ ! -d tools/motion-remotion/node_modules ]; then
  echo "Instalando o Remotion (só na primeira vez)…"
  (cd tools/motion-remotion && npm ci --no-audit --no-fund >/dev/null 2>&1) || echo "! Não consegui instalar o Remotion; o render de vídeo vai falhar."
fi
if [ ! -f apps/portal/dist/portal.base ] || [ -n "$(find docs/guias apps/portal/src -newer apps/portal/dist/portal.base -print -quit 2>/dev/null)" ]; then
  echo "Gerando a página de guias…"
  (cd apps/portal && { [ -d node_modules ] || npm ci --no-audit --no-fund >/dev/null 2>&1; } && BASE_PATH=/portal npm run build >/dev/null 2>&1 && touch dist/portal.base) \
    || echo "! Não consegui gerar os guias; o resto funciona."
fi

nohup node apps/estudio/server.mjs > "$DADOS/servidor.log" 2>&1 &
echo $! > "$DADOS/servidor.pid"
for _ in $(seq 1 40); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.25; done
if ! curl -s -o /dev/null "http://127.0.0.1:$PORT/"; then echo "✗ O servidor não subiu. Veja $DADOS/servidor.log"; cat "$DADOS/servidor.log"; exit 1; fi

if [ "$1" != "--local" ] && [ -z "$URL" ]; then
  if command -v cloudflared >/dev/null; then
    nohup cloudflared tunnel --no-autoupdate --url "http://127.0.0.1:$PORT" > "$DADOS/tunel.log" 2>&1 &
    echo $! > "$DADOS/tunel.pid"
    for _ in $(seq 1 60); do
      URL="$(grep -o 'https://[a-z0-9-]*\.trycloudflare\.com' "$DADOS/tunel.log" | head -1)"
      [ -n "$URL" ] && break; sleep 0.5
    done
    [ -z "$URL" ] && echo "! O endereço público não saiu. Veja $DADOS/tunel.log"
  else
    echo "! Sem cloudflared (brew install cloudflared): só endereço local."
  fi
fi

IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)"
echo
echo "Estúdio no ar"
echo "  Neste Mac:      http://localhost:$PORT"
[ -n "$IP" ] && echo "  Na mesma rede:  http://$IP:$PORT"
[ -n "$URL" ] && echo "  De qualquer lugar: $URL"
echo "  Senha:          $(cat apps/estudio/.senha)"
echo
echo "Para derrubar: ./parar.command"
[ -n "$URL" ] && echo "$URL" > "$DADOS/url.txt"
exit 0
