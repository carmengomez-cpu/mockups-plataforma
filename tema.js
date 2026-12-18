/* Menú lateral y barra de demo compartidos por todos los mockups.
   Uso:  Tema.shell({ nav:'stock', badges:{usuarios:2}, handlers:{inicio:fn}, demo:{...} })  */
(function () {
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/[^\/]*$/, '') : '';
  var LINKS = { inicio: 'inicio.html', usuarios: 'listado-pacientes.html', notificaciones: 'notificaciones.html', pedidos: 'pagos.html', stock: 'stock-tests.html' };
  var NAV = [
    ['inicio', 'Inicio'], ['usuarios', 'Usuarios'], ['pedidos', 'Pedidos'], ['stock', 'Stock'],
    ['venta', 'Venta online'], ['investigacion', 'Investigación'], ['notificaciones', 'Notificaciones']
  ];
  var toastEl, toastT;
  var area = 'todo';   // qué test ver (menú lateral): todo | int | vag; se recuerda entre páginas
  try { area = sessionStorage.getItem('tema-area') || 'todo'; } catch (e) {}
  var modo = 'hibrido';   // tipo de consulta del profesional: presencial | online | hibrido; se recuerda entre páginas
  try { modo = sessionStorage.getItem('tema-modo') || 'hibrido'; } catch (e) {}
  function aplicarModo() {
    var st = document.querySelector('#side .nav-it[data-nav="stock"]'), vo = document.querySelector('#side .nav-it[data-nav="venta"]');
    if (st) st.hidden = modo === 'online';        // sin consulta física no hay stock de tests
    if (vo) vo.hidden = modo === 'presencial';    // solo presencial: no vende online
  }

  // Móvil: el botón abre y cierra el menú lateral
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.side .menu-btn'); if (!b) return;
    var s = b.closest('.side'); s.classList.toggle('abierto'); b.setAttribute('aria-expanded', s.classList.contains('abierto'));
  });

  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  // Notificaciones del profesional: unas de ejemplo y las que generan los flujos (p. ej. el usuario cambia su fecha de entrega).
  // Se guardan en localStorage para que lleguen aunque el correo del usuario se abra en otra pestaña.
  var SEED = [
    { id: 's1', t: '<b>Hugo Sáez</b> ha rellenado el cuestionario.', when: 'Hoy · 09:12', href: 'ficha-informe.html' },
    { id: 's2', t: 'El informe de <b>Elena Torres</b> ya está listo.', when: 'Ayer · 17:40', href: 'ficha-informe.html', read: 1 },
    { id: 's3', t: 'Recogida pedida para <b>Marta Gil</b>: viernes.', when: 'Ayer · 10:05', href: 'ficha-informe.html', read: 1 }
  ];
  function lee(k) { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } }
  function guarda(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function notifs() { var rd = lee('tema-notifs-read'); return lee('tema-notifs-extra').concat(SEED).map(function (n) { return { id: n.id, t: n.t, when: n.when, href: n.href, read: !!n.read || rd.indexOf(n.id) >= 0 }; }); }
  function sinLeer() { return notifs().filter(function (n) { return !n.read; }).length; }
  function renderSide(o) {
    var el = document.getElementById('side'); if (!el) return;
    var badges = o.badges || {};
    if (badges.notificaciones === undefined) { badges = Object.assign({}, badges, { notificaciones: sinLeer() }); }
    var html = '<img class="logo" src="' + base + 'assets/logo.svg" alt="BIOTASMART">' +
      '<button type="button" class="menu-btn" aria-label="Menú" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '<div class="centro-wrap"><button class="centro-sel" type="button" aria-haspopup="menu" aria-expanded="false"><b>Centro Demo · Valencia</b><small>Grupo Demo · cambiar de centro</small></button>' +
      '<div class="centro-menu" role="menu" hidden><button type="button" role="menuitem" data-m="cuenta">Editar cuenta</button><button type="button" role="menuitem" data-m="ajustes">Ajustes</button></div></div>' +
      '<div class="area-sel" role="group" aria-label="Qué test ver"><button type="button" data-a="todo" class="' + (area === 'todo' ? 'on' : '') + '">Todo</button>' +
      '<button type="button" data-a="int" class="' + (area === 'int' ? 'on' : '') + '"><i style="background:#396a7f"></i>Intestinal</button></div>';
    NAV.forEach(function (n) {
      var k = n[0], href = o.links && o.links[k] ? o.links[k] : (LINKS[k] ? base + LINKS[k] : '#');
      html += '<a class="nav-it' + (o.nav === k ? ' on' : '') + '" data-nav="' + k + '" href="' + href + '">' + n[1] +
        (badges[k] ? '<span class="cuenta">' + badges[k] + '</span>' : '') + (k === 'investigacion' ? '<span class="punto" title="Hallazgo nuevo"></span>' : '') + '</a>';
    });
    html += '<div class="sep aparte"></div><a class="nav-it aparte" data-nav="tutorial" href="#">Ver el tutorial</a><a class="nav-it aparte" data-nav="ia" href="#">Asistente IA</a>';
    el.innerHTML = html;
    el.addEventListener('click', function (e) {
      var a = e.target.closest('.nav-it'); if (!a) return;
      var k = a.dataset.nav, h = o.handlers && o.handlers[k];
      if (h) { e.preventDefault(); h(); return; }
      if (o.nav === k) { e.preventDefault(); return; }
      if (!LINKS[k] && !(o.links && o.links[k])) { e.preventDefault(); toast('Esta sección no está en este mockup.'); }
    });
    aplicarModo();
    var cs = el.querySelector('.centro-sel'), cm = el.querySelector('.centro-menu');
    function menu(abrir) { cm.hidden = !abrir; cs.setAttribute('aria-expanded', String(abrir)); cs.classList.toggle('abierto', abrir); }
    cs.addEventListener('click', function (e) { e.stopPropagation(); menu(cm.hidden); });
    cm.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; menu(false);
      var h = o.handlers && o.handlers[b.dataset.m], pg = { cuenta: 'cuenta.html', ajustes: 'ajustes.html' }[b.dataset.m]; if (h) h(); else if (pg) location.href = base + pg; else toast('«' + b.textContent + '» no está en este mockup.');
    });
    document.addEventListener('click', function () { menu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
    el.querySelectorAll('.area-sel button').forEach(function (b) {
      b.addEventListener('click', function () {
        area = b.dataset.a; try { sessionStorage.setItem('tema-area', area); } catch (e) {}
        el.querySelectorAll('.area-sel button').forEach(function (x) { x.classList.toggle('on', x === b); });
        document.dispatchEvent(new CustomEvent('tema-area', { detail: area }));
      });
    });
  }

  function renderDemo(d) {
    var el = document.getElementById('demobar'); if (!el || !d) return;
    document.body.classList.add('has-demobar');
    var html = '<b>' + d.title + '</b>' + (d.label ? '<span class="k">' + d.label + '</span>' : '');
    (d.steps || []).forEach(function (s) {
      html += '<button type="button" data-step="' + s[0] + '"' + (s[0] === d.current ? ' class="on"' : '') + '>' + s[1] + '</button>';
    });
    (d.extra || []).forEach(function (x) { html += x.text ? '<span class="k">' + x.label + '</span>' : '<button type="button" class="' + (x.cls || '') + '" id="' + x.id + '">' + x.label + '</button>'; });
    el.className = 'demobar'; el.innerHTML = html;
    function alto() { document.documentElement.style.setProperty('--dbh', el.offsetHeight + 'px'); }
    alto(); window.addEventListener('resize', alto);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-step]'); if (!b) return;
      if (d.onStep) d.onStep(b.dataset.step);
    });
  }

  // Autoguía de novedades (novedades.js + guia-novedades.js): sale al abrir el enlace tras una actualización
  function cargaGuia() {
    if (document.getElementById('guia-nov-js')) return;
    var n = document.createElement('script'); n.src = base + 'novedades.js?v=' + Date.now(); n.onload = function () { var g = document.createElement('script'); g.id = 'guia-nov-js'; g.src = base + 'guia-novedades.js?v=' + Date.now(); document.body.appendChild(g); }; document.body.appendChild(n);
  }

  window.Tema = {
    base: base,
    area: function () { return area; },
    modo: function () { return modo; },
    setModo: function (m) { modo = m; try { sessionStorage.setItem('tema-modo', m); } catch (e) {} aplicarModo(); document.dispatchEvent(new CustomEvent('tema-modo', { detail: m })); },
    toast: toast,
    notifs: notifs,
    addNotif: function (n) { var ex = lee('tema-notifs-extra'); ex.unshift({ id: 'n' + Date.now(), t: n.t, when: n.when || 'Ahora', href: n.href }); guarda('tema-notifs-extra', ex); },
    markRead: function (id) { var rd = lee('tema-notifs-read'); (id === 'all' ? notifs().map(function (n) { return n.id; }) : [id]).forEach(function (x) { if (rd.indexOf(x) < 0) rd.push(x); }); guarda('tema-notifs-read', rd); },
    resetNotifs: function () { try { localStorage.removeItem('tema-notifs-extra'); localStorage.removeItem('tema-notifs-read'); } catch (e) {} },
    guia: cargaGuia,
    shell: function (o) { o = o || {}; renderSide(o); renderDemo(o.demo); cargaGuia(); },
    setStep: function (id) {
      document.querySelectorAll('#demobar [data-step]').forEach(function (b) { b.classList.toggle('on', b.dataset.step === id); });
    },
    setNav: function (k) {
      document.querySelectorAll('#side .nav-it[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === k); });
    },
    setBadge: function (k, n) {
      var a = document.querySelector('#side .nav-it[data-nav="' + k + '"]'); if (!a) return;
      var c = a.querySelector('.cuenta'); if (c) c.remove();
      if (n) { var s = document.createElement('span'); s.className = 'cuenta'; s.textContent = n; a.appendChild(s); }
    }
  };
})();

/* Enfoque en las tablas: dos opciones. «Columna» = columna propia «Enfoque»; «Bajo el test» = como en la plataforma ahora,
   el enfoque como texto pequeño debajo del tipo de test. Se cambia con el selector de abajo a la izquierda (se recuerda). */
(function () {
  var K = 'tema-enf-modo', busy = false, pend = 0, ctl = null;
  function modo() { try { return localStorage.getItem(K) === 'bajo' ? 'bajo' : 'col'; } catch (e) { return 'col'; } }
  function celda(tr, idx) { var c = 0, cs = tr.cells; for (var i = 0; i < cs.length; i++) { var w = cs[i].colSpan || 1; if (idx >= c && idx < c + w) return w === 1 ? cs[i] : null; c += w; } return null; }
  function aplica() {
    busy = true; var bajo = modo() === 'bajo', hay = false;
    document.querySelectorAll('table').forEach(function (t) {
      var ths = Array.prototype.slice.call(t.querySelectorAll('thead th')), ie = -1;
      ths.forEach(function (h, i) { if (ie < 0 && h.textContent.replace(/[^A-Za-zÁ-ú]/g, '') === 'Enfoque') ie = i; });
      if (ie < 1) return; hay = true;
      ths[ie].style.display = bajo ? 'none' : '';
      var cg = t.querySelector('colgroup'); if (cg && cg.children[ie]) cg.children[ie].style.display = bajo ? 'none' : '';
      t.querySelectorAll('tbody tr').forEach(function (tr) {
        var e = celda(tr, ie), a = celda(tr, ie - 1); if (!e || !a) return;
        e.style.display = bajo ? 'none' : '';
        var v = a.querySelector('.enf-sub'); if (v) v.remove();
        var txt = e.textContent.trim();
        if (bajo && txt && txt !== '—') { var s = document.createElement('span'); s.className = 'enf-sub'; s.textContent = txt; s.style.cssText = 'display:block;margin-top:4px;font-size:12.5px;color:var(--gris,#57585A)'; a.appendChild(s); }
      });
    });
    if (hay && !ctl) {
      ctl = document.createElement('div'); ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Cómo se ve el enfoque en las tablas');
      ctl.style.cssText = 'position:fixed;left:252px;bottom:16px;z-index:90;display:flex;align-items:center;gap:4px;background:#161616;color:#fff;border-radius:999px;padding:4px 4px 4px 14px;font:500 12.5px var(--display,Arial,sans-serif);box-shadow:0 8px 24px rgba(22,22,22,.25)';
      ctl.innerHTML = '<span style="margin-right:6px">Enfoque en tablas:</span>' + [['col', 'Columna'], ['bajo', 'Bajo el test']].map(function (o) { return '<button type="button" data-m="' + o[0] + '" style="border:0;border-radius:999px;padding:6px 12px;cursor:pointer;font:inherit"></button>'; }).join('');
      Array.prototype.forEach.call(ctl.querySelectorAll('button'), function (b, i) { b.textContent = ['Columna', 'Bajo el test'][i]; b.onclick = function () { try { localStorage.setItem(K, b.dataset.m); } catch (e) {} aplica(); }; });
      document.body.appendChild(ctl);
    }
    if (ctl) Array.prototype.forEach.call(ctl.querySelectorAll('button'), function (b) { var on = b.dataset.m === modo(); b.style.background = on ? '#fff' : 'transparent'; b.style.color = on ? '#161616' : '#fff'; });
    busy = false;
  }
  function programa() { if (busy || pend) return; pend = requestAnimationFrame(function () { pend = 0; aplica(); }); }
  function arranca() { aplica(); new MutationObserver(programa).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
})();

/* Ficha del usuario: test que ya se está analizando y no tenía enfoque → «!» junto al enfoque, puesto por defecto y modificable */
(function () {
  var css = document.createElement('style');
  css.textContent = '.enf-def{margin:8px 0 0;padding:10px 12px;border-radius:12px;background:var(--ambar2,#FBEFD6);font-size:12.5px;line-height:1.4;color:var(--tinta)}' +
    '.enf-def b{display:flex;align-items:center;gap:6px;font-weight:600;margin-bottom:2px}.enf-def b::before{content:"!";flex:none;width:16px;height:16px;border-radius:50%;background:var(--ambar,#C98A00);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}' +
    '.enf-def .eb{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.enf-def button{font:500 12.5px var(--display);border:0;border-radius:999px;padding:5px 12px;background:#fff;box-shadow:inset 0 0 0 1px var(--linea2);cursor:pointer}.enf-def button:hover{box-shadow:inset 0 0 0 1px var(--cobalto);color:var(--cobalto)}' +
    '.enf-ex{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;margin-left:6px;border-radius:50%;background:var(--ambar,#C98A00);color:#fff;font:700 11px/1 var(--display);vertical-align:middle}';
  document.head.appendChild(css);
  var OK = {}, EN_LAB = /Procesando|Analizando|laboratorio/;
  function pinta() {
    var d = document.getElementById('enfDato'), est = document.getElementById('estado'); if (!d || !est) return;
    var dato = d.closest('.dato'), sel = document.getElementById('testSel'), key = sel ? sel.value : '0';
    var old = document.getElementById('enfDef'); if (old) old.remove();
    var ex = dato.querySelector('.enf-ex'); if (ex) ex.remove();
    if (!EN_LAB.test(est.textContent) || OK[key]) return;
    var cur = d.textContent.trim(); if (!/Mujer|Nutrición/.test(cur)) return;
    var ex2 = document.createElement('span'); ex2.className = 'enf-ex'; ex2.title = 'Enfoque puesto por defecto'; ex2.textContent = '!'; d.parentNode.appendChild(ex2);
    var w = document.createElement('div'); w.id = 'enfDef'; w.className = 'enf-def';
    w.innerHTML = '<b>Enfoque puesto por defecto</b>Este test ya se está analizando y no tenía enfoque, así que se ha puesto «' + cur + '». Puedes cambiarlo.<div class="eb"><button type="button" data-e="Nutrición">Nutrición</button><button type="button" data-e="Mujer">Mujer</button></div>';
    dato.parentNode.insertBefore(w, dato.nextSibling);
    w.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var v = b.dataset.e; d.textContent = v; d.className = 'ba ' + (v === 'Mujer' ? 'vag' : 'int'); OK[key] = 1; pinta(); Tema.toast('Enfoque del test: ' + v + '.'); });
  }
  function init() { var est = document.getElementById('estado'); if (!est || !document.getElementById('enfDato')) return; new MutationObserver(pinta).observe(est, { childList: true, characterData: true, subtree: true }); pinta(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
