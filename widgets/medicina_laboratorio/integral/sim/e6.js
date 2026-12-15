function dcE6a(dc){
  var d=sel(dc,'dur')[0], s=sel(dc,'sang')[0], g=sel(dc,'gra')[0], f=sel(dc,'fie')[0], i=sel(dc,'inm')[0], a=sel(dc,'atb')[0];
  if(!d||!s||!g||!f||!i||!a){out(dc,'<p>Elige la duración y responde cada pregunta (sangre o moco, heces grasas, fiebre, inmunocompromiso, antibiótico reciente) para ver el primer estudio.</p>');return;}
  var cr=(d==='per'||d==='cro'), inf=(s==='si'||f==='si'), h='', no='', cf='';
  if(a==='si'){
    h='<p><b>Primer estudio:</b> prueba para <i>C. difficile</i> en una muestra de heces no formadas, con un algoritmo de varios pasos (GDH más toxina, con PCR para los discordantes) [702].</p>';
    no='<p><b>No pidas:</b> la prueba en heces formadas, ni repetirla antes de 7 días en el mismo episodio, ni como control de curación en quien ya no tiene diarrea [702].</p>';
    if(inf||i==='si'){h+='<p><b>Añade:</b> coprocultivo o panel molecular si hay fiebre, sangre o moco; un panel detecta ADN, no organismos viables [701].</p>';}
    cf='Si no hubiera antibiótico reciente → el primer estudio dejaría de ser <i>C. difficile</i> y dependería de la duración y de la presencia de sangre o fiebre [701] [702].';
  } else if(i==='si'){
    h='<p><b>Primer estudio:</b> diagnóstico diferencial amplio: coprocultivo y coproparasitario seriado con concentración, y tinción ácido-alcohol resistente modificada (Kinyoun) para pedir de forma expresa <i>Cryptosporidium</i>, <i>Cyclospora</i> y <i>Cystoisospora</i> [701] [703].</p>';
    no='<p><b>No pidas:</b> un coproparasitario de rutina sin solicitar los coccidios: la rutina no los busca [701].</p>';
    cf='Si el paciente fuera inmunocompetente y la diarrea aguda sin sangre ni fiebre → no haría falta ningún estudio de heces [701].';
  } else if(!cr){
    if(inf){
      h='<p><b>Primer estudio:</b> coprocultivo (o panel molecular) para <i>Salmonella</i>, <i>Shigella</i>, <i>Campylobacter</i>, <i>Yersinia</i> y STEC; incluye <i>C. difficile</i> [701].</p>';
      no='<p><b>No pidas:</b> leucocitos fecales ni lactoferrina para establecer la causa: no deben usarse con ese fin [701].</p>';
      cf='Si no hubiera fiebre, sangre ni moco → no se pediría estudio de heces y bastaría la hidratación [701].';
    } else {
      h='<p><b>Primer estudio:</b> ninguno. Diarrea aguda sin fiebre, sangre ni moco en inmunocompetente: rehidratar y vigilar [701].</p>';
      no='<p><b>No pidas:</b> coprocultivo ni coproparasitario de rutina ni leucocitos fecales [701].</p>';
      cf='Si aparecieran sangre en las heces o fiebre → pasaría a coprocultivo o panel molecular [701].';
    }
  } else {
    if(g==='si'){
      h='<p><b>Primer estudio:</b> Sudan III en heces para confirmar la grasa; si hay sospecha de insuficiencia pancreática, elastasa fecal (menos de 200 µg/g es anormal) [712] [711].</p>'
       +'<p><b>Después:</b> con elastasa normal, pensar en mucosa: D-xilosa, que se mide en sangre u orina, no en heces [712].</p>';
      no='<p><b>No pidas:</b> la elastasa como cribado en diarrea crónica de baja sospecha pancreática: el valor bajo da muchos falsos positivos [711].</p>';
      cf='Si las heces no fueran grasas y el pH fecal fuera ácido con azúcares reductores positivos → sería malabsorción de carbohidratos, no de grasa [712].';
    } else if(s==='si'||f==='si'){
      h='<p><b>Primer estudio:</b> calprotectina o lactoferrina fecal como marcador de inflamación intestinal, más coproparasitario seriado y coprocultivo [712] [701].</p>';
      no='<p><b>No pidas:</b> sangre oculta con guayaco como tamizaje de causa: se positiviza con la dieta; si se busca, que sea inmunológica [712].</p>';
      cf='Si no hubiera sangre ni fiebre y las heces fueran grasas → el primer estudio sería Sudan III con elastasa fecal [712] [711].';
    } else {
      h='<p><b>Primer estudio:</b> coproparasitario seriado (tres muestras en días alternos) con examen directo con lugol y concentración, por <i>Giardia</i> y helmintos [703].</p>';
      no='<p><b>No pidas:</b> una sola muestra: puede perder cerca de la mitad de los parásitos relevantes [703].</p>';
      cf='Si el paciente fuera inmunocomprometido → se añadiría Kinyoun para coccidios y un diferencial amplio [701] [703].';
    }
  }
  out(dc,h+no+'<span class="cf">Si '+cf.replace(/^Si /,'')+'</span>');
}
