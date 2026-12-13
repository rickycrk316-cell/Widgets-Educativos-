#!/usr/bin/env python3
"""Validador del widget de repaso dirigido (tipo "repaso").

Uso: python3 kit/v11/validar_repaso.py <html> <manifiesto.json>

Un repaso reúne varios temas o especialidades en pestañas libres (sin la estructura
mono/multi). Conserva las reglas duras del kit v11: sin estilos propios, recursos
remotos ni almacenamiento; cero marcas de verificación; núcleo por pestaña; perlas
con etiquetas válidas; pasos de «Ordenar» con data-paso; xref a ids existentes;
citas [n] que existen en la lista Vancouver; tablas de fármacos con «Mecanismo de acción».
"""
import sys, re, json
from bs4 import BeautifulSoup

html_path, man_path = sys.argv[1], sys.argv[2]
raw = open(html_path, encoding='utf-8').read()
M = json.load(open(man_path, encoding='utf-8'))
E, W = [], []
def err(m): E.append(m)
def warn(m): W.append(m)

# Solo el contenido (entre </head> del kit y el <script> final del kit).
soup = BeautifulSoup(raw, 'html.parser')
body = soup.body or soup

secs = body.select('section.tab')
btns = body.select('nav.tabs > button.tb')
tabs = [b.get('data-tab') for b in btns]
stabs = [s.get('data-tab') for s in secs]
if tabs != stabs: err(f'pestañas de la barra {tabs} ≠ secciones {stabs}')
if M.get('tabs') and M['tabs'] != tabs: err(f'manifiesto "tabs" {M["tabs"]} ≠ barra {tabs}')
for b in btns:
    if b.get('type') != 'button': err(f'botón {b.get("data-tab")} sin type="button"')

for s in secs:
    k = s.get('data-tab')
    if k in M.get('sin_nucleo', ['pan', 'sin']): continue
    n = s.select('div.nucleo')
    if len(n) != 1: err(f'{k}: debe tener 1 div.nucleo (tiene {len(n)})')
    elif not 3 <= len(n[0].select('ul > li')) <= 6: err(f'{k}: el núcleo lleva 3–6 li')

# Contenido de las partes: las reglas de prohibición se aplican fuera del kit.
partes = raw.split('</head>', 1)[-1]
ult = partes.rfind('<script')
contenido = partes[:ult] if ult > 0 else partes
if re.search(r'<style', contenido): err('las partes no llevan <style>')
if re.search(r'\sstyle="', contenido): err('estilo en línea en las partes')
if re.search(r'localStorage|sessionStorage|position:\s*fixed', contenido): err('almacenamiento o position:fixed en las partes')
if re.search(r'(src|href)="https?://', contenido): err('recurso remoto en las partes')
if 'VERIFICAR' in contenido or 'Fuente por verificar' in contenido: err('marca de verificación presente (regla de cero marcas)')
if '...' in re.sub(r'<script.*?</script>', '', contenido, flags=re.S): err('«...» ASCII: usa «…»')
if '{{ref:' in contenido: err('quedan marcadores {{ref:…}} sin resolver')

OK_EX = {'puce', 'caces', 'usmle1', 'usmle2', 'mir', 'enarm'}
for p in body.select('aside.perla'):
    ex = (p.get('data-ex') or '').split()
    if not ex or set(ex) - OK_EX: err(f'perla con data-ex inválido: {ex}')
    if not p.select_one('div.perla-t'): err('perla sin div.perla-t')

for ol in body.select('ol.steps.tg, ol.tl'):
    lis = ol.find_all('li', recursive=False)
    falt = [i for i, li in enumerate(lis) if not li.get('data-paso')]
    if falt: err(f'lista ordenable sin data-paso en {len(falt)} pasos')
    pasos = [li.get('data-paso') for li in lis]
    if len(set(pasos)) != len(pasos): err(f'data-paso repetidos: {pasos}')

ids = [t.get('id') for t in body.find_all(id=True)]
dup = {i for i in ids if ids.count(i) > 1}
if dup: err(f'ids repetidos: {sorted(dup)}')
for x in body.select('[data-ir]'):
    if x['data-ir'] not in ids: err(f'xref a id inexistente: {x["data-ir"]}')

refs = body.select('ol.vanc > li')
nref = len(refs)
citas = {int(n) for n in re.findall(r'\[(\d+)\]', soup.get_text(' '))}
if citas and max(citas) > nref: err(f'cita [{max(citas)}] sin referencia (hay {nref})')
sin_citar = set(range(1, nref + 1)) - citas
if sin_citar: warn(f'referencias nunca citadas: {sorted(sin_citar)[:10]}')

for t in body.select('div.tw table'):
    cab = ' '.join(th.get_text(' ') for th in t.select('thead th')).lower()
    if ('dosis' in cab or 'fármaco' in cab) and 'dosis' in cab and 'mecanismo de acción' not in cab:
        err(f'tabla de fármacos sin columna «Mecanismo de acción»: {cab[:60]}')

for w in W: print('AVISO', w)
for e in E: print('ERROR', e)
print(f'RESULTADO: {"OK" if not E else "FALLA"} · errores {len(E)} · avisos {len(W)} · pestañas {len(tabs)} · refs {nref} · modo repaso')
sys.exit(1 if E else 0)
