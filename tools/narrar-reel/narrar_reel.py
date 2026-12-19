#!/usr/bin/env python3
"""Narra um vídeo curto (Reel, Short) com fala contínua e reajusta o tempo das cenas à fala.

Por que existe: gravar uma frase por arquivo e colar com pausas fixas deixa a voz robótica,
porque a entonação recomeça a cada frase. Aqui o texto inteiro é falado de uma vez só; a
ferramenta lê o tempo de cada frase (legenda que o edge-tts gera) e estica ou encolhe cada
cena do vídeo para a cena entrar junto com a frase certa.

Uso:
    python3 narrar_reel.py exemplo.json
    python3 narrar_reel.py exemplo.json --so-audio      # gera só o áudio e mostra os tempos

Precisa de: Python 3.10+, ffmpeg no PATH (ou --ffmpeg) e edge-tts (`pip install edge-tts`).
O edge-tts usa o serviço de voz online da Microsoft: o texto sai da máquina.
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def segundos(carimbo: str) -> float:
    h, m, s = carimbo.split(":")
    return int(h) * 3600 + int(m) * 60 + float(s.replace(",", "."))


def ler_frases(srt: Path) -> list[tuple[float, float]]:
    pares = re.findall(r"(\d\d:\d\d:\d\d,\d+) --> (\d\d:\d\d:\d\d,\d+)", srt.read_text(encoding="utf-8"))
    return [(segundos(a), segundos(b)) for a, b in pares]


def gerar_fala(edge_tts: str, voz: dict, texto: str, mp3: Path, srt: Path) -> None:
    cmd = [edge_tts, "--voice", voz["voz"], "--text", texto, "--write-media", str(mp3), "--write-subtitles", str(srt)]
    if voz.get("velocidade"):
        cmd.append(f"--rate={voz['velocidade']}")
    if voz.get("tom"):
        cmd.append(f"--pitch={voz['tom']}")
    subprocess.run(cmd, check=True, capture_output=True)


def montar(cfg: dict, base: Path, ffmpeg: str, edge_tts: str, so_audio: bool) -> None:
    video = (base / cfg["video"]).resolve()
    cenas = cfg["cenas"]  # início de cada cena no vídeo original, mais o fim do vídeo
    abre = cfg["frase_que_abre_cada_cena"]  # para cada cena depois da primeira, o número (1..n) da frase que a abre
    if len(abre) != len(cenas) - 2:
        sys.exit(f"'frase_que_abre_cada_cena' precisa de {len(cenas) - 2} números (um por cena depois da primeira).")
    atraso = float(cfg.get("atraso_inicial", 0.3))
    folga = float(cfg.get("folga_final", 0.8))
    saida_dir = (base / cfg.get("saida", ".")).resolve()
    saida_dir.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        for voz in cfg["vozes"]:
            nome = voz["nome"]
            mp3, srt = Path(tmp) / f"{nome}.mp3", Path(tmp) / f"{nome}.srt"
            gerar_fala(edge_tts, voz, cfg["texto"], mp3, srt)
            frases = ler_frases(srt)
            if max(abre) > len(frases):
                sys.exit(f"{nome}: o texto virou {len(frases)} frases, mas a configuração pede a frase {max(abre)}.")
            fim_fala = frases[-1][1]
            destino = [0.0] + [atraso + frases[i - 1][0] for i in abre] + [atraso + fim_fala + folga]
            fatores = [(destino[i + 1] - destino[i]) / (cenas[i + 1] - cenas[i]) for i in range(len(cenas) - 1)]
            print(f"{nome}: {len(frases)} frases, vídeo final {destino[-1]:.2f} s, fator por cena {[round(f, 2) for f in fatores]}")
            if so_audio:
                shutil.copy(mp3, saida_dir / f"{cfg.get('prefixo', 'narrado')}-{nome}.mp3")
                continue
            partes = [
                f"[0:v]trim={cenas[i]}:{cenas[i + 1]},setpts={fatores[i]:.5f}*(PTS-STARTPTS)[v{i}]"
                for i in range(len(cenas) - 1)
            ]
            rotulos = "".join(f"[v{i}]" for i in range(len(cenas) - 1))
            filtro = (
                ";".join(partes)
                + f";{rotulos}concat=n={len(cenas) - 1}:v=1:a=0,fps={cfg.get('fps', 30)}[v]"
                + f";[1:a]adelay={int(atraso * 1000)}:all=1,loudnorm=I=-16:TP=-1.5:LRA=11,apad[a]"
            )
            saida = saida_dir / f"{cfg.get('prefixo', 'narrado')}-{nome}.mp4"
            subprocess.run(
                [ffmpeg, "-y", "-loglevel", "error", "-i", str(video), "-i", str(mp3),
                 "-filter_complex", filtro, "-map", "[v]", "-map", "[a]",
                 "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18",
                 "-c:a", "aac", "-ar", "48000", "-b:a", "160k", "-t", f"{destino[-1]:.3f}", str(saida)],
                check=True,
            )
            print(f"  -> {saida}")


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("config", type=Path, help="arquivo JSON com vídeo, texto, cenas e vozes")
    p.add_argument("--ffmpeg", default=shutil.which("ffmpeg") or "ffmpeg")
    p.add_argument("--edge-tts", default=shutil.which("edge-tts") or "edge-tts")
    p.add_argument("--so-audio", action="store_true", help="gera só o áudio de cada voz e mostra os tempos")
    a = p.parse_args()
    cfg = json.loads(a.config.read_text(encoding="utf-8"))
    montar(cfg, a.config.parent, a.ffmpeg, a.edge_tts, a.so_audio)


if __name__ == "__main__":
    main()
