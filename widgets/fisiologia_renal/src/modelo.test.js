// Pruebas del modelo (PLAN.md §3). Ejecutar: node modelo.test.js
const assert = require('node:assert');
const M = require('./modelo.js');
const calc = (e, ids) => M.calcular(Object.assign({}, e), ids || []);
const cerca = (v, ref, tol, msg) =>
  assert.ok(Math.abs(v - ref) <= ref * tol, `${msg}: ${v.toFixed(2)} vs ${ref} (±${tol * 100} %)`);
const pruebas = [];
const prueba = (n, f) => pruebas.push([n, f]);

prueba('basal ≈ FSR 1100, FPR 605, PGC 55, TFG 125, FF 0,20 (±5 %)', () => {
  const r = calc({});
  cerca(r.fsr, 1100, 0.05, 'FSR'); cerca(r.fpr, 605, 0.05, 'FPR');
  cerca(r.pgc, 55, 0.05, 'PGC'); cerca(r.tfg, 125, 0.05, 'TFG'); cerca(r.ff, 0.2, 0.05, 'FF');
  assert.strictEqual(r.k, 'normal');
});

prueba('meseta de FSR con PAM 80-180 y autorregulación; fuera del rango sigue a la presión', () => {
  const base = calc({}).fsr;
  for (let p = 80; p <= 180; p += 10) {
    cerca(calc({ pam: p }).fsr, base, 0.03, 'FSR PAM ' + p);
    cerca(calc({ pam: p }).tfg, calc({}).tfg, 0.03, 'TFG PAM ' + p);
  }
  assert.ok(calc({ pam: 60 }).fsr < 0.8 * base, 'bajo 80 cae el flujo');
  assert.ok(calc({ pam: 200 }).fsr > 1.2 * base, 'sobre 180 sube el flujo');
  assert.ok(calc({ pam: 120, autorreg: false }).fsr > 1.2 * base, 'sin autorregulación sigue a la presión');
});

prueba('IECA: PGC↓, TFG↓ 5-15 %, creatinina < +30 %, FPR↑, FF↓, K alto', () => {
  const b = calc({}), r = calc({}, ['ieca']);
  const caida = 1 - r.tfg / b.tfg;
  assert.ok(caida >= 0.05 && caida <= 0.15, 'caída TFG ' + (caida * 100).toFixed(1) + ' %');
  assert.ok(r.creat < 1.3 * b.creat, 'creatinina < +30 %');
  assert.ok(r.pgc < b.pgc && r.tfg < b.tfg && r.fpr > b.fpr && r.ff < b.ff);
  assert.strictEqual(r.k, 'alto');
  const a = calc({}, ['ara2']);
  assert.ok(a.pgc < b.pgc && a.tfg < b.tfg && a.k === 'alto');
});

prueba('eferente (comportamiento del modelo, no afirmación clínica): re ×1,5 → TFG↑ y re ×3 pasa el máximo', () => {
  const b = calc({}), re = M.BASAL.re;
  const m = calc({ re: re * 1.5 }), p = calc({ re: re * 2 }), g = calc({ re: re * 6 });
  assert.ok(m.tfg > b.tfg, 'leve: TFG sube');
  assert.ok(calc({ re: re * 3 }).tfg < p.tfg, '×3 ya pasó el máximo');
  assert.ok(g.tfg < m.tfg, 'intensa (×6): TFG cae bajo el valor de la constricción leve');
  assert.ok(m.ff > b.ff);
  assert.ok(m.fpr < b.fpr);
});

prueba('hipovolemia + IECA: TFG cae > 40 %; + AINE cae más pero > 0', () => {
  const b = calc({}), h = calc({}, ['hipovolemia']);
  const hi = calc({}, ['hipovolemia', 'ieca']);
  const hia = calc({}, ['hipovolemia', 'ieca', 'aine']);
  assert.ok(hi.tfg < 0.6 * b.tfg && hi.tfg < 0.6 * h.tfg, 'IECA en hipovolemia > 40 %');
  assert.ok(hia.tfg < hi.tfg, 'AINE agrega caída');
  assert.ok(hia.tfg >= 10 && hia.tfg <= 45, 'TFG 10-45: ' + hia.tfg.toFixed(1));
  assert.ok(calc({}, ['hipovolemia', 'aine']).tfg < h.tfg, 'AINE solo en hipovolemia también');
  assert.strictEqual(h.patron, 'prerrenal (FENa < 1 %)');
  assert.ok(!('bunCr' in h) && !('fena' in h));
});

prueba('estenosis bilateral + IECA: cae fuerte', () => {
  const e = calc({}, ['estenosis']), ei = calc({}, ['estenosis', 'ieca']);
  assert.ok(ei.tfg < 0.5 * e.tfg, 'caída fuerte');
});

prueba('diabetes: hiperfiltración; IECA baja la PGC hacia lo normal', () => {
  const d = calc({}, ['diabetes']), di = calc({}, ['diabetes', 'ieca']);
  assert.ok(d.pgc > 60 && di.pgc < d.pgc - 3 && di.pgc > 55, 'PGC ' + di.pgc.toFixed(1));
});

prueba('iSGLT2 en hiperfiltración: PGC↓ (y TFG↓)', () => {
  const d = calc({}, ['diabetes']), s = calc({}, ['diabetes', 'isglt2']);
  assert.ok(d.pgc > 55 && d.indiceProteinuria > 0, 'diabetes hiperfiltra');
  assert.ok(s.pgc < d.pgc && s.tfg < d.tfg);
});

prueba('AINE sin estado casi no cambia; Ca-antagonista dilata aferente (PGC↑)', () => {
  const b = calc({});
  cerca(calc({}, ['aine']).tfg, b.tfg, 0.01, 'AINE basal');
  assert.ok(calc({}, ['cadhp']).pgc > b.pgc);
});

prueba('choque: sin autorregulación, TFG ≈ 0, patrón NTA; creatinina ∝ 1/TFG', () => {
  const c = calc({}, ['choque']);
  assert.ok(c.tfg < 20 && /NTA/.test(c.patron) && c.alertas.length > 0);
  const r = calc({}, ['isglt2']), b = calc({});
  cerca(r.creat * r.tfgTotal, b.creat * b.tfgTotal, 0.001, 'Cr × TFG constante');
});

prueba('nefronas remanentes: TFG por nefrona ↑ y total menor', () => {
  const b = calc({}), r = calc({}, ['remanentes']);
  assert.ok(r.snTFG > b.snTFG && r.tfgTotal < b.tfgTotal && r.creat > b.creat);
});

prueba('todas las tarjetas tienen explicación', () => {
  M.TARJETAS.forEach(t => {
    assert.ok(t.id && t.nombre && /^(farmaco|estado)$/.test(t.tipo) && t.explicacion, t.id);
    const r = calc({}, [t.id]);
    assert.ok(Number.isFinite(r.tfg) && Number.isFinite(r.pgc), t.id);
  });
});

let fallos = 0;
pruebas.forEach(([n, f]) => {
  try { f(); console.log('ok   ' + n); } catch (e) { fallos++; console.log('FALLA ' + n + '\n  ' + e.message); }
});
console.log(fallos ? fallos + ' fallo(s)' : 'Todas las pruebas pasan (' + pruebas.length + ')');
process.exit(fallos ? 1 : 0);
