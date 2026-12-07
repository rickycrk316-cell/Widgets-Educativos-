/* Hemodinámica glomerular · interacción. Requiere Modelo, Contenido, Referencias y UI.
   Tarjetas, predice y comprueba, «¿Qué pasó?», recorrido, casos, fármacos y perlas, ordenar, citas. Sin red ni almacenamiento. */
var Interaccion = (function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var C = Contenido;
  var VARS = [['fpr', 'FPR'], ['pgc', 'PGC'], ['tfg', 'TFG'], ['ff', 'FF']];
  var NOMBRE_VAR = { fpr: 'FPR', pgc: 'PGC', tfg: 'TFG', ff: 'FF' };
  var UMBRAL = 0.03;
  var DIR_TXT = { '↑': 'sube', '↓': 'baja', '=': 'sin cambio' };
  var RESALTE = { aferente: 'aferente', eferente: 'eferente', macula: 'macula', capsula: 'capsula', glomerulo: 'ovillo', peritubular: 'peritubulares' };

  var prev = null;            // métricas del estado anterior
  var enLote = false, pend = null;
  var manualAntes = null, manualT = 0;
  var pred = null;            // diálogo de predicción abierto {id, sel}
  var pasoActual = 0, casoAbierto = null, mantenerResalte = false;
  var cita = { map: {}, orden: [] };

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nf(n, d) { return Number(n).toLocaleString('es-EC', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function h(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'class') n.className = attrs[k]; else n.setAttribute(k, attrs[k]); }
    if (html != null) n.innerHTML = html;
    return n;
  }
  function mets(s, e) { return { fpr: s.fpr, pgc: s.pgc, tfg: s.tfg * e.nefronas, ff: s.ff }; }
  function dir(a, b) {
    if (!(a > 0)) return b > 0 ? '↑' : '=';
    var r = (b - a) / a;
    return Math.abs(r) <= UMBRAL ? '=' : (r > 0 ? '↑' : '↓');
  }
  function pct(a, b) {
    if (!(a > 0)) return '';
    var r = (b - a) / a * 100;
    return (r >= 0 ? '+' : '−') + nf(Math.abs(r), 0) + ' %';
  }
  function actual() { return mets(UI.salida, UI.estado.entrada); }
  function basalM() { return mets(UI.basal, UI.basalEntrada); }
  function tarjeta(id) { return Modelo.TARJETAS.filter(function (t) { return t.id === id; })[0]; }

  /* ---------- citas Vancouver por primera aparición ---------- */
  function escanear(txt) {
    String(txt || '').replace(/\{\{ref:(\d+)\}\}/g, function (m, n) {
      if (!cita.map[n]) { cita.orden.push(+n); cita.map[n] = cita.orden.length; }
      return m;
    });
  }
  function numerarCitas() {
    C.recorrido.forEach(function (p) { escanear(p.texto); });
    C.casos.forEach(function (c) { escanear(c.enunciado); escanear(c.explicacion); escanear(c.perla && c.perla.texto); });
    C.farmacos.forEach(function (f) { ['mecanismo', 'aferente', 'eferente', 'tfg', 'precauciones'].forEach(function (k) { escanear(f[k]); }); });
    C.perlas.forEach(function (p) { escanear(p.texto); });
    C.ordenar.pasos.forEach(escanear);
    for (var k in C.explicaciones) escanear(C.explicaciones[k]);
    escanear('{{ref:30}}');
  }
  function cit(txt) {
    return esc(txt).replace(/\{\{ref:(\d+)\}\}/g, function (m, n) { return '<sup class="cita">[' + (cita.map[n] || '?') + ']</sup>'; });
  }

  /* ---------- deltas y panel «¿Qué pasó?» ---------- */
  function deltasHtml(a, b) {
    var li = VARS.map(function (v) {
      var d = dir(a[v[0]], b[v[0]]), p = pct(a[v[0]], b[v[0]]);
      var cls = d === '↑' ? 'sube' : (d === '↓' ? 'baja' : 'igual');
      return '<li class="dl ' + cls + '"><span class="dl-n">' + v[1] + '</span> <span class="dl-f" aria-hidden="true">' + d + '</span><span class="sr">' + DIR_TXT[d] + '</span> <span class="dl-p">' + (d === '=' ? '(±3 %)' : p) + '</span></li>';
    }).join('');
    return '<ul class="deltas" aria-label="Cambios frente al estado anterior">' + li + '</ul>';
  }
  function mostrarQuePaso(textoHtml, a, b) {
    $('que-paso').innerHTML = '<p>' + textoHtml + '</p>' + deltasHtml(a, b);
  }
  function lote(fn, base) {
    var antes = base || prev;
    enLote = true;
    try { fn(); } finally { enLote = false; }
    prev = actual();
    return antes;
  }

  /* ---------- bandeja de tarjetas ---------- */
  function construirBandeja() {
    var b = $('bandeja-tarjetas'); b.innerHTML = '';
    var fila = h('div', { class: 'fila pred-sw' });
    fila.appendChild(h('label', { class: 'sw' }, '<input type="checkbox" role="switch" id="sw-predice"> Predice y comprueba'));
    fila.appendChild(h('span', { class: 'sub' }, 'Antes de aplicar una tarjeta, anticipa qué hará.'));
    b.appendChild(fila);
    b.appendChild(h('div', { id: 'predice-caja' }));
    b.appendChild(h('div', { id: 'predice-res', role: 'status' }));
    [['farmaco', 'Fármacos'], ['estado', 'Estados']].forEach(function (g) {
      var sec = h('div', { class: 'grupo-tj' });
      sec.appendChild(h('h3', { class: 'sub-t' }, g[1]));
      var lista = h('div', { class: 'lista-tj' });
      Modelo.TARJETAS.filter(function (t) { return t.tipo === g[0]; }).forEach(function (t) { lista.appendChild(crearTarjeta(t)); });
      sec.appendChild(lista); b.appendChild(sec);
    });
    $('sw-predice').addEventListener('change', function () { if (!this.checked) cerrarPredice(); });
  }
  function crearTarjeta(t) {
    var d = h('div', { class: 'tj ' + t.tipo, 'data-id': t.id });
    var arr = h('div', { class: 'tj-arr', tabindex: '0', role: 'button', 'aria-label': 'Aplicar ' + t.nombre + '. También se puede arrastrar al riñón.' },
      '<span class="agarre" aria-hidden="true">⠿</span><span class="tj-n">' + esc(t.nombre) + '</span>');
    var btn = h('button', { type: 'button', class: 'btn tj-ap', 'aria-label': 'Aplicar ' + t.nombre }, 'Aplicar');
    btn.addEventListener('click', function () { solicitar(t.id); });
    arr.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); solicitar(t.id); }
    });
    habilitarArrastre(arr, d, t.id);
    d.appendChild(arr); d.appendChild(btn);
    return d;
  }
  function habilitarArrastre(asa, tj, id) {
    var st = null, zona = $('zona-soltar');
    function dentro(x, y) { var r = zona.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }
    asa.addEventListener('pointerdown', function (ev) {
      if (ev.button !== undefined && ev.button > 0) return;
      st = { x: ev.clientX, y: ev.clientY, mov: false, id: ev.pointerId };
      try { asa.setPointerCapture(ev.pointerId); } catch (x) { /* ignorar */ }
    });
    asa.addEventListener('pointermove', function (ev) {
      if (!st || ev.pointerId !== st.id) return;
      var dx = ev.clientX - st.x, dy = ev.clientY - st.y;
      if (!st.mov && Math.hypot(dx, dy) > 6) { st.mov = true; tj.classList.add('arrastrando'); }
      if (st.mov) {
        tj.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        zona.classList.toggle('sobre', dentro(ev.clientX, ev.clientY));
      }
    });
    function fin(ev, cancel) {
      if (!st || ev.pointerId !== st.id) return;
      var s = st; st = null;
      try { asa.releasePointerCapture(ev.pointerId); } catch (x) { /* ignorar */ }
      tj.classList.remove('arrastrando'); tj.style.transform = ''; zona.classList.remove('sobre');
      if (s.mov) { if (!cancel && dentro(ev.clientX, ev.clientY)) solicitar(id); }
      else if (!cancel) solicitar(id);
    }
    asa.addEventListener('pointerup', function (ev) { fin(ev, false); });
    asa.addEventListener('pointercancel', function (ev) { fin(ev, true); });
  }
  function pintarEstadoTarjetas() {
    var ids = UI.estado.ids;
    Array.prototype.forEach.call(document.querySelectorAll('.tj'), function (d) {
      var on = ids.indexOf(d.getAttribute('data-id')) >= 0, btn = d.querySelector('.tj-ap');
      d.classList.toggle('activa', on);
      btn.disabled = on; btn.textContent = on ? 'Activa' : 'Aplicar';
    });
    var a = $('tarjetas-activas'); a.innerHTML = '';
    if (!ids.length) { a.appendChild(h('span', { class: 'vacio' }, 'Ninguna: estado basal')); return; }
    ids.forEach(function (id) {
      var t = tarjeta(id);
      var c = h('span', { class: 'chip-act ' + t.tipo }, '<span>' + esc(t.nombre) + '</span>');
      var x = h('button', { type: 'button', class: 'x', 'aria-label': 'Quitar ' + t.nombre }, '✕');
      x.addEventListener('click', function () { quitar(id); });
      c.appendChild(x); a.appendChild(c);
    });
  }

  function aplicarId(id) {
    var antes = prev;
    pend = C.explicaciones[id] || tarjeta(id).explicacion;
    UI.estado.ids.push(id);
    UI.actualizar();
    pend = null;
    return antes;
  }
  function quitar(id) {
    var i = UI.estado.ids.indexOf(id); if (i < 0) return;
    var antes = prev;
    UI.estado.ids.splice(i, 1);
    pend = '__quitar__' + tarjeta(id).nombre;
    UI.actualizar(); pend = null;
    void antes;
  }
  function solicitar(id) {
    if (UI.estado.ids.indexOf(id) >= 0) return;
    if ($('sw-predice') && $('sw-predice').checked) abrirPredice(id);
    else { $('predice-res').innerHTML = ''; aplicarId(id); }
  }

  /* ---------- predice y comprueba ---------- */
  function grupoDir(clave, etiqueta, onSel, sel) {
    var g = h('div', { class: 'dir-g', role: 'group', 'aria-label': 'Predicción de ' + etiqueta });
    g.appendChild(h('span', { class: 'dir-n' }, etiqueta));
    ['↑', '↓', '='].forEach(function (d) {
      var b = h('button', { type: 'button', class: 'dir', 'aria-pressed': sel === d ? 'true' : 'false', 'aria-label': etiqueta + ' ' + DIR_TXT[d] }, d);
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(g.querySelectorAll('.dir'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        onSel(clave, d);
      });
      g.appendChild(b);
    });
    return g;
  }
  function abrirPredice(id) {
    var t = tarjeta(id);
    pred = { id: id, sel: {} };
    $('predice-res').innerHTML = '';
    var caja = $('predice-caja'); caja.innerHTML = '';
    var box = h('div', { class: 'pred-box', role: 'group', 'aria-labelledby': 'pred-t' });
    box.appendChild(h('h3', { id: 'pred-t', class: 'sub-t' }, 'Predice: ¿qué hace «' + esc(t.nombre) + '» frente al estado actual?'));
    var dirs = h('div', { class: 'dir-fila' });
    VARS.forEach(function (v) { dirs.appendChild(grupoDir(v[0], v[1], function (k, d) { pred.sel[k] = d; }, null)); });
    box.appendChild(dirs);
    var fila = h('div', { class: 'fila' });
    var ok = h('button', { type: 'button', class: 'btn prim' }, 'Confirmar y aplicar');
    var no = h('button', { type: 'button', class: 'btn' }, 'Cancelar');
    ok.addEventListener('click', confirmarPredice); no.addEventListener('click', cerrarPredice);
    fila.appendChild(ok); fila.appendChild(no); box.appendChild(fila);
    caja.appendChild(box);
    var primero = box.querySelector('.dir'); if (primero) primero.focus();
  }
  function cerrarPredice() { pred = null; $('predice-caja').innerHTML = ''; }
  function confirmarPredice() {
    if (!pred) return;
    var p = pred, antes = actual();
    cerrarPredice();
    aplicarId(p.id);
    var despues = actual(), aciertos = 0, filas = '';
    VARS.forEach(function (v) {
      var real = dir(antes[v[0]], despues[v[0]]), mia = p.sel[v[0]], ok = mia === real;
      if (ok) aciertos++;
      filas += '<li class="' + (ok ? 'acierto' : 'fallo') + '"><strong>' + v[1] + '</strong>: ' + (mia ? 'predijiste ' + mia : 'sin predicción') +
        '; resultado ' + real + (real === '=' ? '' : ' (' + pct(antes[v[0]], despues[v[0]]) + ')') + ' <span class="marca">' + (ok ? '✓ acierto' : '✗ fallo') + '</span></li>';
    });
    var r = $('predice-res');
    r.innerHTML = '<div class="pred-res"><p><strong>Aciertos: ' + aciertos + ' de ' + VARS.length + '.</strong> Umbral: variación de ±3 % cuenta como «=».</p><ul class="res-lista">' + filas +
      '</ul><p>' + cit(C.explicaciones[p.id] || tarjeta(p.id).explicacion) + '</p></div>';
  }

  /* ---------- oyente del modelo ---------- */
  function alCambiar() {
    var ahora = actual();
    pintarEstadoTarjetas();
    pintarMini();
    if (enLote) return;
    var antes = prev || ahora;
    if (pend && pend.indexOf('__quitar__') === 0) {
      mostrarQuePaso('Se quitó «' + esc(pend.slice(10)) + '»: el estado se acerca de nuevo al equilibrio anterior.', antes, ahora);
    } else if (pend) {
      mostrarQuePaso(cit(pend), antes, ahora);
    } else {
      if (!manualAntes) manualAntes = antes;
      clearTimeout(manualT);
      manualT = setTimeout(function () {
        mostrarQuePaso('Ajuste manual de los controles.', manualAntes, actual()); manualAntes = null;
      }, 350);
    }
    prev = ahora;
  }

  /* ---------- recorrido ---------- */
  function limpiarResalte() {
    Array.prototype.forEach.call(document.querySelectorAll('#svg-nefrona .resalta'), function (n) { n.classList.remove('resalta'); });
  }
  function resaltar(clave) {
    limpiarResalte();
    var n = $(RESALTE[clave] || clave); if (n) n.classList.add('resalta');
  }
  function construirRecorrido() {
    var r = $('recorrido'); r.innerHTML = '';
    var card = h('div', { class: 'card' });
    card.appendChild(h('p', { class: 'sub', id: 'rec-prog' }));
    card.appendChild(h('h2', { id: 'rec-t' }));
    card.appendChild(h('div', { id: 'rec-txt', class: 'texto', 'aria-live': 'polite' }));
    card.appendChild(h('dl', { class: 'mini', id: 'rec-mini', 'aria-label': 'Mini simulador: valores frente a basal' }));
    var fila = h('div', { class: 'fila' });
    var a = h('button', { type: 'button', class: 'btn', id: 'rec-ant' }, '← Anterior');
    var s = h('button', { type: 'button', class: 'btn prim', id: 'rec-sig' }, 'Siguiente →');
    var v = h('button', { type: 'button', class: 'btn', id: 'rec-ver' }, 'Ver en el simulador');
    a.addEventListener('click', function () { irPaso(pasoActual - 1); });
    s.addEventListener('click', function () { irPaso(pasoActual + 1); });
    v.addEventListener('click', function () { mantenerResalte = true; UI.irAPestana('simulador'); $('zona-soltar').scrollIntoView({ block: 'nearest' }); });
    fila.appendChild(a); fila.appendChild(s); fila.appendChild(v);
    card.appendChild(fila);
    r.appendChild(card);
    pintarPasoTexto();
  }
  function pintarPasoTexto() {
    var p = C.recorrido[pasoActual], n = C.recorrido.length;
    $('rec-prog').textContent = 'Paso ' + (pasoActual + 1) + ' de ' + n;
    $('rec-t').textContent = p.titulo;
    $('rec-txt').innerHTML = '<p>' + cit(p.texto) + '</p>';
    $('rec-ant').disabled = pasoActual === 0;
    $('rec-sig').disabled = pasoActual === n - 1;
    pintarMini();
  }
  function pintarMini() {
    var m = $('rec-mini'); if (!m || !UI.salida) return;
    var a = basalM(), b = actual();
    m.innerHTML = VARS.map(function (v) {
      var d = dir(a[v[0]], b[v[0]]);
      var val = v[0] === 'ff' ? nf(b.ff * 100, 0) + ' %' : nf(b[v[0]], 0) + (v[0] === 'pgc' ? ' mmHg' : ' mL/min');
      return '<div class="mini-i"><dt>' + v[1] + '</dt><dd>' + val + ' <span class="dl-f" aria-hidden="true">' + d + '</span><span class="sr">' + DIR_TXT[d] + ' frente a basal</span></dd></div>';
    }).join('');
  }
  function irPaso(i) {
    var n = C.recorrido.length;
    pasoActual = Math.max(0, Math.min(n - 1, i));
    var p = C.recorrido[pasoActual], aj = p.ajustes || {};
    pintarPasoTexto();
    lote(function () {
      UI.restablecer();
      UI.estado.ids = (aj.tarjetas || []).slice();
      var f = {};
      for (var k in aj) {
        if (k === 'tarjetas') continue;
        f[k] = (k === 'ra' || k === 're') ? UI.basalEntrada[k] * aj[k] : aj[k];   // ra y re: multiplicador del basal
      }
      UI.fijar(f);
    });
    mostrarQuePaso('<strong>Recorrido, ' + esc(p.titulo) + '.</strong> ' + cit(p.texto), basalM(), actual());
    resaltar(p.resaltar);
    mantenerResalte = false;
    pintarMini();
  }

  /* ---------- casos ---------- */
  function construirCasos() {
    var c = $('casos'); c.innerHTML = '';
    var lista = h('div', { id: 'casos-lista' });
    lista.appendChild(h('p', { class: 'sub' }, 'Elige un caso: lee el enunciado, predice y simula.'));
    var g = h('div', { class: 'casos-g' });
    C.casos.forEach(function (cs, i) {
      var b = h('button', { type: 'button', class: 'caso-btn' }, '<span class="chip">Caso ' + (i + 1) + '</span><span class="caso-t">' + esc(cs.titulo) + '</span>');
      b.addEventListener('click', function () { abrirCaso(i); });
      g.appendChild(b);
    });
    lista.appendChild(g); c.appendChild(lista);
    c.appendChild(h('div', { id: 'caso-det', hidden: '' }));
  }
  function abrirCaso(i) {
    var cs = C.casos[i]; casoAbierto = i;
    $('casos-lista').hidden = true;
    var d = $('caso-det'); d.hidden = false; d.innerHTML = '';
    var card = h('div', { class: 'card' });
    var volver = h('button', { type: 'button', class: 'btn' }, '← Todos los casos');
    volver.addEventListener('click', function () { d.hidden = true; $('casos-lista').hidden = false; casoAbierto = null; });
    card.appendChild(volver);
    card.appendChild(h('h2', { class: 'caso-h' }, 'Caso ' + (i + 1) + ' · ' + esc(cs.titulo)));
    card.appendChild(h('p', { class: 'enunciado' }, cit(cs.enunciado)));
    card.appendChild(h('h3', { class: 'sub-t' }, 'Predice el efecto de la maniobra del caso (↑ sube, ↓ baja, = sin cambio)'));
    var sel = {}, dirs = h('div', { class: 'dir-fila' });
    cs.predicciones.forEach(function (p) {
      dirs.appendChild(grupoDir(p.variable, NOMBRE_VAR[p.variable], function (k, v) { sel[k] = v; }, null));
    });
    card.appendChild(dirs);
    var fila = h('div', { class: 'fila' });
    var sim = h('button', { type: 'button', class: 'btn prim' }, 'Simular');
    fila.appendChild(sim); card.appendChild(fila);
    var res = h('div', { class: 'caso-res', role: 'status' });
    card.appendChild(res); d.appendChild(card);
    sim.addEventListener('click', function () { simularCaso(cs, sel, res); });
    volver.focus();
  }
  function simularCaso(cs, sel, res) {
    // Referencia: estado previo al fármaco (estados + ajustes del caso); sin fármacos, el basal.
    var base = basalM(), conFarmaco = cs.tarjetas.some(function (id) { return tarjeta(id).tipo === 'farmaco'; });
    var estados = cs.tarjetas.filter(function (id) { return tarjeta(id).tipo === 'estado'; });
    var aj = cs.ajustes || {};
    lote(function () {
      UI.restablecer();
      UI.estado.ids = (conFarmaco ? estados : cs.tarjetas).slice();
      UI.fijar(aj);
      if (conFarmaco) base = actual();
      UI.estado.ids = cs.tarjetas.slice();
      UI.fijar(aj);
    });
    var refTxt = conFarmaco && estados.length ? 'estado previo al fármaco (' + estados.map(function (id) { return tarjeta(id).nombre; }).join(' + ') + ')' : 'estado basal';
    var ahora = actual(), ac = 0, filas = '';
    cs.predicciones.forEach(function (p) {
      var real = dir(base[p.variable], ahora[p.variable]), mia = sel[p.variable], ok = mia === real;
      if (ok) ac++;
      filas += '<tr><th scope="row">' + NOMBRE_VAR[p.variable] + '</th><td>' + (mia || '—') + '</td><td>' + real + (real === '=' ? '' : ' (' + pct(base[p.variable], ahora[p.variable]) + ')') +
        '</td><td class="' + (ok ? 'acierto' : 'fallo') + '">' + (ok ? '✓ acierto' : '✗ fallo') + '</td></tr>';
    });
    res.innerHTML = '<h3 class="sub-t">Resultado de la simulación</h3>' +
      '<p>Tarjetas aplicadas: ' + cs.tarjetas.map(function (id) { return '<span class="chip-act ' + tarjeta(id).tipo + '">' + esc(tarjeta(id).nombre) + '</span>'; }).join(' ') + '</p>' +
      '<div class="tabla-wrap"><table class="tabla-res"><caption>Tu predicción frente al resultado del modelo, frente a ' + esc(refTxt) + ' (±3 % cuenta como «=»)</caption><thead><tr><th scope="col">Variable</th><th scope="col">Tu predicción</th><th scope="col">Resultado</th><th scope="col">Acierto</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
      '<p><strong>Aciertos: ' + ac + ' de ' + cs.predicciones.length + '.</strong></p>' +
      '<h3 class="sub-t">Explicación</h3><p>' + cit(cs.explicacion) + '</p>' +
      '<div class="perla"><span class="chip ex">' + esc(cs.perla.examen) + '</span> <span class="perla-t">' + cit(cs.perla.texto) + '</span></div>' +
      '<div class="fila"><button type="button" class="btn" id="caso-ver">Ver en el simulador</button></div>';
    $('caso-ver').addEventListener('click', function () { UI.irAPestana('simulador'); });
    mostrarQuePaso('<strong>Caso:</strong> ' + esc(cs.titulo) + '.', base, ahora);
  }

  /* ---------- fármacos, perlas, ordenar ---------- */
  function construirFarmacos() {
    var f = $('farmacos'); f.innerHTML = '';
    var card = h('div', { class: 'card' });
    card.appendChild(h('h2', null, 'Fármacos que modifican la hemodinámica glomerular'));
    var cols = ['Fármaco', 'Mecanismo de acción', 'Aferente', 'Eferente', 'TFG', 'Precauciones'];
    var claves = ['farmaco', 'mecanismo', 'aferente', 'eferente', 'tfg', 'precauciones'];
    var t = '<div class="tabla-wrap" role="region" tabindex="0" aria-label="Tabla de fármacos (desplazable)"><table class="tabla-f"><caption class="sr">Fármacos, mecanismo de acción y efecto sobre las arteriolas y la TFG</caption><thead><tr>' +
      cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    C.farmacos.forEach(function (r) {
      t += '<tr>' + claves.map(function (k, i) { return i === 0 ? '<th scope="row">' + cit(r[k]) + '</th>' : '<td>' + cit(r[k]) + '</td>'; }).join('') + '</tr>';
    });
    t += '</tbody></table></div>';
    card.appendChild(h('div', null, t));
    f.appendChild(card);

    var pc = h('div', { class: 'card sep' });
    pc.appendChild(h('h2', null, 'Perlas de examen'));
    var ul = h('ul', { class: 'perlas' });
    C.perlas.forEach(function (p) { ul.appendChild(h('li', { class: 'perla' }, '<span class="chip ex">' + esc(p.examen) + '</span> <span class="perla-t">' + cit(p.texto) + '</span>')); });
    pc.appendChild(ul); f.appendChild(pc);

    f.appendChild(construirOrdenar());
  }
  function barajar(a) {
    var b = a.slice(), i, j, t, igual = true, intentos = 0;
    while (igual && intentos++ < 20) {
      for (i = b.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = b[i]; b[i] = b[j]; b[j] = t; }
      igual = b.every(function (x, k) { return x === a[k]; });
    }
    return b;
  }
  function construirOrdenar() {
    var o = C.ordenar, card = h('div', { class: 'card sep', id: 'ordenar' });
    card.appendChild(h('h2', null, 'Ordenar: ' + esc(o.titulo)));
    card.appendChild(h('p', { class: 'sub' }, 'Ordena la cadena causal. Usa los botones ↑ y ↓ o arrastra el asa.'));
    var ol = h('ol', { class: 'ordenar-l', id: 'ordenar-lista' });
    barajar(o.pasos.map(function (_, i) { return i; })).forEach(function (i) { ol.appendChild(crearPaso(i, o.pasos[i])); });
    card.appendChild(ol);
    var fila = h('div', { class: 'fila' });
    var ck = h('button', { type: 'button', class: 'btn prim' }, 'Comprobar');
    var rb = h('button', { type: 'button', class: 'btn' }, 'Barajar de nuevo');
    fila.appendChild(ck); fila.appendChild(rb); card.appendChild(fila);
    card.appendChild(h('p', { id: 'ord-estado', role: 'status' }));
    ck.addEventListener('click', comprobarOrden);
    rb.addEventListener('click', function () {
      var l = $('ordenar-lista'); l.innerHTML = '';
      barajar(o.pasos.map(function (_, i) { return i; })).forEach(function (i) { l.appendChild(crearPaso(i, o.pasos[i])); });
      $('ord-estado').textContent = '';
    });
    return card;
  }
  function crearPaso(i, texto) {
    var li = h('li', { 'data-paso': String(i + 1), class: 'paso' });
    var asa = h('span', { class: 'asa', 'aria-hidden': 'true', title: 'Arrastrar' }, '⠿');
    var tx = h('span', { class: 'paso-t' }, cit(texto));
    var bs = h('span', { class: 'paso-b' });
    var su = h('button', { type: 'button', class: 'mov', 'aria-label': 'Subir este paso' }, '↑');
    var ba = h('button', { type: 'button', class: 'mov', 'aria-label': 'Bajar este paso' }, '↓');
    var mk = h('span', { class: 'marca' });
    su.addEventListener('click', function () { mover(li, -1, su); });
    ba.addEventListener('click', function () { mover(li, 1, ba); });
    bs.appendChild(su); bs.appendChild(ba);
    li.appendChild(asa); li.appendChild(tx); li.appendChild(bs); li.appendChild(mk);
    arrastrarPaso(li, asa);
    return li;
  }
  function limpiarMarcas() {
    Array.prototype.forEach.call(document.querySelectorAll('#ordenar-lista li'), function (li) {
      li.classList.remove('ok', 'mal'); li.querySelector('.marca').textContent = '';
    });
  }
  function mover(li, d, btn) {
    var l = li.parentNode, hs = Array.prototype.slice.call(l.children), i = hs.indexOf(li), j = i + d;
    if (j < 0 || j >= hs.length) { $('ord-estado').textContent = 'Ya está en el ' + (d < 0 ? 'primer' : 'último') + ' lugar.'; return; }
    if (d < 0) l.insertBefore(li, hs[j]); else l.insertBefore(hs[j], li);
    limpiarMarcas();
    $('ord-estado').textContent = 'Paso movido a la posición ' + (j + 1) + ' de ' + hs.length + '.';
    btn.focus();
  }
  function arrastrarPaso(li, asa) {
    var st = null;
    asa.style.touchAction = 'none';
    asa.addEventListener('pointerdown', function (ev) {
      st = { y: ev.clientY, id: ev.pointerId };
      try { asa.setPointerCapture(ev.pointerId); } catch (x) { /* ignorar */ }
      li.classList.add('arrastrando');
    });
    asa.addEventListener('pointermove', function (ev) {
      if (!st || ev.pointerId !== st.id) return;
      li.style.transform = 'translateY(' + (ev.clientY - st.y) + 'px)';
    });
    function fin(ev, cancel) {
      if (!st || ev.pointerId !== st.id) return;
      st = null;
      try { asa.releasePointerCapture(ev.pointerId); } catch (x) { /* ignorar */ }
      li.classList.remove('arrastrando'); li.style.transform = '';
      if (cancel) return;
      var l = li.parentNode, otros = Array.prototype.slice.call(l.children).filter(function (x) { return x !== li; });
      var destino = null;
      for (var k = 0; k < otros.length; k++) {
        var r = otros[k].getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) { destino = otros[k]; break; }
      }
      l.insertBefore(li, destino);
      limpiarMarcas();
      $('ord-estado').textContent = 'Paso movido a la posición ' + (Array.prototype.indexOf.call(l.children, li) + 1) + ' de ' + l.children.length + '.';
    }
    asa.addEventListener('pointerup', function (ev) { fin(ev, false); });
    asa.addEventListener('pointercancel', function (ev) { fin(ev, true); });
  }
  function comprobarOrden() {
    var hs = Array.prototype.slice.call(document.querySelectorAll('#ordenar-lista li')), bien = 0;
    hs.forEach(function (li, i) {
      var ok = parseInt(li.getAttribute('data-paso'), 10) === i + 1;
      if (ok) bien++;
      li.classList.toggle('ok', ok); li.classList.toggle('mal', !ok);
      li.querySelector('.marca').textContent = ok ? '✓ correcto' : '✗ incorrecto';
    });
    $('ord-estado').textContent = bien === hs.length ? 'Orden correcto: ' + bien + ' de ' + hs.length + '.' : bien + ' de ' + hs.length + ' en su lugar; corrige los marcados.';
  }

  /* ---------- fuentes ---------- */
  function construirFuentes() {
    var f = $('fuentes'); f.innerHTML = '';
    var card = h('div', { class: 'card' });
    card.appendChild(h('h2', null, 'Fuentes citadas'));
    var ol = h('ol', { class: 'refs' });
    cita.orden.forEach(function (n) { ol.appendChild(h('li', null, esc(Referencias[n] || ''))); });
    card.appendChild(ol);
    card.appendChild(h('p', { class: 'nota' }, 'Valores numéricos del modelo: aproximados y didácticos (marco de Starling <sup class="cita">[' + cita.map[30] + ']</sup>).'));
    f.appendChild(card);
  }

  /* ---------- init ---------- */
  var listo = false;
  function init() {
    if (listo) return; listo = true;
    UI.init();
    numerarCitas();
    construirBandeja(); construirRecorrido(); construirCasos(); construirFarmacos(); construirFuentes();
    prev = actual();
    UI.alCambiar(alCambiar);
    document.addEventListener('ui:restablecer', function () {
      pintarEstadoTarjetas();
      if (!enLote) { prev = actual(); $('que-paso').innerHTML = '<p>Estado basal restablecido.</p>'; $('predice-res').innerHTML = ''; limpiarResalte(); }
    });
    document.addEventListener('ui:pestana', function (ev) {
      var n = ev.detail;
      if (n === 'recorrido') irPaso(pasoActual);
      else if (n === 'simulador' && mantenerResalte) mantenerResalte = false;
      else limpiarResalte();
    });
    pintarEstadoTarjetas(); pintarMini();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { init: init, aplicar: solicitar, quitar: quitar, irPaso: irPaso, abrirCaso: abrirCaso };
})();
