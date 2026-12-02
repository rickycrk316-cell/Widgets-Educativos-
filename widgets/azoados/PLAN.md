# Plan · Azoados elevados (Caso 1, 2.ª rotación)

Fuente de alcance: `fuentes/syllabus_quirurgica2_segunda_rotacion.md`, Caso 1 «Elevación aguda y crónica de los azoados» (azotemia prerrenal, renal, NTA, nefritis intersticial y azotemia crónica por diabetes, hipertensión y glomerulonefritis).

## Widget `elevacion_azoados` (v11, multi, tema `urologia`)

**Por qué multi.** Las cuatro entidades comparten una presentación de entrada: creatinina y urea elevadas. Ante ella hay que decidir, con la historia, la ecografía y la orina, cuál es el mecanismo. Cada una tiene mecanismo y manejo propios, lo que las hace entidades y no subtipos.

| Pestaña | Entidad | Lugar en el eje «antes, dentro, después del riñón; agudo o crónico» |
|---|---|---|
| `e1` Prerrenal | LRA prerrenal (azotemia prerrenal) | Antes del riñón: túbulo íntegro, perfusión baja. Principal: la más frecuente en el hospital. |
| `e2` Renal intrínseca | NTA, nefritis intersticial aguda, glomerulonefritis | Dentro del riñón: el parénquima está dañado. Aquí va el manejo escalonado de la hiperpotasemia. |
| `e3` Posrenal | LRA obstructiva | Después del riñón. **Amenaza**: reversible si se reconoce, pérdida de función si se omite la ecografía. |
| `e4` ERC | Enfermedad renal crónica (diabetes, HTA, glomerulonefritis) | Crónica: más de 3 meses; mapa G×A, complicaciones y nefroprotección. |

Eje de orden: de lo más agudo y reversible a lo crónico (prerrenal, intrínseca, posrenal, ERC).

**Dónde cae cada énfasis del estudiante.**
- Prerrenal frente a NTA con índices (BUN/Cr, FENa, FEUrea, Osm y Na urinarios, cilindros): `e1` (prerrenal) y `e2` (NTA); la tabla de contraste vive en `vis`.
- Hemodinámica glomerular (IECA/ARA-II sobre la eferente, AINE sobre la aferente, «triple whammy»): `e1` (cadena y diagrama) y retomada en `e4` (nefroprotección).
- Nefritis intersticial por fármacos: rama NIA de `e2`.
- Hiperpotasemia por pasos: segundo `ol.steps.tg` de «Tratamiento» en `e2`, con ejercicio «Ordenar»; `vis` remite a él.
- Complicaciones de la ERC, nefroprotección y diuréticos (tabla con «Mecanismo de acción»): `e4`.
- Fisiología renal del sílabo (filtración, transporte tubular, SRAA, concentración): solo lo que sirve para razonar, dentro de las cadenas.

**Fuera de alcance.** Diálisis y trasplante en detalle, tratamiento inmunosupresor de cada glomerulopatía y síndrome hepatorrenal quedan solo como remisión.
