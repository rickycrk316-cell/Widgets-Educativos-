# Integral 2.ª rotación · Simulador diagnóstico de 50 preguntas

Objetivo: simulador tipo examen integral (Quirúrgica 2, 2.ª rotación, `fuentes/syllabus_quirurgica2_segunda_rotacion.md`) que diagnostique debilidades por caso y subtema, guarde cada intento en la base de datos del artefacto (evolución + análisis por Claude) y sirva de base para el widget dirigido posterior.
Excepción documentada a «sin opción múltiple»: esto NO es un widget v11 del kit; es un artefacto de examen aparte (no lo procesa `construir.py`).

## Decisiones del usuario
- Viñeta clínica + 4 opciones (A–D), una correcta.
- Modo examen: feedback solo al final (nota, explicación por pregunta, reporte por caso/subtema).
- Artefacto publicado con memoria (capability `db`): historial de intentos y respuestas.
- Pesos: estimados (más psiquiatría y azoados).

## Reparto (50)
| Caso | Tema | n | Archivo |
|---|---|---|---|
| C1 | Azoados agudos y crónicos | 10 | preguntas/c1.json |
| C2 | Envejecimiento | 4 | preguntas/c2.json |
| C3 | Síndromes geriátricos | 6 | preguntas/c3.json |
| C4 | Toxicodependencias | 7 | preguntas/c4.json |
| C5 | Ansiedad, pánico, estrés, fobias, somatomorfos | 6 | preguntas/c5.json |
| C6 | Delirium y demencias | 7 | preguntas/c6.json |
| C7 | Ánimo y riesgo suicida | 6 | preguntas/c7.json |
| C8 | Lesiones dérmicas descamativas | 4 | preguntas/c8.json |

## Subtemas (etiqueta `t`, usar EXACTAMENTE estas)
- C1: prerrenal-vs-renal · NTA · NIA · posrenal · ERC-diabetes · ERC-HTA · glomerulonefritis · KDIGO · farmacos-renales
- C2: ley-adulto-mayor · demografia · teorias-envejecimiento · fisiologia-envejecimiento · escalas · maltrato
- C3: VGI · fragilidad · caidas · incontinencia · UPP · polifarmacia · desnutricion · iatrogenia
- C4: alcohol-intoxicacion · abstinencia-alcohol · wernicke · opioides · estimulantes · benzodiacepinas · cannabis · tamizaje · neurobiologia · tratamiento-adiccion
- C5: TAG · panico · fobias · estres-TEPT · somatomorfos · farmaco-ansiedad
- C6: delirium-dx · delirium-manejo · alzheimer · vascular · lewy · parkinson · frontotemporal · farmaco-demencia
- C7: depresion-dx · bipolar · distimia · antidepresivos · litio-estabilizadores · riesgo-suicida
- C8: semiologia · atopica · seborreica · contacto · psoriasis · tinas · pitiriasis · topicos

## Esquema JSON (array por archivo)
{"id":"C1-01","c":1,"t":"NTA","v":"viñeta 2–4 frases con datos (edad, sexo, signos, labs con unidades)","q":"pregunta","o":["A","B","C","D"],"a":0,"e":"por qué la correcta y por qué cada distractor no (3–5 frases)","f":"fuente corta (KDIGO 2012; DSM-5-TR; GPC MSP …; Harrison 21e)","x":"PUCE|CACES|USMLE|MIR|ENARM"}

## Reglas de contenido (ejecutores)
1. Estilo CACES/ENARM: viñeta realista (Ecuador cuando aplique), una sola respuesta defendible, distractores plausibles del mismo dominio. Nada de «todas/ninguna de las anteriores».
2. Pregunta lo de alto rendimiento: dx diferencial, siguiente paso, primera línea de tratamiento, interpretación de labs/escalas, criterios.
3. Cero marcas: solo cifras y criterios que estés seguro con la fuente citada en `f`; lo dudoso se reescribe o se elimina. Para datos ya verificados en el repo, `grep -rn` sobre `widgets/<tema>/*/` (no leer HTML finales ni `kit/`).
4. Distribuir la clave: en cada archivo, `a` repartido entre 0–3 lo más parejo posible.
5. Cubrir el mayor número de subtemas distintos de su caso; no repetir subtema si quedan sin usar.
6. JSON válido, español neutro, sin HTML salvo <b>.

## Pasos
1. [orquestador] Este plan. ✔
2. [4× Sonnet, paralelo] Escribir preguntas: A=C1 · B=C2+C3 · C=C4+C5 · D=C6+C7+C8.
3. [Haiku] Resolución a ciegas (sin clave) → lista de discrepancias = preguntas ambiguas.
4. [orquestador] Corregir discrepancias; validar JSON, conteos, clave balanceada.
5. [Sonnet] Página `index.html` (plantilla + `construir_sim.py` que incrusta las preguntas): orden mezclado fijo, cronómetro 75 min, marcar para revisar, entregar → nota, por caso y subtema, revisión con explicación, historial (db `intentos`, un doc por intento: {ts, nota, dur, r:{id:índice elegido}}), gráfico de evolución, «repetir solo falladas», botón Copiar resumen.
6. [orquestador] Probar con Playwright, publicar (`publish_files`), declarar `db`, verificar con `db_list`.
7. Siguiente fase: leer intentos → widget dirigido a los subtemas fallados.

## Estado
- Pasos 1–6 hechos. Haiku a ciegas: 50/50 coincidencias, 4 dudas revisadas (ajustada C3-04). Prueba Playwright: respuestas perfectas = 50/50, 0 errores.
- Artefacto: slug `2606eada-c8ff-48b0-8bb9-f864509e88d4` · https://claude.ai/artifact/5hMTy2LQFupgnN7z4Q2tNo · db colección `intentos` (leer con db_list).
- Subtemas sin pregunta (cubrir en el widget dirigido): C2 demografia, teorias-envejecimiento · C3 desnutricion, iatrogenia · C4 alcohol-intoxicacion, cannabis, neurobiologia · C6 parkinson · C8 semiologia, atopica, seborreica, topicos.
- Siguiente: paso 7 tras el intento del usuario.
