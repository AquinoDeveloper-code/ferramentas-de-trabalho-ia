"""Generate an offline comparison from paired, local text responses."""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path
from statistics import median


def load(folder):
    records = {}
    for path in sorted(folder.glob('*.json')):
        if not path.is_file() or path.is_symlink():
            raise ValueError('Esperado arquivo local regular')
        row = json.loads(path.read_text(encoding='utf-8'))
        number = row['id']
        if type(number) is not int or number < 1 or number in records:
            raise ValueError('ID inválido ou repetido')
        if not isinstance(row['text'], str) or not isinstance(row['prompt'], str):
            raise ValueError('Resposta e entrada devem ser texto')
        if hashlib.sha256(row['prompt'].encode()).hexdigest() != row['sha']:
            raise ValueError('Hash da entrada não confere')
        if not math.isfinite(row['elapsed']) or row['elapsed'] < 0 or type(row['eval_count']) is not int or row['eval_count'] < 0:
            raise ValueError('Tempo ou contagem inválida')
        records[number] = row
    return records


def compare(first, second, limit):
    if not first or first.keys() != second.keys() or limit < 1:
        raise ValueError('Amostras vazias, incompatíveis ou limite inválido')
    pairs = []
    for number in sorted(first):
        a, b = first[number], second[number]
        if a['prompt'] != b['prompt']:
            raise ValueError(f'Entradas divergentes no item {number}')
        def response(row):
            return {k: row.get(k) for k in ('text', 'elapsed', 'eval_count', 'done_reason')}
        pairs.append(dict(id=number, prompt=a['prompt'], a=response(a), b=response(b)))
    def metrics(key):
        rows = [pair[key] for pair in pairs]
        return dict(median=round(median(r['elapsed'] for r in rows), 3),
                    at_limit=sum(r['eval_count'] >= limit for r in rows),
                    empty=sum(not r['text'].strip() for r in rows))
    return dict(limit=limit, pairs=pairs, a=metrics('a'), b=metrics('b'))


def render(data):
    template = Path(__file__).with_suffix('.html').read_text(encoding='utf-8')
    # Keep OCR, speech and model output inert even if they contain markup.
    return template.replace('__RECORDS__', json.dumps(data, ensure_ascii=True, allow_nan=False).replace('<', r'\u003c'))


def load_pair(bee, ollama, expected=None):
    if bee.samefile(ollama):
        raise ValueError('Escolha pastas de execuções distintas')
    first, second = load(bee), load(ollama)
    if expected is not None and (len(first) != expected or len(second) != expected):
        raise ValueError('Quantidade de pares divergente')
    for records in (first, second):
        if len({row.get('model') for row in records.values()}) > 1:
            raise ValueError('Modelos diferentes na mesma execução')
    return first, second


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bee', type=Path)
    parser.add_argument('ollama', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--limit', type=int, required=True)
    parser.add_argument('--expected', type=int, help='Quantidade esperada de pares')
    args = parser.parse_args()
    output = args.output.expanduser().resolve()
    if output.is_relative_to(Path(__file__).resolve().parents[2]) or output.suffix != '.html':
        parser.error('Escolha um novo arquivo .html privado fora do repositório')
    os.umask(0o077)
    a, b = load_pair(args.bee, args.ollama, args.expected)
    html = render(compare(a, b, args.limit))
    with output.open('x', encoding='utf-8') as stream:
        stream.write(html)


if __name__ == '__main__':
    main()
