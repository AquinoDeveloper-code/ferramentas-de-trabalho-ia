#!/bin/bash
cd "$(dirname "$0")" || exit 1
PYTHON=python3
if [ -x .venv/bin/python ]; then PYTHON=.venv/bin/python; fi
read -r -p 'Cole a URL: ' SOURCE_URL
OUTPUT="$HOME/Desktop/Ferramentas de IA/Analises/analise-$(date +%Y%m%d-%H%M%S)"
"$PYTHON" lab.py run "$SOURCE_URL" --download --research --out "$OUTPUT"
printf '\nResultado salvo em: %s\n' "$OUTPUT"
read -r -p 'Pressione Enter para fechar.'
