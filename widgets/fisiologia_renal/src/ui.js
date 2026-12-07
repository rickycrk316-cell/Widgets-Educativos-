/* Hemodinámica glomerular · interfaz. Requiere el global Modelo (calcular, BASAL, TARJETAS). Sin red ni almacenamiento. */
var UI = (function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';
  var CLAVES = ['pam', 'ra', 're', 'kf', 'pbs', 'nefronas'];
  var FIJOS = { pVen: 4, hct: 0.45, rv: 0.12, piA: 25 };
  var UNID = { pam: ' mmHg', kf: ' mL/min/mmHg', pbs: ' mmHg' };
  var DEC = { pam: 0, ra: 2, re: 2, kf: 1, pbs: 0, nefronas: 2 };
  var MEDS = [
    { id: 'fsr', dec: 0, f: function (s) { return s.fsr; } },
    { id: 'fpr', dec: 0, f: function (s) { return s.fpr; } },
    { id: 'pgc', dec: 0, f: function (s) { return s.pgc; } },
    { id: 'tfg', dec: 0, f: function (s, e) { return s.tfg * e.nefronas; } },
    { id: 'ff', dec: 0, f: function (s) { return s.ff * 100; } },
    { id: 'creat', dec: 2, f: function (s) { return s.creat; } },
    { id: 'prot', dec: 1, f: function (s) { return s.indiceProteinuria; } }
  ];
  var reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var listoInit = false, rutaLen = 0, parts = [], gotas = [], ultimaT = 0, rafId = 0;
  var vel = { fsr: 1100, tfg: 125 };
  var oyentes = [];

  var api = {
    estado: { entrada: null, ids: [] },
    basal: null, basalEntrada: null, salida: null,
    alCambiar: function (fn) { oyentes.push(fn); }
  };

  function nf(n, d) { return Number(n).toLocaleString('es-EC', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function lim(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sl(c) { return $('sl-' + c); }

  function leerEntrada() {
    var e = { pVen: FIJOS.pVen, hct: FIJOS.hct, rv: FIJOS.rv, piA: FIJOS.piA };
    CLAVES.forEach(function (c) { e[c] = parseFloat(sl(c).value); });
    e.autorreg = $('autorreg').checked;
    return e;
  }

  function textoSlider(c, v, b) {
    var base = Math.abs(v - b) < 1e-9;
    var t = nf(v, DEC[c]) + (UNID[c] || '');
    if (c === 'nefronas') t = nf(v * 100, 0) + ' % de las nefronas';
    else if (c === 'ra' || c === 're') t = nf(v, 2) + ' unidades relativas';
    return base ? t + ' (basal)' : t + ', ' + nf(v / b, 2) + ' veces el basal';
  }
  function pintarSliders() {
    CLAVES.forEach(function (c) {
      var el = sl(c), v = parseFloat(el.value), b = api.basalEntrada[c];
      var corto = (c === 'nefronas') ? nf(v * 100, 0) + ' %' : nf(v, DEC[c]) + (UNID[c] || '');
      $('out-' + c).textContent = corto;
      el.setAttribute('aria-valuetext', textoSlider(c, v, b));
    });
  }

  function calc(e, ids) { return Modelo.calcular(e, ids); }

  /* ---------- medidores ---------- */
  function pintarMedidores(s, e) {
    MEDS.forEach(function (m) {
      var v = m.f(s, e), b = m.f(api.basal, api.basalEntrada), dv = v - b;
      var pct = b > 0 ? dv / b * 100 : 0;
      $('m-' + m.id + '-v').textContent = nf(v, m.dec);
      var txt;
      var peq = Math.pow(10, -m.dec) / 2;
      if (Math.abs(dv) < peq || (b > 0 && Math.abs(pct) < 1)) txt = '= basal';
      else txt = (dv > 0 ? '▲ +' : '▼ −') + nf(Math.abs(dv), m.dec) + (b > 0 ? ' (' + (pct > 0 ? '+' : '−') + nf(Math.abs(pct), 0) + ' %)' : '') + ' vs basal';
      $('m-' + m.id + '-d').textContent = txt;
      var w = b > 0 ? lim(v / b / 2, 0, 1) : lim(v / 10, 0, 1);
      $('m-' + m.id + '-b').style.width = (w * 100).toFixed(1) + '%';
    });
    $('nota-creat').hidden = !(s.creat > 4);
    var labs = [];
    if (s.k) labs.push({ t: 'K⁺ ' + s.k, a: s.k === 'alto' });
    if (s.patron) labs.push({ t: 'Patrón: ' + s.patron, a: s.patron !== 'normal' });
    $('labs').innerHTML = '';
    labs.forEach(function (l) {
      var sp = document.createElement('span');
      sp.className = 'lab' + (l.a ? ' alerta' : ''); sp.textContent = l.t; $('labs').appendChild(sp);
    });
    var ul = $('alertas-modelo'); ul.innerHTML = '';
    (s.alertas || []).forEach(function (a) {
      var li = document.createElement('li');
      li.textContent = typeof a === 'string' ? a : (a.texto || a.msg || JSON.stringify(a));
      ul.appendChild(li);
    });
  }

  /* ---------- nefrona ---------- */
  function flecha(id, R, Rb) {
    var el = $(id), r = R / Rb, t;
    if (r > 1.03) { t = 'R ↑'; el.setAttribute('class', 'flecha'); }
    else if (r < 0.97) { t = 'R ↓'; el.setAttribute('class', 'flecha'); }
    else { t = 'R ='; el.setAttribute('class', 'flecha igual'); }
    el.textContent = t;
  }
  function pintarSvg(s, e) {
    var Ra = s.raEf || e.ra, Re = s.reEf || e.re;
    var Rab = api.basal.raEf || api.basalEntrada.ra, Reb = api.basal.reEf || api.basalEntrada.re;
    $('aferente').setAttribute('stroke-width', lim(11 * Rab / Ra, 2.5, 28).toFixed(1));
    $('eferente').setAttribute('stroke-width', lim(11 * Reb / Re, 2.5, 28).toFixed(1));
    flecha('flecha-aferente', Ra, Rab); flecha('flecha-eferente', Re, Reb);
    var a = lim((s.pgc - 25) / 60, 0, 1);
    $('ovillo').setAttribute('fill', 'rgba(192,54,44,' + (0.12 + 0.62 * a).toFixed(2) + ')');
    var tb = api.basal.tfg * api.basalEntrada.nefronas;
    $('capsula').setAttribute('fill-opacity', (0.06 + 0.3 * lim(s.tfg * e.nefronas / tb / 1.5, 0, 1)).toFixed(2));
    vel.fsr = s.fsr; vel.tfg = s.tfg * e.nefronas;
    var nG = Math.round(lim(vel.tfg / tb * 7, 0, gotas.length));
    if (vel.tfg > 0 && nG === 0) nG = 1;
    gotas.forEach(function (g, i) { g.el.style.display = i < nG ? '' : 'none'; });
    if (reducir) cuadroEstatico();
  }

  function construirParticulas() {
    var ruta = $('ruta'); rutaLen = ruta.getTotalLength();
    var g = $('particulas'), N = 26;
    for (var i = 0; i < N; i++) {
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3.2'); g.appendChild(c);
      parts.push({ el: c, off: i / N * rutaLen });
    }
    var gg = $('gotas'), M = 14;
    for (var j = 0; j < M; j++) {
      var d = document.createElementNS(NS, 'circle'); d.setAttribute('r', '3'); gg.appendChild(d);
      var ang = (12 + j * (156 / (M - 1))) * Math.PI / 180;
      var pts = [[230 + 49 * Math.cos(ang), 195 + 49 * Math.sin(ang)], [230 + 63 * Math.cos(ang), 195 + 63 * Math.sin(ang)], [230, 262], [230, 335], [420, 335]];
      var L = 0, seg = [];
      for (var k = 1; k < pts.length; k++) { var dl = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(dl); L += dl; }
      gotas.push({ el: d, pts: pts, seg: seg, L: L, off: j / M * L });
    }
  }
  function posGota(g, dist) {
    var d = ((dist % g.L) + g.L) % g.L, k = 0;
    while (k < g.seg.length - 1 && d > g.seg[k]) { d -= g.seg[k]; k++; }
    var t = g.seg[k] ? d / g.seg[k] : 0, p = g.pts[k], q = g.pts[k + 1];
    g.el.setAttribute('cx', (p[0] + (q[0] - p[0]) * t).toFixed(1));
    g.el.setAttribute('cy', (p[1] + (q[1] - p[1]) * t).toFixed(1));
    g.el.setAttribute('opacity', Math.min(1, ((((dist % g.L) + g.L) % g.L) / g.L) * 8, (1 - ((((dist % g.L) + g.L) % g.L) / g.L)) * 6).toFixed(2));
  }
  function posParticula(p, dist) {
    var d = ((dist % rutaLen) + rutaLen) % rutaLen, pt = $('ruta').getPointAtLength(d);
    p.el.setAttribute('cx', pt.x.toFixed(1)); p.el.setAttribute('cy', pt.y.toFixed(1));
  }
  function cuadroEstatico() {
    parts.forEach(function (p) { posParticula(p, p.off); });
    gotas.forEach(function (g) { posGota(g, g.off + g.L * 0.2); });
  }
  var rec = { p: 0, g: 0 };
  function bucle(t) {
    rafId = requestAnimationFrame(bucle);
    var dt = Math.min(0.05, (t - ultimaT) / 1000 || 0); ultimaT = t;
    if (document.hidden || $('p-simulador').hidden) return;
    var vp = 150 * (vel.fsr / 1100), vg = 70 * (vel.tfg / 125);
    rec.p += vp * dt; rec.g += vg * dt;
    parts.forEach(function (p) { posParticula(p, p.off + rec.p); });
    gotas.forEach(function (g) { posGota(g, g.off + rec.g); });
  }

  /* ---------- gráfica de autorregulación ---------- */
  var G = { x0: 40, x1: 318, y0: 30, y1: 152, pmin: 40, pmax: 200, ymax: 150 };
  function gx(p) { return G.x0 + (p - G.pmin) / (G.pmax - G.pmin) * (G.x1 - G.x0); }
  function gy(v) { return G.y1 - lim(v, 0, G.ymax) / G.ymax * (G.y1 - G.y0); }
  function el(tag, attrs, txt) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (txt != null) n.textContent = txt; return n;
  }
  function fondoGrafica() {
    var f = $('gr-fondo'); f.innerHTML = '';
    f.appendChild(el('rect', { class: 'banda', x: gx(80), y: G.y0, width: gx(180) - gx(80), height: G.y1 - G.y0 }));
    [0, 50, 100, 150].forEach(function (v) {
      f.appendChild(el('line', { class: v === 0 ? 'ejes' : 'rej', x1: G.x0, x2: G.x1, y1: gy(v), y2: gy(v) }));
      f.appendChild(el('text', { x: G.x0 - 5, y: gy(v) + 3.5, 'text-anchor': 'end' }, v + ' %'));
    });
    [40, 80, 120, 160, 200].forEach(function (p) {
      f.appendChild(el('text', { x: gx(p), y: G.y1 + 14, 'text-anchor': 'middle' }, String(p)));
    });
    f.appendChild(el('line', { class: 'ejes', x1: G.x0, x2: G.x0, y1: G.y0, y2: G.y1 }));
    f.appendChild(el('text', { x: (G.x0 + G.x1) / 2, y: G.y1 + 29, 'text-anchor': 'middle' }, 'PAM (mmHg)'));
    f.appendChild(el('text', { class: 'g-leyenda', x: 4, y: 12 }, '% del valor basal'));
  }
  function pintarGrafica(s, e) {
    var fb = api.basal.fsr, tb = api.basal.tfg * api.basalEntrada.nefronas;
    var pf = [], pt = [];
    // Barrido de la PAM del control con las tarjetas activas; x = PAM efectiva (misma que el punto).
    for (var p = 20; p <= 260; p += 3) {
      var o = calc(Object.assign({}, e, { pam: p }), api.estado.ids);
      var pe = o.pamEf != null ? o.pamEf : p;
      if (pe < G.pmin || pe > G.pmax) continue;
      pf.push(gx(pe).toFixed(1) + ',' + gy(o.fsr / fb * 100).toFixed(1));
      pt.push(gx(pe).toFixed(1) + ',' + gy(o.tfg * e.nefronas / tb * 100).toFixed(1));
    }
    var pEf = s.pamEf != null ? s.pamEf : e.pam;
    var c = $('gr-curvas'); c.innerHTML = '';
    c.appendChild(el('polyline', { class: 'l-fsr', points: pf.join(' ') }));
    c.appendChild(el('polyline', { class: 'l-tfg', points: pt.join(' ') }));
    var fv = s.fsr / fb * 100, tv = s.tfg * e.nefronas / tb * 100;
    var q = $('gr-punto'); q.innerHTML = '';
    q.appendChild(el('line', { class: 'p-pam', x1: gx(pEf), x2: gx(pEf), y1: G.y0, y2: G.y1 }));
    q.appendChild(el('circle', { class: 'p-tfg', cx: gx(pEf), cy: gy(tv), r: 5 }));
    q.appendChild(el('circle', { class: 'p-fsr', cx: gx(pEf), cy: gy(fv), r: 5 }));
    var pe2 = $('pam-ef');
    pe2.textContent = Math.abs(pEf - e.pam) >= 0.5 ? 'efectiva: ' + nf(pEf) + ' mmHg' : '';
    var lg = $('gr-curvas');
    lg.appendChild(el('text', { class: 'g-leyenda', x: G.x1, y: 12, 'text-anchor': 'end' }, '—— FSR    - - - TFG'));
    $('grafica').setAttribute('aria-label', 'Con PAM efectiva ' + nf(pEf) + ' mmHg: FSR ' + nf(fv) + ' % y TFG ' + nf(tv) + ' % del valor basal.');
  }

  /* ---------- API ---------- */
  function render(s, e) {
    e = e || api.estado.entrada || leerEntrada();
    pintarSliders(); pintarMedidores(s, e); pintarSvg(s, e); pintarGrafica(s, e);
  }
  function actualizar() {
    var e = leerEntrada();
    api.estado.entrada = e;
    var s = calc(e, api.estado.ids);
    api.salida = s;
    render(s, e);
    oyentes.forEach(function (f) { try { f(s, e); } catch (x) { console.error(x); } });
    return s;
  }
  function fijar(parcial) {
    for (var k in parcial) {
      if (k === 'autorreg') $('autorreg').checked = !!parcial[k];
      else if (sl(k)) sl(k).value = parcial[k];
    }
    return actualizar();
  }
  function restablecer() {
    CLAVES.forEach(function (c) { sl(c).value = api.basalEntrada[c]; });
    $('autorreg').checked = true;
    api.estado.ids = [];
    var s = actualizar();
    document.dispatchEvent(new CustomEvent('ui:restablecer'));
    return s;
  }

  /* ---------- pestañas ---------- */
  function iniciarTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('#tablist [role=tab]'));
    function sel(t, foco) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        $(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (foco) t.focus();
      document.dispatchEvent(new CustomEvent('ui:pestana', { detail: t.id.replace('tab-', '') }));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (ev) {
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[ev.key];
        if (n == null) return; ev.preventDefault(); sel(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    api.irAPestana = function (nombre) { var t = $('tab-' + nombre); if (t) sel(t); };
  }

  function init() {
    if (listoInit) return; listoInit = true;
    api.basalEntrada = leerEntrada();
    api.estado.entrada = api.basalEntrada;
    api.basal = calc(api.basalEntrada, []);
    iniciarTabs(); fondoGrafica(); construirParticulas();
    CLAVES.forEach(function (c) { sl(c).addEventListener('input', actualizar); });
    $('autorreg').addEventListener('change', actualizar);
    $('btn-restablecer').addEventListener('click', restablecer);
    actualizar();
    if (reducir) cuadroEstatico(); else rafId = requestAnimationFrame(bucle);
  }

  api.init = init; api.render = render; api.actualizar = actualizar; api.fijar = fijar; api.restablecer = restablecer;
  api.leerEntrada = leerEntrada;
  return api;
})();
