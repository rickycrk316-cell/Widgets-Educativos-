/* Respeta data-theme="dark|light" en <html> (visor de artefactos): fuerza o anula
   las reglas @media (prefers-color-scheme:dark) de la hoja; sin atributo, sigue al sistema. */
(function () {
  function aplicar() {
    var t = document.documentElement.getAttribute('data-theme');
    for (var i = 0; i < document.styleSheets.length; i++) {
      var reglas; try { reglas = document.styleSheets[i].cssRules; } catch (e) { continue; }
      for (var j = 0; j < reglas.length; j++) {
        var r = reglas[j];
        if (!r.media) continue;
        if (!r._orig) r._orig = r.media.mediaText;
        if (r._orig.indexOf('prefers-color-scheme') === -1) continue;
        r.media.mediaText = t === 'dark' ? 'all' : t === 'light' ? 'not all' : r._orig;
      }
    }
    document.documentElement.style.colorScheme = t === 'dark' ? 'dark' : t === 'light' ? 'light' : '';
  }
  aplicar();
  new MutationObserver(aplicar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
