// Genera las fichas por casuística a partir de ficha-con-test.html (que sigue teniendo TODAS las casuísticas juntas):
//   ficha-informe.html      usuario con un test: el informe
//   ficha-vincular.html     usuario sin test: vincular un tubo (con/sin stock, test en curso permitido/bloqueado)
//   ficha-online.html       clínica online: enlace de pago y cuestionario por correo
//   ficha-cambio-sede.html  cambio de sede con la recogida ya solicitada (aviso F19)
// (ficha-formulario.html lo genera _tools/gen-ficha-formulario.js.)  Volver a ejecutar tras tocar ficha-con-test.html:
//   node _tools/gen-fichas.js
const fs = require('fs');
const BASE = fs.readFileSync('ficha-con-test.html', 'utf8');
const IDS = ['u-con', 'u-sin', 'm-presencial', 'm-online', 'm-hibrido', 'pl-draft', 'pl-acc', 'bq-perm', 'bq-bloq', 'fm-sin', 'fm-env', 'fm-rel', 'fm-pend', 'fm-cli', 'pz-ok', 'pz-3', 'pz-0', 'ur-no', 'ur-si', 'ur-nop'];
const B = (id, label) => `{ id: '${id}', label: '${label}' }`, T = label => `{ text: true, label: '${label}' }`;
const MODO = [T('Tipo de consulta:'), B('m-presencial', 'Presencial'), B('m-online', 'Online'), B('m-hibrido', 'Híbrido')];

const FICHAS = [
  { file: 'ficha-informe.html', title: 'Ficha del usuario · informe del test', tests: [0], modo: 'presencial', hideLink: true, steps: [], extra: [] },
  { file: 'ficha-vincular.html', title: 'Ficha del usuario · vincular un test', ficha: 'sin', tests: null, modo: null,
    steps: "[['stock', 'Con stock'], ['nostock', 'Sin stock']]", label: 'Simular cuenta:',
    tipoUsuario: true,
    extra: [...MODO, T('Tipo de usuario (clínica híbrida):'), B('tu-pres', 'Presencial'), B('tu-onl', 'Online'), T('Si ya tiene un test en curso:'), B('bq-perm', 'Se puede vincular otro'), B('bq-bloq', 'Bloqueado hasta que termine')] },
  { file: 'ficha-online.html', title: 'Ficha del usuario · clínica online', tests: [1, 4, 5], modo: 'online', steps: [],
    extra: [T('Formulario del test:'), B('fm-sin', 'Sin enviar'), B('fm-env', 'Enviado'), B('fm-rel', 'Recogida solicitada')] },
  { file: 'ficha-cambio-sede.html', title: 'Ficha del usuario · cambio de sede con la recogida solicitada', tests: [3], modo: 'presencial', hideLink: true, steps: [],
    extra: [T('Recogida en Packlink:'), B('pl-draft', 'Borrador'), B('pl-acc', 'Ya aceptada')] }
];

for (const c of FICHAS) {
  let s = BASE;
  const rep = (a, b) => { if (!s.includes(a)) throw new Error(c.file + ': ' + a.slice(0, 70)); s = s.replace(a, () => b); };
  rep('<title>Mockup · Ficha del usuario</title>', '<title>Mockup · ' + c.title + '</title>');
  if (c.ficha === 'sin') rep("var FICHA = 'con';", "var FICHA = 'sin';");
  // Barra de demo corta: solo los controles de esta casuística
  const a = s.indexOf("    demo: { title: CON ? 'Ficha con test'"), b = s.indexOf('  });', a);
  if (a < 0 || b < 0) throw new Error('demo');
  const steps = c.steps && c.steps.length ? `label: '${c.label}', current: 'stock', steps: ${c.steps}, onStep: function (s) { hasStock = s === 'stock'; Tema.setStep(s); renderPago(); }` : "label: '', current: '', steps: [], onStep: function () {}";
  s = s.slice(0, a) + `    demo: { title: '${c.title}', ${steps},\n      extra: [${c.extra.join(', ')}] }\n` + s.slice(b);
  // Solo los tests de esta casuística
  if (c.tests) { const t1 = s.indexOf('  ] : [];', s.indexOf('  var TESTS = CON ? [')); if (t1 < 0) throw new Error('tests'); s = s.slice(0, t1 + 9) + `\n  TESTS = TESTS.filter(function (t, i) { return ${JSON.stringify(c.tests)}.indexOf(i) >= 0; });` + s.slice(t1 + 9); }
  // Tipo de consulta fijo, si la casuística lo pide
  if (c.modo) rep('<script src="tema.js"></script>', `<script src="tema.js"></script>\n<script>Tema.modo = function () { return '${c.modo}'; };   // esta ficha es solo para una clínica ${c.modo}</script>`);
  // Los controles de la ficha completa que aquí no existen (la lógica los busca por id)
  const usados = c.extra.map(x => (x.match(/id: '([^']+)'/) || [])[1]).filter(Boolean);
  const stubs = IDS.filter(i => !usados.includes(i)).map(i => `<button id="${i}"></button>`).join('');
  rep('<div class="velo" id="velo" hidden></div>', `<div hidden id="stubs">${stubs}</div>\n<div class="velo" id="velo" hidden></div>`);
  if (c.tipoUsuario) {
    // El tipo de usuario del alta (presencial/online) manda en una clínica híbrida: un usuario online ve el pago de Stripe, no el stock
    rep('<script src="tema.js"></script>', '<script src="tema.js"></script>\n<script>var _modoClinica = Tema.modo; var TIPO_U = (function () { try { return localStorage.getItem(\'tema-tipo-usuario\') || \'presencial\'; } catch (e) { return \'presencial\'; } })();\nTema.modo = function () { var m = _modoClinica(); return (m === \'hibrido\' && TIPO_U === \'online\') ? \'online\' : m; };</script>');
    rep("$('m-' + m).classList.toggle('on', Tema.modo() === m)", "$('m-' + m).classList.toggle('on', _modoClinica() === m)");
    const z = s.lastIndexOf('</script>');
    s = s.slice(0, z) + "  function pintarTU() { $('tu-pres').classList.toggle('on', TIPO_U !== 'online'); $('tu-onl').classList.toggle('on', TIPO_U === 'online'); }\n  ['pres', 'onl'].forEach(function (k) { $('tu-' + k).addEventListener('click', function () { TIPO_U = k === 'onl' ? 'online' : 'presencial'; try { localStorage.setItem('tema-tipo-usuario', TIPO_U); } catch (e) {} pintarTU(); renderAll(); }); });\n  pintarTU();\n" + s.slice(z);
  }
  if (c.hideLink) rep('</style>', '  #bLink,#linkHint{display:none}\n</style>');
  fs.writeFileSync(c.file, s);
  console.log(c.file + ' generada');
}
