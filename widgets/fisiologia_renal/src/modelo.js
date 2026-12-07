/* Modelo de hemodinámica glomerular (didáctico, sin DOM). Contrato: PLAN.md §3. */
(function () {
  'use strict';

  // Entrada basal (resistencias normalizadas, suma = 1)
  var BASAL = {
    pam: 93, pVen: 4, hct: 0.45, ra: 0.43, re: 0.45, rv: 0.12,
    kf: 10.5, pbs: 15, piA: 25, nefronas: 1.0, autorreg: true, modificadores: []
  };
  var GRAD_BASAL = BASAL.pam - BASAL.pVen;   // 89
  var K_FSR = 1100 / GRAD_BASAL;             // mL/min por unidad de gradiente / resistencia
  var RE_ANGII_BASAL = 1.1;                  // tono basal de Ang II, ya incluido en re basal
  var CREAT_K = 0.9 * 125;                   // creat = CREAT_K / (TFG total)

  // Tarjetas. Campos de efecto: ra, re, kf (multiplicadores), pam (multiplicador),
  // pamAbs (valor absoluto), nefronas (valor), sinAutorreg, raPG (dilatación por PG
  // que el AINE anula), pgDep (estado que recluta PG), anulaPG (AINE), k, nta,
  // reAngII (multiplicador de la eferente por Ang II del estado), bloqueaAngII (IECA/ARA2).
  var TARJETAS = [
    { id: 'ieca', nombre: 'IECA', tipo: 'farmaco', bloqueaAngII: true, k: true,
      explicacion: 'Menos angiotensina II: se dilata la arteriola eferente, cae la presión glomerular y la TFG. Además sube la bradicinina (tos, angioedema).' },
    { id: 'ara2', nombre: 'ARA2', tipo: 'farmaco', bloqueaAngII: true, k: true,
      explicacion: 'Bloquea el receptor AT1: dilata la eferente igual que el IECA, sin acumular bradicinina.' },
    { id: 'aine', nombre: 'AINE', tipo: 'farmaco', anulaPG: true,
      explicacion: 'Inhibe las prostaglandinas que dilatan la aferente. Sin estado que las reclute casi no cambia nada; en hipovolemia o ICC retira la compensación.' },
    { id: 'isglt2', nombre: 'iSGLT2', tipo: 'farmaco', ra: 1.25,
      explicacion: 'Más sodio llega a la mácula densa y la retroalimentación tubuloglomerular constriñe la aferente: baja la hiperfiltración.' },
    { id: 'diuretico', nombre: 'Diurético', tipo: 'farmaco', pam: 0.97,
      explicacion: 'Contrae el volumen circulante y baja algo la presión de perfusión renal.' },
    { id: 'cadhp', nombre: 'Calcioantagonista dihidropiridínico', tipo: 'farmaco', ra: 0.8,
      explicacion: 'Contraste: dilata la aferente, lo que transmite más presión al glomérulo en vez de protegerlo.' },
    { id: 'hipovolemia', nombre: 'Hipovolemia / deshidratación', tipo: 'estado',
      pam: 0.85, reAngII: 1.4, ra: 1.05, raPG: 0.92, pgDep: true,
      explicacion: 'Cae la perfusión; la angiotensina II constriñe la eferente y las prostaglandinas dilatan la aferente para sostener la TFG.' },
    { id: 'choque', nombre: 'Choque', tipo: 'estado', pamAbs: 62, reAngII: 1.5, sinAutorreg: true, nta: true,
      explicacion: 'La presión queda bajo el rango de autorregulación: el flujo renal sigue a la presión y puede evolucionar a NTA.' },
    { id: 'estenosis', nombre: 'Estenosis bilateral de a. renal', tipo: 'estado', pam: 0.82, reAngII: 1.3,
      explicacion: 'Presión de perfusión renal baja; la TFG se sostiene solo por la constricción eferente de angiotensina II.' },
    { id: 'icc', nombre: 'ICC / cirrosis', tipo: 'estado', pam: 0.85, reAngII: 1.4, ra: 1.1, raPG: 0.92, pgDep: true,
      explicacion: 'Volumen circulante efectivo bajo: el eje renina-angiotensina y las prostaglandinas sostienen la TFG.' },
    { id: 'diabetes', nombre: 'Diabetes (hiperfiltración)', tipo: 'estado', ra: 0.7, kf: 1.1, reAngII: 1.3,
      explicacion: 'Aferente dilatada y más superficie: sube la presión glomerular, con proteinuria y esclerosis a largo plazo.' },
    { id: 'remanentes', nombre: 'Nefronas remanentes', tipo: 'estado', nefronas: 0.4, ra: 0.65,
      explicacion: 'Pocas nefronas hiperfiltran para compensar: más presión glomerular por nefrona.' }
  ];

  function resolver(ids) {
    return TARJETAS.filter(function (t) { return (ids || []).indexOf(t.id) >= 0; });
  }

  // Flujo (mL/min) y presión glomerular dadas las resistencias efectivas
  function hemodinamia(pam, pVen, ra, re, rv) {
    var rTot = ra + re + rv;
    return { rTot: rTot, fsr: (pam - pVen) / rTot * K_FSR,
             pgc: pVen + (pam - pVen) * (re + rv) / rTot };
  }

  // TFG por nefrona (iteración de punto fijo: la presión oncótica depende de FF)
  function filtrar(pgc, fpr, kf, pbs, piA) {
    var tfg = 100, eq = false, i, ff, piE, piMed, nueva;
    for (i = 0; i < 50; i++) {
      ff = Math.min(tfg / fpr, 0.95);
      piE = piA / (1 - ff);
      piMed = (piA + piE) / 2;
      nueva = kf * Math.max(0, pgc - pbs - piMed);
      eq = (pgc - pbs - piE) < 0;
      if (Math.abs(nueva - tfg) < 0.01) { tfg = nueva; break; }
      tfg = 0.5 * tfg + 0.5 * nueva; // amortiguado para converger
    }
    // Con equilibrio de filtración la fórmula lineal deja de valer: la filtración
    // se detiene cuando πE = PGC − PBS, es decir FF = 1 − πA/(PGC − PBS).
    if (eq) tfg = fpr * Math.max(0, 1 - piA / Math.max(pgc - pbs, piA));
    return { tfg: tfg, eq: eq };
  }

  function calcular(entrada, idsTarjetasActivas) {
    var e = {}, k;
    for (k in BASAL) e[k] = BASAL[k];
    for (k in entrada) if (entrada[k] !== undefined) e[k] = entrada[k];

    var mods = (e.modificadores || []).concat(resolver(idsTarjetasActivas));
    var pgDep = mods.some(function (m) { return m.pgDep; });
    var anulaPG = mods.some(function (m) { return m.anulaPG; });
    var ra = e.ra, re = e.re, kf = e.kf, pam = e.pam, nef = e.nefronas;
    var autorreg = e.autorreg, kAlto = false, nta = false;
    var angII = RE_ANGII_BASAL, bloqueo = false;

    mods.forEach(function (m) {
      if (m.ra) ra *= m.ra;
      if (m.raPG && !anulaPG) ra *= m.raPG;      // el AINE retira la dilatación por PG
      if (m.anulaPG && pgDep) ra *= 1.0;          // solo se retira la dilatación por PG (raPG)
      if (m.re) re *= m.re;
      if (m.reAngII) angII *= m.reAngII;
      if (m.bloqueaAngII) bloqueo = true;
      if (m.kf) kf *= m.kf;
      if (m.pam) pam *= m.pam;
      if (m.pamAbs !== undefined) pam = m.pamAbs;
      if (m.nefronas !== undefined) nef = m.nefronas;
      if (m.sinAutorreg) autorreg = false;
      if (m.k) kAlto = true;
      if (m.nta) nta = true;
    });

    // Eferente: re basal incluye el tono basal de Ang II; IECA/ARA2 retiran todo el componente.
    re = re / RE_ANGII_BASAL * (bloqueo ? 1 : angII);

    var alertas = [];
    var raEf = ra, reEf = re;

    // Autorregulación (solo frente a la presión): el flujo se mantiene en el valor
    // que tendría con la PAM basal y las mismas resistencias.
    if (autorreg && pam >= 80 && pam <= 180) {
      var obj = hemodinamia(BASAL.pam, e.pVen, ra, re, e.rv).fsr;
      var rObj = (pam - e.pVen) * K_FSR / obj;
      raEf = Math.min(3, Math.max(0.15, rObj - re - e.rv));
    } else if (autorreg) {
      alertas.push('PAM fuera de 80-180 mmHg: sin autorregulación, el flujo sigue a la presión.');
    }

    var h = hemodinamia(pam, e.pVen, raEf, reEf, e.rv);
    var fpr = h.fsr * (1 - e.hct);
    var f = filtrar(h.pgc, fpr, kf, e.pbs, e.piA);
    var tfg = f.tfg;
    var ff = tfg / fpr;
    var piE = e.piA / (1 - Math.min(ff, 0.95));
    if (f.eq) alertas.push('Equilibrio de filtración: la presión oncótica iguala a la hidrostática antes del final del capilar.');
    if (raEf >= 3 || raEf <= 0.15) alertas.push('Autorregulación agotada: la aferente llegó a su límite.');

    var tfgTotal = tfg * nef;
    var creat = tfgTotal > 0 ? CREAT_K / tfgTotal : Infinity;
    var prerrenal = h.fsr < 0.85 * 1100;
    if (tfgTotal < 0.75 * 125 * 1.0 && nef >= 1) alertas.push('TFG total reducida respecto al basal.');

    return {
      fsr: h.fsr, fpr: fpr, pgc: h.pgc, tfg: tfg, tfgTotal: tfgTotal, ff: ff, piE: piE,
      pnfMedia: h.pgc - e.pbs - (e.piA + piE) / 2,
      creat: creat, snTFG: tfg,
      indiceProteinuria: Math.min(10, Math.max(0, h.pgc - 55)),
      k: kAlto ? 'alto' : 'normal',
      patron: nta ? 'fallo de perfusión/posible NTA (sin umbral)'
            : (prerrenal ? 'prerrenal (FENa < 1 %)' : 'normal'),
      raEf: raEf, reEf: reEf, pamEf: pam, alertas: alertas
    };
  }

  var Modelo = { BASAL: BASAL, TARJETAS: TARJETAS, calcular: calcular };
  if (typeof module !== 'undefined') module.exports = Modelo; else window.Modelo = Modelo;
})();
