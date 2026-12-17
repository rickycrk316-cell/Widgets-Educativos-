#!/usr/bin/env python3
"""Genera cramming/index.html desde plantilla.html, ../intento1.json y bloques/*.html. Uso: [--demo]"""
import json, re, sys, html
from pathlib import Path
R = Path(__file__).parent; B = R.parent
CN = {1:'Azoados agudos y crónicos',2:'Envejecimiento',3:'Síndromes geriátricos',4:'Toxicodependencias',5:'Ansiedad, pánico, estrés, fobias',6:'Delirium y demencias',7:'Ánimo y riesgo suicida',8:'Lesiones dérmicas descamativas'}
demo = '--demo' in sys.argv
it = json.loads((B/'intento1.json').read_text(encoding='utf-8'))
qs = [q for f in sorted((B/'preguntas').glob('*.json')) for q in json.loads(f.read_text(encoding='utf-8'))]
tot = it['total']; nota = it['nota']; d = it['dur']
barras = ''
for k, (a, n) in it['casos'].items():
    p = round(100*a/n); i = int(k[1:])
    barras += f'<div class="dg"><span>{k} · {html.escape(CN.get(i,""))}</span><span class="bar{" lo" if p<70 else ""}"><i style="width:{p}%"></i></span><span>{a}/{n}</span></div>\n'
barras = barras.replace(' style="', ' data-w="')  # sin style=: el ancho se aplica por JS
diag = (f'<div class="card"><div class="row sp"><div><span class="big">{nota}/{tot}</span> <span class="muted">{round(100*nota/tot)} % · {d//60} min {d%60:02d} s · {len(qs)} preguntas</span></div></div>'
        f'<div class="diag" id="diag">\n{barras}</div></div>')
bad = []; bl = ''; nb = 0
for f in sorted((R/'bloques').glob('*.html')):
    if f.name.startswith('_') and not demo: continue
    t = f.read_text(encoding='utf-8')
    for pat in (r'<script', r'<style', r'style\s*='):
        if re.search(pat, t, re.I): bad.append(f'{f.name}: contiene {pat}')
    bl += t + '\n'; nb += 1
if bad: sys.exit('RECHAZADO:\n' + '\n'.join(bad))
if '<!--DIAG-->' not in (R/'plantilla.html').read_text(encoding='utf-8'): sys.exit('falta marcador')
out = (R/'plantilla.html').read_text(encoding='utf-8').replace('<!--DIAG-->', diag).replace('<!--BLOQUES-->', bl)
# anchos de barra: JS mínimo sin style= en el HTML generado
out = out.replace("// tablas", "$$('[data-w]').forEach(e=>e.style.width=e.dataset.w.replace(/^width:|;$/g,'').replace(/^:/,''));\n// tablas", 1)
(R/'index.html').write_text(out, encoding='utf-8')
print(f"bloques={nb} fallo={len(re.findall(r'class=\"fallo\"',bl))} perla={len(re.findall(r'class=\"perla\"',bl))} rc={len(re.findall(r'class=\"rc\"',bl))} ord={len(re.findall(r'<ol class=\"ord\"',bl))} -> {R/'index.html'}")
