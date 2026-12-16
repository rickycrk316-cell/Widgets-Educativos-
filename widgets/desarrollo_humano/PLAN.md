# Desarrollo Humano 5: plan del orquestador

Sílabo: `fuentes/syllabus_desarrollo_humano5.md` (PUCE 2026-02, 10.º nivel). Objetivo: preparar el **examen final (semana 18, 14–18 dic. 2026)**, en español. Alcance: los dos componentes. Prioridad de entrega: A → B → C (el componente 2 tiene casos y evaluaciones escritas calificadas).

## Decisiones (2026-12-14)

- Los tres son widgets **v11 mono** (`tipo: "v11"`), cada uno en su carpeta. El sílabo no está organizado por enfermedades, así que se aplica la **adaptación por área** de la skill: «signos» = hallazgos, escalas o reacciones con su mecanismo; «cadena» = proceso fisiológico, psicológico o doctrinal causa-efecto. Las claves de pestaña son las fijas del kit (`def fis cli dx tx seg` + 1 adicional); los botones y los `h2` llevan nombres propios del tema.
- **Componente 1 (medicinas integrativas):** se enseña **la doctrina tal como la define el sílabo** («según la MTC…», «la homeopatía postula…»), atribuida a sus fuentes (Focks, Smit/TEE, Sanz 1999, Dalmau-Santamaria 2018…), porque el examen la evalúa así. La unidad 1 incluye «ciencia y pseudociencia»: ahí y en un `hb am` «Alcance» de cada pestaña doctrinal va **una línea citada sobre el estado de la evidencia** (p. ej., NHMRC 2015 para homeopatía; metaanálisis de acupuntura en dolor crónico). Nunca se presenta una afirmación doctrinal como hecho fisiológico demostrado.
- Perlas: `puce` para todo contenido nombrado en el sílabo; `caces` para datos de GPC del MSP; `usmle1` / `usmle2 mir enarm` solo donde aplique (farmacología de opioides, SPIKES, duelo prolongado DSM-5-TR). El componente 1 lleva solo `puce`.
- Cero `[VERIFICAR EN FUENTE]`. Fuentes locales ya descargadas (texto): GPC MSP *Tratamiento del dolor oncológico en adultos* 2017, en `/tmp/claude-0/s/049817627614/scratchpad/gpc/msp_gpc_dolor_oncologico_2017.txt` (scratchpad, no se versiona; si falta, se descarga de https://www.salud.gob.ec/wp-content/uploads/2017/06/Dolor-oncol%C3%B3gico-GPC-final-12-12-2016-1.pdf y `pdftotext -layout`). La **GPC MSP Cuidados paliativos 2014** no se pudo descargar (instituciones.msp.gob.ec no responde; la copia de hgdz.gob.ec quedó pendiente de permiso). Hasta tenerla, cítese el contenido por fuentes primarias verificables (Baile 2000 SPIKES; NECPAL CCOMS-ICO; OMS 2018/2019 dolor por cáncer; Espinoza-Suárez 2017; Tizón 2017; GPC SNS España 2008, de la que la GPC MSP 2014 es adaptación) y **no** se citen páginas de la GPC 2014 sin leerlas.
- Ejecutores: 3 agentes `sonnet` en paralelo (uno por widget), con la skill `widget-ensenanza` v11 como contrato; verificación de fuentes por ellos mismos (PubMed, Consensus, web). El orquestador revisa la salida del validador, corre `probar.js`, actualiza `README.md` y hace el commit.

## Widget A · `dolor_paliativo/` → `Cuidados_paliativos_dolor_widget_v11.html`

Título: «Cuidados paliativos: NECPAL, dolor, opioides y vía subcutánea». Router: `Modo: mono · Entidades: e1=Dolor en el paciente con enfermedad avanzada · Amenaza: — · Override: no`. Tema: `cuidados-paliativos` (azul).

| Tab | Botón | Contenido (RA) |
|---|---|---|
| def | Paliativos | Definición OMS de cuidados paliativos; enfermedad crónica avanzada; necesidades físicas, emocionales, sociales y espirituales del paciente y la familia; «dolor total» (Saunders); NECPAL (pregunta sorpresa + parámetros) → quién necesita atención paliativa; planificación anticipada (RA 8, 9) |
| fis | Fisiopatología | Nocicepción: transducción → transmisión → modulación (vía descendente, opioides endógenos) → percepción; nociceptivo somático/visceral vs neuropático; dolor irruptivo; receptores µ (`ol.tl` con `data-paso`) |
| cli | Clínica | Tipos de dolor y cómo reconocerlos (somático, visceral, neuropático, irruptivo, incidental, fin de dosis); dolor total; caso *All-consuming pain* como ancla; «signos» = descriptores y hallazgos con su mecanismo |
| dx | Evaluación | Evaluación multidimensional: EVA/ENA (umbrales 1–3, 4–6, 7–10 → escalón según GPC MSP 2017), escalas, historia del dolor, NECPAL como cribado; simulador: puntaje + tipo → escalón |
| tx | Opioides | Escalera analgésica OMS (por boca, por reloj, por escalera, individualizado, con atención al detalle); AINE/paracetamol; opioides débiles (tramadol, codeína); potentes disponibles en Ecuador (morfina oral de elección: inicio 5–10 mg c/4 h, 2,5–5 mg en adulto mayor; oxicodona, fentanilo TD, metadona, buprenorfina TD), rescate, titulación, adyuvantes del dolor neuropático; laxante desde el inicio. Tabla de fármacos con «Mecanismo de acción». Simulador de titulación y rescate (RA 10, 11) |
| sc | Vía SC | Adicional, tras `tx`: indicaciones, ventajas, contraindicaciones; técnica (catlon n.º 22 o palomilla, sitios, purga, fijación, rotación); fármacos compatibles e incompatibles; hipodermoclisis; signos de complicación. `ol.steps.tg` de la técnica para «Ordenar» (RA 14) |
| seg | Seguimiento | Efectos adversos de opioides (estreñimiento, náusea, sedación, neurotoxicidad, depresión respiratoria) por mecanismo; protocolo de naloxona de la GPC MSP 2017; rotación de opioides y equianalgesia; mitos y opiofobia; cuándo referir |

Núcleo 20/80 obligatorio: escalón por EVA; morfina oral como primera elección; rescate = 1/6 (10–15 %) de la dosis diaria y reajuste según rescates; laxante desde el día 1; la vía SC como alternativa de elección cuando falla la oral; NECPAL = pregunta sorpresa + ≥1 parámetro.

## Widget B · `comunicacion_final_vida/` → `Comunicacion_final_vida_duelo_widget_v11.html`

Título: «Final de la vida: malas noticias, conspiración de silencio y duelo». Router: `Modo: mono · Entidades: e1=Comunicación y acompañamiento al final de la vida · Amenaza: — · Override: no`. Tema: `salud-mental` (índigo).

| Tab | Botón | Contenido (RA) |
|---|---|---|
| def | Conceptos | Mala noticia (definición de Buckman); conspiración de silencio (Espinoza-Suárez 2017): adaptativa vs desadaptativa; duelo normal; la muerte propia y su reflexión ética (*La muerte de Iván Ilich*) (RA 7, 12, 13, 15) |
| eti | Ética | Adicional, tras `def`: principios (autonomía, beneficencia, no maleficencia, justicia), derecho a saber y a no saber, dignidad, voluntades anticipadas y planificación anticipada de decisiones; adecuación del esfuerzo terapéutico vs eutanasia; sedación paliativa (doble efecto); cuándo intervenir para proteger derechos (RA 7, 9, 13) |
| fis | Proceso | Proceso psicológico de adaptación a la mala noticia y a la pérdida (amenaza → impacto emocional → mecanismos de defensa → adaptación); modelos: etapas (Kübler-Ross) vs tareas (Worden) vs proceso dual (Stroebe y Schut); por qué la familia oculta (protección, miedo) (`ol.tl`) |
| cli | Reacciones | Reacciones del paciente y la familia: negación, enojo, ansiedad, tristeza, aislamiento por conspiración de silencio; «signos» = señales observables y su mecanismo; manejo del enojo (no tomarlo como personal, validar, explorar la causa) |
| dx | Valoración | Qué sabe y qué quiere saber el paciente; detectar la conspiración de silencio; valorar el riesgo de duelo complicado; criterios del trastorno de duelo prolongado (DSM-5-TR / CIE-11) |
| tx | Comunicar | **Protocolo de seis etapas de Buckman (SPIKES/EPICEE)** con `ol.steps.tg` para «Ordenar» y frases modelo; abordaje de la conspiración de silencio (explorar motivos de la familia, empatía, acuerdos, hablar con el paciente si lo pide); simulador: escenario → paso y respuesta adecuada (RA 12, 13) |
| seg | Duelo | Fases o tareas del duelo normal, duelo anticipado, duelo complicado y factores de riesgo; intervenciones basadas en evidencia (Tizón 2017; GPC); cuándo referir; seguimiento de la familia (RA 15) |

Núcleo 20/80: las 6 etapas de Buckman en orden; la conspiración de silencio se aborda explorando el miedo de la familia, no confrontándola; el paciente tiene derecho a la información que desea; el duelo normal no se medicaliza y el prolongado sí se trata; el enojo es una respuesta emocional que se valida.

## Widget C · `salud_integral/` → `Salud_integral_MTC_homeopatia_widget_v11.html`

Título: «Salud integral: complejidad, Medicina Tradicional China, Homeopatía y Homotoxicología». Router: `Modo: mono · Entidades: e1=Salud integral y medicinas integrativas · Amenaza: — · Override: no`. Tema: `integrativa` (azul). Todo con perlas `puce`.

| Tab | Botón | Contenido (RA, unidad) |
|---|---|---|
| def | Modelos | Modelos de salud-enfermedad (mágico-religioso, biomédico, biopsicosocial, determinación social); epistemología y paradigmas; epidemiología crítica (Breilh: determinación social, las «4 S»); reduccionismo → holismo; **ciencia vs pseudociencia** (criterios de demarcación: falsabilidad, reproducibilidad) (RA 1, U1) |
| fis | Complejidad | Teoría General de Sistemas (Bertalanffy): sistema abierto, homeostasis, retroalimentación, emergencia; autoorganización y caos; fractales (autosemejanza, ej. árbol bronquial y variabilidad de la frecuencia cardiaca); resonancia; microsistemas (oreja, mano, cráneo) (`ol.tl`) (RA 2, U2) |
| cli | MTC | Yin-Yang (4 leyes), Cinco Procesos/Elementos (ciclos de generación y control, órganos asociados), Ocho Principios (interno/externo, frío/calor, deficiencia/exceso, yin/yang), sustancias vitales (Qi, Xue, Jing, Jin Ye, Shen), meridianos; «signos» = hallazgos de lengua y pulso con su interpretación según la MTC (RA 3, U3–U4) |
| dx | Diagnóstico | Los cuatro métodos (observar, escuchar/oler, preguntar, palpar); historia clínica acupuntural; microsistema de la lengua (color, saburra, forma, zonas) y del pulso (posiciones, cualidades); bases fisiopatológicas según la MTC (causas externas, internas, mixtas); simulador: hallazgos → patrón de los Ocho Principios (RA 3, U3–U4) |
| tx | Técnicas | Acupuntura (agujas, metodologías, *de qi*), moxibustión, ventosas, masaje (tuina), fitoterapia; tabla de técnica · mecanismo propuesto · indicación según la MTC · contraindicaciones/riesgos · evidencia · ref. Simulador: patrón → técnica según la MTC (RA 4, U5) |
| hom | Homeopatía | Adicional, tras `tx`: Hahnemann; principios (similitud, dosis mínima/infinitesimal, dinamización/potencias CH y DH, individualización, patogenesia/experimentación pura); repertorización; diseño de un medicamento; estado de la evidencia (NHMRC 2015) (RA 5, U6) |
| seg | Homotoxicología | Reckeweg: homotoxinas; Tabla de Evolución de la Enfermedad (6 fases: excreción, inflamación, depósito, impregnación, degeneración, desdiferenciación; división biológica, vicariación progresiva/regresiva); terapia antihomotóxica (drenaje, inmunomodulación, soporte celular); homeosiniatría y biopuntura; medicina biorreguladora de sistemas en enfermedades crónicas; simulador: hallazgos → fase de la TEE (RA 6, U7–U8) |

Núcleo 20/80: la determinación social explica la salud por procesos colectivos, no solo factores individuales; un sistema complejo es abierto, autoorganizado y no lineal; el Yin-Yang y los Cinco Procesos organizan el diagnóstico de la MTC; los Ocho Principios clasifican todo patrón; la homeopatía se basa en la similitud y la dilución; la TEE ordena la enfermedad en 6 fases con el corte biológico entre depósito e impregnación.

## Estado

- [x] A, B y C construidos y validados (0 errores), probados en navegador (0 fallas), README y commit.
- [x] Ronda 3 hecha: A y B actualizados con la GPC MSP 2014 y republicados.
- [x] Ronda 4 hecha: 16 imágenes insertadas (A 4, B 3, C 9), validadas y republicadas.

## Ronda 2 (2026-12-16): material del docente y formato del examen

**Examen:** miércoles 16 dic., 17:00, 1 h. 50 preguntas: 25 de MTC/componente 1 (Dres. Rangles, Ordoñez y Sangoquiza) y 25 de cuidados paliativos. Según el Dr. Sangoquiza, las preguntas son «más de razonamiento que de memoria» y salen todas de los documentos que envió. Lo más difícil para los estudiantes: Yin-Yang, **exceso y deficiencia**, y los **5 elementos con el órgano que simboliza cada uno**.

**Fuente de verdad del componente 1 = material docente** (adjuntos; precedencia sobre fuentes secundarias). Extracciones en `scratchpad/dr/`: `tecnicas.md` (Técnicas en MTC), `homotox.md` (Principios de bioregulación y homotoxicología), `homeopatia1.md` y `homeopatia2.md`; preguntas modelo en `dr/preguntas.txt`. Se citan como «[Material docente] Título. Quito: PUCE, Desarrollo Humano 5; 2026», junto con la bibliografía de las preguntas: Lozano 2016 (cinco elementos), Kappstein 1985 (8 principios, Natura Medicatrix 10), Matos 2021 (Healthcare 9(2):177, doi:10.3390/healthcare9020177), Fioranelli 2019 (OAMJMS 7(18):3053–60, doi:10.3889/oamjms.2019.775), Smit 2009 (TEE).

**Cómo preguntan (10 preguntas modelo):** viñeta (edad + síntoma + contexto) → «dentro del modelo X…» → 4 opciones de la misma categoría (otros elementos, otras combinaciones de los 8 principios, otras fases de la TEE, ventosa estática vs deslizante). Se resuelve traduciendo cada hallazgo a su categoría:
- emoción → elemento (ira/frustración → Madera);
- inicio agudo + pulso superficial → Exterior; aversión al frío + saburra blanca → Frío;
- lengua pálida y delgada + pulso débil → deficiencia de Xue;
- deficiencia → tonificar (aguja con movimientos suaves y lentos); exceso → sedar/dispersar;
- frío o deficiencia de Yang → moxibustión (*Artemisia vulgaris*);
- aceite + copa que se desplaza → ventosas deslizantes;
- fitoterapia + fármacos crónicos → evaluar interacciones;
- medicina de regulación de sistemas → enfermedad = desregulación de redes biológicas interconectadas;
- signos inflamatorios agudos → fase de inflamación (humoral);
- de deposición a impregnación → división **regulación/compensación** (izquierda: tiende a recuperar la homeostasis; derecha: predominan mecanismos compensatorios).

**Cambios al widget C (sin preguntas de opción múltiple, regla del repo):** alinear terminología y contenido con el material docente; tabla de los 4 desequilibrios Yin-Yang (exceso/deficiencia de cada uno: calor y frío llenos y vacíos) con sus signos; tabla completa de los 5 elementos (órgano Zang, víscera Fu, emoción, color, estación, sabor, órgano de los sentidos, tejido) y ciclos Sheng/Ke; tonificación vs sedación; técnicas según `tecnicas.md`; TEE según `homotox.md` (fases y división regulación/compensación); homeopatía según los dos PDF; recuadro «Cómo pregunta el examen» en el Panorama del razonamiento (patrón, sin preguntas); simuladores de razonamiento: hallazgos → elemento, → 8 principios, → exceso/deficiencia de Yin o Yang, → técnica, → fase TEE. Los widgets A y B no cambian en esta ronda (no hubo material nuevo de paliativos).

## Ronda 3 (2026-12-16): GPC MSP Cuidados paliativos 2014 (PDF del estudiante, 314 p.)

Texto en `scratchpad/gpc14/gpc.txt`; páginas PDF: cap. 4 (47–60), cap. 5 (61–72), 6.2 dolor (79–94), caps. 7–10 (170–197), cap. 11 duelo (198–206), Anexo 2 escalas y NECPAL (209–225), Anexo 3 Buckman (226–234), Anexo 6 vía SC (271–275), Anexo 7 opioides (276–280). Extracciones Haiku: `x1_cap4_5_necpal.md`, `x2_dolor_sc_opioides.md`, `x3_buckman_familia_duelo.md`. Cita: «Ministerio de Salud Pública del Ecuador. Cuidados paliativos. Guía de Práctica Clínica. Quito: MSP, Dirección Nacional de Normatización; 2014.» con la página. Luego: Sonnet actualiza A (NECPAL, necesidades, dolor, vía SC completa, anexo 7) y otro Sonnet actualiza B (Buckman según anexo 3, conspiración de silencio, claudicación familiar, sedación, duelo cap. 11); perlas `caces` para datos de la GPC; republicar artefactos A y B.
- **NECPAL no entra en el examen** (indicación de la Dra. Pozo, 16 dic.): en el widget A se conserva en el detalle de «Paliativos» (no se recorta), pero sale del núcleo, del Panorama y de la lista `nucleo`; sin perlas ni simulador de NECPAL. Prioridad de la ronda 3: dolor y opioides (anexo 7), vía SC (anexo 6), Buckman y conspiración de silencio (anexo 3), duelo (cap. 11), necesidades y toma de decisiones (caps. 4–5).

## Ronda 4 (2026-12-16): imágenes generadas (Gemini, Nano Banana)

Regla del kit: `figure.fig>img[src=data:image/jpeg;base64]+figcaption` (JPEG ≤760 px de ancho, calidad ≈82, con Pillow); la figcaption interpreta (qué mirar, por qué, con qué se confunde) y lleva la clave de los números con `[n]`. Imágenes sin texto: solo números en círculos; el significado va en la figcaption. Se insertan tras el `h2` indicado (fuera de `.duo`, `ol.tl` y acordeones). Luego construir, probar, commit y republicar.

| Archivo | Widget · parte · tras el h2 | Clave de la figcaption (fuente) |
|---|---|---|
| C1_lengua_zonas | C · 13_dx · «Lengua» | 1 punta: Corazón y Pulmón; 2 bordes: Hígado y Vesícula; 3 centro: Bazo y Estómago; 4 raíz: Riñón (Maciocia) |
| C2_cuatro_lenguas | C · 13_dx · «Lengua» | 1 pálida y delgada: deficiencia de Xue; 2 roja sin saburra: deficiencia de Yin; 3 roja con saburra amarilla espesa: calor por exceso; 4 pálida, hinchada, marcas dentales: deficiencia de Qi de Bazo con humedad (Maciocia; preguntas modelo) |
| C3_pulso_posiciones | C · 13_dx · «Pulso» | 1–3 muñeca izquierda cun/guan/chi: Corazón, Hígado, Riñón; 4–6 derecha: Pulmón, Bazo, Riñón; guan a la altura de la apófisis estiloides (Maciocia) |
| C4_rueda_cinco_elementos | C · 12_cli · «Cinco Elementos o Procesos» | anillo = Sheng (generación), estrella = Ke (control) (Maciocia, Lozano) |
| C5_yinyang_desequilibrios | C · 12_cli · «Yin-Yang» | 1 equilibrio; 2 exceso de Yang (calor lleno); 3 exceso de Yin (frío lleno); 4 deficiencia de Yin (calor vacío); 5 deficiencia de Yang (frío vacío) (Maciocia) |
| C6_tecnicas_mtc | C · 14_tx · «Técnicas de la MTC» | 1 acupuntura; 2 moxibustión indirecta; 3 ventosa estática; 4 ventosa deslizante con aceite (material docente) |
| C7_oreja_microsistema | C · 11_fis · «Microsistemas» | somatotopía auricular invertida, según la propuesta de la auriculoterapia |
| C8_fractales | C · 11_fis · «Complejidad, caos, fractales y resonancia» | autosemejanza a distintas escalas |
| C9_dilucion_CH | C · 14x_hom · «Preparación: tintura madre, dilución y dinamización» | 1 tintura madre; 2 1 + 99 (1 CH); 3 sucusión; 4 2 CH (material docente) |
| A1_sc_sitios | A · 14x_sc · «Sitios de punción» | 1 infraclavicular; 2 deltoidea; 3 abdomen; 4 cara anteroexterna del muslo (GPC 2014, anexo 6) |
| A2_sc_tecnica | A · 14x_sc · «Técnica de colocación y cuidados» | pliegue y catlon a 45°; fijación con apósito transparente (GPC 2014, anexo 6) |
| A3_via_dolor | A · 11_fis · «De la lesión al sufrimiento» | 1 transducción; 2 transmisión; 3 percepción; 4 modulación descendente |
| A4_eva | A · 13_dx · «Del número de EVA al escalón» | 1–3 escalón 1; 4–6 escalón 2; 7–10 escalón 3 (GPC 2017) |
| B1_entorno_malas_noticias | B · 14_tx · «Protocolo de seis etapas de Buckman» | etapa A: privacidad, sentados al mismo nivel, sin barreras, acompañante, pañuelos (GPC 2014, anexo 3) |
| B2_conspiracion_silencio | B · 12_cli · «Reacciones de la familia y conspiración de silencio» | familia que oculta para proteger; paciente aislado (GPC 2014, anexo 3) |
| B3_proceso_dual | B · 11_fis · «Modelos del duelo y de la adaptación» | oscilación entre orientación a la pérdida y a la restauración (Stroebe y Schut) |
