// Genera los estados vacíos (vacios/*.html) a partir de las páginas reales:
// misma cabecera, mismos estilos y misma estructura de cada módulo; solo cambia el contenido (todo a cero).
// Uso: node _tools/gen-vacios.js   (volver a ejecutar cada vez que cambie el diseño de Inicio, Usuarios, Pedidos o Stock)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const LINKS = "{inicio:'index.html',usuarios:'mockup-pacientes-vacio.html',pedidos:'mockup-pagos-vacio.html',stock:'mockup-stock-vacio.html'}";
const LUPA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

function cabecera(src, titulo) {
  let h = fs.readFileSync(path.join(root, src), 'utf8');
  h = h.slice(0, h.indexOf('<main'));
  h = h.replace(/<title>[^<]*<\/title>/, '<title>Mockup · ' + titulo + '</title>')
       .replace('href="tema.css"', 'href="../tema.css"')
       .replace(/<div id="demobar"><\/div>\n/, '').replace('<body>\n', '<body>\n<div id="demobar"></div>\n');
  return h + '<main class="main">\n';
}
// Cada página vacía se adapta al tipo de consulta (presencial / online / híbrido), igual que las reales; el modo se recuerda entre páginas
function pie(nav, titulo, aplica) {
  return '  </main>\n</div>\n<script src="../tema.js"></script>\n<script>\n  var $ = function (id) { return document.getElementById(id); };\n  function aplica(m) {\n' + (aplica || '') + '  }\n' +
    "  Tema.shell({ nav: '" + nav + "', links: " + LINKS + ",\n    demo: { title: '" + titulo + "', label: 'Tipo de consulta:', current: Tema.modo(), steps: [['presencial', 'Presencial'], ['online', 'Online'], ['hibrido', 'Híbrido']],\n      onStep: function (m) { Tema.setModo(m); aplica(m); Tema.setStep(m); } } });\n  aplica(Tema.modo());\n</script>\n</body>\n</html>\n";
}
function vac(icono, titulo, texto, acciones, pista, extra) {
  return '      <div class="vac"' + (extra || '') + '>\n        <span class="e">' + icono + '</span><h2>' + titulo + '</h2>\n        <p>' + texto + '</p>\n' +
    (acciones ? '        <div class="acciones">' + acciones + '</div>\n' : '') + (pista ? '        <p class="pista">' + pista + '</p>\n' : '') + '      </div>\n';
}
function escribe(nombre, html) { fs.writeFileSync(path.join(root, 'vacios', nombre), html); console.log('vacios/' + nombre); }

// ---------- Inicio ----------
escribe('index.html', cabecera('inicio.html', 'Inicio vacío') + `    <img class="celulas" src="../assets/img/celulas-inicio.jpeg" alt="">
    <p class="migas">Miércoles, 25 de noviembre · Centro Demo</p>
    <h1 class="titular">Hola, Marta</h1>

    <div class="acciones-st" id="accRow">
      <a class="acc-st" id="accNuevo" href="../alta-paciente.html" style="text-decoration:none">
        <span class="ico az">＋</span><span><b>Nuevo usuario</b><small>Alta en tu centro</small></span>
      </a>
      <button type="button" class="acc-st" id="accCuest" disabled style="text-align:left;font:inherit;border:0;opacity:.55">
        <span class="ico ve">✉</span><span><b>Enviar formulario</b><small>Cuando tengas usuarios con test</small></span>
      </button>
      <a class="acc-st" id="accPedir" href="../pedir-tests.html?desde=inicio" style="text-decoration:none">
        <span class="ico os">▣</span><span><b>Pedir más tests</b><small>Llega en 3-4 días laborables</small></span>
      </a>
    </div>

    <div class="fila-2" id="fila2">
      <div class="card" id="cardHoy">
        <div class="card-h"><h2>Para hoy</h2><small>0 de 0 hechas</small></div>
        <div style="display:flex;align-items:center;gap:14px;padding:4px 2px 2px">
          <span class="e" style="flex:none;width:36px;height:36px;border-radius:50%;background:var(--cobalto2);color:var(--cobalto);display:grid;place-items:center;font-size:16px">✓</span>
          <div><b style="font-size:15px">Nada pendiente por ahora</b><p style="margin:2px 0 0;font-size:13px;color:var(--gris)"><span id="hoyTxt">Aquí verás los recordatorios del día: cuestionarios sin rellenar, muestras sin entregar y recogidas por pedir.</span></p></div>
        </div>
      </div>
      <div class="card quick" id="quickCard">
        <div class="card-h"><h2>Nuevo enlace de pago</h2></div>
        <div class="q-row">
          <div class="q-camp"><input id="qEmail" type="text" inputmode="email" placeholder="Escribe un email o busca entre tus usuarios" autocomplete="off" aria-label="Email del usuario"></div>
          <div class="chips-e" role="group" aria-label="Enfoque del test">
            <button type="button" class="chip-e" data-enf="nut" aria-pressed="false"><i style="background:var(--cobalto)"></i>Informe intestinal</button>
            <button type="button" class="chip-e" data-enf="muj" aria-pressed="false"><i style="background:var(--cobalto)"></i>+ Mujer</button>
            <button type="button" class="chip-e solo-vag" data-enf="vag" aria-pressed="false"><i style="background:var(--cobalto)"></i>Test vaginal</button>
          </div>
          <button type="button" class="btn negro grande" disabled>Enviar enlace</button>
        </div>
        <p class="q-nota" id="quickNota"><b>Solo para cuando el usuario compra online.</b> Si le das el test en mano, usa «Vincular test»: con este enlace se cobraría otra vez.</p>
      </div>
    </div>

    <div class="card" style="margin-top:16px">
      <div class="card-h"><h2>Dónde están tus test</h2><small>Todavía no hay ninguno en marcha</small></div>
      <div class="etapas">
        <a class="etapa" id="etapaStock" href="mockup-stock-vacio.html"><b>0</b><strong>En tu centro</strong><span>Pide tests para tenerlos aquí</span></a>
        <a class="etapa" href="mockup-pacientes-vacio.html"><b>0</b><strong>Cuestionario enviado</strong><span>Pendiente de rellenar</span></a>
        <a class="etapa verde" id="etapaCli" href="mockup-pacientes-vacio.html"><b>0</b><strong>Listos para recoger</strong><span>Ya en la clínica: pide el mensajero</span></a>
        <a class="etapa" href="mockup-pacientes-vacio.html"><b>0</b><strong>En el laboratorio</strong><span>Unos 15 días hasta el informe</span></a>
        <a class="etapa" href="mockup-pacientes-vacio.html"><b>0</b><strong>Informe listo</strong><span>Sin informes nuevos</span></a>
      </div>
    </div>

` + pie('inicio', 'Inicio vacío', `    var online = m === 'online', presencial = m === 'presencial', hibrido = m === 'hibrido';
    $('quickCard').hidden = presencial;
    $('fila2').classList.toggle('solo', presencial);          // presencial: sin enlace de pago, «Para hoy» a todo el ancho
    $('quickNota').hidden = !hibrido;                         // híbrido: aclarar que es solo para compras online
    $('accPedir').hidden = online; $('accNuevo').hidden = online;   // online: el usuario se crea al enviar el enlace de pago                            // online: sin stock físico, no se piden tests
    $('accRow').style.gridTemplateColumns = online ? 'repeat(2,minmax(0,1fr))' : '';
    $('etapaStock').hidden = online; $('etapaCli').hidden = online;
    $('hoyTxt').textContent = online ? 'Aquí verás los recordatorios del día: cuestionarios sin rellenar y enlaces de pago pendientes.' : 'Aquí verás los recordatorios del día: cuestionarios sin rellenar, muestras sin entregar y recogidas por pedir.';
`));

// ---------- Usuarios ----------
const ESTADOS = ['Informe listo', 'En el laboratorio', 'Cuestionario enviado', 'Pendiente de entrega', 'Muestra en la clínica', 'Recogida solicitada', 'Para repetir'];
escribe('mockup-pacientes-vacio.html', cabecera('listado-pacientes.html', 'Usuarios vacío') + `    <span class="cel cel-racimo" aria-hidden="true"></span><span class="cel cel-flor2" aria-hidden="true"></span>
    <div class="cabecera">
      <div><h1>Usuarios</h1><p class="meta">Cada usuario, con su test y su informe.</p></div>
    </div>

    <div class="acciones-st">
      <a class="acc-st" id="accNuevoU" href="../alta-paciente.html" style="text-decoration:none">
        <span class="ico ve">＋</span><span><b>Nuevo usuario</b><small>Da de alta a un usuario en tu centro</small></span>
      </a>
      <button type="button" class="acc-st" id="accVincular" disabled style="opacity:.55">
        <span class="ico os">⇢</span><span><b>Vincular test</b><small>Le das un test de tu stock</small></span>
      </button>
    </div>

    <div class="kpis">
      <div class="kpi"><b>0</b><span>Usuarios</span></div>
      <div class="kpi"><b>0</b><span>Informes listos</span></div>
      <div class="kpi"><b>0</b><span>Sin formulario</span></div>
    </div>

    <div class="card">
      <div class="card-h"><h2>Tus usuarios</h2><small>0 de 0</small></div>
      <div class="flt">
        <div class="flt-r">
          <label class="flt-q">${LUPA}<input type="search" placeholder="Busca por nombre, correo o código de tubo" aria-label="Buscar en la tabla" disabled></label>
          <select class="flt-sel" aria-label="Fecha" disabled><option>Cualquier fecha</option></select>
        </div>
        <div class="flt-est" role="group" aria-label="Estado"><button type="button" class="on">Todos</button>${ESTADOS.map(e => '<button type="button">' + e + '</button>').join('')}</div>
      </div>
      <div class="tabla-wrap">
        <table class="tabla-min tabla-us"><colgroup><col style="width:23%"><col style="width:15%"><col style="width:15%"><col style="width:9%"><col style="width:13%"><col style="width:19%"><col style="width:6%"></colgroup>
          <thead><tr><th>Usuario</th><th>Test</th><th>Estado</th><th>Fecha</th><th>Sede</th><th>Última novedad</th><th>Informe</th></tr></thead>
        </table>
      </div>
${vac('○', 'Aún no tienes usuarios', '<span id="usTxt">Da de alta a tu primer usuario. No necesitas tener tests: podrás vincularle uno más adelante desde su ficha.</span>', '<a class="btn negro" id="usNuevo" href="../alta-paciente.html">Nuevo usuario</a>', '<span id="usPista">¿Todavía no tienes tests? <a class="lnk" href="../pedir-tests.html">Pedir tests</a></span>')}    </div>
` + pie('usuarios', 'Usuarios vacío', `    $('accVincular').hidden = m === 'online';                 // online: no hay tests que vincular, se cobra con enlace de pago
    $('accNuevoU').hidden = m === 'online'; $('usNuevo').hidden = m === 'online';   // online: el usuario no se crea a mano, nace al enviar el enlace de pago
    $('usTxt').textContent = m === 'online' ? 'Un usuario online se crea al enviarle el enlace de pago desde Inicio. Aparecerá aquí con su correo y el estado «Pendiente de pago»; cuando rellene sus datos y pague, verás todos sus datos.' : 'Da de alta a tu primer usuario. No necesitas tener tests: podrás vincularle uno más adelante desde su ficha.';
    $('usPista').hidden = m === 'online';
`));

// ---------- Pedidos ----------
escribe('mockup-pagos-vacio.html', cabecera('pagos.html', 'Pedidos vacío') + `    <span class="cel cel-doble" aria-hidden="true"></span>
    <div class="cabecera">
      <div><h1>Pedidos y pagos</h1><p class="meta">Los pedidos de tu centro, los pendientes de pago primero.</p></div>
    </div>
    <div class="card">
      <div class="flt">
        <div class="f-una">
          <div class="flt-est" style="margin-top:0" role="group" aria-label="Estado">
            <button type="button" class="on">Todos</button><button type="button">Pendiente de pago</button><button type="button">Pagado</button><button type="button">Solicitud cancelada</button></div>
          <div class="f-fila">
            <span class="flt-seg" role="group" aria-label="Filtrar por"><button type="button" class="on">Fecha de solicitud</button><button type="button">Fecha de pago</button></span>
            <input type="date" title="Desde" aria-label="Desde" disabled><span aria-hidden="true" style="color:var(--gris)">–</span><input type="date" title="Hasta" aria-label="Hasta" disabled>
          </div>
        </div>
      </div>
      <div class="tabla-wrap">
        <table class="tabla-min">
          <thead><tr><th><span class="sortb">Estado</span></th><th><span class="sortb">Fecha de solicitud</span></th><th><span class="sortb">Fecha de pago</span></th><th class="r"><span class="sortb">Total</span></th><th></th></tr></thead>
        </table>
      </div>
${vac('▤', 'Aún no tienes pedidos de stock', 'Aquí seguirás el estado de tus pedidos de stock y descargarás sus facturas. Para pedir tests, ve a «Stock de tests».', '<a class="btn negro" href="mockup-stock-vacio.html">Ir a Stock de tests</a>')}    </div>
` + pie('pedidos', 'Pedidos vacío'));

// ---------- Stock ----------
escribe('mockup-stock-vacio.html', cabecera('stock-tests.html', 'Stock vacío') + `    <span class="cel cel-capA" aria-hidden="true"></span>
    <div class="cabecera">
      <div><h1>Stock de tests</h1><p class="meta">Cada tubo, del cajón del centro al laboratorio.</p></div>
    </div>

    <div class="acciones-st">
      <button type="button" class="acc-st" disabled style="opacity:.55">
        <span class="ico ve">⇢</span><span><b>Vincular a un usuario</b><small>Sale del stock en cuanto lo das</small></span>
      </button>
      <a class="acc-st" href="../pedir-tests.html?desde=stock" style="text-decoration:none">
        <span class="ico os">＋</span><span><b>Pedir más</b><small>Sin mínimo · llega en 3-4 días laborables</small></span>
      </a>
    </div>

    <div class="kpis">
      <div class="kpi"><b>0</b><span>Libres en el centro</span></div>
      <div class="kpi"><b>0</b><span>Vinculados a usuarios</span></div>
      <div class="kpi"><b>0</b><span>En camino</span></div>
    </div>

    <div class="card">
      <div class="card-h"><h2>Tus tubos</h2><small>0 de 0</small></div>
      <div class="flt">
        <div class="flt-r">
          <label class="flt-q">${LUPA}<input type="search" placeholder="Busca por nombre, correo o código de tubo" aria-label="Buscar tubo" disabled></label>
          <select class="flt-sel" aria-label="Sede" disabled><option>Todas las sedes</option></select>
        </div>
        <div class="flt-est" role="group" aria-label="Estado"><button type="button" class="on">Todos</button><button type="button">Libres</button><button type="button">Con un usuario</button></div>
      </div>
      <div class="tabla-wrap">
        <table class="tabla-min">
          <thead><tr><th class="ck"><input type="checkbox" aria-label="Seleccionar todos" disabled></th><th>Código del tubo</th><th>Test</th><th>Estado</th><th>Sede</th><th>Desde</th></tr></thead>
        </table>
      </div>
${vac('▣', 'Aún no tienes tests en stock', 'Pide tests para tenerlos en tu centro y vincularlos a tus usuarios. Mientras tanto, puedes dar de alta usuarios igualmente.', '<a class="btn negro" href="../pedir-tests.html?desde=stock">Pedir más tests</a>', '¿Prefieres empezar por los usuarios? <a class="lnk" href="../alta-paciente.html">Nuevo usuario</a>')}    </div>
` + pie('stock', 'Stock vacío', `    if (m === 'online') location.replace('index.html');       // sin consulta física no hay stock de tests
`));
