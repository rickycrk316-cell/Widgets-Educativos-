function dcE3a(dc){
  var tp=sel(dc,'tipo')[0], c=sel(dc,'c')[0], t=sel(dc,'t')[0], l=sel(dc,'lec')[0];
  if(!tp||!c||!t||!l){out(dc,'<p>Elige el tipo de prueba, la línea C, la línea T y el momento de lectura. Predice el resultado antes de pulsar el último chip.</p>');return;}
  var h='', cf='';
  if(l==='fue'){
    h='<p><b>Resultado:</b> no válido; la lectura quedó fuera de la ventana y no se interpreta.</p>'
     +'<p><b>Regla:</b> una lectura tardía no vale ni como positiva ni como negativa; se repite la prueba con otro casete [408] [409].</p>'
     +'<p><b>Clave de examen:</b> con hCG, la cátedra cuenta la línea T a los 15 min como negativa.</p>';
    cf='Si la lectura hubiera sido dentro de la ventana → se aplicaría la regla del tipo de prueba (sándwich o competitiva).';
  } else if(c==='no'){
    h='<p><b>Resultado:</b> no válido; falta la línea de control C.</p>'
     +'<p><b>Regla:</b> sin línea C el casete falló (volumen insuficiente o reactivo dañado), sea cual sea la línea T; se repite con otro casete.</p>';
    cf='Si la línea C estuviera presente → el resultado dependería de la línea T y del tipo de prueba.';
  } else if(tp==='sand'){
    if(t==='aus'){
      h='<p><b>Resultado:</b> negativo (solo línea C), dentro de la ventana.</p>'
       +'<p><b>Regla (sándwich):</b> sin línea T no se formó el complejo anticuerpo-hCG-anticuerpo marcado.</p>'
       +'<p>Si la sospecha de embarazo es alta o hay una mola, un exceso de hCG puede dar un falso negativo por efecto gancho; se repite con orina diluida o se pide hCG sérica [409].</p>';
      cf='Si apareciera una línea T, aunque tenue, dentro de la ventana → positivo; si hay sospecha de efecto gancho → la dilución de la orina revela el positivo.';
    } else {
      h='<p><b>Resultado:</b> positivo para hCG.</p>'
       +'<p><b>Regla (sándwich):</b> cualquier línea T, por tenue que sea, dentro de la ventana es positiva, porque la línea indica que hay analito [408].</p>'
       +(t==='ten'?'<p>La línea tenue es positiva: indica concentración baja de hCG, como en embarazo temprano.</p>':'');
      cf='Si la lectura se hiciera fuera de la ventana → el resultado dejaría de ser interpretable y se repetiría la prueba.';
    }
  } else {
    if(t==='aus'){
      h='<p><b>Resultado:</b> positivo para la droga de esa banda (solo línea C).</p>'
       +'<p><b>Regla (competitiva):</b> el analito de la orina compite por los anticuerpos y la línea T no se forma; una sola línea es positiva [407].</p>'
       +'<p>Es un tamizaje: se confirma con GC/MS o LC-MS/MS antes de actuar [407].</p>';
      cf='Si apareciera una línea T, aunque tenue → negativo para esa droga.';
    } else {
      h='<p><b>Resultado:</b> negativo para la droga de esa banda (dos líneas).</p>'
       +'<p><b>Regla (competitiva):</b> dos líneas, por tenue que sea la T, es negativo; la tenue significa solo que la concentración quedó bajo el punto de corte [407].</p>';
      cf='Si la línea T desapareciera por completo → el resultado pasaría a positivo y requeriría confirmación por GC/MS o LC-MS/MS.';
    }
  }
  out(dc,h+'<span class="cf">Si '+cf.replace(/^Si /,'')+'</span>');
}
