# PLAN · Anestesia y trauma (ATLS 11) · widget v11 en modo «temario»

Encargo de Ricardo (2026-12-15): un widget solo con los temas de **anestesiología** (guía del ECOE teórico, 21 preguntas de opción múltiple) y de **urgencias** (TCE, reanimación con líquidos, trauma abdominal, trauma torácico), en español, con la regla 20/80 y **ATLS 11.ª ed. (2025)** como fuente rectora de trauma. Autorizó modificar la skill y el kit v11 para exponer mejor el contenido, y publicar el artefacto al final.
Alcance y sílabo: `fuentes/syllabus_destrezas2_anestesia_urgencias.md` (Destrezas Clínico-Quirúrgicas 2, unidades 20–30 + guía ECOE). Todo lo de ese archivo es contenido de sílabo → perla `puce`.

## 1 · Por qué un modo nuevo («temario»)

No es una enfermedad (mono) ni 3–5 entidades con una presentación común (multi): son **10 temas de procedimiento y escenario** que el examen pregunta por separado. Partirlo en 5 widgets dispersaría el 20 % que los une (Poiseuille, perfusión = presión − resistencia, CO₂ como monitor de ventilación y de circulación, Monro-Kellie, sangre antes que cristaloide). Por eso: **un widget, modo `temario`**: Panorama con las ideas madre → una pestaña por tema (PG → núcleo → detalle → perlas al lado) → Errores + referencias.

## 2 · Contrato del modo `temario` (lo implementa el agente del kit; lo cumplen los agentes de contenido)

- Manifiesto: `"tipo":"v11"`, `"modo":"temario"`, `"tabs":["pan",…claves…,"sin"]`, `"grupos":{"Anestesia":["neu","acc","via","far","cap"],"Trauma · ATLS 11":["xab","cho","tor","abd","tce"]}`, `"pg":{clave:n}`, `"fey":{clave:n}`, `"dc":[claves con simulador]`, `"nucleo":{clave:[≤5 frases literales]}`, `"nodos"`/`"signos"`: objeto por clave (0 si no hay), `"dg"` opcional, `"tema"`.
- Barra: `pan`, 3–12 claves `[a-z]{2,4}` (≠ pan, sin, vis, def…), `sin` al final. Cada `button.tb` puede llevar `data-grupo="…"`; el script pinta el rótulo del grupo en el menú lateral (iPad/Mac) y un separador en la barra inferior.
- Pestaña de contenido: PG (3–5, primera caja) → `div.nucleo` (3–5 `li`, ≤35 palabras) → `span.badge.b-pu` con la fuente rectora → detalle en **≥2 `h2` libres** ordenados por relevancia → `aside.perla` junto al tema (≥2 por pestaña) → Feynman 1–2 (fuera de acordeón) → simulador opcional.
- Ids: nodos `<clave>-m-n`, signos `<clave>-s-n`, numerados desde 1 en cada pestaña; enlaces recíprocos dentro de la pestaña. `ol.tl` permitido en cualquier pestaña de contenido (sirve también para secuencias anatómicas o fases: nodos `data-clin="0"` no exigen signo). `.signo` y `.qv` opcionales en cualquier pestaña.
- `ol.steps.tg` en cualquier pestaña de contenido; etiquetas = DX ∪ TX ∪ **PROC** (`Prepara · Posiciona · Localiza · Ejecuta · Verifica · Fija · Vigila`); cada `li` con `data-paso` ≤10 palabras; ≥3 `li`; sin dosis en la lista; sin la regla «exactamente un 1.º / De elección».
- Tablas de fármacos con columna «Mecanismo de acción» (regla general v11); posología solo en su tabla; fuera, `span.rem{↪ Posología en «<h2 de la tabla>»}`.
- `sin`: `div.hb.ro` «Errores que no se pueden cometer» + `.acc.refs` con la única `ol.vanc`. `pan`: `hb az` «El temario en una frase» → etapas `div.etapa[data-go]` (una por pestaña, 70–110 palabras) → cierre literal. Sin núcleo, perlas ni simuladores en `pan` y `sin`.
- Palabras: aviso >3 000 por pestaña.

## 3 · Pestañas, partes y reparto

| Parte | Clave · botón | Grupo | Agente |
|---|---|---|---|
| `01_nav` | barra | — | orquestador |
| `02_pan` | `pan` · Panorama | — | orquestador (al final) |
| `10_neu` | `neu` · Neuroaxial | Anestesia | A (sonnet) |
| `11_acc` | `acc` · Accesos | Anestesia | A |
| `12_via` | `via` · Vía aérea | Anestesia | B (sonnet) |
| `13_far` | `far` · Fármacos | Anestesia | B |
| `14_cap` | `cap` · Capnografía | Anestesia | C (sonnet) |
| `20_xab` | `xab` · xABCDE | Trauma | C |
| `21_cho` | `cho` · Choque | Trauma | D (sonnet) |
| `22_tor` | `tor` · Tórax | Trauma | D |
| `23_abd` | `abd` · Abdomen | Trauma | E (sonnet) |
| `24_tce` | `tce` · TCE | Trauma | E |
| `80_sin` | `sin` · Errores | — | orquestador |
| `90_sim` | script de simuladores | — | orquestador une los `sim/<clave>.js` |
| kit + skill + docs | modo `temario` | — | K (sonnet) |
| verificación | pendientes y referencias | — | H (haiku) |

Widget: `widgets/anestesia_trauma/anestesia_urgencias/` → `../Anestesia_trauma_ATLS11_widget_v11.html`.
Trabajo intermedio (no se versiona): `SCR=/tmp/claude-0/s/841958001102/scratchpad/at/` con `refs/<agente>.md`, `pend/<agente>.md`, `sim/<clave>.js`.

## 4 · Referencias maestras (números fijos; `kit/renumerar.py` las reordena al final)

1. American College of Surgeons. Advanced Trauma Life Support (ATLS): student course manual. 11th ed. Chicago: American College of Surgeons; 2025.
2. American College of Surgeons. ATLS 11 overview and compendium of changes. Chicago: American College of Surgeons; 2025. Disponible en: https://machaonas.org/app/uploads/2026/10/ATLS-11-Compendium-of-Changes.pdf
3. Apfelbaum JL, Hagberg CA, Connis RT, et al. 2022 American Society of Anesthesiologists practice guidelines for management of the difficult airway. Anesthesiology. 2022;136(1):31-81. doi:10.1097/ALN.0000000000004002. PMID: 34762729.
4. Gropper MA, editor. Miller's anesthesia. 10th ed. Philadelphia: Elsevier; 2024.
5. Butterworth JF, Mackey DC, Wasnick JD. Morgan & Mikhail's clinical anesthesiology. 7th ed. New York: McGraw Hill; 2022.
6. Barash PG, Cullen BF, Stoelting RK, et al. Clinical anesthesia. 9th ed. Philadelphia: Wolters Kluwer; 2023.
7. Practice guidelines for central venous access 2020: an updated report by the American Society of Anesthesiologists Task Force on Central Venous Access. Anesthesiology. 2020;132(1):8-43. doi:10.1097/ALN.0000000000002864. PMID: 31821240.
8. Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301-8. doi:10.1056/NEJM200005043421801. PMID: 10793162.
9. Young CC, Harris EM, Vacchiano C, et al. Lung-protective ventilation for the surgical patient: international expert panel-based consensus recommendations. Br J Anaesth. 2019;123(6):898-913. PMID: 31587835. (H confirma autores, páginas y DOI)
10. Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6-15. doi:10.1227/NEU.0000000000001432. PMID: 27654000.
11. CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23-32. doi:10.1016/S0140-6736(10)60835-5. PMID: 20554319.
12. CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713-23. doi:10.1016/S0140-6736(19)32233-0. PMID: 31623894.
13. Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80. doi:10.1186/s13054-023-04327-7. PMID: 36859355.
14. Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471-82. doi:10.1001/jama.2015.12. PMID: 25647203.
15. Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-6. doi:10.1016/s0140-6736(00)04561-x. PMID: 11356436.
16. Guía ASRA de anestesia regional en el paciente con antitrombóticos, 5.ª ed. (Reg Anesth Pain Med, 2025; PMID candidato 39880411). (H confirma la cita completa; A la usa solo para contraindicaciones por anticoagulación)
17. Tintinalli JE, Ma OJ, Yealy DM, et al., editores. Tintinalli's emergency medicine: a comprehensive study guide. 9th ed. New York: McGraw Hill; 2020. (H confirma año; el sílabo cita la edición en español 2025)
18. Pontificia Universidad Católica del Ecuador. Sílabo de Destrezas Clínico-Quirúrgicas 2 (09-Q0985) y guía de estudio del ECOE teórico de Anestesiología. Quito: PUCE; 2026.

Referencias nuevas: cada agente usa **su tramo** (A 100–119, B 120–139, C 140–159, D 160–179, E 180–199), las verifica con PubMed (`search_articles`, `get_article_metadata`) o DailyMed (fichas técnicas: propofol, rocuronio, succinilcolina, neostigmina, sugammadex, ácido tranexámico, manitol, levetiracetam, lidocaína…) y las escribe en Vancouver en `$SCR/refs/<agente>.md` (`n. texto` con DOI/PMID/Setid/URL solo si la herramienta lo devolvió).

## 5 · Contenido obligatorio por pestaña (cada viñeta de la guía ECOE tiene su respuesta explícita)

- **neu**: columna y canal; capas del abordaje medial en orden (piel → subcutáneo → supraespinoso → interespinoso → amarillo → epidural → duramadre → aracnoides → subaracnoideo) como `ol.tl` ordenable, y qué cambia en el paramedial; meninges y espacios (epidural, subdural virtual, subaracnoideo con LCR); cono medular del adulto y del recién nacido, saco dural; línea de Tuffier; espacios para subaracnoidea y por qué debajo del cono; espinal vs epidural; fisiología del bloqueo simpático (hipotensión, bradicardia, bloqueo alto/total); complicaciones (cefalea pospunción y parche hemático, hematoma, absceso, LAST); indicaciones; contraindicaciones absolutas y relativas (anticoagulación según [16]); consentimiento informado y **rechazo = contraindicación absoluta** (capacidad, alternativas, documentar). Simulador: candidato a neuroaxial (chips) → apto / contraindicación absoluta / relativa + conducta.
- **acc**: sitio periférico (distal → proximal, miembro superior, evitar flexuras, miembro lesionado, fístula, linfadenectomía); calibre y flujo por Poiseuille (corto y ancho > largo y fino; por qué un CVC estándar no es la vía de reanimación); indicaciones del CVC; ecografía arteria vs vena y prueba de compresión; abordajes yugular interna, subclavia, femoral (ventajas y riesgos; ecoguiado según [7]); confirmar posición venosa antes de dilatar; complicaciones mecánicas; embolia aérea: prevención en inserción y retirada (Trendelenburg, oclusión, maniobra respiratoria, apósito oclusivo) y tratamiento. `ol.steps.tg` PROC de la técnica de Seldinger. Simulador: escenario → acceso y calibre.
- **via**: evaluación (predictores de ventilación con mascarilla, laringoscopia, supraglótico y vía quirúrgica difíciles; en trauma toda vía es potencialmente difícil [2]); algoritmo ASA 2022 [3] (despierto vs tras inducción, límite de intentos, supraglótico, CICO → vía invasiva); intubación despierto: indicaciones, principios (ventilación espontánea, tópica, sedación mínima, antisialagogo, fibrobroncoscopio o videolaringoscopio), contraindicaciones; secuencia rápida (preoxigenación, oxigenación apneica, tracción mandibular en trauma [2], videolaringoscopio, ≥7 ventilaciones con CO₂ [2], vasopresor en bolo e inicio de volumen antes en el hipotenso [2]); dispositivos. Simulador: predictores → plan despierto / dormido / vía invasiva.
- **far**: componentes de la anestesia general; propofol (GABA-A, efectos CV: ↓RVS, ↓contractilidad, reflejo barorreceptor atenuado → hipotensión sin taquicardia compensadora; dosis por ficha técnica); comparación breve con ketamina y etomidato; unión neuromuscular; succinilcolina vs no despolarizantes (mecanismo, fases, contraindicaciones por hiperpotasemia, hipertermia maligna); monitorización TOF; reversión: neostigmina (+glicopirrolato/atropina, techo, requiere recuperación parcial) vs sugammadex (encapsula rocuronio/vecuronio; dosis según profundidad por ficha técnica); respuesta hemodinámica al estímulo quirúrgico = plano superficial o analgesia insuficiente → profundizar/opioide. Tabla de fármacos con «Mecanismo de acción». Simulador: reversión (fármaco, TOF/PTC, peso) → fármaco y dosis con `Math.min` y tope.
- **cap**: ETCO₂ normal y gradiente con PaCO₂ (espacio muerto); fases del capnograma como `ol.tl` ordenable; patrones (aleta de tiburón, reinhalación, hendidura de curare, oscilaciones cardiogénicas, caída a cero, caída brusca no a cero, ascenso y descenso graduales) con su mecanismo; **desaparición súbita**: `ol.steps.tg` (ventilar manual con O₂ 100 %, revisar circuito y línea de muestreo, posición del tubo, pulso → RCP); ETCO₂ en RCP y en choque [2]; ventilación en obesidad (VT por peso predicho, 6–8 mL/kg PBW [9], PEEP, reclutamiento, presión meseta/conducción, posición rampa/antitrendelenburg); fórmula de peso predicho [8]. Simulador: talla + sexo → PBW y VT 6–8 mL/kg.
- **xab**: preparación y triaje; xABCDE con reanimación simultánea [2]; x: presión directa, empaquetamiento, torniquete y su conversión; A con restricción de movimiento cervical, tracción mandibular, indicaciones de vía aérea definitiva; B, C, D, E (remitir a tor, cho, tce); complementos (ECG, sondas y sus contraindicaciones, gasometría/lactato, Rx tórax y pelvis, eFAST); revisión secundaria (AMPLE, cabeza a pies); reevaluación; traslado S-xABCDE-BAR [2]. `hb vi`: el sílabo cita ATLS 10.ª ed. 2018 → vigente 11.ª 2025, ABCDE → **xABCDE**. Simulador: hallazgos → qué letra tratar primero y cómo.
- **cho**: definición; tipos (hemorrágico vs obstructivo, cardiogénico, distributivo/neurogénico) [2]; signos por mecanismo (taquicardia, presión de pulso, piel, conciencia, diuresis; hipotensión tardía); ATLS 11 reemplazó las clases I–IV por un espectro leve → mayor con respuesta a la reanimación [2]; índice de choque y ETCO₂ [2]; «el piso y cuatro más» [2]; acceso (Poiseuille, IO); cristaloide limitado y **sangre como fluido de elección** [2]; respuesta (rápida, transitoria, mínima) → quirófano; hipotensión permisiva y metas [13]; transfusión masiva 1:1:1 [14]; ATX [11]; calcio; tríada letal; reversión de anticoagulantes; signos de mejor perfusión y lactato [2]. Tabla de fármacos (ATX, calcio). Simulador: hallazgos → gravedad, fluido y conducta.
- **tor**: lesiones que amenazan la vida inmediata en la B y la C (obstrucción, neumotórax a tensión, abierto, hemotórax masivo, taponamiento, tórax inestable) con mecanismo, signos y conducta; descompresión con aguja (sitio axilar [2]), toracostomía con dedo y con tubo; umbrales de toracotomía por hemotórax; lesiones de la revisión secundaria [2]. `ol.steps.tg` PROC de la toracostomía. Simulador: hallazgos → diagnóstico y conducta.
- **abd**: cerrado vs penetrante (órganos y mecanismos); FAST/eFAST (ventanas), LPD, TC, Rx de pelvis; indicaciones de laparotomía; manejo no operatorio del paciente estable; fractura de pelvis (mecanismos, cincha centrada en trocánteres mayores [2], factores clínicos); `ol.steps.tg` PROC de la cincha pélvica. Simulador: estabilidad + FAST + mecanismo → conducta.
- **tce**: Monro-Kellie, PPC = PAM − PIC, autorregulación; lesión primaria vs secundaria; hipoxia + hipotensión duplican la mortalidad [2]; GCS y clasificación; lesiones (epidural, subdural, contusión, HSA, LAD) con imagen; indicaciones de TC [15]; metas: PAS ≥100 en adulto [2] y [10]; neuroagravamiento crítico y su escalonamiento [2] como `ol.steps.tg`; hiperventilación transitoria PaCO₂ 30–35 [2]; hiperosmolares; profilaxis anticonvulsiva si GCS ≤8 o penetrante [2]; ATX ≤3 h en leve-moderado [12]; anticoagulados; ecografía del diámetro de la vaina del nervio óptico (indicaciones del checklist; umbral solo con fuente). Simulador: GCS (E, V, M) + pupilas → gravedad y conducta.

## 6 · Reglas para los ejecutores

1. Leer antes: este PLAN, `docs/DECISIONES_v11.md`, `.claude/skills/widget-ensenanza/SKILL.md` §7 y §11 (componentes y contrato de marcado). **No** leer `kit/` (salvo K) ni widgets v10.
2. Español de Ecuador, nivel de examen; profundidad máxima en lo que pregunta la guía ECOE. No se recorta: núcleo arriba, detalle completo debajo.
3. Cero `[VERIFICAR EN FUENTE]`: todo dato con cifra lleva `[n]`. Lo que no se confirme en las fuentes leídas (compendio ATLS 11, PubMed, DailyMed, guías) **no se escribe**; se anota en `$SCR/pend/<agente>.md` (dato · pestaña · fuente probable) para que H lo intente.
4. Perlas `data-ex`: criterio fijo de §3 de las decisiones; todo lo de la guía ECOE o el sílabo lleva además `puce`.
5. Simuladores: `div.dc[data-fn="dc<Clave><n>"]` en la parte; su función `function dc<Clave><n>(dc){…}` en `$SCR/sim/<clave>.js` (helpers del kit: `sel num out rd`). Sin probabilidades, VPP ni Bayes. Fármaco simulado = fila de la tabla de su pestaña.
6. Sin estilos en línea, `<style>`, `<a>`, `<img>`, `position:fixed`, `...` ASCII. Todo `button` con `type="button"`.
7. Al terminar, cada ejecutor informa en ≤10 líneas: partes escritas, palabras por pestaña, referencias nuevas, pendientes.

## 7 · Secuencia del orquestador

1. Lanzar K y A–E en paralelo (K no bloquea la escritura). 2. Revisar entregas; escribir `01_nav`, `80_sin`, `90_sim` (unir `sim/*.js`), `02_pan` y `manifiesto.json`. 3. H verifica referencias nuevas y pendientes. 4. `construir.py` → corregir → `renumerar.py` → `probar.js` (390, 820, 1180, 1440 px). 5. Fila en `README.md`, commit, push a `claude/wonderful-lamport-a396ep`. 6. Publicar artefacto (HTML final).

## 8 · Estado

- [x] Sílabo extraído · fuentes de ATLS 11 (compendio) leídas · referencias maestras verificadas en PubMed
- [x] K: modo temario en kit/skill/docs (commit) · [x] A · [x] B · [x] C · [x] D · [x] E · [ ] H (en curso) · [x] 02_pan y manifiesto (orquestador) · [ ] I: integrador sonnet (80_sin, 90_sim, construir, renumerar, probar, aplicar H)
- [x] H · [x] I · [x] ensamblado y validado (OK, 0 errores, 8 avisos) · [x] pruebas de navegador (OK) · [x] commit y push · [x] artefacto publicado (claude.ai/artifact/UXLfmeLjwAd4N83wipQt5u, slug dee32d93-4939-42fd-b588-f33d048f20f0)

## 9 · Simulacro (pedido 2026-12-15: «prueba simuladora… qué me falta estudiar antes del integral»)

Formato = artefacto «Simulacro Medicina de Laboratorio» (slug d51ecac3…): `index.html` reutilizado (reloj global 60 s/pregunta, corrección al final, explicación por opción, resultados por `caso`, `tipo`, `nivel`) + `preguntas.json`. Trabajo en `$SCR/simx/` (`$SCR`=/tmp/claude-0/s/841958001102/scratchpad).
Esquema por pregunta: `id, caso, subtema, tipo (vineta|directa|excepto), nivel (recordar|comprender|aplicar|analizar), enunciado, opciones[4], correcta 0–3, explicacion, distractores[4] ("Correcta" o "Incorrecta: motivo"), perla, fuentes[], visto:true`.
- S1 (sonnet): 28 de anestesia, `caso` = Neuroeje·Accesos·Vía aérea·Fármacos y AG·Consulta y cirugía segura (≈6/6/6/6/4), cubre cada viñeta de la guía ECOE (fuentes/syllabus…md §Guía) → `simx/q_an.json`, ids A01…
- S2 (sonnet): 22 de trauma, `caso` = Evaluación primaria (xABCDE)·Choque y líquidos·Tórax·Abdomen·TCE (≈4/5/5/4/4) → `simx/q_tr.json`, ids T01…
- Reglas: solo datos presentes en las partes del widget (ya verificados); ≥55 % viñetas, 2–3 EXCEPTO, posición de la correcta balanceada, distractores plausibles, sin «todas/ninguna».
- H2 (haiku): recorre ambas listas contra el widget, informa claves dudosas → orquestador corrige.
- Orquestador: une, ajusta textos de `index.html`, publica con `publish_files`, registra slug aquí.
- [x] S1 · [x] S2 (sin sesgo de longitud) · [x] H2 (4 arreglos menores; `cap` = Capnografía, no consulta) · [x] publicado (claude.ai/artifact/FRGTpCg11kWPkna5qMkrCU, slug 74c35219-bc59-4035-8785-283c78914cf5; copia de las preguntas en `simulacro_preguntas.json`)

## 10 · Simulacro 2 (pedido: «basado en los objetivos del sílabo y en mi anterior intento»)

Intento 1 (2026-12-15): 39/50 (78 %). Viñetas «analizar» 13/21. Fallos: A17 CICO→cricotirotomía · A18 SRI en hipotenso · A21 sugammadex 4 mg/kg en bloqueo profundo · A22 respuesta simpática = plano superficial · A24 capnograma en aleta de tiburón = obstrucción espiratoria · A28 TOF ≥0.9 (no levantar la cabeza) · T02 vía aérea en trauma · T06 ATLS 11 sangre antes que cristaloide · T08 TCE: PAS ≥100, sin hipotensión permisiva · T11 hemotórax masivo → tubo + sangre + cirujano · T17 bazo estable con sangrado activo → embolización. Lentas: A22, T11, A16.
Diseño (50 nuevas, sin repetir enunciados de `simulacro_preguntas.json`, ≥30 viñetas de nivel analizar/aplicar):
- S3 (sonnet), anestesia, 30 preguntas (ids B01–B30) → `simx2/q_an.json`:
  - Refuerzo, 16: Vía aérea 6 (CICO, SRI en hipotenso o estómago lleno, vía aérea en trauma con collarín) · Fármacos y AG 6 (reversión, profundidad, extubación, SRI y fármacos) · Capnografía 4 (patrones, desaparición súbita, ETCO₂ en RCP o ventilación).
  - Sílabo no evaluado, 8 → caso «Consulta preanestésica y cirugía segura» (ASA PS, ayuno ASA, premedicación, consentimiento, lista OMS). Fuera del widget: cada dato se verifica en PubMed o asahq.org (ASA PS 2020; ayuno ASA 2017 y actualización 2023; Haynes NEJM 2009). Lo no confirmado no se pregunta.
  - Mantenimiento, 6: Neuroeje 3 (incluye punción lumbar y cefalea pospunción) · Accesos vasculares 3.
- S4 (sonnet), trauma, 20 preguntas (ids U01–U20) → `simx2/q_tr.json`:
  - Refuerzo, 14: Choque y líquidos 6 (tipos de choque por mecanismo y signos, sangre en ATLS 11, PAS objetivo con TCE, transfusión masiva, ácido tranexámico) · Tórax 5 (lesiones letales: neumotórax a tensión o abierto, hemotórax masivo, taponamiento, tórax inestable) · Abdomen 3 (manejo no operatorio, FAST, inestable).
  - Mantenimiento, 6: xABCDE 3 (incluye vía aérea en trauma y gravedad) · TCE 3.
- Reglas comunes:
  - Correcta repartida por igual entre 0–3.
  - La correcta no puede ser la opción más larga en más del 25 % de las preguntas, ni la más corta en más del 25 %.
  - Las 4 opciones miden entre el 70 % y el 130 % del promedio de su pregunta.
  - Sin «todas» ni «ninguna».
- H3 (haiku ×2): verifica las claves contra el widget y las fuentes. El orquestador corrige, une, publica un artefacto nuevo («Simulacro 2») y registra aquí.
- [x] S3 · [x] S4 · [x] H3 (12 arreglos; corregida la CCHR del widget: inclusión y edad ≥65) · [x] publicado (claude.ai/artifact/KhEKDS7yJTGFMUjf1NzU9e, slug 976273a5-d1a7-4be6-9480-c4dc0edb0379; copia en `simulacro2_preguntas.json`)
