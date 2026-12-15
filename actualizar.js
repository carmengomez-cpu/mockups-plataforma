/* Aviso de «hay novedades»: si la web se ha vuelto a publicar mientras tienes la página abierta, sale un banner arriba para recargar. */
(function () {
  if (window.top !== window.self || location.protocol === 'file:' || /[?&]embed=1/.test(location.search)) return;
  var abierta = Date.parse(document.lastModified), cerrado = false, banner;
  function muestra() {
    if (banner || cerrado) return;
    banner = document.createElement('div');
    banner.setAttribute('role', 'status');
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;padding:10px 16px;background:#3A6A80;color:#fff;font:500 14px/1.4 system-ui,Helvetica,Arial,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.18)';
    banner.innerHTML = '<span>Hay novedades en los mockups: recarga la página para verlas.</span>' +
      '<button type="button" style="background:#fff;color:#2c4f5f;border:0;border-radius:999px;padding:6px 16px;font:600 13px system-ui,Helvetica,Arial,sans-serif;cursor:pointer">Recargar</button>' +
      '<button type="button" aria-label="Cerrar" style="background:none;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:0 4px">×</button>';
    var b = banner.querySelectorAll('button');
    b[0].onclick = function () { location.reload(); };
    b[1].onclick = function () { cerrado = true; banner.remove(); banner = null; };
    document.body.appendChild(banner);
  }
  function mira() {
    if (cerrado || banner || !abierta) return;
    fetch(location.pathname + '?_=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var m = Date.parse(r.headers.get('last-modified') || '');
      if (m && m > abierta + 1000) muestra();
    }).catch(function () {});
  }
  setInterval(mira, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) mira(); });
})();
