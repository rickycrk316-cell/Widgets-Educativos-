function dcE2a(dc){
  var e=sel(dc,'err')[0], a=sel(dc,'alm')[0], h='';
  if(!e){out(dc,'<p>Elige el error preanalítico. Si eliges demora, indica también cómo se guardó la jeringa.</p>');return;}
  if(e==='aire'){
    h='<p><b>pO₂:</b> se acerca a unos 150 mmHg, el valor del aire ambiente: sube si el paciente tenía pO₂ bajo y baja si lo tenía muy alto [309] [310].</p>'
     +'<p><b>pCO₂:</b> baja, porque el CO₂ se pierde hacia la burbuja [309].</p>'
     +'<p><b>pH:</b> sube si la exposición es prolongada, por la pérdida de ácido carbónico [309].</p>'
     +'<p><b>K⁺:</b> no es el parámetro que cambia de forma característica.</p>'
     +'<p><b>Conducta:</b> la muestra no representa al paciente; se repite la punción, no se corrige el valor.</p>'
     +'<span class="cf">Si la burbuja se hubiera purgado y la jeringa tapada de inmediato → los gases reflejarían la sangre del paciente [309].</span>';
    out(dc,h);return;
  }
  if(e==='demora'){
    if(!a){out(dc,'<p>Indica cómo se guardó la jeringa durante la demora: plástico a temperatura ambiente, plástico enfriado o vidrio en hielo.</p>');return;}
    if(a==='amb'){
      h='<p><b>pH:</b> baja unos 0,02 a 0,03 por hora a 22 °C, más rápido con leucocitosis o plaquetosis [309].</p>'
       +'<p><b>pCO₂:</b> sube cerca de 1 mmHg por hora [309].</p>'
       +'<p><b>pO₂:</b> baja alrededor de 2 mmHg por hora, más con leucocitosis [309]; en un estudio en plástico permaneció estable hasta 120 min [310].</p>'
       +'<p><b>Lactato y glucosa:</b> el lactato sube (27,9 % a los 60 min a 22 °C) y la glucosa baja por glucólisis celular [310]. <b>K⁺:</b> sin cambio relevante [310].</p>'
       +'<p><b>Conducta:</b> hasta 30 min en plástico a temperatura ambiente es aceptable; pasado ese tiempo, o con leucocitosis marcada, la acidosis y el lactato pueden ser artefacto: repite [309] [310].</p>'
       +'<span class="cf">Si la jeringa fuera de vidrio y se hubiera puesto en hielo → se frena el metabolismo sin la fuga de O₂ del plástico [309].</span>';
    } else if(a==='frio'){
      h='<p><b>pO₂:</b> sube de forma falsa: el plástico se hace más permeable al O₂ con el frío (en un estudio, entre 7,3 % y 26,7 % entre 30 y 120 min a 4 °C) [309] [310].</p>'
       +'<p><b>pCO₂ y pH:</b> el CO₂, más grande, casi no atraviesa el plástico; el metabolismo se frena y el lactato sube menos [309] [310].</p>'
       +'<p><b>K⁺:</b> sin cambio relevante [310].</p>'
       +'<p><b>Conducta:</b> en plástico, el frío distorsiona la pO₂; la regla de la cátedra («hielo»/«cadena de frío») choca con esta evidencia. Responde la clave en el examen y conoce la norma [309].</p>'
       +'<span class="cf">Si la muestra se hubiera mantenido a temperatura ambiente y analizado en 30 min → la pO₂ no se alteraría [309] [310].</span>';
    } else {
      h='<p><b>pO₂ y pCO₂:</b> el vidrio es menos permeable que el plástico, de modo que el hielo frena el metabolismo y conserva los valores [309].</p>'
       +'<p><b>pH y lactato:</b> la caída del pH y la subida del lactato quedan frenadas por el frío [309].</p>'
       +'<p><b>K⁺:</b> sin cambio característico.</p>'
       +'<p><b>Conducta:</b> el hielo es la práctica histórica del vidrio, para cuando el análisis no puede hacerse pronto [309].</p>'
       +'<span class="cf">Si la jeringa fuera de plástico → el hielo dejaría de ser lo recomendado y subiría la pO₂ [309] [310].</span>';
    }
    out(dc,h);return;
  }
  if(e==='hep'){
    h='<p><b>pCO₂ y HCO₃⁻:</b> bajan por dilución con el anticoagulante líquido [309].</p>'
     +'<p><b>pO₂:</b> se acerca a 150 mmHg, porque la heparina líquida está en equilibrio con el aire [309].</p>'
     +'<p><b>pH y K⁺:</b> no tienen un patrón fijo que predecir.</p>'
     +'<p><b>Conducta:</b> la muestra queda subestimada en pCO₂ y HCO₃⁻; repite con jeringa de heparina de litio liofilizada [309].</p>'
     +'<span class="cf">Si la jeringa trajera heparina de litio seca y balanceada → no habría dilución ni exceso de anticoagulante [309].</span>';
    out(dc,h);return;
  }
  h='<p><b>K⁺:</b> sube de forma falsa por la liberación del potasio intraeritrocitario [309].</p>'
   +'<p><b>pH, pO₂ y pCO₂:</b> casi no se alteran, porque entre el eritrocito y el plasma no hay gran gradiente [309].</p>'
   +'<p><b>Conducta:</b> los gases se pueden interpretar, pero no se decide con el K⁺ de esa muestra; repite si el potasio cambia la conducta [309].</p>'
   +'<span class="cf">Si el K⁺ saliera alto en una muestra hemolizada → no se trata como hiperpotasemia hasta repetirlo sin hemólisis [309].</span>';
  out(dc,h);
}
