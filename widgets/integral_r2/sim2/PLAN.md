# Simulador 2 · Integral 2.ª rotación

Objetivo: segundo examen de 50 viñetas (4 opciones, feedback al final, historial en db `intentos`) para medir el progreso tras el repaso y el cramming. Página = copia de `../plantilla.html` (título «Simulador 2», claves locales `ir2s2_*`, semilla de orden 2027) con `construir_sim.py`. Esquema JSON y subtemas: `../PLAN.md` (mismos `t`).

## Reglas propias del simulador 2
1. **Cero repeticiones** del simulador 1 (`../preguntas/cN.json`): otra viñeta, otro ángulo. Los conceptos que el estudiante falló en el intento 1 (C1-06, C1-07, C1-09, C1-10, C3-02, C3-05, C4-04, C4-07, C6-05, C7-02) vuelven como **variante** (otra presentación del mismo principio), una por fallo.
2. **Prioridad a los subtemas que el simulador 1 no preguntó**: C2 demografia, teorias-envejecimiento · C3 desnutricion, iatrogenia · C4 alcohol-intoxicacion, cannabis, neurobiologia · C6 parkinson · C8 semiologia, atopica, seborreica, topicos.
3. Nivel algo más alto: segundo paso, combinación de dos datos, interpretación de laboratorio o escala, contraindicación.
4. Datos solo de los bloques ya verificados: `../cramming/bloques/cN_*.html` y `../repaso/bloques/*.html` (cita en `f` la fuente que ahí figura). Lo que no esté ahí, solo si es indiscutible de libro; si dudas, no lo preguntes.
5. Ids `C1-01`…; clave `a` repartida 0–3 de forma pareja; sin «todas/ninguna».

## Reparto (50)
C1 10 · C2 5 · C3 6 · C4 7 · C5 6 · C6 6 · C7 6 · C8 4.
Ejecutores Sonnet: A=C1 · B=C2+C3 · C=C4+C5 · D=C6+C7+C8. Luego Haiku a ciegas; el orquestador revisa discrepancias, construye, prueba y publica.

## Estado
- Hecho: 50 preguntas (0 repetidas del simulador 1; 10 variantes de los fallos del intento 1). Haiku a ciegas: 49/50; C4-07 corregida (criterio social sumaba 6). Playwright: perfectas = 50/50, 0 errores.
- Artefacto: slug `f3dee20d-44a5-4633-a493-e4a3db808529` · https://claude.ai/artifact/X7d83LwJXAnwQJV9bX3qJY · db `intentos`.
