# PLAN · «Fisiología renal desde cero» (lección para la primera clase)

> Pedido del usuario (2026-12-07): el simulador avanzado (`../Hemodinamica_glomerular_simulador.html`) es
> demasiado. Quiere algo que enseñe **lo básico**, asumiendo que es **la primera vez** que ve fisiología renal.
> **Solo fisiología**: sin fármacos, sin enfermedades, sin laboratorio clínico. Guion del orquestador; los ejecutores lo construyen.

## Principios didácticos

1. **Una idea por pantalla.** 8 lecciones cortas en orden; avanzar con «Siguiente», barra de progreso arriba.
2. **Analogía primero, término técnico después.** Cada concepto entra con una imagen cotidiana y luego se nombra
   («colador» → filtración glomerular; «grifos» → arteriolas). El término técnico se resalta y queda en el glosario.
3. **Tocar para entender.** Cada lección tiene **una** interacción simple (máx. 1–2 controles), nunca un panel de 6 deslizadores.
4. **Cifras mínimas y redondas.** Solo las de `fuentes_basico.md`; las demás se omiten. Sin ecuaciones con símbolos hasta la lección 5, y ahí solo en palabras + una versión con símbolos plegada («Ver la fórmula»).
5. **Comprobar al final de cada lección** con 1 pregunta de predicción ↑/↓/= o de ordenar/emparejar (no opción múltiple, regla del repo), con explicación al responder.
6. **Lenguaje:** frases cortas, segunda persona, español neutro; nada de «obviamente».

## Las 8 lecciones

| # | Título | Idea clave (lo que debe quedar) | Analogía | Interacción | Comprobación |
|---|---|---|---|---|---|
| 1 | ¿Para qué sirve el riñón? | Limpia la sangre: saca desechos y el exceso de agua y sales, y guarda lo útil. También ayuda a controlar la presión arterial | Una planta depuradora | Tarjetas «sale en la orina / se queda en la sangre» (urea, agua de sobra, glucosa, proteínas, sal de sobra, glóbulos rojos) para clasificar | La propia clasificación, con explicación |
| 2 | La nefrona, la unidad que trabaja | Cada riñón tiene muchísimas nefronas (cifra de fuentes). Partes: glomérulo + cápsula de Bowman (filtro) y túbulo (ajuste fino) | Una fábrica con un filtro a la entrada y una cinta de clasificación | SVG de la nefrona: tocar cada parte muestra nombre + una frase | Emparejar parte ↔ función |
| 3 | El camino de la sangre | Arteria renal → **arteriola aferente** (entra) → **glomérulo** (ovillo de capilares) → **arteriola eferente** (sale) → capilares peritubulares → vena. Lo raro y clave: el glomérulo está **entre dos arteriolas** | Un ovillo de manguera entre dos grifos | Botón «Ver el recorrido»: una gota de sangre animada recorre el camino, con cada tramo rotulado al pasar (modo paso a paso disponible) | Ordenar los 5 tramos |
| 4 | Los 3 pasos para hacer orina | **Filtración** (glomérulo → cápsula), **reabsorción** (túbulo → sangre: casi todo vuelve), **secreción** (sangre → túbulo). Orina = filtrado − reabsorbido + secretado. Cifras: filtrado por día vs orina por día (de fuentes) | Colar la sopa y luego rescatar del colador lo que sirve | Tres botones que animan cada flecha en el SVG; contador de «litros filtrados» vs «litros de orina» | Clasificar ejemplos en filtración/reabsorción/secreción |
| 5 | ¿Qué empuja el filtrado? | La **presión de la sangre** dentro del glomérulo empuja el líquido hacia fuera; dos cosas frenan: la **presión dentro de la cápsula** y las **proteínas del plasma** que «tiran» del agua hacia dentro. Lo que queda es la presión neta de filtración | Empujar una puerta mientras dos personas empujan del otro lado | Tres flechas con tamaño ajustable (un control por fuerza, valores cualitativos poco/normal/mucho) y una flecha neta que cambia; si la neta llega a 0, no hay filtración. «Ver la fórmula» plegado (Starling) | Predicción ↑/↓/=: si sube la presión en el glomérulo, ¿qué le pasa a la filtración? |
| 6 | Los dos grifos | Cerrar el grifo de **entrada** (aferente) → llega menos sangre y menos presión → **menos filtración**. Cerrar el grifo de **salida** (eferente) → la sangre se «embalsa» en el glomérulo → **más presión** → la filtración se mantiene o sube (aunque pase menos sangre) | Grifos antes y después de una manguera con agujeritos | Dos interruptores de tres posiciones (abierto/normal/cerrado) para aferente y eferente; el SVG cambia el grosor y se ve un manómetro del glomérulo + «filtración: ↑/↓/=» | Predicción para 4 combinaciones |
| 7 | El riñón se protege solo: autorregulación | Aunque la presión arterial cambie bastante (rango de fuentes), el riñón mantiene casi constante su flujo y su filtración. Dos mecanismos: **reflejo miogénico** (la aferente se contrae al estirarse) y **retroalimentación tubuloglomerular** (la **mácula densa** «prueba» la sal que llega y avisa a la aferente) | Un termostato | Un deslizador de presión arterial; dos barras (flujo y filtración) que se quedan quietas dentro del rango y se mueven fuera; la aferente se ve cerrarse/abrirse sola; nota breve de cada mecanismo al activarse | Predicción: ¿qué hace la aferente si sube la presión? |
| 8 | El sistema renina-angiotensina-aldosterona (versión 1) | Si llega poca sangre/sal: el riñón libera **renina** → se forma **angiotensina II** → contrae vasos (más la **eferente**: sostiene la filtración) y estimula **aldosterona** (guardar sal y agua). Resultado: sube la presión y se protege la filtración | Una alarma que sube la presión del sistema | Cadena animada de 5 eslabones que se encienden uno a uno con «Siguiente eslabón» | Ordenar la cadena |

Cierre: pantalla «Lo que ya sabes» (8 frases, una por lección) + **glosario** (aferente, eferente, glomérulo, cápsula de Bowman, túbulo, filtración glomerular/TFG, reabsorción, secreción, mácula densa, autorregulación, renina, angiotensina II, aldosterona) + una línea: «Cuando te sientas cómodo, el simulador avanzado aplica estas ideas a fármacos y enfermedades».

## Diseño

- HTML autocontenido de un archivo: `widgets/fisiologia_renal/basico/Fisiologia_renal_desde_cero.html`, fuentes en `basico/src/`
  (`estilos.css`, `leccion.html`, `app.js`) y ensamblador `basico/ensamblar.py` (puede reutilizar el patrón de `../ensamblar.py`, con su meta `claude:search` y `tema.js` para `data-theme`).
- `docs/DESIGN.md`: fuente del sistema, tarjetas 12–16 px, acento azul `#2F5BD3`, rojo = sangre en el dibujo (no alarma decorativa), ámbar = filtrado/orina, modo oscuro, `prefers-reduced-motion`.
- La misma estética de nefrona que el simulador avanzado, pero **más grande y más simple** (menos etiquetas a la vez).
- Navegación: lista lateral de lecciones en escritorio (chips arriba en móvil) + Anterior/Siguiente; ancla `#leccion-N` en el hash.
- Accesible: todo por teclado, objetivos ≥ 44 px, foco visible, `aria-live` en las explicaciones, alternativa sin arrastre (botones) para clasificar y ordenar.
- Reglas del repo: sin recursos remotos, sin `localStorage`, sin `position:fixed`, cifras con `[n]` Vancouver, cero `[VERIFICAR`, sin opción múltiple.

## Estado

| Paso | Ejecutor | Estado |
|---|---|---|
| E0c Verificar cifras básicas → `fuentes_basico.md` | sonnet | hecho (TFG 125, FF 23±5 %, ~1 millón de nefronas, 180 L/d vs 1–2 L/d) |
| B1 Construir la lección completa (src + ensamblador + HTML) | sonnet | hecho (+ arreglo SVG lección 5 y chip móvil) |
| B2 Prueba en navegador y capturas | sonnet (dentro de B1) | hecho: 0 errores, 8 comprobaciones |
| B3 Revisión didáctica del orquestador, commit, publicar artefacto | opus | hecho: artefacto privado slug ccfa7746-d581-4e13-89ad-01b01beb74b2, https://claude.ai/artifact/SK5EnZnLUE12kX3ts4kgru |
