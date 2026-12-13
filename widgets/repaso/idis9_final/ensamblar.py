#!/usr/bin/env python3
"""Resuelve {{ref:clave}} → [n] (Vancouver por primera aparición en orden de barra)
y genera 80_sin.html (perlas relámpago + referencias). Fuentes: src/*.html y refs/*.json.
Uso: python3 ensamblar.py   (desde la carpeta del widget); luego kit/construir.py."""
import json, re, pathlib, html
D = pathlib.Path(__file__).parent
ORD = ['pan', 'cir', 'tra', 'uro', 'der', 'ger', 'psi']
refs = {}
for f in sorted((D / 'refs').glob('*.json')):
    if f.stem.endswith('_relampago'): continue
    for k, v in json.loads(f.read_text(encoding='utf-8')).items():
        if k in refs and refs[k] != v: print('AVISO clave repetida con texto distinto:', k)
        refs.setdefault(k, v)
num, lista = {}, []
def sub(m):
    k = m.group(1)
    if k not in refs: raise SystemExit(f'ERROR {{{{ref:{k}}}}} sin entrada en refs/*.json')
    if k not in num: num[k] = len(lista) + 1; lista.append(refs[k])
    return f'[{num[k]}]'
SRC = D / 'src'
partes = {p.stem.split('_', 1)[1]: p for p in SRC.glob('*.html')}
for k in ORD:
    p = partes.get(k)
    if not p: print('AVISO falta parte', k); continue
    t = re.sub(r'\{\{ref:([a-z0-9_\-]+)\}\}', sub, p.read_text(encoding='utf-8'))
    (D / p.name).write_text(t, encoding='utf-8')
nombres = {'cir': 'Cirugía general', 'tra': 'Traumatología', 'uro': 'Urología', 'der': 'Dermatología', 'ger': 'Geriatría', 'psi': 'Psiquiatría'}
out = ['<section class="tab" data-tab="sin">',
       '<div class="hb am"><div class="hb-t">Cómo usar esta pestaña</div><p>Léela la mañana del examen. Cada línea es una perla de alta probabilidad; si una no te suena, vuelve a su pestaña.</p></div>']
for k in ORD[1:]:
    f = D / 'refs' / f'{k}_relampago.json'
    if not f.exists(): continue
    items = json.loads(f.read_text(encoding='utf-8'))
    out.append(f'<h2>{nombres[k]}</h2>\n<div class="card"><ul>')
    for it in items:
        out.append('<li>' + re.sub(r'\{\{ref:([a-z0-9_\-]+)\}\}', sub, it) + '</li>')
    out.append('</ul></div>')
out.append('<div class="acc refs"><button type="button" class="acc-h" onclick="tog(this)">Referencias <span class="chev">▾</span></button><div class="acc-b"><ol class="vanc">')
out += [f'<li>{r}</li>' for r in lista]
out += ['</ol></div></div>', '</section>']
(D / '80_sin.html').write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'refs citadas {len(lista)} de {len(refs)}')
