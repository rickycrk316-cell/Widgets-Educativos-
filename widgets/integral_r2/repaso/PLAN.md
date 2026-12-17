# Repaso dirigido · Integral R2 (widget de cramming, modo libre)

Fuente: intento 1 del simulador (`../intento1.json`, preguntas en `../preguntas/`): 40/50, 30 min.
Por caso: C1 6/10 · C2 4/4 · C3 4/6 · C4 5/7 · C5 6/6 · C6 6/7 · C7 5/6 · C8 4/4.
Patrón de error: (1) fármacos en contexto (IECA en ERC, alza de creatinina con IECA, betabloqueador en cocaína, acamprosato en cirrosis, antipsicóticos en Lewy); (2) interpretación de labs (FEUrea con diuréticos, complemento en GN); (3) límites de clasificaciones (Fried, NPIAP, bipolar I vs II).
Modo libre: skill `widget-ensenanza` §15 (artefacto fuera del kit v11; veracidad y cero marcas siguen rigiendo).

## Bloques (orden = prioridad por rendimiento esperado)
| Bloque | Archivo | Fallos que abre | Además (núcleo + subtemas sin pregunta) |
|---|---|---|---|
| B1 Azoados | bloques/b1_azoados.html | C1-06, C1-07, C1-09, C1-10 | prerrenal/renal/posrenal (índices: FENa, FEUrea, BUN/Cr, osmolalidad y Na urinario, sedimento), NTA vs NIA, KDIGO LRA y ERC (G y A), ERC diabética/HTA, GN nefrítica vs nefrótica con complemento, fármacos (IECA/ARA II, diuréticos, calcioantagonistas: tabla con mecanismo de acción), ordenar: abordaje de la LRA |
| B2 Geriatría + derma | bloques/b2_geriatria_derma.html | C3-02, C3-05 | Fried (5 criterios, 0/1–2/≥3), NPIAP estadios 1–4 + inestadificable + tejido profundo, escalas (Barthel, Lawton, MMSE, GDS-15, MNA, Tinetti, TUG, ECOG: tabla de cortes), desnutrición (MNA), iatrogenia y polifarmacia (Beers/STOPP), demografía y teorías del envejecimiento (solo lo sostenible), derma: semiología primaria/secundaria, atópica, seborreica, potencia de corticoides tópicos |
| B3 Psiquiatría | bloques/b3_psiquiatria.html | C4-04, C4-07, C6-05, C7-02 | cocaína y simpaticomiméticos (BZD primero, evitar betabloqueador), fármacos anti-recaída del alcohol (naltrexona, acamprosato, disulfiram: mecanismo, contraindicaciones), intoxicación alcohólica aguda, cannabis, neurobiología de la adicción (dopamina mesolímbica, tolerancia, inversión de la tolerancia), Lewy vs Parkinson-demencia vs Alzheimer (regla del año, McKeith 2017), bipolar I vs II vs ciclotimia (duraciones), ordenar: manejo del dolor torácico por cocaína |

## Contrato de fragmento (cada bloque)
- Un `<section id="bN" data-titulo="…">` sin `<style>`, `<script>`, estilos en línea, imágenes remotas.
- `<div class="nucleo"><h3>Núcleo</h3><ul>…5–8 viñetas 20/80…</ul></div>` al inicio.
- Por cada fallo: `<div class="fallo" data-id="C1-06"><p class="fq">situación resumida</p><p class="ft">Elegiste: …</p><p class="fc">Correcta: …</p><p class="fr"><b>Regla:</b> … (por qué tu opción era la trampa)</p></div>`.
- Subtemas con `<h3>`, `<p>`, `<ul>`, `<table>` (fármacos con columna «Mecanismo de acción»). Comparaciones como tabla, no prosa.
- Perlas: `<aside class="perla" data-x="PUCE|CACES|USMLE|MIR|ENARM">…</aside>` (6–10 por bloque).
- Ordenar: `<ol class="ord" data-t="título">` con `<li>` en el orden CORRECTO (la página los mezcla), 1–2 por bloque.
- Recuerdo activo: `<details class="rc"><summary>pregunta corta</summary><p>respuesta</p></details>` (10–15 por bloque; incluye una por cada fallo).
- Citas `[n]` en texto; al final `<ol class="refs">` en Vancouver (numeración propia del bloque). Cero `[VERIFICAR EN FUENTE]`: lo dudoso se verifica (PubMed/Consensus/web) o se elimina.

## Pasos
1. [orquestador] Plan + intento guardado. ✔ Skill: §15 modo libre añadida y empaquetada. ✔
2. [3× Sonnet, paralelo] Bloques B1, B2, B3.
3. [Sonnet] Página: `plantilla.html` + `construir_repaso.py` → `index.html` (cabecera con diagnóstico, chips de navegación, ordenar con comprobación, tarjetas con «Lo sé / Repasar», Ronda final mezclada, progreso en db `progreso/estado`).
4. [Sonnet verificador] Cifras y umbrales que cambian conducta contra PubMed/fuente; [Haiku] lint del contrato.
5. [orquestador] Construir, probar, publicar artefacto, declarar db, commit.

## Estado
- Hecho: 3 bloques (10 fallos, 27 perlas, 42 tarjetas, 4 ordenar), verificación 14 grupos de datos (0 contradichos), prueba 390/1180 px sin errores.
- Artefacto: slug `6ab357b8-0bb3-4fb8-a33b-558b97fcdc7e` · https://claude.ai/artifact/EBCXSDhcv6TYJFm9DmzoXK · db doc `progreso/estado`.
- Siguiente: leer progreso (tarjetas «rep») y 2.º intento del simulador para un ajuste fino.
