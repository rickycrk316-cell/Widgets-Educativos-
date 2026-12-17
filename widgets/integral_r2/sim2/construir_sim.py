#!/usr/bin/env python3
"""Incrusta preguntas/c*.json en plantilla.html -> index.html. Uso: construir_sim.py [--demo]"""
import json, sys, glob, os, collections
D = os.path.dirname(os.path.abspath(__file__))
demo = '--demo' in sys.argv
KEYS = ['id', 'c', 't', 'v', 'q', 'o', 'a', 'e', 'f', 'x']
files = sorted(glob.glob(os.path.join(D, 'preguntas', '*.json')))
files = [f for f in files if demo or not os.path.basename(f).startswith('_')]
qs, err, seen = [], [], set()
for f in files:
    try:
        arr = json.load(open(f, encoding='utf-8'))
    except Exception as ex:
        err.append(f'{os.path.basename(f)}: JSON inválido ({ex})'); continue
    for q in arr:
        i = q.get('id', '?')
        for k in KEYS:
            if k not in q or q[k] in (None, ''):
                err.append(f'{i}: falta {k}')
        if not (isinstance(q.get('o'), list) and len(q['o']) == 4): err.append(f'{i}: o debe tener 4 opciones')
        if q.get('a') not in (0, 1, 2, 3): err.append(f'{i}: a fuera de 0-3')
        if not isinstance(q.get('c'), int) or not 1 <= q['c'] <= 8: err.append(f'{i}: c fuera de 1-8')
        if i in seen: err.append(f'{i}: id duplicado')
        seen.add(i); qs.append(q)
cnt = collections.Counter(q.get('c') for q in qs)
print('Por caso:', ' '.join(f'C{c}={cnt[c]}' for c in sorted(cnt, key=str)), '| total', len(qs))
print('Clave:', ' '.join(f'{"ABCD"[k]}={sum(1 for q in qs if q.get("a")==k)}' for k in range(4)))
if err:
    print('ERRORES:'); [print(' ', e) for e in err]; sys.exit(1)
js = json.dumps(qs, ensure_ascii=False).replace('<', '\\u003c')
html = open(os.path.join(D, 'plantilla.html'), encoding='utf-8').read()
M = '/*PREGUNTAS*/[]'
assert html.count(M) == 1, 'marcador no encontrado'
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(html.replace(M, js))
print('index.html escrito')
