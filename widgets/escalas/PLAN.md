# Plan · Escalas de evaluación (tabla maestra)

**Alcance.** Todas las escalas del examen integral de la 2.ª rotación de Quirúrgica 2: las del sílabo (Caso 2: Barthel, MMSE, Yesavage, MNA, velocidad de la marcha, Tinetti, TUG, ECOG; Caso 3: delirio, úlceras por presión, fragilidad; Caso 4: abstinencia) más las que aparecen en el simulacro (CAM, PHQ-9, AUDIT, Fried, FRAIL, KDIGO). Sin sílabo para las no nombradas: no llevan etiqueta `puce`.

**Por qué no es un widget multi.** Multi exige 3–5 entidades con una presentación común, `vis` de 9 filas y 7 `h2` por entidad. Las escalas no son entidades: no tienen mecanismo ni manejo propios. Se usa el contrato **mono con una pestaña extra** (`ren`), pero **cada pestaña es un dominio**, no una fase del cuadro clínico. El validador fija las claves (`pan def fis cli dx tx seg` + 1), no los rótulos, de modo que los rótulos de los botones son los dominios:

| Clave | Pestaña (dominio) | Escalas | Componente que cumple el contrato |
|---|---|---|---|
| `pan` | Mapa | las 7 etapas | Panorama |
| `def` | Funcional | Barthel, Lawton-Brody, ECOG, Karnofsky | Feynman único («qué es una escala») |
| `fis` | Cognición | MMSE, MoCA, Mini-Cog, CAM | `ol.tl` = algoritmo CAM (Ordenar) |
| `cli` | Ánimo | Yesavage GDS-15, PHQ-2, PHQ-9, GAD-7 | tabla comparativa |
| `dx` | Marcha y fragilidad | Tinetti, TUG, velocidad, Fried, FRAIL | pasos `1.º`… (Ordenar) + simulador |
| `tx` | Nutrición y piel | MNA-SF, Braden, estadios NPIAP | pasos `De elección`… (Ordenar) + simulador |
| `ren` | Renal | KDIGO LRA y ERC (G/A) | tabla comparativa |
| `seg` | Sustancias | AUDIT, AUDIT-C, CAGE, CIWA-Ar, COWS | simulador + referencias |

**Adaptaciones.** `fis` usa `ol.tl` para el algoritmo CAM (nodos `data-clin="0"`, sin signos; `signos: 0`). Los pasos etiquetados de `dx` y `tx` ordenan el uso de las escalas (qué primero, qué añadir, qué evitar), sin dosis. Los tres simuladores son calculadoras de «escala → banda → conducta»; no calculan rendimiento diagnóstico. En cada pestaña, `table.vis` con filas-pregunta: ¿qué mide y a quién?, ¿qué componentes y rango?, ¿cuáles son los cortes?, ¿cuál es la trampa?

**Versiones discrepantes** (se muestran ambas, en `hb am`): Barthel (bandas de Shah, no del original); Tinetti (variante 19–23/≥24 y variante <19/19–24/25–28); TUG (12 s CDC frente a 20 s EWGSOP2); FRAIL (definiciones de la versión de Massachusetts); MNA-SF (2009 frente a 2001); Braden (≤9 frente a «<9» de un texto, y corte 16 del estudio original); AUDIT-C (4/3 Bradley frente a 5/4 MSP); CIWA-Ar (MSP 8/9–15/16, ASAM 10/10–18/19, inicio por síntomas 8–10); COWS (etiquetas de Wesson frente a Flinders); GAD-7 (10 frente a 8); Mini-Cog (positivo frente a «posible deterioro»).

**Datos eliminados por no confirmarse** (protocolo de cero marcas): detalles de tejidos expuestos en NPIAP 3 y 4; variante 0–5 del Lawton para hombres; ventana de 6 meses del FRAIL; bandas 0–4/5–9/10–15 del Yesavage; tercer corte del Mini-Cog (<4) y equivalencias ECOG-Karnofsky; versión «Collin» del Barthel; máximo del COWS.

**Generación.** Las partes llevan las referencias como `[n]` ya renumeradas (`kit/renumerar.py`: 0 cambios).
