/* Contenido didáctico del simulador de hemodinámica glomerular. Solo datos.
   Citas {{ref:N}} = numeración de fuentes.md. Valores del modelo: aproximados y didácticos. */
const Contenido = {
  recorrido: [
    { titulo: '1. La arteriola aferente: la entrada',
      texto: 'La arteriola aferente lleva la sangre al ovillo. Su tono depende de la respuesta miogénica, de la retroalimentación tubuloglomerular, del simpático y de las prostaglandinas {{ref:1}}{{ref:2}}. Si se contrae, entra menos flujo plasmático (FPR) y la presión del capilar glomerular (PGC) baja; si se dilata, ocurre lo contrario.',
      resaltar: 'aferente', ajustes: { ra: 1.5 } },
    { titulo: '2. La presión del capilar glomerular (PGC)',
      texto: 'La PGC es la fuerza que empuja el plasma hacia la cápsula. Depende del reparto de resistencias: en este modelo, cuanto mayor es la resistencia posterior al ovillo respecto de la anterior, más alta es la PGC. Es la variable que explica casi todo lo que sigue {{ref:1}}.',
      resaltar: 'glomerulo', ajustes: { ra: 1.0 } },
    { titulo: '3. Starling en el capilar glomerular',
      texto: 'La filtración sigue el equilibrio de fuerzas de Starling: TFG = Kf × [(PGC − PBS) − (presión oncótica del capilar)] {{ref:30}}. A medida que el plasma pierde agua, las proteínas se concentran y la presión oncótica sube a lo largo del capilar. Si el FPR cae, la fracción filtrada aumenta y la oncótica sube más rápido; el filtrado se frena.',
      resaltar: 'capsula', ajustes: { kf: 10.5 } },
    { titulo: '4. La arteriola eferente: la salida',
      texto: 'La angiotensina II contrae mucho más la eferente que la aferente {{ref:3}}{{ref:4}}. Al estrechar la salida, la PGC sube y la TFG se sostiene aunque caiga la perfusión. Al dilatarla (IECA, ARA2), la PGC baja y la fracción filtrada disminuye.',
      resaltar: 'eferente', ajustes: { re: 0.65 } },
    { titulo: '5. Mácula densa y retroalimentación tubuloglomerular',
      texto: 'La mácula densa detecta la carga tubular que llega al túbulo distal y, si es alta, libera señales (adenosina) que contraen la aferente del mismo nefrón, lo que reduce PGC y TFG {{ref:2}}. Los iSGLT2 aumentan el aporte distal de sodio y, por este mecanismo, constriñen la aferente {{ref:20}}{{ref:21}}.',
      resaltar: 'macula', ajustes: { ra: 1.25 } },
    { titulo: '6. SRAA y prostaglandinas: dos sostenes de la TFG',
      texto: 'Cuando cae la perfusión renal, la angiotensina II contrae la eferente y las prostaglandinas dilatan la aferente; ambas preservan la TFG {{ref:5}}{{ref:6}}. Por eso los IECA/ARA2 (quitan el sostén eferente) y los AINE (quitan el sostén aferente) son peligrosos en estados de hipoperfusión.',
      resaltar: 'peritubular', ajustes: { tarjetas: ['hipovolemia'] } },
    { titulo: '7. Autorregulación',
      texto: 'Entre aproximadamente 80 y 180 mmHg de presión de perfusión, el flujo y la TFG se mantienen casi constantes por la respuesta miogénica y la retroalimentación tubuloglomerular {{ref:2}}. Fuera de ese rango, el flujo sigue a la presión, como ocurre en el choque.',
      resaltar: 'aferente', ajustes: { autorreg: true } },
    { titulo: '8. Integración: IECA/ARA2 en ERC frente a LRA',
      texto: 'En ERC con proteinuria e hiperfiltración, bajar la PGC protege a largo plazo {{ref:9}}{{ref:10}}{{ref:19}}; un aumento de creatinina de hasta 30 % que se estabiliza en los primeros 2 meses se asocia a preservación renal {{ref:24}}. En estados dependientes de angiotensina II (hipovolemia, estenosis bilateral, insuficiencia cardiaca), la misma maniobra tumba la TFG y produce LRA prerrenal hemodinámica {{ref:5}}.',
      resaltar: 'eferente', ajustes: { tarjetas: ['diabetes', 'ieca'] } }
  ],

  casos: [
    { id: 'caso-erc-ieca',
      titulo: 'Diabético con ERC y proteinuria que inicia IECA',
      enunciado: 'Hombre de 58 años con diabetes tipo 2, enfermedad renal crónica y proteinuria. Se inicia un IECA. A las dos semanas la creatinina sube cerca de 20 % respecto de la basal y el potasio es normal. El residente propone suspender el fármaco.',
      tarjetas: ['diabetes', 'remanentes', 'ieca'],
      ajustes: {},
      predicciones: [
        { variable: 'fpr', esperado: '↑' },
        { variable: 'pgc', esperado: '↓' },
        { variable: 'tfg', esperado: '↓' },
        { variable: 'ff', esperado: '↓' }
      ],
      explicacion: 'La hiperfiltración diabética mantiene una PGC alta. El IECA dilata la eferente: baja la PGC, la fracción filtrada y la TFG por nefrona, y la creatinina sube de forma moderada. Ese descenso hemodinámico inicial es esperable. Un aumento de creatinina de hasta 30 % que se estabiliza en los primeros 2 meses se asocia a preservación renal a largo plazo; se suspende si sube más de 30 % o si el potasio llega a 5,6 mmol/L o más {{ref:24}}. La protección frente a la progresión está demostrada en nefropatía diabética {{ref:9}}{{ref:10}}{{ref:27}}, y suspender el bloqueo del SRAA en ERC avanzada no mejoró la TFG a 3 años {{ref:13}}.',
      perla: { examen: 'USMLE 2', texto: 'Tras iniciar un IECA/ARA2 en ERC, una subida de creatinina de hasta 30 % que se estabiliza no es motivo para suspender: controlar creatinina y potasio en las primeras semanas {{ref:24}}.' } },

    { id: 'caso-triple',
      titulo: 'Adulto mayor deshidratado con IECA + diurético + AINE',
      enunciado: 'Mujer de 76 años con hipertensión tratada con IECA y diurético. Por una lumbalgia toma un AINE varios días, con diarrea y poca ingesta de líquidos. Llega con hipotensión, oliguria y creatinina elevada.',
      tarjetas: ['hipovolemia', 'diuretico', 'ieca', 'aine'],
      ajustes: {},
      predicciones: [
        { variable: 'fpr', esperado: '↓' },
        { variable: 'pgc', esperado: '↓' },
        { variable: 'tfg', esperado: '↓' }
      ],
      explicacion: 'La contracción de volumen baja la perfusión y activa la angiotensina II y las prostaglandinas, que sostienen la TFG. El IECA quita la contracción eferente y el AINE quita la dilatación aferente: se pierden los dos sostenes a la vez y la PGC cae. La asociación de diurético, bloqueo del SRAA y AINE se conoce como «triple whammy» y se asocia a mayor riesgo de LRA {{ref:7}}{{ref:8}}. Cuadro hemodinámico prerrenal: suele revertir al suspender los fármacos y reponer volumen.',
      perla: { examen: 'MIR', texto: 'Ante LRA con diurético + IECA/ARA2 + AINE, el primer paso es suspender los tres y reponer volumen; el AINE retira la vasodilatación aferente protectora {{ref:5}}{{ref:7}}.' } },

    { id: 'caso-estenosis',
      titulo: 'Hipertenso con estenosis bilateral que inicia ARA2',
      enunciado: 'Hombre de 67 años con hipertensión de difícil control y aterosclerosis difusa. Se diagnostica estenosis bilateral de arteria renal y se inicia un ARA2. A los pocos días la creatinina se eleva de forma marcada.',
      tarjetas: ['estenosis', 'ara2'],
      ajustes: {},
      predicciones: [
        { variable: 'pgc', esperado: '↓' },
        { variable: 'tfg', esperado: '↓' }
      ],
      explicacion: 'Con estenosis bilateral la presión de perfusión posestenótica es baja y la TFG depende de la contracción eferente por angiotensina II {{ref:3}}{{ref:5}}. Al bloquear el receptor AT1 se dilata la eferente, la PGC cae por debajo de lo que sostiene la filtración y la TFG disminuye. Es el prototipo de estado dependiente de angiotensina II.',
      perla: { examen: 'ENARM', texto: 'Una elevación brusca de creatinina tras iniciar IECA/ARA2 sugiere estenosis bilateral de arteria renal (o riñón único con estenosis): la TFG dependía de la angiotensina II {{ref:5}}.' } },

    { id: 'caso-choque',
      titulo: 'Choque séptico fuera del rango de autorregulación',
      enunciado: 'Mujer de 45 años con sepsis de foco abdominal, presión arterial media de 55 mmHg y oliguria. La creatinina sube durante las siguientes horas.',
      tarjetas: ['choque'],
      ajustes: {},
      predicciones: [
        { variable: 'fpr', esperado: '↓' },
        { variable: 'pgc', esperado: '↓' },
        { variable: 'tfg', esperado: '↓' }
      ],
      explicacion: 'La autorregulación mantiene el flujo y la TFG solo dentro de un rango de presión de perfusión {{ref:2}}. Por debajo de ese rango el flujo sigue a la presión: cae el FPR, cae la PGC y la filtración se reduce. El tratamiento es restaurar la perfusión; en este escenario no conviene añadir fármacos que quiten los sostenes de la TFG {{ref:5}}.',
      perla: { examen: 'USMLE 1', texto: 'Con presión arterial media por debajo del límite inferior de autorregulación, la TFG pasa a depender de la presión de perfusión {{ref:2}}.' } }
  ],

  farmacos: [
    { farmaco: 'IECA',
      mecanismo: 'Inhibe la enzima convertidora: baja la angiotensina II y aumenta la bradicinina.',
      aferente: 'Sin cambio directo',
      eferente: 'Dilata',
      tfg: 'Baja la PGC; descenso hemodinámico inicial de la TFG {{ref:24}}',
      precauciones: 'Hiperpotasemia {{ref:25}}{{ref:26}}; LRA en estados dependientes de angiotensina II {{ref:5}}; tos y angioedema por bradicinina.' },
    { farmaco: 'ARA2',
      mecanismo: 'Bloquea el receptor AT1 de la angiotensina II.',
      aferente: 'Sin cambio directo',
      eferente: 'Dilata',
      tfg: 'Baja la PGC; descenso hemodinámico inicial de la TFG {{ref:24}}',
      precauciones: 'Hiperpotasemia {{ref:25}}{{ref:26}}; LRA en estenosis bilateral o hipovolemia {{ref:5}}; sin tos por bradicinina.' },
    { farmaco: 'AINE',
      mecanismo: 'Inhibe la ciclooxigenasa y reduce las prostaglandinas vasodilatadoras.',
      aferente: 'Contrae (quita la dilatación por prostaglandinas) {{ref:4}}',
      eferente: 'Sin cambio directo',
      tfg: 'Baja la PGC y la TFG si la aferente dependía de prostaglandinas {{ref:5}}',
      precauciones: 'Riesgo de LRA con diurético y bloqueo del SRAA («triple whammy») {{ref:7}}; evitar en hipovolemia, ICC y ERC.' },
    { farmaco: 'iSGLT2',
      mecanismo: 'Inhibe el cotransportador sodio-glucosa 2 proximal: aumenta el sodio que llega a la mácula densa.',
      aferente: 'Contrae por retroalimentación tubuloglomerular {{ref:20}}',
      eferente: 'Sin cambio directo',
      tfg: 'Baja la hiperfiltración; en hiperfiltración diabética la TFG descendió de 172 a 139 mL/min/1,73 m² {{ref:20}}',
      precauciones: 'Descenso inicial esperado de la TFG; el riesgo de hiperpotasemia fue menor que con IECA/ARA2 + antagonista mineralocorticoide {{ref:25}}.' },
    { farmaco: 'Diurético de asa / tiazida',
      mecanismo: 'Bloquea el cotransportador Na-K-2Cl (asa) o Na-Cl (tiazida) y favorece la natriuresis.',
      aferente: 'Indirecto: contracción de volumen activa simpático y angiotensina II',
      eferente: 'Indirecto: la angiotensina II la contrae',
      tfg: 'Puede bajar la perfusión y la TFG por contracción de volumen {{ref:5}}',
      precauciones: 'Con IECA/ARA2 y AINE aumenta el riesgo de LRA {{ref:7}}; con diuréticos, el FENa pierde especificidad {{ref:23}}.' },
    { farmaco: 'Calcioantagonista dihidropiridínico',
      mecanismo: 'Bloquea los canales de calcio tipo L del músculo liso arteriolar.',
      aferente: 'Dilata (bloquea la respuesta miogénica) {{ref:2}}',
      eferente: 'Poco efecto',
      tfg: 'Transmite más presión al ovillo: puede aumentar la PGC si no hay dilatación eferente',
      precauciones: 'Menor protección frente a la progresión de la nefropatía diabética que el bloqueo del SRAA {{ref:27}}.' }
  ],

  perlas: [
    { examen: 'PUCE', texto: 'La TFG depende del balance entre la presión hidrostática del capilar glomerular y la presión oncótica; las dos arteriolas controlan esa presión {{ref:1}}{{ref:30}}.' },
    { examen: 'CACES', texto: 'IECA y ARA2 dilatan la arteriola eferente, bajan la PGC y producen un descenso inicial esperable de la TFG {{ref:3}}{{ref:24}}.' },
    { examen: 'USMLE 1', texto: 'La angiotensina II contrae mucho más la eferente que la aferente; las prostaglandinas y el óxido nítrico atenúan su efecto en la aferente {{ref:3}}{{ref:4}}.' },
    { examen: 'USMLE 2', texto: 'Tras iniciar IECA/ARA2, una subida de creatinina de hasta 30 % que se estabiliza en los primeros 2 meses se asocia a preservación renal; suspender si sube más de 30 % o si el potasio es 5,6 mmol/L o más {{ref:24}}.' },
    { examen: 'MIR', texto: 'Diurético + IECA/ARA2 + AINE («triple whammy») se asocia a mayor riesgo de LRA {{ref:7}}.' },
    { examen: 'ENARM', texto: 'En estenosis bilateral de arteria renal, un IECA/ARA2 puede precipitar LRA porque la TFG depende de la contracción eferente por angiotensina II {{ref:5}}.' },
    { examen: 'PUCE', texto: 'En nefropatía diabética el bloqueo del SRAA reduce la progresión: captopril en DM1 {{ref:9}}, losartán {{ref:10}} e irbesartán {{ref:27}} en DM2.' },
    { examen: 'USMLE 1', texto: 'Hiperfiltración: el aumento de PGC y del flujo por nefrona en nefronas remanentes o en diabetes precede a la esclerosis; el IECA baja la PGC {{ref:18}}{{ref:19}}.' },
    { examen: 'CACES', texto: 'Los iSGLT2 contraen la aferente por retroalimentación tubuloglomerular y reducen la hiperfiltración {{ref:20}}{{ref:21}}.' },
    { examen: 'MIR', texto: 'FENa menor de 1 % orienta a causa prerrenal, pero con diuréticos pierde especificidad {{ref:23}}; la relación urea/creatinina distingue mal la azoemia prerrenal {{ref:29}}.' },
    { examen: 'USMLE 2', texto: 'Suspender el bloqueo del SRAA en ERC con TFGe menor de 30 no mejoró la TFG a 3 años {{ref:13}}.' },
    { examen: 'ENARM', texto: 'IECA/ARA2 y antagonista mineralocorticoide juntos elevan la incidencia de hiperpotasemia en ERC o insuficiencia cardiaca {{ref:25}}.' }
  ],

  ordenar: {
    titulo: 'Cadena de la LRA por triple whammy',
    pasos: [
      'El diurético y la pérdida de líquidos reducen el volumen circulante efectivo y la perfusión renal.',
      'Se activan la angiotensina II y las prostaglandinas, que sostienen la TFG {{ref:5}}{{ref:6}}.',
      'El IECA o ARA2 dilata la eferente y la PGC cae {{ref:3}}.',
      'El AINE bloquea las prostaglandinas y la aferente se contrae {{ref:4}}.',
      'La PGC cae por debajo de lo necesario para filtrar y la TFG disminuye.',
      'La creatinina sube: LRA prerrenal hemodinámica {{ref:7}}.'
    ]
  },

  explicaciones: {
    ieca: 'El IECA baja la angiotensina II, así que la eferente se dilata. Con menos resistencia a la salida, la PGC y la fracción filtrada bajan y la TFG por nefrona disminuye. En ERC con hiperfiltración este descenso es el mecanismo de la nefroprotección {{ref:19}}; en estados dependientes de angiotensina II puede causar LRA {{ref:5}}.',
    ara2: 'El ARA2 bloquea el receptor AT1 y obtiene el mismo efecto hemodinámico que el IECA: dilata la eferente, baja la PGC y la TFG. No aumenta la bradicinina, por eso no produce tos.',
    aine: 'El AINE inhibe las prostaglandinas, que dilatan la aferente {{ref:4}}. Al contraerse la aferente entra menos plasma, cae la PGC y baja la TFG. El efecto es marcado si la aferente dependía de prostaglandinas, como en hipovolemia o insuficiencia cardiaca {{ref:5}}.',
    isglt2: 'El iSGLT2 aumenta el sodio que llega a la mácula densa, que contrae la aferente por retroalimentación tubuloglomerular {{ref:20}}. Baja la PGC y reduce la hiperfiltración.',
    diuretico: 'El diurético reduce el volumen circulante y la presión de perfusión. Activa angiotensina II y simpático, y la TFG queda más dependiente de esos sostenes {{ref:5}}.',
    cadhp: 'El calcioantagonista dihidropiridínico dilata la aferente al bloquear la respuesta miogénica {{ref:2}}. Entra más flujo y se transmite más presión al ovillo, por eso protege menos que el bloqueo del SRAA {{ref:27}}.',
    hipovolemia: 'La pérdida de volumen baja la presión de perfusión y activa la angiotensina II (contrae la eferente), el simpático (contrae la aferente) y las prostaglandinas (dilatan la aferente) {{ref:5}}{{ref:6}}. Es un estado compensado que depende de esos mecanismos.',
    choque: 'En el choque la presión de perfusión cae por debajo del rango de autorregulación y el flujo sigue a la presión {{ref:2}}. Disminuyen el FPR, la PGC y la TFG.',
    estenosis: 'La estenosis bilateral reduce la presión de perfusión del ovillo y la TFG queda sostenida por la contracción eferente por angiotensina II {{ref:5}}. Bloquear ese sostén es peligroso.',
    icc: 'La insuficiencia cardiaca o la cirrosis reducen el volumen circulante efectivo. El riñón responde con angiotensina II y prostaglandinas para preservar la TFG {{ref:5}}; IECA/ARA2 y AINE alteran ese equilibrio.',
    diabetes: 'En la diabetes la aferente se dilata y aumenta la PGC: hiperfiltración, proteinuria y esclerosis a largo plazo {{ref:18}}{{ref:19}}. Es el contexto donde bajar la PGC protege {{ref:9}}{{ref:10}}.',
    remanentes: 'Con pérdida de nefronas, las que quedan se dilatan y filtran más cada una: aumentan la PGC y el flujo por nefrona, lo que acelera la esclerosis {{ref:18}}{{ref:19}}.'
  }
};

if (typeof module !== 'undefined') module.exports = Contenido; else window.Contenido = Contenido;
