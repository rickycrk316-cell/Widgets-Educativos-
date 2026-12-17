# Cramming · los 8 casos de la 2.ª rotación (modo libre, §15 de widget-ensenanza)

Objetivo: barrido de alto rendimiento de TODO el sílabo (`fuentes/syllabus_quirurgica2_segunda_rotacion.md`, casos 1–8) para la noche antes del integral. No dirigido a fallos (eso es `../repaso/`), pero lo que falló en el intento 1 (`../intento1.json`) lleva perla.
Página y ensamblador: copia de `../repaso/` (`plantilla.html`, `construir_cramming.py`; db `progreso/estado` propio del artefacto; localStorage `ir2_cramming`).

## Bloques (un archivo por caso, orden = orden del sílabo)
| Archivo | Caso | Ejecutor |
|---|---|---|
| bloques/c1_azoados.html | C1 Azoados agudos y crónicos (+ fisiología renal, RAA, IECA/ARA II, calcioantagonistas, diuréticos) | A |
| bloques/c2_envejecimiento.html | C2 Envejecimiento (ley, demografía sostenible, teorías, fisiología, maltrato, escalas) | B |
| bloques/c3_sindromes_geriatricos.html | C3 Síndromes geriátricos (VGI, los 12 grandes síndromes, tamizaje por nivel, bioética, apoyo familiar, conceptos) | B |
| bloques/c4_toxicodependencias.html | C4 Toxicodependencias (conceptos, neurobiología, alcohol aguda/crónica/abstinencia, otras drogas, laboratorio de metabolitos, tratamiento en primer nivel, BZD) | C |
| bloques/c5_ansiedad.html | C5 TAG, pánico, estrés/TEPT, fobias, somatomorfos (+ neurotransmisores, ISRS y BZD) | C |
| bloques/c6_delirium_demencias.html | C6 Delirium y demencias (Alzheimer, vascular, Lewy, Parkinson, frontotemporal; evaluación cognitiva) | D |
| bloques/c7_animo.html | C7 Trastornos del ánimo y riesgo suicida (clasificación, fisiopatología, clínica, dx, tx, riesgo y manejo inicial) | D |
| bloques/c8_dermatologia.html | C8 Lesiones dérmicas descamativas (semiología, atópica, seborreica, contacto, tiñas, pitiriasis, psoriasis, relación médico-paciente-familia) | A |

## Contrato de fragmento
- `<section id="cN" data-titulo="CN · Nombre corto">`; sin `<style>`, `<script>`, `style=`, imágenes remotas.
- Abre con `<div class="nucleo"><h3>Núcleo</h3><ul>` 8–10 viñetas 20/80 (lo que da el 80 % de los puntos).
- Un `<h3>` por cada contenido del sílabo del caso (en su orden), denso: tablas comparativas en vez de prosa, fármacos con columna «Mecanismo de acción», criterios y puntos de corte con cita.
- `<aside class="perla" data-x="PUCE|CACES|USMLE|MIR|ENARM">` 6–10 por bloque (las trampas típicas).
- 1 `<ol class="ord" data-t="título">` con `<li>` en orden correcto.
- 10–12 `<details class="rc"><summary>pregunta</summary><p>respuesta</p></details>`.
- Citas `[n]` y `<ol class="refs">` Vancouver al final (numeración propia del bloque). Tamaño objetivo ≤16 KB por bloque.
- Cero marcas: cifra no confirmada = se elimina. Se puede reutilizar lo ya verificado con `grep -rn` en `../repaso/bloques/`, `widgets/trastornos_neurocognitivos/ensenanza/`, `widgets/trastornos_animo/depresion_bipolar_suicidio/` (cero marcas). En widgets v10 y definiciones heredadas NO copiar datos marcados.

## Pasos
1. [orquestador] Plan, copia de página y ensamblador. ✔
2. [4× Sonnet] A=C1+C8 · B=C2+C3 · C=C4+C5 · D=C6+C7; cada uno informa las cifras que no confirmó en PubMed.
3. [Sonnet verificador] Revisa esas cifras (PubMed/web); corrige o elimina.
4. [orquestador] Construir, Playwright 390/1180 sin errores, publicar artefacto, declarar db, commit (sin capturas).

## Estado
- Hecho: 8 bloques (63 perlas, 95 tarjetas, 8 ordenar). Verificación en 2 pasadas: ~45 datos C1/C2/C3/C8 (5 corregidos: ECOG, Barthel, cita TUG, tiña capitis, tiazida) y C4–C7 (3 corregidos: conversivo «no voluntario», litemia 0,8–1,0, duración ≥6 meses); Zarit sin «22 ítems». Playwright 390/1180 sin errores.
- Artefacto: slug `1f76bfdf-e957-4d4d-8178-3426371c9e71` · https://claude.ai/artifact/4tM88tSHUQj6Fy42tW5wfn · db `progreso/estado`.
