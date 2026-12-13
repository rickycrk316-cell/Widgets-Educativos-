# Widget «Repaso dirigido IDIS 9» — encargo para ejecutores

Estudiante: Ricardo, Medicina PUCE 10.º nivel. Mañana rinde el EXAMEN FINAL TEÓRICO de IDIS 9 (opción múltiple de mejor respuesta, normativa CACES, 50 puntos; 6 especialidades: Traumatología, Cirugía general, Urología, Psiquiatría, Dermatología, Geriatría). Sacó 42/50 en el simulacro 1. Va a estudiar en modo cramming: necesita EXPLICACIONES EXTENSAS de lo que falló y PERLAS de lo más probable que le tomen.

Escribes 2 pestañas (partes HTML) de un widget del kit v11 (tipo "repaso"). Las partes van en esta carpeta: /home/user/Widgets-Educativos-/widgets/repaso/idis9_final/

## Estructura OBLIGATORIA de cada pestaña (archivo `1X_<k>.html`)
```
<section class="tab" data-tab="k">
  div.hb.az > div.hb-t{Preguntas guía — qué debes poder responder al terminar esta pestaña} + ol.pg > li×4-5 (abiertas: por qué, cómo, qué diferencia)
  div.nucleo > div.nucleo-t{Núcleo} + ul > li×4-6  (≤35 palabras c/u: el 20 % que explica el 80 % de lo que se pregunta)
  <p><span class="badge b-pu">Guía/libro rector, año {{ref:clave}}</span> …</p>
  h2{Tu fallo: <tema>}  → div.hb.ro > div.hb-t{Lo que marcaste y por qué no} + p (qué marcó, cuál era y el razonamiento) + p><b>Regla:</b> …
     → EXPLICACIÓN EXTENSA del tema fallado (h3, p, div.card, tablas div.tw>table con thead/tbody), con mecanismo, clínica, diagnóstico, conducta, errores típicos; un ol.steps.tg con el algoritmo de manejo.
  h2 … (luego los TEMAS DE ALTA PROBABILIDAD de la especialidad, cada uno con su h2, explicación en párrafos o tablas, y perlas)
  div.hb.ro > div.hb-t{Trampas de examen} + ul>li (6-10 confusiones típicas, cada una con la regla correcta)
</section>
```
Extensión objetivo: 2 500–4 000 palabras por pestaña. Profundidad de examen: conducta inicial, primera línea, criterios de referencia, cortes y clasificaciones que se preguntan.

## Marcado (contrato del kit; no inventes clases)
- Cajas: `div.hb.az|am|ro|ve` con `div.hb-t` de título. Tarjeta: `div.card`. Nota: `p.mini`. Tabla: `div.tw>table>thead>tr>th…+tbody>tr>td…`, glosario de siglas al pie en `p.mini`.
- Perla de examen (≥12 por pestaña, junto al tema que tocan, nunca agrupadas): `<aside class="perla" data-ex="caces usmle2"><div class="perla-t">Perla de examen</div><p>dato con {{ref:clave}}</p></aside>`. Etiquetas: mecanismo/fisio/farmacología básica → `usmle1`; conducta clínica según guías internacionales → `usmle2 mir enarm`; GPC MSP Ecuador → `caces`; tema nombrado en el sílabo IDIS 9 → `puce` (todos tus temas están en el sílabo, así que casi todas llevan `puce` además de su criterio).
- Algoritmo ordenable (≥2 por pestaña): `<ol class="steps tg"><li data-paso="frase clave ≤10 palabras"><span class="tg">ETIQUETA</span> explicación completa</li>…</ol>`. Etiquetas dx: `1.º` `Añade` `Confirma` `Solo si` `No pidas` `Alarma` (un solo `1.º`); tx: `Principio` `De elección` `Alternativa` `Sintomático` `Escala` `Reevalúa` `Especialista` `Evita` (un solo `De elección` por lista). Los data-paso deben ser distintos entre sí y estar en el orden real. Sin dosis dentro de los pasos.
- Tabla de fármacos: columnas EXACTAS `Fármaco · Mecanismo de acción · Dosis · Vía · Frecuencia · Duración · Notas/ajustes · Ref.` (la palabra «Dosis» obliga a «Mecanismo de acción»).
- Acordeón para detalle largo opcional: `<div class="acc"><button type="button" class="acc-h" onclick="tog(this)">Título <span class="chev">▾</span></button><div class="acc-b">…</div></div>`.
- Diagrama opcional (solo si ordena mejor que el texto): `figure.dg>div.dg-t+div.dg-row>(div.dg-n.fr|b|ac|s|ro + div.dg-ar>span.dg-lab)…+figcaption.mini`.
- Ids: si usas id, prefíjalos con la clave de la pestaña (`cir-…`). Sin xref entre pestañas.
- PROHIBIDO: `<style>`, atributo style, `<img>`, enlaces o recursos remotos, localStorage, `position:fixed`, «...» ASCII (usa «…»), preguntas de opción múltiple, «[VERIFICAR…]», «, y».

## Citas
NO numeres. Escribe `{{ref:clave}}` (clave corta en minúsculas, p. ej. `{{ref:tokio2018}}`) y crea `refs/<k>.json` = objeto `{"clave": "Referencia Vancouver completa"}`. PMID o DOI SOLO si los verificaste con las herramientas de PubMed (mcp__PubMed__get_article_metadata / lookup_article_by_citation); si no, cita sin identificador. Libros de cabecera válidos sin búsqueda: Harrison 22.ª ed. 2025; Sabiston 21.ª ed. 2022; Schwartz 11.ª ed. 2019; Campbell-Walsh-Wein Urology 12.ª ed. 2020; Rockwood and Green's Fractures in Adults 10.ª ed. 2024; Bolognia Dermatology 5.ª ed. 2024; Fitzpatrick Atlas 9.ª ed. 2023; Kane Geriatría clínica 8.ª ed. 2018; DSM-5-TR 2022; Kaplan & Sadock Synopsis 12.ª ed. 2021. Guías: ATLS 10.ª ed. 2018, Tokio 2018, WSES (apendicitis 2020, diverticulitis 2020), ACG/AGA, EAU 2024, AUA, AAD, AGS Beers 2023, EWGSOP2 2019, ICOPE OMS 2017/2019, CDC STI 2021, IDSA, NICE, APA, CANMAT 2018, GPC MSP Ecuador cuando exista.
Cifras, cortes y dosis solo si estás seguro y son de guía; si dudas, verifícalo (PubMed) o quítalo. Cero marcas.

## Además
Escribe `refs/<k>_relampago.json`: lista de 12 «perlas relámpago» de una línea (≤25 palabras) con `{{ref:clave}}`, las más preguntables de tu especialidad (irán en la pestaña final de repaso de último minuto).

Valida al terminar: que cada `{{ref:x}}` usado exista en tu refs JSON; que no haya `style=`, `<style`, `...`, `VERIFICAR`; que las etiquetas cierren (python3 con html.parser). Informe final: 5 líneas.
