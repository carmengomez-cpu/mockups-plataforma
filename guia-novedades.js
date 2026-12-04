/* Autoguía de novedades: al abrir un mockup tras una actualización, ofrece un recorrido por lo que ha cambiado.
   Los datos están en novedades.js. Solo se muestra sola desde http(s); en local, añade ?guia=1 a la dirección. */
(function () {
  var N = window.NOVEDADES; if (!N || !N.items || !N.items.length) return;
  var base = Tema.base, VISTO = 'guia-nov-visto', PASO = 'guia-nov-paso';
  function get(st, k) { try { return window[st].getItem(k); } catch (e) { return null; } }
  function set(st, k, v) { try { if (v === null) window[st].removeItem(k); else window[st].setItem(k, v); } catch (e) {} }
  var auto = /^https?:$/.test(location.protocol) || /[?&]guia=1/.test(location.search);
  var raiz = base.replace(/^[a-z]+:\/\/[^\/]*/i, '');
  function aqui(p) { var lim = function (s) { return decodeURIComponent(s).replace('/_t_', '/').replace(/index\.html$/, ''); }; return lim(location.pathname) === lim(raiz + p); }
  function nombrePagina(p) { var m = { 'inicio.html': 'Inicio', 'listado-pacientes.html': 'Usuarios', 'ajustes.html': 'Ajustes', 'alta-paciente.html': 'Nuevo usuario', 'ficha-online.html': 'Ficha de usuario', 'vacios/index.html': 'Estados vacíos' }; return m[p] || p; }

  var css = document.createElement('style');
  css.textContent =
    '.gn-card{position:fixed;right:20px;bottom:20px;z-index:120;width:360px;max-width:calc(100vw - 32px);background:#fff;border-radius:20px;padding:18px 20px 16px;box-shadow:0 0 0 1px rgba(22,22,22,.08),0 18px 48px rgba(22,22,22,.22);font-family:var(--text,Arial,sans-serif);color:#161616}' +
    '.gn-card[hidden]{display:none}' +
    '.gn-ey{font-size:12px;color:#57585A;margin:0 0 6px;display:flex;justify-content:space-between;gap:8px}' +
    '.gn-card h3{margin:0 0 6px;font:500 17px/1.3 var(--display,Arial,sans-serif)}' +
    '.gn-card p{margin:0;font-size:14px;line-height:1.5;color:#3b3c3e}' +
    '.gn-pie{display:flex;gap:8px;align-items:center;margin-top:14px;flex-wrap:wrap}' +
    '.gn-pie .sp{flex:1}' +
    '.gn-b{font:500 13.5px var(--display,Arial,sans-serif);border:0;border-radius:999px;padding:9px 16px;cursor:pointer;background:#fff;color:#161616;box-shadow:inset 0 0 0 1px rgba(22,22,22,.2)}' +
    '.gn-b.neg{background:#396a7f;color:#fff;box-shadow:none}.gn-b.neg:hover{background:#2e5566}.gn-b:disabled{opacity:.4;cursor:default}' +
    '.gn-x{border:0;background:none;color:#57585A;font:13px var(--text,Arial,sans-serif);cursor:pointer;padding:6px 4px}' +
    '.gn-pp{display:flex;gap:4px;margin:0 0 10px}.gn-pp i{height:4px;flex:1;border-radius:2px;background:rgba(22,22,22,.12)}.gn-pp i.on{background:#396a7f}' +
    '.gn-pill{position:fixed;right:20px;bottom:20px;z-index:110;border:0;border-radius:999px;padding:10px 16px;background:#161616;color:#fff;font:500 13px var(--display,Arial,sans-serif);cursor:pointer;box-shadow:0 8px 24px rgba(22,22,22,.25)}' +
    '.gn-pill[hidden]{display:none}.gn-pill .pt{display:inline-block;width:8px;height:8px;border-radius:50%;background:#4CAF93;margin-right:8px}' +
    '.gn-res{outline:3px solid #396a7f!important;outline-offset:4px;border-radius:12px;animation:gnp 1.4s ease-in-out infinite;position:relative;z-index:5}' +
    '@keyframes gnp{0%,100%{outline-color:#396a7f}50%{outline-color:rgba(57,106,127,.25)}}';
  document.head.appendChild(css);

  var card = document.createElement('div'); card.className = 'gn-card'; card.hidden = true; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Novedades');
  var pill = document.createElement('button'); pill.type = 'button'; pill.className = 'gn-pill'; pill.hidden = true;
  document.body.appendChild(card); document.body.appendChild(pill);

  function quitaResalte() { document.querySelectorAll('.gn-res').forEach(function (e) { e.classList.remove('gn-res'); }); }
  function cierra(marca) {
    quitaResalte(); card.hidden = true; set('sessionStorage', PASO, null);
    if (marca) set('localStorage', VISTO, N.version);
    pintaPill();
  }
  function pintaPill() {
    var nuevo = get('localStorage', VISTO) !== N.version;
    pill.innerHTML = (nuevo ? '<span class="pt"></span>' : '') + 'Novedades';
    pill.hidden = !card.hidden;
  }
  function bienvenida() {
    quitaResalte(); set('sessionStorage', PASO, null);
    var nuevo = get('localStorage', VISTO) !== N.version;
    card.innerHTML = '<p class="gn-ey"><span>Novedades · ' + N.fecha + '</span></p><h3>' + (nuevo ? 'Hay cambios desde tu última visita' : 'Novedades de esta versión') + '</h3>' +
      '<p>' + N.items.length + ' cambios en estos mockups. Te lo enseño pantalla por pantalla, en un minuto.</p>' +
      '<div class="gn-pie"><button type="button" class="gn-b neg" data-a="ini">Ver novedades</button><span class="sp"></span><button type="button" class="gn-x" data-a="no">Ahora no</button></div>';
    card.hidden = false; pill.hidden = true;
  }
  function paso(i) {
    var it = N.items[i]; if (!it) { cierra(true); return; }
    set('sessionStorage', PASO, String(i));
    var estoy = aqui(it.pagina);
    card.innerHTML = '<div class="gn-pp">' + N.items.map(function (x, k) { return '<i' + (k <= i ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '<p class="gn-ey"><span>Novedad ' + (i + 1) + ' de ' + N.items.length + '</span><span>' + nombrePagina(it.pagina) + '</span></p>' +
      '<h3>' + it.t + '</h3><p>' + it.d + '</p>' +
      '<div class="gn-pie">' +
      '<button type="button" class="gn-b" data-a="ant"' + (i === 0 ? ' disabled' : '') + '>Anterior</button>' +
      (estoy ? '<button type="button" class="gn-b neg" data-a="sig">' + (i === N.items.length - 1 ? 'Terminar' : 'Siguiente') + '</button>'
             : '<button type="button" class="gn-b neg" data-a="ir">Ir a esta pantalla</button>') +
      '<span class="sp"></span><button type="button" class="gn-x" data-a="fin">Cerrar</button></div>';
    card.hidden = false; pill.hidden = true;
    quitaResalte();
    if (estoy && it.sel) {
      var el = document.querySelector(it.sel);
      if (el) { el.classList.add('gn-res'); try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
    }
  }
  function ir(i) {
    var it = N.items[i]; if (!it) return;
    set('sessionStorage', PASO, String(i));
    if (it.modo) set('sessionStorage', 'tema-modo', it.modo);
    if (aqui(it.pagina)) { if (it.modo && window.Tema && Tema.modo() !== it.modo) { location.reload(); return; } paso(i); return; }
    location.href = base + it.pagina + (/[?]/.test(it.pagina) ? '&' : '?') + 'guia=1';
  }
  card.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var i = +get('sessionStorage', PASO), a = b.dataset.a;
    if (a === 'ini') ir(0);
    else if (a === 'no' || a === 'fin') cierra(true);
    else if (a === 'sig') { if (i >= N.items.length - 1) cierra(true); else ir(i + 1); }
    else if (a === 'ant') ir(Math.max(0, i - 1));
    else if (a === 'ir') ir(i);
  });
  pill.addEventListener('click', bienvenida);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !card.hidden) cierra(true); });

  var enCurso = get('sessionStorage', PASO);
  function arranca() {
    if (enCurso !== null) { var i = +enCurso; var it = N.items[i]; if (it && it.modo && window.Tema && Tema.modo() !== it.modo && aqui(it.pagina)) set('sessionStorage', 'tema-modo', it.modo); paso(i); }
    else if (auto && get('localStorage', VISTO) !== N.version) bienvenida();
    else pintaPill();
  }
  if (document.readyState === 'complete') setTimeout(arranca, 200); else window.addEventListener('load', function () { setTimeout(arranca, 200); });
})();
