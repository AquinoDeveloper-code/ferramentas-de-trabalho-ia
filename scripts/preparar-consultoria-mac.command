#!/bin/bash
set -eu
if [ "$(uname -s)" != "Darwin" ]; then
  echo 'Execute este arquivo no Terminal do Mac.' >&2
  exit 1
fi
CONSULTORIA_TARGET="${1:-$HOME/Documents/Lucas/Consultoria}"
CONSULTORIA_ORIGIN='https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia.git'
if [ -e "$CONSULTORIA_TARGET" ]; then
  if [ -d "$CONSULTORIA_TARGET/.git" ]; then
    CONSULTORIA_EXISTING=$(git -C "$CONSULTORIA_TARGET" remote get-url origin 2>/dev/null || true)
    case "$CONSULTORIA_EXISTING" in
      "$CONSULTORIA_ORIGIN"|https://github.com/AquinoDeveloper-code/ferramentas-de-trabalho-ia|git@github.com:AquinoDeveloper-code/ferramentas-de-trabalho-ia.git)
        echo "Clone já existe em: $CONSULTORIA_TARGET"
        echo 'Nenhum arquivo alterado. Use git status e sincronize suas mudanças antes de atualizar.'
        exit 0 ;;
    esac
  fi
  echo 'O destino já existe. Nenhum arquivo foi movido ou sobrescrito; escolha um destino vazio.' >&2
  exit 1
fi
mkdir -p "$(dirname "$CONSULTORIA_TARGET")"
git clone "$CONSULTORIA_ORIGIN" "$CONSULTORIA_TARGET"
echo "Clone preparado em: $CONSULTORIA_TARGET"
echo 'No Obsidian, abra esta pasta como cofre. Comece por ORCA.md.'
echo 'Este comando não instala jobs nem transfere bancos privados.'
