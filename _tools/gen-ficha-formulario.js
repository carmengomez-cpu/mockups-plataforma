// Genera ficha-formulario.html a partir de ficha-con-test.html: la misma ficha, pero solo con el flujo
// «cuestionario en consulta → entrega de la muestra → recogida». Un único test (con tubo asignado), clínica presencial
// y una barra de demo corta. Volver a ejecutarlo después de cambiar ficha-con-test.html.
//   node _tools/gen-ficha-formulario.js
const fs = require('fs');
let s = fs.readFileSync('ficha-con-test.html', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('no: ' + a.slice(0, 80)); s = s.replace(a, () => b); };

rep('<title>Mockup · Ficha del usuario</title>', '<title>Mockup · Ficha: cuestionario y entrega de la muestra</title>');

// Barra de demo corta: solo el estado del formulario/entrega
const a = s.indexOf("    demo: { title: CON ? 'Ficha con test'"), b = s.indexOf('  });', a);
if (a < 0 || b < 0) throw new Error('demo');
s = s.slice(0, a) + `    demo: { title: 'Cuestionario y entrega de la muestra', label: '', current: '', steps: [], onStep: function () {},
      extra: [{ text: true, label: 'Estado:' }, { id: 'fm-sin', label: 'Sin rellenar' }, { id: 'fm-pend', label: 'Pendiente de entrega' }, { id: 'fm-cli', label: 'Muestra en la clínica' }, { id: 'fm-rel', label: 'Recogida solicitada' },
        { text: true, label: 'Entrega prevista (7 días):' }, { id: 'pz-ok', label: 'Con margen' }, { id: 'pz-3', label: 'Queda 1 día' }, { id: 'pz-0', label: 'Cumplido' },
        { text: true, label: 'Respuesta del usuario al correo:' }, { id: 'ur-no', label: 'Sin respuesta' }, { id: 'ur-si', label: 'Dice que sí' }, { id: 'ur-nop', label: 'Dice que no' }] }
` + s.slice(b);

// Un solo test: tubo asignado, de stock, sin cuestionario
const t0 = s.indexOf('  var TESTS = CON ? ['), t1 = s.indexOf('  ] : [];', t0);
if (t0 < 0 || t1 < 0) throw new Error('tests');
s = s.slice(0, t0) + `  var TESTS = [
    { code: '#999001009001', type: 'Microbiota intestinal', modo: 'stock', recogida: 'En el domicilio del usuario', done: false, state: 'Sin tubo', cues: 'Sin enviar', dates: { 'Sin tubo': '26/11/2026' } }
  ];` + s.slice(t1 + '  ] : [];'.length);

// Clínica presencial fija
rep('<script src="tema.js"></script>', '<script src="tema.js"></script>\n<script>Tema.modo = function () { return \'presencial\'; };   // este mockup es solo para una clínica presencial</script>');
// Los controles de la ficha completa que aquí no existen (la lógica los busca por id)
rep('<div class="velo" id="velo" hidden></div>', '<div hidden id="stubs"><button id="m-presencial"></button><button id="m-online"></button><button id="m-hibrido"></button><button id="u-con"></button><button id="u-sin"></button><button id="pl-draft"></button><button id="pl-acc"></button><button id="bq-perm"></button><button id="bq-bloq"></button><button id="fm-env"></button></div>\n<div class="velo" id="velo" hidden></div>');
rep('</style>', '  #bLink,#linkHint{display:none}\n</style>');
// El estado del tubo es «Tubo asignado», como en la plataforma
s = s.split("'Sin tubo'").join("'Tubo asignado'");
// El estado del test se recuerda en la sesión: así Usuarios lo muestra y se puede volver a la ficha tal como estaba
const z0 = s.lastIndexOf('</script>');
s = s.slice(0, z0) + "  try { var _g = JSON.parse(sessionStorage.getItem('ficha-form-test') || 'null'); if (_g) TESTS[0] = _g; } catch (e) {}\n  var _ra = renderAll; renderAll = function () { _ra(); try { sessionStorage.setItem('ficha-form-test', JSON.stringify(TESTS[0])); } catch (e) {} };\n  renderAll();\n" + s.slice(z0);
// Se abre ya en la pestaña Formulario
const z = s.lastIndexOf('</script>');
s = s.slice(0, z) + "  document.querySelector('.tab-f[data-tab=\"formulario\"]').click();\n" + s.slice(z);
fs.writeFileSync('ficha-formulario.html', s);
console.log('ficha-formulario.html generada');
