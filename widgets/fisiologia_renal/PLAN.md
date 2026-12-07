# PLAN · Simulador de hemodinámica glomerular (IECA/ARA2 en LRA y ERC)

> Documento persistente del orquestador. Sobrevive a compactaciones: si retomas, lee esto primero
> y marca el estado en la tabla «Estado» del final. Caso del sílabo: 2.ª rotación, **Caso 1 —
> Elevación aguda y crónica de los azoados** (prerrequisitos: filtración, balance glomérulo-tubular,
> SRAA; farmacología de IECA, calcioantagonistas y diuréticos) — `fuentes/syllabus_quirurgica2_segunda_rotacion.md`.

## 0. Decisiones del usuario (2026-12-07)

| Pregunta | Respuesta |
|---|---|
| Formato | **Ambos**: HTML autocontenido en el repo + artefacto privado de claude.ai |
| Escenarios | **Todos**: fármacos (IECA, ARA2, AINE, iSGLT2, diurético, triple whammy), estados clínicos (hipovolemia, choque, estenosis bilateral de arteria renal, ICC, cirrosis), ERC y nefroprotección (hiperfiltración diabética, nefronas remanentes, proteinuria), autorregulación (PAM 40–200 mmHg) |
| Profundidad | **Cualitativo + números aproximados** (medidores con FSR, FPR, PGC, TFG, FF, creatinina) |
| Didáctica | **Todo**: casos guiados, recorrido paso a paso, «predice y comprueba», perlas de examen (PUCE, CACES, USMLE 1/2, MIR, ENARM) + tabla de fármacos con columna «Mecanismo de acción» |

## 1. Encaje en el repo

- Carpeta: `widgets/fisiologia_renal/`. Salida: `widgets/fisiologia_renal/Hemodinamica_glomerular_simulador.html`.
- **No es un widget v11 de partes**: el kit v11 prohíbe `<style>`/JS propios en las partes y un simulador
  con SVG animado los necesita. Es un HTML **autocontenido de un solo archivo**, fuera de `construir.py`,
  que respeta igualmente: `docs/DESIGN.md` (fuente del sistema, tarjetas 12–16 px, un acento, rojo/ámbar/verde
  solo con significado, modo oscuro automático), sin recursos remotos, sin `localStorage`, sin
  `position:fixed`, citas Vancouver `[n]`, **cero `[VERIFICAR EN FUENTE]`** (lo no confirmado se elimina),
  sin preguntas de opción múltiple (el «predice y comprueba» usa ↑/↓/= con explicación, no MCQ de examen).
- Acento: tema `urologia` (ámbar oscuro) no encaja con «flujo»; usar azul por defecto `#2F5BD3`
  + roles: sangre arterial `#C0362C`-familia solo en el diagrama, filtrado/orina ámbar, plasma azul.
- Fila nueva en `README.md`. Fuentes verificadas en `widgets/fisiologia_renal/fuentes.md`.

## 2. Fisiología que el simulador debe enseñar (núcleo 20/80)

1. **TFG = Kf × [(PGC − PBS) − (πGC − πBS)]**; πBS ≈ 0. Normal: FSR ≈ 1,1 L/min (≈ 20 % del GC),
   FPR ≈ 600–650 mL/min, TFG ≈ 120–125 mL/min, FF ≈ 20 %, PGC ≈ 55–60, PBS ≈ 15, π aferente ≈ 25 → eferente ≈ 31–35.
2. **Dos grifos en serie** alrededor del glomérulo:
   - Aferente ↑R → ↓FPR, ↓PGC, ↓TFG (FF ≈ =). Aferente ↓R → todo ↑.
   - Eferente ↑R → ↓FPR, ↑PGC, ↑TFG (leve) y ↑FF; constricción intensa → efecto **bifásico** (π sube tanto que la TFG cae).
   - Eferente ↓R (IECA/ARA2) → ↑/= FPR, ↓PGC, ↓TFG, ↓FF.
3. **Autorregulación** (PAM ≈ 80–180): miogénica (aferente) + retroalimentación tubuloglomerular
   (mácula densa → adenosina → constricción aferente). Fuera del rango, el flujo sigue a la presión.
4. **SRAA**: Ang II constriñe más la eferente (sostiene la TFG cuando cae la perfusión); prostaglandinas
   dilatan la aferente; simpático constriñe la aferente.
5. **Estados dependientes de Ang II** (hipovolemia, ICC, cirrosis, estenosis bilateral, riñón único con estenosis):
   ahí el IECA/ARA2 hace caer la TFG → **LRA prerrenal hemodinámica**. Con AINE + diurético = «triple whammy».
6. **ERC**: hiperfiltración por nefrona (diabetes, nefronas remanentes) = ↑PGC → proteinuria y esclerosis.
   IECA/ARA2 bajan la PGC → caída inicial de TFG (aceptable hasta ≈ 30 % de aumento de creatinina) a cambio
   de nefroprotección a largo plazo. iSGLT2 = contraste: constriñen la **aferente** vía mácula densa.
7. Lectura de laboratorio: creatinina ∝ 1/TFG en estado estable; prerrenal BUN/Cr > 20 y FENa < 1 %;
   NTA FENa > 2 %; hiperpotasemia con IECA/ARA2.

## 3. Modelo computacional (contrato para los ejecutores)

Módulo JS puro `Modelo` (sin DOM), un objeto de entrada → objeto de salida. Valores normalizados:

```
Entrada: { pam: 93, pVen: 4, hct: 0.45, ra: 0.43, re: 0.45, rv: 0.12,       // resistencias normalizadas (suma basal 1)
           kf: 10.5, pbs: 15, piA: 25, nefronas: 1.0, autorreg: true,
           modificadores: [ {id, ra:×, re:×, kf:×, pam:×, ...} ] }
Salida: { fsr, fpr, pgc, tfg, ff, piE, pnfMedia, creat, snTFG, indiceProteinuria,
          k: "normal|alto", bunCr: "<20|>20", fena: "<1 %|>2 %|—", raEf, reEf, alertas:[...] }
```

- Factores efectivos: `raEf = ra × Π(mod.ra)`, idem `re`, `kf`, `pam`.
- `rTot = raEf + reEf + rv`; `fsr = (pam − pVen) / rTot × (1100/89)` mL/min (89 = gradiente basal);
  `fpr = fsr × (1 − hct)`.
- `pgc = pVen + (pam − pVen) × (reEf + rv) / rTot` (≈ 55 basal).
- TFG por iteración (≤ 50 pasos, tolerancia 0,01): `ff = tfg/fpr`; `piE = piA / (1 − ff)`;
  `piMed = (piA + piE)/2`; `tfg = kf × max(0, pgc − pbs − piMed)`. Si `pgc − pbs − piE < 0` → equilibrio de filtración (alerta didáctica).
- **Autorregulación** (si `autorreg` y 80 ≤ pam ≤ 180): antes de calcular, ajustar `raEf` para que `fsr`
  quede en el valor basal (miogénico) y corregir con TFG→basal (RTG); `raEf` acotado a [0,15; 3]. Fuera del rango
  o con `autorreg:false` (NTA, ERC avanzada, anciano) no se ajusta.
- `creat = 0,9 × 125 / (tfg × nefronas)` (estado estable). `snTFG = tfg` (por nefrona); TFG total = `tfg × nefronas`.
- `indiceProteinuria = max(0, pgc − 55)` en escala 0–10 (cualitativo, rotulado como tal).
- **Pruebas obligatorias** (node, sin navegador): basal ≈ FSR 1100, FPR 605, PGC 55, TFG 125, FF 0,20 (±5 %);
  meseta de FSR con PAM 80–180 y autorregulación; IECA (re ×0,65) → PGC↓, TFG↓, FPR↑, FF↓; re ×1,5 → TFG↑ y
  re ×3 → TFG↓ (bifásico); hipovolemia + IECA → TFG cae > 25 %; + AINE → cae más; iSGLT2 en hiperfiltración → PGC↓.

### Tarjetas (modificadores; valores didácticos, el texto explica el porqué)

| Tarjeta | Efecto en el modelo | Notas didácticas |
|---|---|---|
| IECA | re ×0,65; K alto | ↓Ang II y ↑bradicinina (tos, angioedema) |
| ARA2 | re ×0,65; K alto | bloqueo AT1 |
| AINE | anula la dilatación aferente por PG (ra × 1,0 basal; × 1,5 si hay estado que la reclutó) | peligroso en estados PG-dependientes |
| iSGLT2 | ra ×1,25 (RTG) | ↓hiperfiltración |
| Diurético | pam ×0,93 y activa hipovolemia leve | contracción de volumen |
| Calcioantagonista dihidropiridínico | ra ×0,8 | contraste: dilata la aferente |
| Hipovolemia/deshidratación | pam ×0,8; re ×1,4 (Ang II); ra ×1,15 (simpático) y PG ra ×0,85 | prerrenal compensada |
| Choque | pam → 55; autorreg pierde rango | flujo sigue a presión |
| Estenosis bilateral de a. renal | pam renal ×0,6; re ×1,6 | TFG sostenida solo por Ang II |
| ICC / cirrosis | pam ×0,85; re ×1,4; ra ×1,1 | volumen circulante efectivo ↓ |
| Diabetes (hiperfiltración) | ra ×0,7; kf ×1,1 | ↑PGC → proteinuria |
| Nefronas remanentes | nefronas 0,4; ra ×0,65 | hiperfiltración compensadora |

## 4. Interfaz (inspiración: notion claro / linear oscuro, solo principios; tokens de `docs/DESIGN.md`)

- **Cabecera**: título, chip del caso del sílabo, navegación por pestañas: *Simulador · Recorrido · Casos · Fármacos y perlas · Fuentes*.
- **Simulador** (pestaña principal): 
  - Izquierda: **diagrama SVG** de la nefrona: arteria → aferente → ovillo glomerular dentro de la cápsula
    → eferente → capilares peritubulares; mácula densa marcada. Grosor de cada arteriola ∝ 1/R; partículas
    de sangre animadas con velocidad ∝ FSR; gotas de filtrado hacia la cápsula ∝ TFG; color/presión del ovillo ∝ PGC.
    Etiquetas de flechas ↑/↓ junto a cada arteriola tras un cambio.
  - Derecha: **medidores** (FSR, FPR, PGC, TFG, FF, creatinina, índice de proteinuria) con valor numérico siempre visible,
    delta frente a basal, y una mini-gráfica de la autorregulación (FSR y TFG vs PAM, línea) con el punto actual.
  - Abajo: **sliders** (PAM, R aferente, R eferente, Kf, PBS, nefronas) + interruptor de autorregulación.
  - **Bandeja de tarjetas arrastrables** (fármacos y estados) que se sueltan sobre el riñón; alternativa sin arrastre:
    botón «Aplicar» en cada tarjeta (WCAG 2.2) y teclado. Tarjetas activas como chips con ✕. Botón «Restablecer».
  - **Panel «¿Qué pasó?»**: explicación generada en lenguaje claro de la cadena causal del último cambio, con `aria-live="polite"`.
- **Predice y comprueba**: modo que, antes de aplicar una tarjeta, pide ↑/↓/= para FPR, PGC, TFG y FF; luego compara y explica.
- **Recorrido**: 7–8 pasos (aferente → PGC → Starling → eferente → mácula densa/RTG → SRAA → autorregulación → integración IECA)
  que resaltan la zona del SVG y fijan los controles.
- **Casos guiados** (3–4): 1) diabético con ERC G3a A3 que inicia IECA (creatinina sube 20 % → ¿suspender?);
  2) adulto mayor deshidratado con IECA + diurético + AINE (triple whammy → LRA); 3) hipertenso con estenosis bilateral
  que inicia ARA2; 4) choque séptico fuera del rango de autorregulación. Cada caso: enunciado → predicción → simulación → explicación → perla.
- **Fármacos y perlas**: tabla IECA, ARA2, AINE, iSGLT2, diuréticos, calcioantagonistas con columnas Fármaco · **Mecanismo de acción** ·
  Efecto en aferente/eferente · Efecto en TFG · Precauciones. Perlas etiquetadas (PUCE, CACES, USMLE 1/2, MIR, ENARM).
  Ordenar pasos (`li[data-paso]` tipo «Ordenar»): cadena de la LRA por triple whammy.
- Accesibilidad: foco visible 2 px, objetivos ≥ 24 px, `prefers-reduced-motion` (sin partículas, estado final), contraste ≥ 4,5:1,
  todo arrastre con alternativa de un clic, roles ARIA en pestañas y sliders con `aria-valuetext`.

## 5. Plan de ejecución (orquestador Opus → ejecutores)

| # | Tarea | Ejecutor | Depende de | Entregable |
|---|---|---|---|---|
| E0 | Investigación de fisiología y evidencia (PubMed/Consensus) | sonnet | — | `fuentes.md` con citas Vancouver verificadas (PMID/DOI) |
| E0b | Cerrar huecos de evidencia (`fuentes.md` §Pendiente) | sonnet | E0 | `fuentes.md` actualizado |
| E1 | Análisis de los repos de diseño | haiku | — | resumen (hecho, integrado en §4) |
| E2 | Motor `Modelo` + pruebas node | sonnet | §3 | `src/modelo.js`, `src/modelo.test.js` (pasan) |
| E3 | Esqueleto HTML/CSS + SVG animado + medidores + sliders | sonnet | §3 contrato (paralelo a E2 con stub) | `src/ui.html`, `src/estilos.css`, `src/ui.js` |
| E4 | Tarjetas arrastrables, predice-y-comprueba, panel «¿Qué pasó?» | sonnet | E2, E3 | `src/interaccion.js` |
| E5 | Contenido: recorrido, casos, tabla de fármacos, perlas, ordenar, fuentes | sonnet | E0 | `src/contenido.js` (datos) |
| E6 | Ensamblador → 1 HTML autocontenido + chequeo de reglas (sin remotos, sin `localStorage`, sin `[VERIFICAR`, citas `[n]` ↔ lista) | haiku | E2–E5 | `ensamblar.py`, HTML final |
| E7 | Prueba en Chromium (Playwright de `/opt/pw-browsers`): sin errores de consola, capturas claro/oscuro/móvil, arrastre y teclado | haiku | E6 | capturas en scratchpad |
| E8 | Revisión del orquestador (fisiología, coherencia de números, didáctica) + correcciones | opus | E7 | — |
| E9 | Fila en `README.md`, commit + push a `claude/nice-gates-y4shjr`, publicar artefacto privado | opus/haiku | E8 | enlace |

Reglas para todo ejecutor: leer este PLAN y `docs/DESIGN.md`; no leer `kit/`; no inventar cifras ni citas;
cada cifra clínica lleva `[n]` de `fuentes.md`; los valores del modelo se rotulan «aproximados/didácticos».

## 5b. Decisiones tras E0b (orquestador)

- Cifras normales humanas sin fuente → el simulador las muestra solo como **«valores del modelo (aproximados, didácticos)»**, nunca como dato clínico citado. Marco de cálculo citado: Deen WM, Robertson CR, Brenner BM. A model of glomerular ultrafiltration in the rat. Am J Physiol. 1972;223(5):1178-83. PMID 4654350 (añadir a fuentes como ref. 30).
- Efecto bifásico de la eferente: **no se enseña como hecho**; el slider existe, y el panel solo explica la lógica de Starling (↑π a lo largo del capilar cuando cae el FPR) sin afirmar la curva.
- Se eliminan FENa > 2 % y BUN/Cr > 20; se usa FENa < 1 % (refs 23, 28) y la baja precisión de urea/creatinina (ref. 29).
- Citas en `src/contenido.js` como `{{ref:N}}` con la numeración de `fuentes.md`; E6 las renumera por primera aparición (Vancouver).

## 6. Estado

| Paso | Estado |
|---|---|
| E0, E0b | hecho → `fuentes.md` (30 refs con PMID; §5b) |
| E1 | hecho (§4) |
| E2 | hecho (modelo con tono Ang II separado; `pamEf`; 12 pruebas) |
| E3 | hecho + correcciones visuales (PAM efectiva, pestañas móvil, SVG, contraste oscuro) |
| E4 | hecho (interaccion.js, referencias.js) |
| E5 | hecho (contenido.js) |
| E6+E7 | hecho (`ensamblar.py`; 8/8 pruebas Playwright, 0 errores) |
| E8 | hecho: calibración (hipovolemia PAM ×0,85, diurético ×0,97, choque 62, estenosis ×0,82/Ang II 1,3); `tema.js` para `data-theme` del visor; meta `claude:search` |
| E9 | hecho: fila en README; artefacto privado publicado (slug 18ebd3a0-0af0-4f03-9515-d5c3e258cbf9, https://claude.ai/artifact/45VHwVDDRYp1fX4JwJ6n2L) |

Para republicar tras cambios: `python3 widgets/fisiologia_renal/ensamblar.py` y `publish_files` con ese slug y la versión vigente (`get_artifact`).
