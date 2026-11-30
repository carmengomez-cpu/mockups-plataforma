/* Ordenar y filtrar por columna (vistas de administración).
   Cols.init({ cols:[{id,label,val,sort,type,filter,right}], extra:'<th></th>', data:fn, onChange:fn })
   Cols.head()  → <thead> con los títulos clicables
   Cols.apply(filas) → filas filtradas y ordenadas por las columnas  */
(function () {
  var cfg = null, sort = null, fil = {}, pop = null;
  var css = '.th-b{display:inline-flex;align-items:center;gap:5px;font:inherit;color:inherit;font-size:inherit;padding:2px 4px;margin:-2px -4px;border-radius:8px;cursor:pointer;white-space:nowrap}' +
    '.th-b:hover{background:var(--papel2);color:var(--tinta)}.th-b .th-i{font-size:10px;opacity:.5}.th-b.on{color:var(--tinta);font-weight:500}.th-b.on .th-i{opacity:1;color:var(--cobalto)}' +
    '.th-b .th-f{width:6px;height:6px;border-radius:50%;background:var(--cobalto)}' +
    '.col-pop{position:fixed;z-index:95;width:250px;background:var(--blanco);border-radius:16px;box-shadow:0 12px 34px rgba(22,22,22,.18),0 0 0 1px var(--linea);padding:6px;font-size:14px;color:var(--tinta);text-align:left;font-weight:400}' +
    '.col-pop button.o{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 12px;border-radius:10px}.col-pop button.o:hover{background:var(--papel)}.col-pop button.o.on{color:var(--cobalto);font-weight:500}' +
    '.col-pop hr{border:0;border-top:1px solid var(--linea);margin:4px 6px}.col-pop .cp-t{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--gris);padding:6px 12px 2px}' +
    '.col-pop .cp-l{max-height:210px;overflow:auto}.col-pop label{display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:10px;cursor:pointer}.col-pop label:hover{background:var(--papel)}' +
    '.col-pop .cp-p{display:flex;justify-content:space-between;padding:6px 12px 4px}.col-pop .cp-p button{font-size:13px;color:var(--cobalto)}';
  function col(id) { return cfg.cols.filter(function (c) { return c.id === id; })[0]; }
  function key(c, r) { var v = c.sort ? c.sort(r) : c.val(r); return v; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function cierra() { if (pop) { pop.remove(); pop = null; } }
  function cambio() { cierra(); cfg.onChange(); }
  function labels(c) { return c.type === 'num' ? ['Menor a mayor', 'Mayor a menor', '↑', '↓'] : c.type === 'date' ? ['Más antiguo primero', 'Más reciente primero', '↑', '↓'] : ['De la A a la Z', 'De la Z a la A', '↑', '↓']; }

  function abre(btn) {
    var c = col(btn.dataset.col), L = labels(c), vals = [];
    cierra();
    if (c.filter) {
      var seen = {};
      cfg.data().forEach(function (r) { var v = c.val(r); if (!seen[v]) { seen[v] = 1; vals.push(v); } });
      vals.sort(function (a, b) { return String(a).localeCompare(String(b), 'es'); });
    }
    var sel = fil[c.id];
    var h = '<button type="button" class="o' + (sort && sort.id === c.id && sort.dir === 1 ? ' on' : '') + '" data-s="1">' + L[2] + '&nbsp; ' + L[0] + '</button>' +
      '<button type="button" class="o' + (sort && sort.id === c.id && sort.dir === -1 ? ' on' : '') + '" data-s="-1">' + L[3] + '&nbsp; ' + L[1] + '</button>';
    if (sort && sort.id === c.id) h += '<button type="button" class="o" data-s="0">✕&nbsp; Quitar orden</button>';
    if (c.filter) {
      h += '<hr><div class="cp-t">Filtrar</div><div class="cp-l">' + vals.map(function (v) {
        return '<label><input type="checkbox" data-v="' + esc(v) + '"' + (!sel || sel[v] ? ' checked' : '') + '> ' + esc(v) + '</label>';
      }).join('') + '</div><div class="cp-p"><button type="button" data-all="1">Ver todo</button><button type="button" data-none="1">Quitar todo</button></div>';
    }
    pop = document.createElement('div'); pop.className = 'col-pop'; pop.setAttribute('role', 'menu'); pop.innerHTML = h; document.body.appendChild(pop);
    var r = btn.getBoundingClientRect(), w = 250;
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; pop.style.top = (r.bottom + 6) + 'px';
    pop.addEventListener('click', function (e) {
      e.stopPropagation(); var t = e.target.closest('button');
      if (t && t.dataset.s !== undefined) { var d = +t.dataset.s; sort = d ? { id: c.id, dir: d } : null; cambio(); }
      else if (t && (t.dataset.all || t.dataset.none)) {
        if (t.dataset.all) delete fil[c.id]; else fil[c.id] = {};
        pop.querySelectorAll('input[data-v]').forEach(function (x) { x.checked = !!t.dataset.all; }); cfg.onChange();
      }
    });
    pop.addEventListener('change', function (e) {
      var i = e.target.closest('input[data-v]'); if (!i) return;
      var m = {}; pop.querySelectorAll('input[data-v]').forEach(function (x) { if (x.checked) m[x.dataset.v] = 1; });
      var todos = pop.querySelectorAll('input[data-v]').length === Object.keys(m).length;
      if (todos) delete fil[c.id]; else fil[c.id] = m;
      cfg.onChange(); var b2 = document.querySelector('.th-b[data-col="' + c.id + '"]'); if (!b2) cierra();
    });
  }

  window.Cols = {
    init: function (o) {
      cfg = o; var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.th-b'); if (b) { e.stopPropagation(); if (pop && pop.dataset.col === b.dataset.col) { cierra(); return; } abre(b); if (pop) pop.dataset.c = b.dataset.col; } else cierra(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cierra(); });
      window.addEventListener('scroll', cierra, true);
    },
    head: function () {
      return '<thead><tr>' + cfg.cols.map(function (c) {
        var on = (sort && sort.id === c.id) || fil[c.id];
        var ic = sort && sort.id === c.id ? (sort.dir === 1 ? '↑' : '↓') : '↕';
        return '<th' + (c.right ? ' class="r"' : '') + '><button type="button" class="th-b' + (on ? ' on' : '') + '" data-col="' + c.id + '" aria-haspopup="menu">' + c.label + ' <span class="th-i">' + ic + '</span>' + (fil[c.id] ? '<span class="th-f" title="Filtrado"></span>' : '') + '</button></th>';
      }).join('') + (cfg.extra || '') + '</tr></thead>';
    },
    apply: function (rows) {
      rows = rows.filter(function (r) { return cfg.cols.every(function (c) { return !fil[c.id] || fil[c.id][c.val(r)]; }); });
      if (sort) { var c = col(sort.id); rows = rows.slice().sort(function (a, b) { var x = key(c, a), y = key(c, b); var r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'es'); return r * sort.dir; }); }
      return rows;
    },
    active: function () { return !!sort; },
    clearSort: function () { sort = null; },
    clearAll: function () { sort = null; fil = {}; }
  };
})();
