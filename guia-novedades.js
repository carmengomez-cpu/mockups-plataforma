/* Autoguía de la plataforma: en cada pantalla muestra solo los pasos de ESA pantalla (nunca los de otras).
   Los datos están en autoguia.js (cada paso: pagina + tambien[] con las páginas de la misma pestaña).
   Solo se muestra sola desde http(s); en local, añade ?guia=1 a la dirección. */
(function () {
  var N = window.AUTOGUIA; if (!N || !N.items || !N.items.length) return;
  var base = Tema.base, raiz = base.replace(/^[a-z]+:\/\/[^\/]*/i, '');
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var auto = /^https?:$/.test(location.protocol) || /[?&]guia=1/.test(location.search);
  function lim(s) { return decodeURIComponent(s).replace('/_t_', '/').replace(/index\.html$/, ''); }
  function aqui(p) { return lim(location.pathname) === lim(raiz + p); }
  var todos = N.items.filter(function (it) { return aqui(it.pagina) || (it.tambien || []).some(aqui); });
  if (!todos.length) return;
  var items = todos;
  function vigentes() {   // «solo»: pasos que únicamente existen en ciertos tipos de consulta (p. ej. online no crea usuarios a mano ni pide stock)
    var m = window.Tema && Tema.modo ? Tema.modo() : 'hibrido';
    items = todos.filter(function (it) {
      if (it.solo && it.solo.indexOf(m) < 0) return false;
      if (it.sipantalla) { var e = document.querySelector(it.sel); if (!e || !e.getBoundingClientRect().width) return false; }   // «sipantalla»: solo si ese botón está a la vista
      return true;
    });
  }
  vigentes();                      // esta pantalla no tiene novedades: no se muestra nada
  var CLAVE = 'guia-nov-visto:' + lim(location.pathname).replace(/^.*\//, '').replace('_t_', '');
  var enCurso = false, paso = 0;

  var css = document.createElement('style');
  css.textContent =
    '.gn-card{position:fixed;right:20px;bottom:20px;z-index:120;width:360px;max-width:calc(100vw - 32px);background:#fff;border-radius:20px;padding:18px 20px 16px;box-shadow:0 0 0 1px rgba(22,22,22,.08),0 18px 48px rgba(22,22,22,.22);font-family:var(--text,Arial,sans-serif);color:#161616}' +
    '.gn-card[hidden]{display:none}' +
    '.gn-ey{font-size:12px;color:#57585A;margin:0 0 6px}' +
    '.gn-card h3{margin:0 0 6px;font:500 17px/1.3 var(--display,Arial,sans-serif)}' +
    '.gn-card p{margin:0;font-size:14px;line-height:1.5;color:#3b3c3e}' +
    '.gn-card p.gn-modo{margin-top:8px;font-size:12.5px;color:#57585A}' +
    '.gn-pie{display:flex;gap:8px;align-items:center;margin-top:14px;flex-wrap:wrap}' +
    '.gn-pie .sp{flex:1}' +
    '.gn-b{font:500 13.5px var(--display,Arial,sans-serif);border:0;border-radius:999px;padding:9px 16px;cursor:pointer;background:#fff;color:#161616;box-shadow:inset 0 0 0 1px rgba(22,22,22,.2)}' +
    '.gn-b.neg{background:#396a7f;color:#fff;box-shadow:none}.gn-b.neg:hover{background:#2e5566}.gn-b:disabled{opacity:.4;cursor:default}' +
    '.gn-x{border:0;background:none;color:#57585A;font:13px var(--text,Arial,sans-serif);cursor:pointer;padding:6px 4px}' +
    '.gn-pp{display:flex;gap:4px;margin:0 0 10px}.gn-pp i{height:4px;flex:1;border-radius:2px;background:rgba(22,22,22,.12)}.gn-pp i.on{background:#396a7f}' +
    '.gn-pill{position:fixed;right:20px;bottom:20px;z-index:110;width:44px;height:44px;border:0;border-radius:50%;padding:0;background:#396a7f;color:#fff;font:600 21px/44px var(--display,Arial,sans-serif);text-align:center;cursor:pointer;box-shadow:0 8px 24px rgba(22,22,22,.25)}' +
    '.gn-pill:hover{background:#2e5566}.gn-pill[hidden]{display:none}' +
    '.gn-vel{position:fixed;inset:0;z-index:115;background:rgba(22,22,22,.5)}.gn-vel[hidden]{display:none}' +
    '.gn-card.gn-centro{left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:420px;padding:24px 24px 20px;z-index:120}.gn-card.gn-centro h3{font-size:20px;margin-bottom:8px}' +
    '.gn-spot{position:fixed;z-index:100;pointer-events:none;border-radius:14px;box-shadow:0 0 0 2px #fff,0 0 0 9999px rgba(22,22,22,.58)}' +
    '.gn-spot[hidden]{display:none}';
  document.head.appendChild(css);

  var card = document.createElement('div'); card.className = 'gn-card'; card.hidden = true; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Guía de esta pantalla');
  var pill = document.createElement('button'); pill.type = 'button'; pill.className = 'gn-pill'; pill.hidden = true; pill.textContent = '?'; pill.title = 'Guía de esta pantalla'; pill.setAttribute('aria-label', 'Guía de esta pantalla');
  var spot = document.createElement('div'); spot.className = 'gn-spot'; spot.hidden = true; document.body.appendChild(spot);
  var vel = document.createElement('div'); vel.className = 'gn-vel'; vel.hidden = true; document.body.appendChild(vel);
  document.body.appendChild(card); document.body.appendChild(pill);
  var objetivo = null;
  function sigue() {   // el foco acompaña al elemento y la explicación se coloca junto a él, aunque la página se desplace o cambie de tamaño
    if (!objetivo) return;
    var r = objetivo.getBoundingClientRect(), p = 8;
    var x = Math.max(4, r.left - p), y = Math.max(4, r.top - p), w = Math.min(r.width + 2 * p, innerWidth - x - 4), h = Math.min(r.height + 2 * p, innerHeight - y - 4);
    spot.style.left = x + 'px'; spot.style.top = y + 'px'; spot.style.width = w + 'px'; spot.style.height = h + 'px';
    var cw = card.offsetWidth, ch = card.offsetHeight, gap = 16, L, T;
    if (x + w + gap + cw < innerWidth - 8) { L = x + w + gap; T = y; }
    else if (x - gap - cw > 8) { L = x - gap - cw; T = y; }
    else { L = x; T = (y + h + gap + ch < innerHeight - 8) ? y + h + gap : y - gap - ch; }
    L = Math.max(8, Math.min(L, innerWidth - cw - 8)); T = Math.max(8, Math.min(T, innerHeight - ch - 8));
    card.style.left = L + 'px'; card.style.top = T + 'px'; card.style.right = 'auto'; card.style.bottom = 'auto';
    requestAnimationFrame(sigue);
  }

  function nuevo() { return get(CLAVE) !== N.version; }
  function quitaResalte() { objetivo = null; spot.hidden = true; card.style.left = card.style.top = card.style.bottom = ''; card.style.right = ''; }
  function cierra() { quitaResalte(); vel.hidden = true; card.classList.remove('gn-centro'); card.hidden = true; enCurso = false; set(CLAVE, N.version); pintaPill(); }
  function pintaPill() { pill.hidden = !card.hidden; }
  function bienvenida() {   // primera vez en la pantalla: ventana que pregunta si quiere hacer el recorrido
    vigentes(); quitaResalte(); enCurso = false;
    card.innerHTML = '<h3>¿Quieres hacer un recorrido por esta pantalla?</h3>' +
      '<p>Te explico para qué sirve y qué puedes hacer en ella (' + (items.length === 1 ? '1 paso' : items.length + ' pasos') + ', en menos de un minuto). Después tendrás el botón <b>?</b> abajo a la derecha para repetirlo cuando quieras.</p>' +
      '<div class="gn-pie"><button type="button" class="gn-b neg" data-a="ini">Hacer el recorrido</button><span class="sp"></span><button type="button" class="gn-x" data-a="fin">Ahora no</button></div>';
    card.classList.add('gn-centro'); vel.hidden = false; card.hidden = false; pill.hidden = true;
  }
  function muestra(i) {
    var it = items[i]; enCurso = true; paso = i; vel.hidden = true; card.classList.remove('gn-centro');
    card.innerHTML = (items.length > 1 ? '<div class="gn-pp">' + items.map(function (x, k) { return '<i' + (k <= i ? ' class="on"' : '') + '></i>'; }).join('') + '</div><p class="gn-ey">Paso ' + (i + 1) + ' de ' + items.length + '</p>' : '<p class="gn-ey">Guía de esta pantalla</p>') +
      '<h3>' + it.t + '</h3><p>' + it.d + '</p>' +
      (it.modo && window.Tema && Tema.modo() !== it.modo ? '<p class="gn-modo">Se ve en consulta ' + ({ online: 'online', presencial: 'presencial', hibrido: 'híbrida' })[it.modo] + ': cámbiala en la barra de arriba.</p>' : '') +
      '<div class="gn-pie">' + (it.demo && window.GUIA_DEMO && window.GUIA_DEMO[it.demo] ? '<button type="button" class="gn-b" data-a="demo" style="flex-basis:100%;margin-bottom:2px">Verlo en la pantalla</button>' : '') + (items.length > 1 ? '<button type="button" class="gn-b" data-a="ant"' + (i === 0 ? ' disabled' : '') + '>Anterior</button>' : '') +
      '<button type="button" class="gn-b neg" data-a="sig">' + (i === items.length - 1 ? 'Entendido' : 'Siguiente') + '</button><span class="sp"></span><button type="button" class="gn-x" data-a="fin">Cerrar</button></div>';
    card.hidden = false; pill.hidden = true;
    quitaResalte();
    if (it.sel) { var el = document.querySelector(it.sel); if (el && el.getBoundingClientRect().width) { objetivo = el; try { el.scrollIntoView({ block: 'center' }); } catch (e) {} spot.hidden = false; sigue(); } }
  }
  card.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
    if (a === 'ini') { vigentes(); muestra(0); }
    else if (a === 'sig') { if (paso >= items.length - 1) cierra(); else muestra(paso + 1); }
    else if (a === 'ant') muestra(Math.max(0, paso - 1));
    else if (a === 'demo') { try { window.GUIA_DEMO[items[paso].demo](); } catch (err) {} setTimeout(function () { muestra(paso); }, 300); }
    else cierra();
  });
  pill.addEventListener('click', function () { vigentes(); muestra(0); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !card.hidden) cierra(); });

  function arranca() { if (auto && nuevo()) bienvenida(); else pintaPill(); }
  if (document.readyState === 'complete') setTimeout(arranca, 200); else window.addEventListener('load', function () { setTimeout(arranca, 200); });
})();
