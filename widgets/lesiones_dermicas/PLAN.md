# Lesiones dérmicas — plan del orquestador

Caso: `fuentes/casos/caso_rocio_lesiones_dermicas.md` (centro de salud tipo C del MSP, Tabacundo, Pichincha; Rocío, 5 años, con padres desesperados; piel muy seca y descamativa, zonas que «aguadijan» (exudan), mucho prurito, desde los primeros meses de vida; rechazo de compañeras y compañeros en la escuela). Solo la primera sesión: el examen físico detallado, la distribución de las lesiones y los antecedentes aún no se conocen.

Sílabo: 2.ª rotación, **Caso 8 — Lesiones dérmicas** (semiología de lesiones primarias y secundarias; enfermedades descamativas: dermatitis atópica, seborreica y de contacto, con su diferencial frente a tiñas, pitiriasis y psoriasis; relación médico-paciente-familia en infantes con lesiones crónicas; trabajo autónomo: histología y fisiología de la piel, historia clínica en problemas cutáneos, farmacología básica). Bibliografía del sílabo: Guzmán 8.ª 2024 (Atlas McGraw Hill), Fitzpatrick Atlas 9.ª 2023, Soutor y Hordinsky 2.ª 2023. Guías vigentes: AAD 2023 (dermatitis atópica, tópicos) y 2023 (sistémicos), EuroGuiDerm/ETFAD 2022, NICE CG57 (eccema atópico en menores de 12 años), AAD-NPF 2019–2021 (psoriasis), BAD (tiñas), y las GPC del MSP si existen.

Widget extra pedido por Ricardo («también van algunos tipos de cáncer»): **cáncer de piel**, fuera del Caso 8, declarado **sin sílabo**: NCCN y guías europeas vigentes (EADO/EDF), AJCC 8.ª, y datos de Ecuador (registro de tumores SOLCA Quito) solo si se confirman.

Ya existen en `widgets/dermatologia/` cuatro widgets de definiciones de lesiones elementales (heredados, con marcas): los widgets de este tema remiten a ellos por nombre, no los repiten ni los citan como fuente.

## Widget A · Apertura (skill apertura v1) — `apertura/`

Título `Apertura · Lesiones dérmicas` · salida `../Apertura_lesiones_dermicas.html` · manifiesto `terminos 9`, `problemas {B:4,P:2,S:3,FR:3}`, `hipotesis 4`, `diagramas 5`.

### Términos (9, propuestos por el orquestador y aceptados por Ricardo)

| Pestaña · término | Prerrequisitos canónicos | pid (card.vin) |
|---|---|---|
| t1 · Xerosis (piel muy seca) | Capas de la epidermis y estrato córneo · Pérdida transepidérmica de agua · Factor humectante natural | B2, FR1 |
| t2 · Descamación | Queratinización y recambio epidérmico · Descamación normal (corneodesmosomas) | B2 |
| t3 · «Aguadija» (exudado seroso; `.mini.am`: regionalismo ecuatoriano de «aguadijar», supurar líquido claro; se define como eccema agudo exudativo) | Espongiosis · Vesícula y costra serosa (remite a definiciones de dermatología) | B3 |
| t4 · Prurito | Vías del prurito: fibras C, histamina y no histamina, IL-31 | B1, P1 |
| t5 · Eccema (y liquenificación) | Fases aguda, subaguda y crónica · Ciclo prurito-rascado | B1, B3, B4 |
| t6 · Barrera cutánea y filagrina | Envoltura cornificada, lípidos intercelulares · Gen FLG | B2, FR1 |
| t7 · Marcha atópica | Respuesta Th2 e IgE · Sensibilización epicutánea | B4, FR1 |
| t8 · Centro de salud tipo C del MSP | Niveles de atención y tipología del MSP (Acuerdo de tipología vigente) | S3 |
| t9 · Estigma y rechazo escolar en enfermedades visibles de la piel | Calidad de vida en dermatología pediátrica (CDLQI) | P1, S1 |

### Problemas (ids fijos)

| id | Problema | Dato del caso |
|---|---|---|
| B1 | Prurito intenso | «tiene mucho prurito» |
| B2 | Xerosis y descamación | «piel muy seca, descamativa» |
| B3 | Zonas exudativas («aguadija»): eccema agudo con riesgo de sobreinfección | «algunas zonas de piel que aguadija» |
| B4 | Curso crónico desde la lactancia (unos 5 años) | «desde los primeros meses de vida» (título); 5 años |
| P1 | Vivencia de rechazo en la escuela (autoestima, ánimo) | «siente rechazo de sus compañeras y compañeros» |
| P2 | Angustia de los padres | «padres… desesperados» |
| S1 | Exclusión escolar | ídem P1, como hecho social |
| S2 | Carga familiar de una enfermedad crónica visible | padres desesperados; años de evolución |
| S3 | Atención en primer nivel (tipo C, Tabacundo): acceso a dermatología pediátrica por referencia | «centro de salud tipo C del MSP… Tabacundo» |
| FR1 | Inicio en los primeros meses de vida | título del caso |
| FR2 | Rascado crónico que rompe la barrera (puerta a *S. aureus* y virus) | prurito + zonas exudativas |
| FR3 | Clima de altura de la Sierra (frío y aire seco) — solo con fuente de la altitud de Tabacundo y del efecto de la baja humedad sobre la xerosis; si no se confirma, se elimina y el manifiesto pasa a FR:2 | Tabacundo |

Datos que faltan: antecedentes personales y familiares de atopia (asma, rinitis, alergia alimentaria), distribución y morfología de las lesiones (flexuras, mejillas, cuero cabelludo, zona del pañal), liquenificación, signos de infección (costras melicéricas, vesículas en sacabocado, fiebre), sueño, tratamientos previos (corticoides, emolientes, remedios caseros), productos de higiene y ropa, peso y talla, mascotas y exposición laboral de los padres, otros convivientes con prurito (escabiosis).

### Jerarquía propuesta

g1: B3 (sobreinfección bacteriana o eccema herpético: complicación potencialmente grave). g2: B1, P1, S1. g3: B2, B4, P2, S2. g4: S3. FR no se jerarquizan.

### Hipótesis

| id | Hipótesis | Probabilidad | Explica | Qué la confirmaría |
|---|---|---|---|---|
| H1 | Dermatitis atópica | Alta | B1, B2, B3, B4, FR1 | Criterios de Hanifin-Rajka o del UK Working Party; distribución típica por edad |
| H2 | Dermatitis atópica sobreinfectada (impetiginización; eccema herpético como alarma) | Media | B3, FR2 | Costras melicéricas o vesículas umbilicadas en sacabocado; cultivo o PCR |
| H3 | Ictiosis vulgar (asociada o no) | Media-baja | B2, B4, FR1 | Escamas finas en extensoras, hiperlinearidad palmar, queratosis pilar; historia familiar |
| H4 | Dermatitis de contacto (irritativa o alérgica) sobreañadida | Baja | B1, B3 | Relación con el producto; prueba del parche |

Diferencial: escabiosis, dermatitis seborreica, psoriasis, tiña corporal, pitiriasis alba, inmunodeficiencias primarias con eccema (Wiskott-Aldrich, hiper-IgE) solo como bandera roja.

### Diagramas (5)

1. `pb` mapa biopsicosocial. 2. `pb` fisiopatología de la dermatitis atópica (barrera + inflamación Th2 + prurito + disbiosis). 3. `pb` ciclo prurito-rascado. 4. `jq` escalera de gravedad. 5. `hx` predisponentes + precipitantes → síndrome → H1–H4.

### Reparto apertura (ejecutores `sonnet`)

| Ejecutor | Partes |
|---|---|
| K | `p05_c0`, `p10_t1`…`p50_t5` |
| L | `p60_t6`…`p90_t9` |
| M | `p91_pb`, `p92_jq`, `p93_hx` |
| Integrador IA | `p95_tg`, `p96_js`, refs, construir y probar |

## Widget B · Enseñanza (widget-ensenanza v11, multi) — `descamativas/`

Router: `Modo: multi · Entidades: e1=Dermatitis atópica (principal), e2=Dermatitis seborreica, e3=Dermatitis de contacto, e4=Psoriasis, e5=Micosis superficiales · Amenaza: e1 (eccema herpético y eritrodermia) · Override: no`.

- Presentación común: **niño o adulto con piel descamativa y pruriginosa en el primer nivel**.
- Eje: edad y distribución de las lesiones + tipo de escama (fina y seca, grasienta amarillenta, nacarada gruesa, periférica en collarete) + prurito.
- e5 = tiñas (corporis, capitis, pedis, cruris) y pitiriasis versicolor, como micosis superficiales (una entidad: infección fúngica del estrato córneo; dos subtipos por agente). Pitiriasis rosada y pitiriasis alba van en «No confundir con…» de `vis`.
- Textos de botón: `Visión de conjunto` · `Dermatitis atópica` · `Dermatitis seborreica` · `Dermatitis de contacto` · `Psoriasis` · `Micosis superficiales` · `Errores`.
- Tema: `"dermatologia"` (sin acento propio: azul).
- Cuarto contenido del sílabo («relación médico-paciente-familia en infantes con lesiones crónicas»): sección en e1 (educación a la familia, plan de acción escrito, corticofobia) con perla `puce`.

Conteos: `pg` vis 4, e1 5, e2–e5 3 · `fey` e1 2, e2–e5 1 · `nodos` e1 7, e2–e5 5 · `signos` e1 5, e2–e5 3 · `dc` vis, e1…e5.

Simuladores: `dcVis` (hallazgos → entidad), `dcE1d` (criterios diagnósticos y gravedad SCORAD/EASI cualitativa), `dcE1t` (escalón terapéutico por gravedad y edad, con tope de dosis), `dcE2`, `dcE3`, `dcE4` (extensión BSA → tópico, fototerapia o sistémico), `dcE5` (localización → tópico u oral, con dosis por peso y `Math.min`).

### Reparto enseñanza (ejecutores `sonnet`)

| Ejecutor | Partes | Simuladores (`_sim_<X>.js`) |
|---|---|---|
| A | `05_vis`, `21_e1` | `dcVis`, `dcE1d`, `dcE1t` |
| B | `22_e2`, `23_e3` | `dcE2`, `dcE3` |
| C | `24_e4`, `25_e5`, `80_sin` (solo `hb ro` de errores; el integrador añade refs) | `dcE4`, `dcE5` |
| Integrador IB | `01_nav` (ya escrito), `02_pan`, `90_sim`, manifiesto `nucleo`, refs, construir y probar |

## Widget C · Cáncer de piel (widget-ensenanza v11, multi, sin sílabo) — `cancer_piel/`

Router: `Modo: multi · Entidades: e1=Carcinoma basocelular (principal), e2=Carcinoma espinocelular, e3=Melanoma · Amenaza: e3 · Override: no`.

- Presentación común: **lesión cutánea nueva o que cambia en piel fotoexpuesta**.
- Eje: célula de origen y comportamiento (localmente destructivo → metástasis ganglionar → metástasis temprana a distancia); ABCDE y signo del patito feo; dermatoscopia; biopsia (escisional en sospecha de melanoma).
- Queratosis actínica (precursora) como subtipo/terreno en e2; nevo displásico en «No confundir con…».
- Textos de botón: `Visión de conjunto` · `Carcinoma basocelular` · `Carcinoma espinocelular` · `Melanoma` · `Errores`.
- Conteos: `pg` vis 4, e1 4, e2 3, e3 5 · `fey` e1 1, e2 1, e3 2 · `nodos` e1 5, e2 5, e3 6 · `signos` e1 3, e2 3, e3 4 · `dc` vis, e1, e2, e3.
- Nota de altitud y radiación UV de la Sierra ecuatoriana solo si una fuente lo confirma y cambia una conducta (fotoprotección).

| Ejecutor | Partes |
|---|---|
| D | `05_vis`, `21_e1`, `22_e2` (+ `dcVis`, `dcE1`, `dcE2`) |
| E | `23_e3`, `80_sin` (+ `dcE3`) |
| Integrador IC | `02_pan`, `90_sim`, manifiesto `nucleo`, refs, construir y probar |

## Citas y verificación (los tres widgets)

- Los ejecutores citan con claves `[@clave]` y escriben `_refs_<X>.tsv` (`clave<TAB>referencia Vancouver`) en la carpeta del widget, con PMID/DOI solo si PubMed o la web los devolvieron. Las claves llevan prefijo del ejecutor en minúscula (`a_hanifin1980`) para que no choquen; el integrador funde duplicados.
- Dosis, umbrales y puntos de corte se verifican al redactar con PubMed, Consensus, DailyMed y web; lo no confirmado no se escribe (cero marcas). Cada ejecutor anota en `_pend_<X>.tsv` (`dato<TAB>parte<TAB>fuente`) lo confirmado.
- `haiku`: pasada de verificación de `_refs_*` (PMID/DOI existen y corresponden).
- Integrador: `[@clave]` → `[n]`, `ol.vanc` única, `kit/renumerar.py`, une mazos y simuladores, borra los `_*`.

## Reglas de diseño para ejecutores

Las 10 de `widgets/patologia_urinaria_baja/PLAN.md` § «Reglas de diseño para ejecutores», más las de v11: `div.nucleo` tras las PG, `aside.perla[data-ex]` junto al tema, `li[data-paso]` en pasos, filas-pregunta en `vis`, columna «Mecanismo de acción» en tablas de fármacos, cero `[VERIFICAR EN FUENTE]`. Modelos: `widgets/trastornos_neurocognitivos/ensenanza/` (v11 multi) y `widgets/trastornos_neurocognitivos/apertura/` (apertura).
