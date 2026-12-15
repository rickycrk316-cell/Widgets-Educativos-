function dcE1a(dc){
  var vp=num(dc,'vp'), fp=num(dc,'fp'), fn=num(dc,'fn'), vn=num(dc,'vn');
  if([vp,fp,fn,vn].some(function(x){return isNaN(x)||x<0||x!==Math.floor(x);})){
    out(dc,'<p>Escribe los cuatro recuentos de la tabla 2×2 como enteros de 0 o más: VP, FP, FN y VN.</p>');return;}
  if(vp+fn===0||fp+vn===0||vp+fp===0||fn+vn===0){
    out(dc,'<p>Cada fila y cada columna de la tabla necesita al menos un caso para calcular las cuatro medidas.</p>');return;}
  var N=vp+fp+fn+vn, s=vp/(vp+fn), e=vn/(vn+fp), ppv=vp/(vp+fp), npv=vn/(vn+fn), pr=(vp+fn)/N;
  function pc(x){return rd(x*100,1)+' %';}
  var alt=pr<0.1?0.30:0.02;
  var ppv2=s*alt/(s*alt+(1-e)*(1-alt)), npv2=e*(1-alt)/(e*(1-alt)+(1-s)*alt);
  out(dc,'<p><b>Prevalencia en esta muestra:</b> '+pc(pr)+' (VP + FN sobre '+N+').</p>'
   +'<p><b>Sensibilidad:</b> '+pc(s)+' (VP / (VP + FN)): de los enfermos, los que la prueba detecta.</p>'
   +'<p><b>Especificidad:</b> '+pc(e)+' (VN / (VN + FP)): de los sanos, los que la prueba descarta.</p>'
   +'<p><b>VPP:</b> '+pc(ppv)+' (VP / (VP + FP)). <b>VPN:</b> '+pc(npv)+' (VN / (VN + FN)).</p>'
   +'<span class="cf">Si la prevalencia fuera '+pc(alt)+' con la misma sensibilidad y especificidad → el VPP pasaría a '+pc(ppv2)+' y el VPN a '+pc(npv2)+'; la sensibilidad y la especificidad no cambian.</span>');
}
