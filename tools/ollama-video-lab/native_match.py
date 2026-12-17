"""Optional macOS pass over an existing evidence package. No LLM or queue."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import tempfile

from frame_match import align, read_package
from video_lab import file_digest, save


def points(frames, speech, extra=8, duration=float("inf")):
    """Fill uncovered intervals, with a bounded number of extra reads."""
    if not 0 <= extra <= 20:
        raise ValueError('Use entre 0 e 20 quadros adicionais')
    _, missing = align(frames, speech)
    times = {f['seconds'] for f in frames}
    if any(t >= duration for t in times):
        raise ValueError('Quadro fora da duração do vídeo')
    for s in speech:
        if s['start'] >= duration:
            continue
        if extra and s['id'] in missing and not any(s['start'] <= t < s['end'] for t in times):
            times.add((s['start'] + min(duration, s['end'])) / 2)
            extra -= 1
    return sorted(times)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('package', type=Path)
    ap.add_argument('video', type=Path)
    ap.add_argument('output', type=Path, help='Pasta privada existente')
    ap.add_argument('--extra', type=int, default=8)
    args = ap.parse_args()
    os.umask(0o077)
    args.output = args.output.expanduser().resolve(strict=True)
    args.package = args.package.expanduser().resolve(strict=True)
    if any(args.output.is_relative_to(folder) for folder in (Path(__file__).resolve().parents[2], args.package)):
        ap.error('Mantenha a saída fora do repositório e do pacote')
    state, speech, _ = read_package(args.package)
    video = args.video.resolve(strict=True)
    if not video.is_file() or file_digest(video) != state['source_sha256']:
        raise ValueError('O vídeo não corresponde ao pacote')
    times = points(state['frames'], speech, args.extra, state['duration_seconds'])
    dest = Path(tempfile.mkdtemp(dir=args.output, prefix='native-'))
    print(dest, flush=True)
    save(dest/'points.json', times)
    with tempfile.TemporaryDirectory() as tmp:
        exe = Path(tmp)/'sample'
        cmd = ['/usr/bin/clang', '-Os', '-fobjc-arc', '-Wno-deprecated-declarations',
               str(Path(__file__).with_name('native_sample.m')), '-o', str(exe)]
        for name in ('Foundation', 'AVFoundation', 'CoreMedia', 'CoreGraphics', 'ImageIO', 'Vision'):
            cmd.extend(['-framework', name])
        subprocess.run(cmd, check=True, timeout=90)
        result = subprocess.run([exe, video, dest/'points.json', dest], capture_output=True,
                                text=True, check=True, timeout=180)
    rows = [json.loads(line) for line in result.stdout.splitlines()]
    if [r['requested'] for r in rows] != times or file_digest(video) != state['source_sha256']:
        raise ValueError('Extração incompleta ou vídeo alterado')
    groups, missing = align([dict(seconds=r['actual']) for r in rows], speech)
    for row, ids in zip(rows, groups):
        row['speech'] = ids
        row['sha256'] = file_digest(dest/row['file'])
    save(dest/'aligned.json', dict(status='draft', audio_status=state['audio_status'], source_sha256=state['source_sha256'],
                                   frames=rows, speech=speech, unmatched=missing))
    print(f"{state['audio_status']} · " f'{len(rows)} quadros, {len(speech)-len(missing)}/{len(speech)} falas cobertas')


if __name__ == '__main__':
    main()
