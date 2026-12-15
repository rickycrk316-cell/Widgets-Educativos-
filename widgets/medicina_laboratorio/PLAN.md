# Medicina de Laboratorio (PUCE 09-Q0986, 10.º nivel) · PLAN

Objetivo: un widget hub v11 (`integral/`) para la **Evaluación integral (temas 1–12, 14–18/12/2026, 28 %)**, en español, regla 20/80, construido desde los **principios con que pregunta el docente** (Dr. F. J. Pérez Pazmiño) y el sílabo 2026-01. Se publica como artefacto. Sin opción múltiple (regla del repo).

## Fuentes de entrada
- Sílabo (adjunto del usuario): Unidad I temas 1–6, Unidad II temas 7–12; bibliografía básica Henry 24.ª ed. 2023 (McPherson y Pincus); complementaria Balcells 23.ª 2019, Pagana 2015, Murray 9.ª 2021, Ruiz Reyes 2010.
- Pruebas reales (Moodle, compartidas vía Gemini; texto en `/tmp/claude-0/s/010044849637/scratchpad/gemini/test1.txt` y `test2.txt`, no versionado, resumidas abajo). Las justificaciones son de Gemini, **no del docente**: toda cifra se verifica en fuente (protocolo de cero marcas).
  - Prueba A = Parcial 3 (temas 9–12 + 11): 12 preguntas visibles (faltan 10, 12, 13).
  - Prueba B = Parcial 2 (temas 5–8): 15 preguntas.
  - Parcial 1 (temas 1–4): sin prueba disponible → se aplican los mismos principios.

## Principios del docente (análisis del orquestador)
1. **La preanalítica manda** (preanalítica + regla térmica = 11 de 27 preguntas, 41 %, como principio dominante; además aparece de fondo en muchas otras): conservación (temperatura y tiempo), recipiente o anticoagulante, técnica de toma, error clásico que invalida.
2. **Regla térmica**: se enfría lo que tiene células que siguen metabolizando y se mide gas o química (gasometría; orina si no se procesa en 1–2 h). **Nunca** se refrigera lo que busca bacterias lábiles (hemocultivo, LCR para cultivo: meningococo, neumococo, *H. influenzae*). **Nunca** se congela sangre entera (hemólisis).
3. **Pares que se confunden**: medido vs calculado (gasómetro mide pH, pO₂, pCO₂), tamizaje vs confirmatorio (inmunocromatografía → GC/MS), frotis extendido (especie y % parasitemia) vs gota gruesa (sensibilidad, conteo absoluto).
4. **Lectura de POC por principio**: sándwich (hCG: cualquier línea T dentro del tiempo = positivo; leer fuera de la ventana no vale) vs competitivo (drogas: una sola línea C = positivo).
5. **Viñeta + número → interpretación**: GASA 1,5, glucosa LCR 20 con glucemia 90, nitritos con micción 1 h antes y antibiótico, orina 4 h a temperatura ambiente.
6. **Listas cerradas**: hongos filamentosos/levaduriformes/dimórficos; dermatofitos *Trichophyton*, *Microsporum*, *Epidermophyton*; hemoparásitos *Plasmodium* y *T. cruzi*.
7. **Cómo construye los distractores**: (a) término real del tema vecino puesto en el sitio equivocado (Kinyoun → coccidios, Ayre → exocérvix, gota gruesa → sangre); (b) pares mitad correcta («*Trichophyton* y *Aspergillus*»): hay que validar los dos elementos; (c) absolutos («descarta completamente», «necesariamente», «confirma»); (d) tiempos o maniobras extremas (6 h, 12 h, congelar, 37 °C, agitar, 1 mL).
8. **Contexto**: Ecuador (hospital básico del MSP, interna rotativa, petrolera, campaña de cribado) y autoridad **CLSI**.
9. **Formato**: Moodle, 4 opciones, 1 respuesta, 1 punto; enunciados que terminan en «son:», «debe…:», «La interpretación más adecuada es:».

## Las 27 preguntas (enunciado → clave → trampa)
A1 Gasometría sin análisis inmediato → hielo ≤30 min → 37 °C, congelar, 6 h. A2 PMN fecales negativos con sospecha inflamatoria → POC lactoferrina/calprotectina → Kinyoun (coccidios), flotación, sangre oculta. A3 Gasómetro mide → pH, pO₂, pCO₂ → HCO₃⁻, EB y SatO₂ calculados. A4 Hongos por crecimiento → filamentosos, levaduriformes, dimórficos → hifas/pseudohifas/micelio. A5 Esteatorrea → Sudan III → azúcares reductores y pH ácido = carbohidratos; D-xilosa = mucosa (sangre/orina). A6 Frotis extendido → especie + % parasitemia → «concentrar» = gota gruesa. A7 Hospital básico sin gasómetro → cadena de frío hasta el análisis → agitar, 37 °C, congelar. A8 Dermatofitos → *Microsporum* y *Epidermophyton* → Malassezia, Blastomyces, Aspergillus, Cryptococcus. A9 Antes de pasar al gasómetro → homogeneizar y desechar la primera gota → dejar aire, calentar, desechar 1 mL. A11 Hemocultivo → incubar de inmediato → refrigerar, congelar, 12 h. A14 Jeringa CLSI → 23G×1″, heparina de litio liofilizada, antipinchazos → heparina sódica líquida. A15 Quick Diff + Giemsa → *P. falciparum* y *T. cruzi* → Toxoplasma, Leishmania, Trichomonas.
B1 Confirmatorio de drogas → GC/MS → inmunocromatografía. B2 LCR refrigerado → pérdida de viabilidad bacteriana → falsa hipoglucorraquia. B3 Orina 4 h a temperatura ambiente: pH alcalino, bacterias, sin leucocitos → conservación inadecuada → absolutos. B4 hCG con línea T a los 15 min → negativo (fuera de tiempo). B5 Panel de drogas THC 1 línea, COC 2, AMP 2 (una tenue) → positivo solo cannabis. B6 GASA 1,5 → hipertensión portal. B7 LCR glucosa 20/glucemia 90, proteínas 155 → meningitis bacteriana. B8 Error preanalítico en citología → espéculo con gel (solo agua). B9 LCR hemorrágico en 3 tubos + xantocromía → HSA. B10 Proteinuria +++ → cilindros (origen renal). B11 Nitritos negativos → <4 h de retención + antibiótico. B12 Gram de secreción vaginal → hisopo en círculos en el centro de la placa. B13 hCG línea T tenue a los 5 min → positivo. B14 Bilirrubina rosada tenue en tira → cualquier color es positivo. B15 Endocérvix → cepillo con media vuelta (Ayre = exocérvix, 360°).

## Arquitectura del widget (modo nuevo `curso` del kit v11)
Carpeta `widgets/medicina_laboratorio/integral/`, `manifiesto.json`: `tipo: "v11"`, `modo: "curso"`, salida `../Medicina_laboratorio_integral_widget_v11.html`.

| Pestaña | Parte | Botón | Temas del sílabo | Rango de citas |
|---|---|---|---|---|
| pan | 02_pan | Panorama | mapa + pesos de la nota | reutiliza |
| vis | 05_vis | Patrones | principios del docente + matriz de conservación de muestras | 101–199 |
| e1 | 21_e1 | Calidad y preanalítica | 1, 2, 3 | 201–299 |
| e2 | 22_e2 | Sepsis y gasometría | 4, 11 | 301–399 |
| e3 | 23_e3 | Orina y POC | 5, 7 (+ drogas, hCG) | 401–499 |
| e4 | 24_e4 | Líquidos corporales | 8 | 501–599 |
| e5 | 25_e5 | Cervicovaginal y micosis | 6, 10 | 601–699 |
| e6 | 26_e6 | Hemoparásitos y diarrea | 9, 12 | 701–799 |
| sin | 80_sin | Errores | errores que no se pueden cometer + referencias | reutiliza |

### Contrato de cada pestaña de contenido (vis, e1–e6)
1. `div.hb.az>div.hb-t{Preguntas guía}+ol.pg>li`×3–5 (primera caja).
2. `div.nucleo>div.nucleo-t{Núcleo}+ul>li`×3–5 (≤35 palabras; el 20 %).
3. `span.badge.b-pu` con la fuente principal y el año.
4. 3–7 `h2` libres (un tema del sílabo o un bloque), cada uno con: detalle en `div.tw>table`, `div.card`, `figure.dg` o `div.duo`; caja **`div.hb.am>div.hb-t{Así lo pregunta el docente}+p`** (patrón de enunciado + familia de distractores + regla para elegir; sin opciones listadas); `aside.perla[data-ex]` junto al dato (`puce` si está en el sílabo; `caces` si es MSP; `usmle1` mecanismo; `usmle2 mir enarm` conducta).
5. Recuerdo activo: ≥1 `ol.steps.tg>li[data-paso≤10 palabras]>span.tg{etiqueta ≤2 palabras}+texto` por pestaña (procedimientos: orden de tubos, punción arterial, toma de hemocultivo, citología, Gram, gota gruesa…). En `curso` la etiqueta es libre y no revela el orden (p. ej. «Antes», «Toma», «Error», «Clave»).
6. `div.hb.vi>div.hb-t{Discrepancia: …}` cuando la clave del examen y la norma vigente difieran (p. ej. gasometría en jeringa plástica: hielo vs temperatura ambiente ≤30 min según CLSI).
7. Opcional: 1 `div.fey`, 0–1 `div.dc` (funciones en `sim/<tab>.js`, nombre `dc<Tab><letra>`, p. ej. `dcE1a`).
Ids DOM con prefijo de pestaña (`e3-…`). Citas `[n]` dentro del rango asignado; referencias en `refs/<tab>.tsv` (`n<TAB>texto Vancouver con DOI/PMID/URL verificados`). Cero `[VERIFICAR EN FUENTE]`: lo no confirmado se elimina.

### Fases (orquestador → ejecutores)
1. **Kit** (Sonnet): `modo: "curso"` en `kit/v11/validar.py` (salta el contrato de enfermedad: 7 h2, Epidemiología, profundidad, 9 filas de vis, amenaza; mantiene ensamblaje, pestañas, PG, núcleo, perlas, citas, prohibidos, data-paso; etiquetas tg libres ≤2 palabras); documentar en `docs/DECISIONES_v11.md` §9–10, `CLAUDE.md` y la skill.
2. **Contenido** (6 Sonnet en paralelo + 1 para nav/vis): cada uno escribe su parte, `refs/<tab>.tsv` y `sim/<tab>.js`; verifica cifras (PubMed, Consensus, CLSI, OMS, MSP).
3. **Panorama y errores** (Sonnet): `02_pan` (N+1 etapas de 70–110 palabras) y `80_sin` con los errores de todo el curso.
4. **Ensamblaje** (Haiku): fusionar refs (deduplicar por DOI/PMID) → renumerar a 1…N → `ol.vanc` en `80_sin`; `90_sim` con todas las funciones; manifiesto; fila en `README.md`; `construir.py`, `renumerar.py`, `probar.js`.
5. **Revisión y publicación** (orquestador): leer el resultado, corregir, publicar el artefacto, commit y push en `claude/adoring-galileo-p987xb`.

## Estado
- [x] Fase 0: sílabo leído, pruebas extraídas, principios y plan.
- [x] Fase 1 kit · [x] Fase 2 contenido · [x] Fase 3 pan/sin · [x] Fase 4 ensamblaje · [x] Fase 5 publicación (artefacto https://claude.ai/artifact/2mNanhWjS1tyKNyrUfALzs)
- [x] Fase 6 simulacro de 50 preguntas (artefacto https://claude.ai/artifact/TKPPgkMT7qFqAFBa7aSAc3; fuente en `simulacro/`): shell del «Simulacro IDIS 9» + `preguntas.json` (25 por unidad, hechos solo del widget, estilo del docente), artefacto aparte; el kit no admite opción múltiple dentro del widget.
