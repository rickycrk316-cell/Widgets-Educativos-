function dcE5a(dc){
  var ph=sel(dc,'ph')[0], am=sel(dc,'am')[0], fr=sel(dc,'fr')[0], h='';
  if(!ph&&!am&&!fr){out(dc,'<p>Elige el pH, el test de aminas y el hallazgo del examen en fresco para ver la entidad probable, el dato que falta y la conducta.</p>');return;}
  if(!ph||!am||!fr){
    var f=[];
    if(!ph)f.push('el pH');
    if(!am)f.push('el test de aminas');
    if(!fr)f.push('el hallazgo del fresco');
    out(dc,'<p>Falta elegir '+f.join(', ')+' para integrar el cuadro.</p>');return;
  }
  var alto=(ph==='alto'), pos=(am==='pos');
  if(fr==='clue'){
    var n=1+(alto?1:0)+(pos?1:0);
    if(n>=3){
      h='<p><b>Entidad:</b> vaginosis bacteriana. Con células clave, pH mayor de 4,5 y test de aminas positivo ya hay 3 de los 4 criterios de Amsel [601] [602].</p>'
       +'<p><b>Dato que falta:</b> el aspecto del flujo (fino, homogéneo) completa el cuarto criterio; si el laboratorio dispone de Gram, un Nugent de 7 a 10 la confirma [601] [603].</p>'
       +'<p><b>Conducta:</b> tratar como vaginosis bacteriana según el esquema vigente de la guía CDC [601]; no hay que esperar al cultivo.</p>'
       +'<span class="cf">Si el pH fuera ≤4,5 y las aminas negativas → solo 1 criterio de Amsel: no es vaginosis por clínica; revisa el Gram con Nugent [601] [603].</span>';
    } else {
      h='<p><b>Entidad:</b> sospecha de vaginosis bacteriana, pero con solo '+n+' criterio'+(n>1?'s':'')+' de Amsel no se cumple el mínimo de 3 [601] [602].</p>'
       +'<p><b>Dato que falta:</b> '+(!alto?'el pH, que debería ser mayor de 4,5, ':'')+(!pos?'el test de aminas ':'')+'y el aspecto del flujo; el Gram con puntaje de Nugent resuelve la duda [601] [603].</p>'
       +'<p><b>Conducta:</b> completa los criterios o pide Gram antes de tratar.</p>'
       +'<span class="cf">Si el pH fuera mayor de 4,5 y las aminas positivas → 3 criterios de Amsel: vaginosis bacteriana [601].</span>';
    }
  } else if(fr==='trich'){
    h='<p><b>Entidad:</b> tricomoniasis (<i>Trichomonas vaginalis</i>): el protozoo móvil en solución salina es el hallazgo que la define [601].</p>'
     +'<p><b>Dato que falta:</b> '+(alto?'el pH suele ser mayor de 4,5, pero ':'el pH es normal; ')+'la tricomoniasis puede cursar con pH normal, así que no la descartes por el pH [601]. El fresco pierde sensibilidad en la primera hora, por eso se lee de inmediato [601].</p>'
     +'<p><b>Conducta:</b> tratar según la guía CDC y tratar también a la pareja sexual, con abstinencia hasta completar ambos el tratamiento [601]; si el fresco es dudoso o negativo con sospecha, confirma con prueba de amplificación de ácidos nucleicos [601].</p>'
     +'<span class="cf">Si el fresco no mostrara parásitos y la sospecha persistiera → prueba de amplificación de ácidos nucleicos, porque el fresco solo detecta una parte de los casos [601].</span>';
  } else if(fr==='lev'){
    if(!alto&&!pos){
      h='<p><b>Entidad:</b> candidiasis vulvovaginal: levaduras o pseudohifas con pH normal y aminas negativas [601].</p>'
       +'<p><b>Dato que falta:</b> los síntomas (prurito, ardor, flujo grumoso); la presencia de <i>Candida</i> sin síntomas no se trata. El KOH al 10 % mejora la visualización de levaduras y pseudohifas [601].</p>'
       +'<p><b>Conducta:</b> tratamiento antifúngico si hay síntomas; si el fresco es negativo pero hay clínica, cultivo [601].</p>'
       +'<span class="cf">Si el pH fuera mayor de 4,5 con aminas positivas → no es candidiasis sola: piensa en vaginosis bacteriana o tricomoniasis asociada [601].</span>';
    } else {
      h='<p><b>Entidad:</b> las levaduras están, pero '+(alto?'el pH mayor de 4,5':'las aminas positivas')+' no encajan con una candidiasis aislada: la candidiasis cursa con pH normal [601].</p>'
       +'<p><b>Dato que falta:</b> buscar células clave y tricomonas; puede haber una infección mixta [601].</p>'
       +'<p><b>Conducta:</b> completa el fresco en salina y el Gram; trata cada entidad confirmada, no solo la levadura.</p>'
       +'<span class="cf">Si el pH fuera ≤4,5 y las aminas negativas → candidiasis vulvovaginal sola [601].</span>';
    }
  } else {
    h='<p><b>Entidad:</b> sin hallazgo en el fresco, la microscopía no descarta nada: su sensibilidad es cercana a 50 % frente a amplificación de ácidos nucleicos (tricomonas) o cultivo (levaduras) [601].</p>'
     +'<p><b>Dato que falta:</b> '+(alto||pos?'con pH mayor de 4,5 o aminas positivas queda vaginosis bacteriana o tricomoniasis por confirmar: Gram con Nugent y prueba de amplificación [601] [603].':'con pH normal y aminas negativas la flora es probablemente normal; si hay síntomas, cultivo para <i>Candida</i> [601].')+'</p>'
     +'<p><b>Conducta:</b> no trates a ciegas por un fresco negativo; completa Amsel y confirma con la prueba que falte.</p>'
     +'<span class="cf">Si el fresco mostrara células clave y las aminas fueran positivas con pH mayor de 4,5 → vaginosis bacteriana [601].</span>';
  }
  out(dc,h);
}
