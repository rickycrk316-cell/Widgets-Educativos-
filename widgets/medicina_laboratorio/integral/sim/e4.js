function dcE4a(dc){
  var g=num(dc,'e4gl'), s=num(dc,'e4gs'), p=num(dc,'e4pr'), c=num(dc,'e4le');
  var pr=sel(dc,'e4pred')[0], xa=sel(dc,'e4xan')[0];
  if(isNaN(g)||isNaN(s)||isNaN(p)||isNaN(c)||s<=0||!pr||!xa){
    out(dc,'<p>Escribe glucosa del LCR, glucemia, proteínas y leucocitos, y elige el predominio celular y la xantocromía.</p>');return;
  }
  var r=g/s, rt=(Math.round(r*100)/100).toString().replace('.',','), gb=r<0.23, ga=p>220, h='', pat, falta, cond, cf;
  var cab='<p><b>Relación glucosa LCR/glucemia:</b> '+rt+(gb?' (baja)':' (conservada)')+'. Umbrales del simulador: relación menor de 0,23 y proteínas mayores de 220 mg/dL (2,2 g/L), cada uno predictor de meningitis bacteriana con certeza ≥99 % [510].</p>';
  if(xa==='si'&&c<=5){
    pat='Sangre en el espacio subaracnoideo sin inflamación: sospecha de hemorragia subaracnoidea [501] [508].';
    falta='Falta la prueba de los tres tubos, la hora del sangrado (más de 12 h desde el inicio para que la bilirrubina sea fiable [511]) y la tomografía.';
    cond='Conducta: urgencia neuroquirúrgica; no atribuir a punción traumática mientras persista el color en el sobrenadante [511].';
    cf='Si el LCR se aclarara del tubo 1 al 3 y el sobrenadante fuera incoloro → punción traumática, no hemorragia [501].';
  } else if(c<=5&&!gb&&!ga){
    pat='Perfil sin inflamación: LCR normal o sin datos de meningitis [501].';
    falta='Falta la correlación clínica; con sospecha alta, repetir o ampliar estudios.';
    cond='Conducta: no iniciar tratamiento por el LCR solo; seguir la clínica.';
    cf='Si los leucocitos subieran con predominio de neutrófilos → se reabre la sospecha de meningitis bacteriana inicial [504] [505].';
  } else if(pr==='pmn'&&gb&&ga){
    pat='Patrón bacteriano: neutrófilos, glucosa baja y proteínas altas [501] [504].';
    falta='Falta el agente: Gram y cultivo (tubo sin refrigerar) y panel molecular [505].';
    cond='Conducta: antibiótico empírico sin esperar el cultivo y valorar dexametasona con la primera dosis [504] [505].';
    cf='Si la glucosa fuera normal y las proteínas solo algo altas → viral temprana o bacteriana inicial; repetir la punción según la evolución [501].';
  } else if(pr==='lin'&&!gb){
    pat='Patrón viral: linfocitos, glucosa normal y proteínas normales o algo altas [501].';
    falta='Falta el virus: PCR del panel multiplex (herpes simple, enterovirus) [505].';
    cond='Conducta: soporte; si hay encefalitis, tratamiento antiviral empírico hasta tener la PCR [505].';
    cf='Si la glucosa cayera con proteínas muy altas → tuberculosis u hongo, no virus [501].';
  } else if(pr==='lin'&&gb){
    pat='Patrón tuberculoso, fúngico o neoplásico: linfocitos con glucosa baja [501].';
    falta='Falta el agente: tinta china y antígeno criptocócico, baciloscopia, cultivo y PCR para tuberculosis [501].';
    cond='Conducta: con sospecha clínica, iniciar tratamiento dirigido sin esperar el cultivo y consultar al infectólogo.';
    cf='Si la tinta china o el antígeno criptocócico fueran positivos → meningitis criptocócica y manejo antifúngico [501].';
  } else {
    pat='Patrón mixto o intermedio: no define una causa [501].';
    falta='Falta Gram, cultivo y panel molecular; correlacionar con la clínica y el tiempo de evolución.';
    cond='Conducta: ante sospecha de meningitis bacteriana, no retrasar el antibiótico [504] [505].';
    cf='Si pasaran neutrófilos, glucosa baja y proteínas altas a la vez → patrón bacteriano [501].';
  }
  h=cab+'<p><b>Patrón probable:</b> '+pat+'</p><p><b>Dato que falta:</b> '+falta+'</p><p><b>'+cond+'</b></p><span class="cf">Si '+cf.replace(/^Si /,'')+'</span>';
  out(dc,h);
}
