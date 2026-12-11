#!/usr/bin/env python3
"""Apoio à coleta de Insights pelo navegador (sem token).

  insights_navegador.py id SHORTCODE [SHORTCODE...]
      converte o código do post (o trecho depois de /p/ ou /reel/) na URL de Insights

  insights_navegador.py ler < texto_da_pagina.txt
      lê o texto copiado de uma página /insights/media/<id>/ e devolve JSON
"""
import json, re, sys

ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
ROTULOS = ["Visualizações", "Visualizadores", "Interações", "Curtidas", "Comentários", "Salvamentos",
           "Compartilhamentos", "Contas com engajamento", "Na página inicial", "No perfil",
           "Atividade do perfil", "Visitas ao perfil", "Toques em links externos"]


def media_id(shortcode):
    n = 0
    for c in shortcode:
        n = n * 64 + ALFABETO.index(c)
    return n


def ler(texto):
    linhas = [l.strip() for l in texto.splitlines() if l.strip()]
    out = {}
    for i, l in enumerate(linhas[:-1]):
        prox = linhas[i + 1]
        if l in ROTULOS and l not in out and re.fullmatch(r"[\d.,]+", prox):
            out[l] = int(prox.replace(".", "").replace(",", ""))
    # o primeiro par Seguidores / Não seguidores é o das visualizações
    for i, l in enumerate(linhas[:-1]):
        if l == "Não seguidores" and linhas[i + 1].endswith("%"):
            out["% não seguidores"] = float(linhas[i + 1].rstrip("%").replace(",", "."))
            break
    return out


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "id":
        for s in sys.argv[2:]:
            print(s, f"https://www.instagram.com/insights/media/{media_id(s)}/")
    elif len(sys.argv) == 2 and sys.argv[1] == "ler":
        print(json.dumps(ler(sys.stdin.read()), ensure_ascii=False, indent=1))
    else:
        sys.exit(__doc__)
