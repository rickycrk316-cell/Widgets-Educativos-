/* Fisiología renal desde cero · lógica de las 8 lecciones (el progreso vive solo en memoria). */
(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var REDUCIDO = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function ref(n) { return '<a class="ref" href="#fuentes">[' + n + ']</a>'; }

var TITULOS = ['¿Para qué sirve el riñón?', 'La nefrona', 'El camino de la sangre', 'Los 3 pasos de la orina', '¿Qué empuja el filtrado?', 'Los dos grifos', 'El riñón se protege solo', 'La alarma que sube la presión'];
var RESUMEN = [
  'El riñón limpia la sangre: saca desechos y exceso de agua y sal, y guarda lo útil.',
  'La nefrona es la unidad que trabaja: un filtro (glomérulo y cápsula) y un ajuste fino (túbulo).',
  'La sangre entra por la aferente, pasa por el glomérulo y sale por la eferente: el glomérulo está entre dos arteriolas.',
  'La orina nace de tres pasos: filtración, reabsorción y secreción. Casi todo lo filtrado vuelve a la sangre.',
  'La filtración depende de la presión de la sangre menos dos frenos: la presión de la cápsula y las proteínas.',
  'Cerrar la aferente baja la presión y la filtración; cerrar la eferente la sube.',
  'La autorregulación mantiene casi constantes el flujo y la filtración entre 80 y 180 mmHg.',
  'Si llega poca sangre o sal, renina → angiotensina II → aldosterona: sube la presión y se protege la filtración.'
];
var REFS = [
  'Wang SY, Gao J, Zhao JH. Effects of high altitude on renal physiology and kidney diseases. Front Physiol. 2022;13:969456. doi:10.3389/fphys.2022.969456. PMID: 36338473.',
  'Bertram JF, Douglas-Denton RN, Diouf B, Hughson MD, Hoy WE. Human nephron number: implications for health and disease. Pediatr Nephrol. 2011;26(9):1529-33. doi:10.1007/s00467-011-1843-8. PMID: 21604189.',
  'Frank H, Graf J, Amann-Gassner U, Bratke R, Daniel H, Heemann U, et al. Effect of short-term high-protein compared with normal-protein diets on renal hemodynamics and associated variables in healthy young men. Am J Clin Nutr. 2009;90(6):1509-16. doi:10.3945/ajcn.2009.27601. PMID: 19812175.',
  'Féraille E, et al. Rôle du néphron distal dans le contrôle du volume extracellulaire en condition physiologique et dans le syndrome néphrotique. Med Sci (Paris). 2021. PMID: 33908853.',
  'Deen WM, Robertson CR, Brenner BM. A model of glomerular ultrafiltration in the rat. Am J Physiol. 1972;223(5):1178-83. doi:10.1152/ajplegacy.1972.223.5.1178. PMID: 4654350.',
  'Ito S, Abe K. Clin Exp Pharmacol Physiol. 1997;24(7):532-5. PMID: 9248673.',
  'Carlström M, Wilcox CS, Arendshorst WJ. Physiol Rev. 2015;95(2):405-511. PMID: 25834230.',
  'Arima S. Clin Exp Nephrol. 2003;7(3):172-8. PMID: 14586712.',
  'Heller J, Horácek V. Ren Physiol. 1986;9(6):357-65. PMID: 3037655.'
];
var GLOSARIO = [
  ['Aferente (arteriola)', 'Arteriola que trae la sangre al glomérulo. Es el grifo de entrada.'],
  ['Aldosterona', 'Hormona que hace guardar sal y agua en el riñón.'],
  ['Angiotensina II', 'Sustancia que contrae los vasos (más la eferente) y estimula la aldosterona.'],
  ['Autorregulación', 'Capacidad del riñón de mantener casi constantes su flujo y su filtración aunque la presión arterial cambie.'],
  ['Cápsula de Bowman', 'Copa que rodea al glomérulo y recoge el líquido filtrado.'],
  ['Eferente (arteriola)', 'Arteriola que saca la sangre del glomérulo. Es el grifo de salida.'],
  ['Fracción de filtración', 'Parte del plasma que llega al glomérulo y se filtra: alrededor de una quinta parte.'],
  ['Filtración glomerular', 'Paso de líquido desde la sangre del glomérulo hacia la cápsula. Su ritmo es la tasa de filtración glomerular (TFG).'],
  ['Gasto cardiaco', 'Sangre que el corazón bombea cada minuto.'],
  ['Glomérulo', 'Ovillo de capilares entre las dos arteriolas. Es el colador.'],
  ['Mácula densa', 'Grupo de células del túbulo que «prueba» la sal que llega y avisa a la arteriola aferente.'],
  ['Nefrona', 'Unidad funcional del riñón: glomérulo, cápsula y túbulo.'],
  ['Presión neta de filtración', 'Empuje de la sangre menos los frenos (presión de la cápsula y proteínas del plasma).'],
  ['Reabsorción', 'Paso de sustancias del túbulo a la sangre. Devuelve casi todo lo filtrado.'],
  ['Reflejo miogénico', 'La pared de la aferente se contrae cuando se estira por más presión.'],
  ['Renina', 'Enzima que libera el riñón cuando llega poca sangre o sal. Inicia la cadena renina-angiotensina-aldosterona.'],
  ['Retroalimentación tubuloglomerular', 'La mácula densa detecta la sal que llega al túbulo y ajusta la aferente.'],
  ['Secreción', 'Paso de sustancias de la sangre al túbulo.'],
  ['Túbulo', 'Tubito que sigue a la cápsula. Ajusta el líquido: reabsorbe y secreta.']
];

/* ---------- estado y navegación ---------- */
var hecho = {};
var actual = null;
var limpiezas = {};   // por lección: funciones para detener animaciones

function nHechas() { var c = 0; for (var i = 1; i <= 8; i++) if (hecho[i]) c++; return c; }
function actualizaProgreso() {
  var n = nHechas();
  var et = actual > 0 && actual <= 8 ? 'Lección ' + actual + ' de 8' : (actual === 'final' ? 'Resumen' : actual === 'glosario' ? 'Glosario' : 'Fuentes');
  $('#prog-txt').textContent = et + ' · ' + n + ' de 8 comprobaciones completadas';
  $('#prog-fill').style.width = (n / 8 * 100) + '%';
  $('#prog-bar').setAttribute('aria-valuenow', n);
  $$('#nav-list li[data-n]').forEach(function (li) { li.classList.toggle('hecho', !!hecho[li.getAttribute('data-n')]); });
}
function completa(n) {
  if (hecho[n]) return;
  hecho[n] = true;
  var k = $('#k-' + n); if (k) k.classList.add('completa');
  actualizaProgreso();
}
function construirNav() {
  var h = '';
  TITULOS.forEach(function (t, i) {
    h += '<li data-n="' + (i + 1) + '"><a href="#leccion-' + (i + 1) + '"><span class="num">' + (i + 1) + '</span><span class="txt">' + t + '</span></a></li>';
  });
  h += '<li class="sep" aria-hidden="true"></li>';
  h += '<li data-k="final"><a class="largo" href="#final"><span class="num">★</span><span class="txt">Lo que ya sabes</span></a></li>';
  h += '<li data-k="glosario"><a class="largo" href="#glosario"><span class="num">A</span><span class="txt">Glosario</span></a></li>';
  h += '<li data-k="fuentes"><a class="largo" href="#fuentes"><span class="num">[ ]</span><span class="txt">Fuentes</span></a></li>';
  $('#nav-list').innerHTML = h;
}
function clave() {
  var h = location.hash.replace('#', '');
  var m = /^leccion-([1-8])$/.exec(h);
  if (m) return +m[1];
  if (h === 'final' || h === 'glosario' || h === 'fuentes') return h;
  return 1;
}
function etiquetaNav(k) { return typeof k === 'number' ? 'leccion-' + k : k; }
function mostrar(primera) {
  var k = clave();
  Object.keys(limpiezas).forEach(function (x) { limpiezas[x](); });
  actual = k;
  $$('.les').forEach(function (s) { s.hidden = s.id !== 's-' + k; });
  $$('#nav-list a').forEach(function (a) {
    if (a.getAttribute('href') === '#' + etiquetaNav(k)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (k === 'final') pintaResumen();
  actualizaProgreso();
  var a = $('#nav-list a[aria-current="page"]');
  if (a && a.scrollIntoView) a.scrollIntoView({ inline: 'center', block: 'nearest' });
  if (!primera) { window.scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
}
function construirPies() {
  var orden = [1, 2, 3, 4, 5, 6, 7, 8, 'final'];
  $$('.les').forEach(function (s) {
    var id = s.id.replace('s-', '');
    var k = /^\d$/.test(id) ? +id : id;
    var pie = $('.pie', s); if (!pie) return;
    var i = orden.indexOf(k), h = '';
    if (i > 0) h += '<a class="btn" href="#' + etiquetaNav(orden[i - 1]) + '">← Anterior</a>'; else h += '<span></span>';
    if (i >= 0 && i < orden.length - 1) h += '<a class="btn btn-pri" href="#' + etiquetaNav(orden[i + 1]) + '" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">' + (orden[i + 1] === 'final' ? 'Ver el resumen' : 'Siguiente →') + '</a>';
    pie.innerHTML = h;
    $$('.btn:not(.btn-pri)', pie).forEach(function (b) { b.style.cssText = 'text-decoration:none;display:inline-flex;align-items:center;justify-content:center'; });
  });
}
function pintaResumen() {
  $('#resumen').innerHTML = RESUMEN.map(function (t, i) {
    return '<li class="' + (hecho[i + 1] ? 'hecho' : '') + '"><span class="m">' + (hecho[i + 1] ? '✓' : (i + 1)) + '</span><span><a href="#leccion-' + (i + 1) + '" style="color:inherit;text-decoration:none"><b>' + TITULOS[i] + '.</b></a> ' + t + '</span></li>';
  }).join('');
}

/* ---------- dibujo de la nefrona ---------- */
var RUTAS = [
  'M20,50 L150,50',
  'M150,50 C190,50 202,85 208,128',
  'M208,128 C190,170 190,235 230,243 C270,235 270,170 252,128',
  'M252,128 C258,80 330,60 400,92',
  'M400,92 C470,120 525,200 505,262 C495,290 450,300 405,300 L232,300'
];
function txt(x, y, t, cls, anc) {
  return '<text x="' + x + '" y="' + y + '"' + (cls ? ' class="' + cls + '"' : '') + (anc ? ' text-anchor="' + anc + '"' : '') + '>' + t + '</text>';
}
function nefrona(p, titulo, etiquetas, extra) {
  var s = '<svg class="nef" viewBox="0 0 560 370" role="img" aria-labelledby="' + p + '-t"><title id="' + p + '-t">' + titulo + '</title>';
  s += '<defs>';
  [['f', 'var(--filtrado)'], ['r', 'var(--accent)'], ['s', 'var(--secr)']].forEach(function (c) {
    s += '<marker id="' + p + '-m' + c[0] + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + c[1] + '"/></marker>';
  });
  s += '</defs>';
  s += '<g data-part="tubulo" id="' + p + '-tubulo"><path class="tub-o" d="M230,265 L230,335 L430,335" stroke-width="22"/><path class="tub-i" d="M230,265 L230,335 L430,335" stroke-width="15"/>';
  s += '<path class="tub-o" d="M230,8 L230,108" stroke-width="22"/><path class="tub-i" d="M230,8 L230,108" stroke-width="15"/></g>';
  s += '<path class="v-perit" d="M400,92 C470,120 525,200 505,262 C495,290 450,300 405,300 L232,300" stroke-width="6"/>';
  s += '<g data-part="capsula" id="' + p + '-capsula"><circle class="cap" cx="230" cy="195" r="70"/></g>';
  s += '<g data-part="glomerulo" id="' + p + '-glomerulo"><circle class="ovi" cx="230" cy="195" r="48"/><g class="rizos"><path d="M205,170 C225,150 255,160 250,185 C245,205 210,205 215,225 C222,240 250,236 255,215"/><path d="M200,200 C195,225 215,240 235,240"/><path d="M262,200 C268,175 245,172 238,190"/></g></g>';
  s += '<path class="v-arteria" id="' + p + '-art" d="' + RUTAS[0] + '" stroke-width="16"/>';
  s += '<path class="v-aferente" id="' + p + '-af" d="' + RUTAS[1] + '" stroke-width="11"/>';
  s += '<path class="v-eferente" id="' + p + '-ef" d="' + RUTAS[3] + '" stroke-width="11"/>';
  s += '<ellipse class="mac" id="' + p + '-mac" cx="230" cy="108" rx="11" ry="7"></ellipse>';
  RUTAS.forEach(function (d, i) { s += '<path class="ruta" id="' + p + '-r' + i + '" d="' + d + '"/>'; });
  s += (extra || '');
  (etiquetas || []).forEach(function (e) { s += txt(e[0], e[1], e[2], e[3], e[4]); });
  return s + '</svg>';
}

/* ---------- componentes de comprobación ---------- */
function barajar(n, perm) { return perm.slice(0, n); }

function clasificar(el, cfg, fin) {
  var sel = null, hechos = 0, bien = 0;
  var pend = cfg.items.map(function (it, i) { return i; });
  el.innerHTML = '<p class="ayuda">Toca una tarjeta y luego el grupo donde va. En un ordenador también puedes arrastrarla.</p><div class="pool"></div><div class="buckets"></div><div class="fb" role="status" aria-live="polite"></div><p class="score"></p>';
  var pool = $('.pool', el), bk = $('.buckets', el), fb = $('.fb', el), sc = $('.score', el);
  cfg.buckets.forEach(function (b) {
    var d = document.createElement('div'); d.className = 'bucket'; d.setAttribute('data-b', b.id);
    d.innerHTML = '<button class="btn" type="button">' + b.label + '</button><ul class="bk-list"></ul>';
    bk.appendChild(d);
    $('button', d).addEventListener('click', function () { colocar(b.id); });
    d.addEventListener('dragover', function (e) { e.preventDefault(); d.classList.add('sobre'); });
    d.addEventListener('dragleave', function () { d.classList.remove('sobre'); });
    d.addEventListener('drop', function (e) { e.preventDefault(); d.classList.remove('sobre'); var i = +e.dataTransfer.getData('text/plain'); if (!isNaN(i)) { sel = i; colocar(b.id); } });
  });
  pend.forEach(function (i) {
    var c = document.createElement('button'); c.type = 'button'; c.className = 'carta'; c.textContent = cfg.items[i].t; c.setAttribute('aria-pressed', 'false'); c.draggable = true; c.setAttribute('data-i', i);
    c.addEventListener('click', function () { elegir(i); });
    c.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', String(i)); });
    pool.appendChild(c);
  });
  function elegir(i) {
    sel = i;
    $$('.carta', pool).forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-i') == i ? 'true' : 'false'); });
  }
  function colocar(b) {
    if (sel === null) { fb.className = 'fb'; fb.textContent = 'Primero toca una tarjeta.'; return; }
    var it = cfg.items[sel], ok = it.b === b;
    var carta = $('.carta[data-i="' + sel + '"]', pool); if (!carta) return;
    carta.remove();
    var li = document.createElement('li'); li.className = ok ? 'ok' : 'no';
    li.textContent = (ok ? '✓ ' : '✗ ') + it.t;
    $('.bucket[data-b="' + it.b + '"] .bk-list', bk).appendChild(li);
    var nom = cfg.buckets.filter(function (x) { return x.id === it.b; })[0].label;
    fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.textContent = (ok ? 'Correcto. ' : 'Casi: va en «' + nom + '». ') + it.why;
    hechos++; if (ok) bien++; sel = null;
    sc.textContent = bien + ' de ' + cfg.items.length + ' bien' + (hechos < cfg.items.length ? ' hasta ahora' : '');
    if (hechos === cfg.items.length) fin();
  }
}

function predecir(el, qs, fin, alResponder) {
  var n = 0, bien = 0;
  el.innerHTML = '<p class="ayuda">Elige qué crees que pasa. Verás la explicación al responder.</p>' + qs.map(function (q, i) {
    return '<div class="q" data-i="' + i + '"><p>' + q.t + '</p><div class="ud" role="group" aria-label="Tu predicción"><button class="btn" type="button" data-v="up">↑ Sube</button><button class="btn" type="button" data-v="down">↓ Baja</button><button class="btn" type="button" data-v="eq">= Igual</button></div><div class="fb" role="status" aria-live="polite"></div></div>';
  }).join('') + '<p class="score"></p>';
  var NOM = { up: 'sube', down: 'baja', eq: 'se queda igual' };
  $$('.q', el).forEach(function (qe) {
    var i = +qe.getAttribute('data-i'), q = qs[i];
    $$('.ud .btn', qe).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-v'), ok = v === q.a;
        $$('.ud .btn', qe).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-v') === q.a) x.classList.add('ok'); });
        if (!ok) b.classList.add('no');
        var fb = $('.fb', qe); fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? 'Correcto: ' : 'No: ') + (ok ? '' : 'en realidad ' + NOM[q.a] + '. ') + q.why;
        n++; if (ok) bien++;
        $('.score', el).textContent = bien + ' de ' + qs.length + ' bien' + (n < qs.length ? ' hasta ahora' : '');
        if (alResponder) alResponder(i);
        if (n === qs.length) fin();
      });
    });
  });
}

function ordenar(el, items, perm, fin) {
  var arr = perm.slice(), fallos = 0, terminado = false;
  el.innerHTML = '<p class="ayuda">Usa los botones ↑ ↓ para mover cada paso (o arrástralos). Luego pulsa «Comprobar».</p><ol class="ord"></ol><div class="fila"><button class="btn btn-pri" type="button" data-a="ok">Comprobar orden</button><button class="btn" type="button" data-a="ver" hidden>Ver el orden correcto</button></div><div class="fb" role="status" aria-live="polite"></div>';
  var ol = $('.ord', el), fb = $('.fb', el), bver = $('[data-a="ver"]', el), bok = $('[data-a="ok"]', el);
  var drag = null;
  function pintar(marcas) {
    ol.innerHTML = '';
    arr.forEach(function (idx, pos) {
      var li = document.createElement('li'); li.draggable = !terminado; li.setAttribute('data-pos', pos);
      if (marcas) li.className = idx === pos ? 'ok' : 'no';
      li.innerHTML = '<span class="tx"><b>' + (pos + 1) + '.</b> ' + items[idx].t + '</span><span class="mv"><button class="btn" type="button" data-d="-1" aria-label="Subir: ' + items[idx].t + '">↑</button><button class="btn" type="button" data-d="1" aria-label="Bajar: ' + items[idx].t + '">↓</button></span>';
      if (terminado) $$('.mv .btn', li).forEach(function (b) { b.disabled = true; });
      $$('.mv .btn', li).forEach(function (b) { b.addEventListener('click', function () { mover(pos, pos + (+b.getAttribute('data-d')), true); }); });
      li.addEventListener('dragstart', function (e) { drag = pos; e.dataTransfer.setData('text/plain', String(pos)); li.classList.add('arr'); });
      li.addEventListener('dragend', function () { li.classList.remove('arr'); });
      li.addEventListener('dragover', function (e) { e.preventDefault(); });
      li.addEventListener('drop', function (e) { e.preventDefault(); if (drag !== null) mover(drag, pos, false); drag = null; });
      ol.appendChild(li);
    });
  }
  function mover(a, b, foco) {
    if (terminado || b < 0 || b >= arr.length) return;
    var x = arr.splice(a, 1)[0]; arr.splice(b, 0, x);
    pintar(false); fb.className = 'fb'; fb.textContent = '';
    if (foco) { var btn = $('li[data-pos="' + b + '"] .btn[data-d="' + (b > a ? 1 : -1) + '"]', ol); if (btn && !btn.disabled) btn.focus(); }
  }
  function explicacion() { return items.map(function (it, i) { return (i + 1) + '. ' + it.t + ' — ' + it.why; }).join('  '); }
  bok.addEventListener('click', function () {
    var bien = arr.filter(function (idx, pos) { return idx === pos; }).length;
    pintar(true);
    if (bien === items.length) {
      terminado = true; pintar(true); bok.disabled = true; bver.hidden = true;
      fb.className = 'fb ok'; fb.textContent = '¡Orden correcto! ' + explicacion(); fin();
    } else {
      fallos++; bver.hidden = false;
      fb.className = 'fb no'; fb.textContent = bien + ' de ' + items.length + ' en su lugar. Los rojos están mal puestos: corrige y vuelve a comprobar.';
    }
  });
  bver.addEventListener('click', function () {
    arr = items.map(function (x, i) { return i; }); terminado = true; pintar(true); bok.disabled = true; bver.hidden = true;
    fb.className = 'fb'; fb.textContent = 'Este es el orden correcto. ' + explicacion(); fin();
  });
  pintar(false);
}

function emparejar(el, pares, perm, fin) {
  var selL = null, hechos = 0, errores = 0;
  el.innerHTML = '<p class="ayuda">Toca una parte y luego su función.</p><div class="par"><div class="izq"></div><div class="der"></div></div><div class="fb" role="status" aria-live="polite"></div><p class="score"></p>';
  var izq = $('.izq', el), der = $('.der', el), fb = $('.fb', el);
  pares.forEach(function (p, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = p.a; b.setAttribute('data-i', i); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { if (b.classList.contains('fijo')) return; selL = i; $$('.btn', izq).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); });
    izq.appendChild(b);
  });
  perm.forEach(function (i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = pares[i].b; b.setAttribute('data-i', i);
    b.addEventListener('click', function () {
      if (b.classList.contains('fijo')) return;
      if (selL === null) { fb.className = 'fb'; fb.textContent = 'Primero toca una parte de la izquierda.'; return; }
      if (selL === i) {
        b.classList.add('fijo'); var l = $('.btn[data-i="' + i + '"]', izq); l.classList.add('fijo'); l.setAttribute('aria-pressed', 'false');
        fb.className = 'fb ok'; fb.textContent = 'Correcto: ' + pares[i].a + '. ' + pares[i].why; hechos++; selL = null;
        $('.score', el).textContent = hechos + ' de ' + pares.length + ' unidas' + (errores ? ' · ' + errores + ' intento(s) fallido(s)' : '');
        if (hechos === pares.length) fin();
      } else {
        errores++; fb.className = 'fb no'; fb.textContent = 'No: «' + pares[selL].a + '» no hace eso. ' + pares[selL].pista;
        $$('.btn', izq).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); selL = null;
      }
    });
    der.appendChild(b);
  });
}

function segmentado(el, nombre, opciones, valor, cambio) {
  var f = document.createElement('fieldset'); f.className = 'ctl';
  f.innerHTML = '<legend>' + nombre + '</legend><div class="seg" role="group" aria-label="' + nombre + '"></div>';
  var seg = $('.seg', f);
  opciones.forEach(function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = o[1]; b.setAttribute('data-v', o[0]); b.setAttribute('aria-pressed', o[0] === valor ? 'true' : 'false');
    b.addEventListener('click', function () { poner(o[0]); cambio(o[0]); });
    seg.appendChild(b);
  });
  function poner(v) { $$('.btn', seg).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); }); }
  f.poner = poner;
  el.appendChild(f);
  return f;
}

/* ---------- Lección 1 ---------- */
function l1() {
  clasificar($('#c-1'), {
    buckets: [{ id: 'o', label: 'Sale en la orina' }, { id: 's', label: 'Se queda en la sangre' }],
    items: [
      { t: 'Urea', b: 'o', why: 'La urea es un desecho: el riñón lo saca.' },
      { t: 'Agua de sobra', b: 'o', why: 'El riñón elimina el agua que el cuerpo no necesita.' },
      { t: 'Glucosa', b: 's', why: 'La glucosa es combustible útil: el riñón la devuelve a la sangre.' },
      { t: 'Proteínas', b: 's', why: 'Las proteínas son demasiado grandes y valiosas: se quedan en la sangre.' },
      { t: 'Sal de sobra', b: 'o', why: 'El exceso de sal se elimina; así se mantiene el equilibrio.' },
      { t: 'Glóbulos rojos', b: 's', why: 'Las células de la sangre no pasan al filtrado: se quedan en los vasos.' }
    ]
  }, function () { completa(1); });
}

/* ---------- Lección 2 ---------- */
var PARTES = {
  glomerulo: ['Glomérulo', 'Ovillo de capilares. Cuela la sangre: deja pasar agua y sales, pero no células.'],
  capsula: ['Cápsula de Bowman', 'Copa que rodea al glomérulo. Recoge el líquido colado y lo manda al túbulo.'],
  tubulo: ['Túbulo', 'Tubito largo. Ajusta el líquido: devuelve lo útil a la sangre y agrega lo que sobra.']
};
function l2() {
  $('#m-2').innerHTML = nefrona('n2', 'Esquema de una nefrona con glomérulo, cápsula de Bowman y túbulo', [
    [150, 196, 'Glomérulo', 'eti-t', 'end'], [306, 160, 'Cápsula', 'eti-t'], [306, 180, 'de Bowman', 'eti-t'], [300, 362, 'Túbulo', 'eti-t']
  ]);
  var svg = $('#m-2 svg'), info = $('#i-2'), botones = $('#b-2');
  function elegir(k) {
    $$('[data-part]', svg).forEach(function (g) { g.classList.toggle('sel', g.getAttribute('data-part') === k); });
    $$('.btn', botones).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === k ? 'true' : 'false'); });
    info.innerHTML = '<p><b>' + PARTES[k][0] + '.</b> ' + PARTES[k][1] + '</p>';
  }
  Object.keys(PARTES).forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = PARTES[k][0]; b.setAttribute('data-k', k); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { elegir(k); }); botones.appendChild(b);
  });
  $$('[data-part]', svg).forEach(function (g) {
    var k = g.getAttribute('data-part');
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', PARTES[k][0]);
    g.addEventListener('click', function () { elegir(k); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(k); } });
  });
  emparejar($('#c-2'), [
    { a: 'Glomérulo', b: 'Cuela la sangre: pasan agua y sales, no células.', why: 'Es el colador de la nefrona.', pista: 'Piensa en quién hace de colador.' },
    { a: 'Cápsula de Bowman', b: 'Recoge lo colado y lo manda al túbulo.', why: 'Es la copa que recibe el filtrado.', pista: 'Piensa en una copa que recibe.' },
    { a: 'Túbulo', b: 'Ajusta el líquido: devuelve lo útil y suma lo que sobra.', why: 'Es la cinta de clasificación, el ajuste fino.', pista: 'Piensa en el ajuste fino.' }
  ], [2, 0, 1], function () { completa(2); });
}

/* ---------- Lección 3 ---------- */
var TRAMOS = [
  ['Arteria renal', 'La sangre llega por la arteria renal.'],
  ['Arteriola aferente', 'Entra a la nefrona por la aferente: el grifo de entrada.'],
  ['Glomérulo', 'En el ovillo de capilares se cuela parte del líquido.'],
  ['Arteriola eferente', 'Sale por la eferente: el grifo de salida.'],
  ['Capilares peritubulares', 'Rodean al túbulo y al final desembocan en una vena.']
];
function l3() {
  $('#m-3').innerHTML = nefrona('n3', 'Recorrido de la sangre: arteria, aferente, glomérulo, eferente y capilares peritubulares', [
    [20, 30, 'Arteria renal', 'eti-t'], [100, 102, 'Aferente', 'eti-t', 'middle'], [156, 196, 'Glomérulo', 'eti-t', 'end'], [312, 44, 'Eferente', 'eti-t'], [410, 252, 'Capilares', 'sec', 'middle'], [410, 274, 'peritubulares', 'sec', 'middle']
  ], '<circle class="gota" id="n3-gota" cx="20" cy="50" r="9" visibility="hidden"/>');
  var svg = $('#m-3 svg'), gota = $('#n3-gota'), fb = $('#r3-fb');
  var ids = ['n3-art', 'n3-af', 'n3-glomerulo', 'n3-ef', null];
  var paso = -1, raf = null, tmo = null;
  function resalta(i) {
    $$('.hl', svg).forEach(function (x) { x.classList.remove('hl'); });
    if (i < 0) return;
    if (i === 2) { $('#n3-glomerulo .ovi').classList.add('hl'); }
    else if (i === 4) { $('.v-perit', svg).classList.add('hl'); }
    else $('#' + ids[i]).classList.add('hl');
    fb.className = 'fb'; fb.innerHTML = '<b>' + (i + 1) + '. ' + TRAMOS[i][0] + '.</b> ' + TRAMOS[i][1];
  }
  function parar() { if (raf) cancelAnimationFrame(raf); if (tmo) clearTimeout(tmo); raf = tmo = null; }
  function colocar(i, t) { var r = $('#n3-r' + i), L = r.getTotalLength(), p = r.getPointAtLength(L * t); gota.setAttribute('cx', p.x); gota.setAttribute('cy', p.y); gota.setAttribute('visibility', 'visible'); }
  function animar(i, hasta) {
    resalta(i);
    if (REDUCIDO) { colocar(i, 1); tmo = setTimeout(hasta, 900); return; }
    var t0 = null, dur = 1300;
    function f(ts) { if (t0 === null) t0 = ts; var t = Math.min(1, (ts - t0) / dur); colocar(i, t); if (t < 1) raf = requestAnimationFrame(f); else hasta(); }
    raf = requestAnimationFrame(f);
  }
  function auto() {
    parar(); paso = -1;
    (function sig() { paso++; if (paso > 4) { raf = null; return; } animar(paso, sig); })();
  }
  $('#r3-auto').addEventListener('click', auto);
  $('#r3-paso').addEventListener('click', function () { parar(); paso = paso >= 4 ? 0 : paso + 1; animar(paso, function () {}); });
  $('#r3-reset').addEventListener('click', function () { parar(); paso = -1; resalta(-1); gota.setAttribute('visibility', 'hidden'); fb.textContent = ''; fb.className = 'fb'; });
  limpiezas[3] = parar;
  ordenar($('#c-3'), [
    { t: 'Arteria renal', why: 'trae la sangre al riñón.' },
    { t: 'Arteriola aferente', why: 'es el grifo de entrada.' },
    { t: 'Glomérulo', why: 'el ovillo donde se filtra.' },
    { t: 'Arteriola eferente', why: 'es el grifo de salida.' },
    { t: 'Capilares peritubulares', why: 'rodean al túbulo y llevan la sangre a la vena.' }
  ], [3, 0, 4, 2, 1], function () { completa(3); });
}

/* ---------- Lección 4 ---------- */
function l4() {
  var flechas = '<g class="flechas">';
  // filtración: flechas radiales del glomérulo a la cápsula y hacia el túbulo
  flechas += '<g id="n4-f">';
  [[-60, 0], [-20, 0], [20, 0], [60, 0], [100, 0], [140, 0], [180, 0], [220, 0]].forEach(function (a) {
    var r = a[0] * Math.PI / 180, x1 = 230 + 50 * Math.cos(r), y1 = 195 + 50 * Math.sin(r), x2 = 230 + 66 * Math.cos(r), y2 = 195 + 66 * Math.sin(r);
    flechas += '<line class="fl-f" x1="' + x1.toFixed(0) + '" y1="' + y1.toFixed(0) + '" x2="' + x2.toFixed(0) + '" y2="' + y2.toFixed(0) + '" marker-end="url(#n4-mf)" stroke-width="4"/>';
  });
  flechas += '<line class="fl-f" x1="230" y1="266" x2="230" y2="304" marker-end="url(#n4-mf)"/>';
  flechas += txt(244, 292, 'Filtrado', 'eti-f') + '</g>';
  flechas += '<g id="n4-r">';
  [280, 340, 400].forEach(function (x) { flechas += '<line class="fl-r" x1="' + x + '" y1="322" x2="' + x + '" y2="306" marker-end="url(#n4-mr)"/>'; });
  flechas += txt(300, 360, 'Reabsorción', 'eti-a') + '</g>';
  flechas += '<g id="n4-s">';
  [310, 370].forEach(function (x) { flechas += '<line class="fl-s" x1="' + x + '" y1="306" x2="' + x + '" y2="322" marker-end="url(#n4-ms)"/>'; });
  flechas += txt(312, 288, 'Secreción', 'eti-s') + '</g></g>';
  $('#m-4').innerHTML = nefrona('n4', 'Nefrona con las flechas de filtración, reabsorción y secreción', [
    [150, 196, 'Glomérulo', 'eti-t', 'end'], [20, 30, 'Sangre', 'eti-t']
  ], flechas);
  var fb = $('#p4-fb'), a = $('#p4-a'), b = $('#p4-b'), c = $('#p4-c'), bar = $('#p4-bar');
  var TX = {
    f: ['Filtración.', 'El glomérulo cuela unos 180 L al día hacia la cápsula. Es muchísimo líquido.', '180 L', '—', '—', '100%', 'var(--filtrado)'],
    r: ['Reabsorción.', 'Del túbulo, casi todo vuelve a la sangre: entre 178 y 179 L, o sea casi el 99 %.', '180 L', '≈ 178–179 L', '1–2 L', '1.5%', 'var(--accent)'],
    s: ['Secreción.', 'La sangre pasa al túbulo lo que aún sobra. Se suma al filtrado y sale en la orina.', '180 L', '≈ 178–179 L', '1–2 L', '1.5%', 'var(--secr)']
  };
  $$('.btn[data-p]', $('#s-4')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-p');
      $$('.btn[data-p]', $('#s-4')).forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
      ['f', 'r', 's'].forEach(function (z) { var g = $('#n4-' + z); g.classList.remove('on'); if (z === k) { void g.getBoundingClientRect(); g.classList.add('on'); } });
      fb.className = 'fb'; fb.innerHTML = '<b>' + TX[k][0] + '</b> ' + TX[k][1];
      a.textContent = TX[k][2]; b.textContent = TX[k][3]; c.textContent = TX[k][4];
      bar.style.width = TX[k][5]; bar.style.background = TX[k][6];
    });
  });
  clasificar($('#c-4'), {
    buckets: [{ id: 'f', label: 'Filtración' }, { id: 'r', label: 'Reabsorción' }, { id: 's', label: 'Secreción' }],
    items: [
      { t: 'El líquido pasa de la sangre del glomérulo a la cápsula', b: 'f', why: 'Es el primer paso: el colado.' },
      { t: 'La glucosa filtrada vuelve del túbulo a la sangre', b: 'r', why: 'Lo útil se rescata del túbulo.' },
      { t: 'Una sustancia pasa de la sangre peritubular al túbulo', b: 's', why: 'Va de la sangre al túbulo: es secreción.' },
      { t: 'Casi toda el agua filtrada regresa a la sangre', b: 'r', why: 'Por eso la orina es mucho menos que el filtrado.' },
      { t: 'La sangre pierde líquido al pasar por el ovillo del glomérulo', b: 'f', why: 'Es el colado en el glomérulo.' },
      { t: 'Un desecho pasa de los capilares al túbulo para salir en la orina', b: 's', why: 'Es un extra que se suma al filtrado.' }
    ]
  }, function () { completa(4); });
}

/* ---------- Lección 5 ---------- */
function flecha(x, y1, y2, ancho, color, mk) {
  return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + ancho + '" marker-end="url(#' + mk + ')"/>';
}
function mk5(id, color) {
  return '<marker id="' + id + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.2" markerHeight="2.2" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
}
function l5() {
  var V = { poca: 0, normal: 1, mucha: 2 };
  var P = [3, 5, 7], C = [0.5, 1, 2], PR = [1, 2, 3];   // unidades de dibujo, no mmHg
  var est = { p: 'normal', c: 'normal', r: 'normal' };
  var m = '<svg class="nef nef5" viewBox="0 0 560 300" role="img" aria-labelledby="n5-t"><title id="n5-t">Tres fuerzas sobre el filtrado: la presión de la sangre empuja hacia fuera; la presión de la cápsula y las proteínas frenan</title>';
  m += '<defs>' + mk5('n5-mp', 'var(--sangre)') + mk5('n5-mf', 'var(--accent)') + mk5('n5-mn', 'var(--filtrado)') + '</defs>';
  m += '<rect x="10" y="10" width="540" height="120" rx="12" fill="var(--filtrado)" fill-opacity=".14"/>';
  m += '<rect x="10" y="144" width="540" height="112" rx="12" fill="var(--sangre)" fill-opacity=".16"/>';
  m += '<line x1="10" y1="137" x2="550" y2="137" stroke="var(--ink-3)" stroke-width="3" stroke-dasharray="8 6"/>';
  m += txt(20, 34, 'Cápsula (espacio de Bowman)', 'eti-t') + txt(138, 172, 'Capilar', 'eti-t');
  [[50, 200], [70, 238], [300, 205], [330, 238], [450, 232], [250, 240], [470, 200]].forEach(function (d) { m += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="5" fill="var(--ink-3)"/>'; });
  m += '<g id="n5-g"></g>';
  m += txt(126, 208, 'Presión de', 'eti-t') + txt(126, 230, 'la sangre', 'eti-t');
  m += txt(306, 84, 'Presión de la cápsula', 'eti-t');
  m += txt(394, 188, 'Proteínas', 'eti-t') + txt(394, 210, 'del plasma', 'eti-t');
  m += txt(550, 286, 'Filtración neta', 'eti-f', 'end');
  m += '</svg>';
  $('#m-5').innerHTML = m;
  var ctl = $('#x-5');
  var res = document.createElement('div'); res.className = 'resu'; res.innerHTML = '<span id="n5-neto" role="status" aria-live="polite"></span>';
  function dibujar() {
    var p = P[V[est.p]], c = C[V[est.c]], r = PR[V[est.r]], neto = p - c - r;
    var g = flecha(110, 248, 248 - 16 * p, 7, 'var(--sangre)', 'n5-mp')
      + flecha(290, 46, 46 + 22 * c, 7, 'var(--accent)', 'n5-mf')
      + flecha(380, 150, 150 + 22 * r, 7, 'var(--accent)', 'n5-mf');
    g += neto > 0 ? flecha(525, 248, 248 - 30 * neto, 12, 'var(--filtrado)', 'n5-mn') : txt(525, 210, '0', 'eti-f', 'middle');
    $('#n5-g').innerHTML = g;
    var neto0 = P[1] - C[1] - PR[1];
    $('#n5-neto').textContent = neto <= 0 ? 'Presión neta: cero. No hay filtración.' : (neto > neto0 + 0.01 ? 'Presión neta: mayor. Hay más filtración.' : (neto < neto0 - 0.01 ? 'Presión neta: menor. Hay menos filtración.' : 'Presión neta: normal. Filtración normal.'));
  }
  var OP = [['poca', 'Poca'], ['normal', 'Normal'], ['mucha', 'Mucha']];
  segmentado(ctl, 'Presión de la sangre en el glomérulo (empuja hacia fuera)', OP, 'normal', function (v) { est.p = v; dibujar(); });
  segmentado(ctl, 'Presión dentro de la cápsula (frena)', OP, 'normal', function (v) { est.c = v; dibujar(); });
  segmentado(ctl, 'Proteínas del plasma (frenan)', OP, 'normal', function (v) { est.r = v; dibujar(); });
  ctl.appendChild(res);
  dibujar();
  predecir($('#c-5'), [
    { t: 'Sube la presión de la sangre dentro del glomérulo. ¿Qué pasa con la filtración?', a: 'up', why: 'Hay más empuje hacia fuera y los frenos siguen igual, así que la presión neta aumenta.' },
    { t: 'Sube la presión dentro de la cápsula (algo la obstruye). ¿Qué pasa con la filtración?', a: 'down', why: 'Esa presión frena el paso del líquido: el freno es mayor y la presión neta baja.' }
  ], function () { completa(5); });
}

/* ---------- Lección 6 ---------- */
function l6() {
  var R = { abierto: 0.6, normal: 1, cerrado: 1.8 };
  var W = { abierto: 17, normal: 11, cerrado: 4 };
  var est = { a: 'normal', e: 'normal' };
  $('#m-6').innerHTML = nefrona('n6', 'Nefrona con los dos grifos: aferente y eferente', [
    [100, 102, 'Aferente', 'eti-t', 'middle'], [312, 44, 'Eferente', 'eti-t'], [156, 196, 'Glomérulo', 'eti-t', 'end']
  ]);
  var x = $('#x-6');
  var OP = [['abierto', 'Abierto'], ['normal', 'Normal'], ['cerrado', 'Cerrado']];
  var sa = segmentado(x, 'Grifo de entrada (aferente)', OP, 'normal', function (v) { est.a = v; act(); });
  var se = segmentado(x, 'Grifo de salida (eferente)', OP, 'normal', function (v) { est.e = v; act(); });
  var med = document.createElement('div');
  med.innerHTML = '<div class="med"><div class="et"><span>Presión en el glomérulo</span><span id="n6-pv"></span></div><div class="pista"><i class="rojo" id="n6-pb"></i><u style="left:50%"></u></div></div><div class="resu" role="status" aria-live="polite"><span id="n6-flujo"></span><span id="n6-pres"></span><span id="n6-filt"></span></div>';
  x.appendChild(med);
  function calc(a, e) {
    var Ra = R[a], Re = R[e], pg = Re / (Ra + Re), fl = 1 / (Ra + Re);
    return { pg: pg, flujo: fl > 0.5 + 0.02 ? 'up' : (fl < 0.5 - 0.02 ? 'down' : 'eq'), pres: pg > 0.55 ? 'up' : (pg < 0.45 ? 'down' : 'eq'), filt: pg > 0.55 ? 'up' : (pg < 0.45 ? 'down' : 'eq') };
  }
  var SIM = { up: '↑', down: '↓', eq: '=' };
  function act() {
    $('#n6-af').setAttribute('stroke-width', W[est.a]); $('#n6-ef').setAttribute('stroke-width', W[est.e]);
    var c = calc(est.a, est.e);
    $('#n6-pb').style.width = Math.max(4, Math.min(100, (c.pg - 0.15) / 0.7 * 100)) + '%';
    $('#n6-pv').textContent = c.pres === 'up' ? 'alta' : c.pres === 'down' ? 'baja' : 'normal';
    $('#n6-flujo').textContent = 'Sangre que pasa: ' + SIM[c.flujo];
    $('#n6-pres').textContent = 'Presión en el glomérulo: ' + SIM[c.pres];
    $('#n6-filt').textContent = 'Filtración: ' + SIM[c.filt];
  }
  act();
  var QS = [
    { t: 'Cierras el grifo de entrada (aferente) y dejas normal el de salida. ¿Qué pasa con la filtración?', a: 'down', cfg: ['cerrado', 'normal'], why: 'Llega menos sangre y con menos presión al glomérulo: hay menos filtración.' },
    { t: 'Dejas normal la aferente y cierras el grifo de salida (eferente). ¿Qué pasa con la filtración?', a: 'up', cfg: ['normal', 'cerrado'], why: 'La sangre se embalsa en el glomérulo, sube la presión y la filtración sube, aunque pase menos sangre.' },
    { t: 'Abres más el grifo de entrada (aferente) y dejas normal el de salida. ¿Qué pasa con la filtración?', a: 'up', cfg: ['abierto', 'normal'], why: 'Entra más sangre y con más presión: la filtración sube.' },
    { t: 'Cierras la aferente y abres la eferente. ¿Qué pasa con la filtración?', a: 'down', cfg: ['cerrado', 'abierto'], why: 'Entra menos presión y además sale con facilidad: la presión del glomérulo baja mucho y la filtración cae.' }
  ];
  predecir($('#c-6'), QS, function () { completa(6); }, function (i) {
    est.a = QS[i].cfg[0]; est.e = QS[i].cfg[1]; sa.poner(est.a); se.poner(est.e); act();
  });
}

/* ---------- Lección 7 ---------- */
function l7() {
  $('#m-7').innerHTML = nefrona('n7', 'Nefrona: la arteriola aferente se ajusta sola; la mácula densa vigila el túbulo', [
    [100, 102, 'Aferente', 'eti-t', 'middle'], [252, 64, 'Mácula densa', 'eti-t'], [252, 22, 'Túbulo distal', 'sec']
  ]);
  var x = $('#x-7');
  x.innerHTML = '<fieldset class="ctl"><legend>Presión arterial</legend><input class="rng" id="n7-r" type="range" min="0" max="100" value="50" aria-label="Presión arterial, de baja a alta"><div class="rng-m" aria-hidden="true"><b style="left:0%">baja</b><b style="left:18.75%">80</b><b style="left:81.25%">180</b><b style="left:100%">alta</b></div></fieldset>'
    + '<p class="zona" id="n7-z" role="status" aria-live="polite"></p>'
    + '<div class="med"><div class="et"><span>Flujo de sangre</span></div><div class="pista"><i id="n7-fl"></i><u style="left:60%"></u></div></div>'
    + '<div class="med"><div class="et"><span>Filtración</span></div><div class="pista"><i id="n7-fi"></i><u style="left:60%"></u></div></div>'
    + '<div class="mec" id="n7-m1"><b>Reflejo miogénico.</b> <span id="n7-t1"></span></div>'
    + '<div class="mec" id="n7-m2"><b>Retroalimentación tubuloglomerular.</b> <span id="n7-t2"></span></div>'
    + '<p class="nota">La marca vertical es el valor normal. Los números 80 y 180 son mmHg.</p>';
  function act() {
    var s = +$('#n7-r').value, Pa = 50 + 1.6 * s, dentro = Pa >= 80 && Pa <= 180;
    var f = dentro ? 1 + (Pa - 130) * 0.0008 : (Pa < 80 ? Pa / 80 * (1 + (80 - 130) * 0.0008) : 1 + 50 * 0.0008 + (Pa - 180) / 60 * 0.5);
    var g = dentro ? 1 + (Pa - 130) * 0.0004 : (Pa < 80 ? Pa / 80 * (1 + (80 - 130) * 0.0004) : 1 + 50 * 0.0004 + (Pa - 180) / 60 * 0.45);
    var ancho = Pa <= 80 ? 17 : (Pa >= 180 ? 4 : 17 - (Pa - 80) / 100 * 13);
    $('#n7-af').setAttribute('stroke-width', ancho.toFixed(1));
    $('#n7-fl').style.width = Math.min(100, f * 60) + '%'; $('#n7-fi').style.width = Math.min(100, g * 60) + '%';
    $('#n7-m1').classList.toggle('act', dentro); $('#n7-m2').classList.toggle('act', dentro);
    $('#n7-mac').classList.toggle('alerta', dentro && Pa > 135);
    var r = $('#n7-r'), z = $('#n7-z');
    if (dentro) {
      var sube = Pa > 135, baja = Pa < 125;
      z.textContent = 'Dentro del rango: el flujo y la filtración casi no cambian.';
      $('#n7-t1').textContent = sube ? 'Con más presión la pared de la aferente se estira y se contrae.' : baja ? 'Con menos presión la pared se estira menos y la aferente se relaja.' : 'Con presión media, la aferente está a medio camino.';
      $('#n7-t2').textContent = sube ? 'La mácula densa «prueba» más sal que llega al túbulo y avisa: la aferente se cierra.' : baja ? 'La mácula densa «prueba» menos sal y avisa: la aferente se abre.' : 'La mácula densa vigila la sal que llega y ajusta la aferente.';
      r.setAttribute('aria-valuetext', 'Presión dentro del rango de autorregulación');
    } else if (Pa < 80) {
      z.textContent = 'Por debajo del rango: la aferente ya está abierta al máximo. No alcanza y el flujo y la filtración bajan.';
      $('#n7-t1').textContent = 'Agotado: ya no puede abrirse más.'; $('#n7-t2').textContent = 'Agotado: la aferente ya está abierta al máximo.';
      r.setAttribute('aria-valuetext', 'Presión por debajo del rango');
    } else {
      z.textContent = 'Por encima del rango: la aferente ya está cerrada al máximo. No alcanza y el flujo y la filtración suben.';
      $('#n7-t1').textContent = 'Superado: ya no puede cerrarse más.'; $('#n7-t2').textContent = 'Superado: la aferente ya está cerrada al máximo.';
      r.setAttribute('aria-valuetext', 'Presión por encima del rango');
    }
  }
  $('#n7-r').addEventListener('input', act); act();
  predecir($('#c-7'), [
    { t: 'La presión arterial sube, pero sigue dentro del rango de autorregulación. ¿Qué hace el diámetro de la arteriola aferente?', a: 'down', why: 'La aferente se contrae sola (reflejo miogénico y mácula densa): se estrecha y protege al glomérulo.' },
    { t: 'En ese mismo caso, ¿qué pasa con la filtración?', a: 'eq', why: 'La autorregulación la mantiene casi constante dentro del rango.' },
    { t: 'La presión cae por debajo de 80 mmHg, fuera del rango. ¿Qué pasa con la filtración?', a: 'down', why: 'La aferente ya se abrió al máximo y no puede compensar más: la filtración baja.' }
  ], function () { completa(7); });
}

/* ---------- Lección 8 ---------- */
var ESL = [
  ['Llega poca sangre o poca sal al riñón', 'El riñón lo detecta: es la alarma que se activa.'],
  ['El riñón libera renina', 'La renina es una enzima: arranca la cadena.'],
  ['Se forma angiotensina II', 'La renina ayuda a formar angiotensina II en la sangre.'],
  ['La angiotensina II contrae los vasos y activa la aldosterona', 'Contrae más la eferente que la aferente, y así sostiene la filtración' + ref(8) + ref(9) + '. La aldosterona hace guardar sal y agua.'],
  ['Sube la presión y se protege la filtración', 'Con más presión y más sal y agua guardadas, el sistema recupera su nivel.']
];
function l8() {
  $('#m-8').innerHTML = nefrona('n8', 'Nefrona: la arteriola eferente se estrecha cuando actúa la angiotensina II', [
    [156, 196, 'Glomérulo', 'eti-t', 'end'], [312, 44, 'Eferente', 'eti-t']
  ]);
  var ol = $('#ch-8'); ol.innerHTML = ESL.map(function (e) { return '<li><b>' + e[0] + '.</b> ' + e[1] + '</li>'; }).join('');
  var n = 0, btn = $('#ch-sig');
  function act() {
    $$('li', ol).forEach(function (li, i) { li.classList.toggle('on', i < n); });
    $('#n8-ef').setAttribute('stroke-width', n >= 4 ? 5 : 11);
    $('#n8-af').setAttribute('stroke-width', n >= 4 ? 10 : 11);
    btn.textContent = n >= 5 ? 'Reiniciar' : 'Siguiente eslabón';
  }
  btn.addEventListener('click', function () { n = n >= 5 ? 0 : n + 1; act(); });
  act();
  ordenar($('#c-8'), [
    { t: 'Llega poca sangre o poca sal', why: 'es lo que dispara la alarma.' },
    { t: 'El riñón libera renina', why: 'arranca la cadena.' },
    { t: 'Se forma angiotensina II', why: 'actúa sobre los vasos y la aldosterona.' },
    { t: 'Contrae vasos (más la eferente) y activa la aldosterona', why: 'sostiene la filtración y guarda sal y agua.' },
    { t: 'Sube la presión y se protege la filtración', why: 'es el resultado final.' }
  ], [4, 2, 0, 3, 1], function () { completa(8); });
}

/* ---------- inicio ---------- */
function iniciar() {
  construirNav(); construirPies();
  $('#glos').innerHTML = GLOSARIO.map(function (g) { return '<div><dt>' + g[0] + '</dt><dd>' + g[1] + '</dd></div>'; }).join('');
  $('#refs').innerHTML = REFS.map(function (r) { return '<li>' + r + '</li>'; }).join('');
  l1(); l2(); l3(); l4(); l5(); l6(); l7(); l8();
  window.addEventListener('hashchange', function () { mostrar(false); });
  mostrar(true);
}
iniciar();
})();
