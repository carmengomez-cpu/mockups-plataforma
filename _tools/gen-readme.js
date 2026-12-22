// Regenera README.md (la portada de la web) con la lista de mockups y su fecha de última actualización.
// Uso: node _tools/gen-readme.js   (desde la raíz del repo, antes de hacer commit)
const fs = require('fs'), cp = require('child_process');
const T = id => `[${id}](https://biotasmart.atlassian.net/browse/${id})`;
// Cada módulo: título (H2), mockup principal (opcional) y flujos concretos (H3, como subcarpetas del módulo).
const MODULOS = [
  { t: 'Mockup de la plataforma completa', main: ['Todos los flujos en una sola pantalla: lista de flujos a la izquierda (profesional, administración, usuario y correos), tipo de consulta y la pantalla abierta; el menú y los botones llevan al resto', 'plataforma.html', ''], flujos: [] },
  { t: 'Mockup de Inicio', main: ['Pantalla de Inicio', 'inicio.html', T('BTV-14')], flujos: [] },
  { t: 'Mockup de Usuarios', main: ['Listado de usuarios', 'listado-pacientes.html', ''], flujos: [
    ['Nuevo usuario (presencial u online)', 'alta-paciente.html', ''],
    ['Ficha del usuario · informe del test', 'ficha-informe.html', ''],
    ['Ficha del usuario · vincular un test (con y sin stock, con un test en curso)', 'ficha-vincular.html', ''],
    ['Ficha del usuario · clínica online: enlace de pago y cuestionario', 'ficha-online.html', ''],
    ['Ficha del usuario · enviar el cuestionario o rellenarlo en consulta (con foto de la etiqueta del tubo)', 'ficha-formulario.html', ''],
    ['Ficha del usuario · cambio de sede con la recogida ya solicitada (F19)', 'ficha-cambio-sede.html', T('BTV-42')],
    ['Cambio de profesional con consentimiento: ficha, correo donde el usuario acepta e Inicio de los dos profesionales', 'cambio-profesional.html', ''],
  ] },
  { t: 'Mockup de Stock', main: ['Stock de tests', 'stock-tests.html', ''], flujos: [
    ['Vincular test, con pedir tests si no hay stock', 'activar-test.html', T('BTV-40')],
    ['Pedir más tests y revisar la solicitud (F17 / F18)', 'pedir-tests.html', T('BTV-40') + ' · ' + T('BTV-41')],
  ] },
  { t: 'Recorrido: pedir tubos sin enfoque', main: ['Pedir stock y tests: solo se pide el tipo de tubo (intestinal); el enfoque se elige al crear el usuario. Reúne todas las pantallas cambiadas', 'tipo-de-tubo.html', ''], flujos: [] },
  { t: 'Mockup de Pedidos', main: ['Pedidos, factura y cancelar solicitud (F16)', 'pagos.html', T('BTV-39')], flujos: [] },
  { t: 'Mockup de Notificaciones', main: ['Notificaciones del profesional (cambios de fecha de entrega, cuestionarios, informes…)', 'notificaciones.html', ''], flujos: [] },
  { t: 'Mockup de Cuenta y ajustes', main: null, flujos: [
    ['Editar cuenta: datos personales y direcciones de entrega (desde el desplegable del centro)', 'cuenta.html', ''],
    ['Ajustes: cobros con Stripe, avisos y acceso (mismo desplegable)', 'ajustes.html', ''],
  ] },
  { t: 'Mockup de Estados vacíos', main: ['Inicio, Usuarios, Pedidos y Stock sin datos, según el tipo de consulta', 'vacios/index.html', ''], flujos: [] },
  { t: 'Mockup de Correos', main: null, flujos: [
    ['Todos los correos de la plataforma, por tipo: los nuevos y modificados con el diseño nuevo y el resto tal como salen hoy (con autoguía)', 'correos-todos.html', ''],
    ['Emails de creación de cuenta: invitación, recordatorios de activación y de Stripe y confirmación de Stripe activo (online / híbrida y presencial)', 'emails-cuenta.html', ''],
    ['Emails de pedidos y pagos: pago recibido', 'emails-pedidos.html', ''],
    ['Emails de entrega de la muestra (F13)', 'emails-recordatorio.html', T('BTV-36')],
    ['Emails de la entrega de la muestra: lo que recibe el usuario y la clínica (consulta o domicilio)', 'emails-entrega.html', T('BTV-36')],
    ['Correos de informe a la clínica: «Informe listo» y «Resultados disponibles»', 'emails-informe.html', ''],
    ['Correo al usuario «Tu profesional ya tiene el informe de tu test»', 'emails-informe-usuario.html', ''],
    ['Correo «El test ya está en el laboratorio» (profesional y usuario): tubo en el título y detalles en tarjeta', 'emails-laboratorio.html', ''],
    ['Correo «Ha empezado la recogida a domicilio»: tubo en el título y datos de la recogida', 'emails-recogida-domicilio.html', ''],
    ['Correo al usuario «Tu paquete está de camino»', 'emails-paquete-camino.html', ''],
    ['Correo a la clínica «El usuario del tubo no ha rellenado el formulario» (recordatorio)', 'emails-recordatorio-formulario.html', ''],
    ['Correos de cambio de clínica con el diseño común (sin nombres, tubo)', 'emails-traspaso.html', ''],
    ['Correo «Etiqueta para la recogida del test»: datos de la recogida, pasos y tubo en el título', 'emails-etiqueta.html', ''],
    ['Correo «Este tubo irá en la misma recogida»: datos de la recogida y tubos con su tipo de test', 'emails-misma-recogida.html', ''],
    ['Correo «Cuestionario completado» al profesional: título con el tubo, detalles y botón a la ficha', 'emails-cuestionario.html', ''],
    ['Correo «Formulario recibido»: etiquetas en negrita, sin repetir el tubo y con botón a la ficha', 'email-formulario-recibido.html', ''],
  ] },
  { t: 'Mockup de Administración', main: null, flujos: [
    ['Stock y usuarios: una sola tabla con usuarios y tubos (un usuario puede tener varios), código del tubo, estado con «Avanzar», seguimiento del transportista e historial', 'usuarios-admin.html', ''],
    ['Stock y usuarios con proveedor del tubo (editable) y estado de la muestra: problemas, repeticiones y «Pedir muestra nueva»', 'usuarios-admin-proveedor.html', ''],
    ['Profesionales: métricas con desglose y una tarjeta por profesional', 'profesionales-admin.html', ''],
    ['Pedidos: filtros a dos niveles y acciones rápidas', 'pedidos-admin.html', ''],
    ['Juntar con otra recogida (administración)', 'recogidas-juntar-admin.html', ''],
    ['Nueva solicitud de pago: los errores ya no se repiten', 'pedido-nuevo-admin.html', ''],
  ] },
];

// Dependencias con desarrollo (issues abiertas de Jira BIOT y BTV, cruzadas por título; revisadas el 15/12/2026).
// B = bloqueado hasta que se haga la issue · A = afectado (la pantalla puede cambiar) · lista vacía = aislado.
const DEP = {
  'inicio.html': { B: ['BIOT-1083', 'BIOT-1060', 'BTV-68'], A: ['BTV-4', 'BTV-53', 'BIOT-1082', 'BTV-71', 'BIOT-961', 'BIOT-1071'] },
  'listado-pacientes.html': { A: ['BTV-22', 'BIOT-776', 'BIOT-1079', 'BIOT-1071'] },
  'alta-paciente.html': { B: ['BTV-25', 'BTV-26', 'BTV-27', 'BTV-28', 'BIOT-1078'], A: ['BIOT-1024', 'BTV-21', 'BIOT-784'] },
  'ficha-informe.html': { B: ['BTV-30', 'BTV-34', 'BIOT-644'], A: ['BTV-23', 'BTV-44', 'BIOT-1074', 'BIOT-891'] },
  'ficha-vincular.html': { B: ['BTV-31', 'BTV-35', 'BIOT-645', 'BIOT-1078'], A: ['BIOT-473', 'BIOT-1076', 'BTV-32'] },
  'ficha-online.html': { B: ['BTV-43', 'BIOT-892', 'BIOT-1083', 'BIOT-880'], A: ['BTV-32', 'BTV-58', 'BTV-48', 'BIOT-1062', 'BIOT-1082'] },
  'ficha-formulario.html': { B: ['BIOT-1063', 'BIOT-784', 'BIOT-1036'], A: ['BTV-48', 'BTV-56', 'BTV-63', 'BTV-64', 'BTV-66', 'BIOT-1069', 'BIOT-976'] },
  'ficha-cambio-sede.html': { B: ['BTV-42', 'BTV-33'], A: ['BIOT-941', 'BIOT-942'] },
  'cambio-profesional.html': { A: ['BTV-59', 'BIOT-412', 'BIOT-942'] },
  'stock-tests.html': { B: ['BTV-38', 'BIOT-1077', 'BIOT-1078'], A: ['BTV-54', 'BTV-55', 'BTV-47', 'BIOT-759', 'BIOT-448'] },
  'activar-test.html': { B: ['BTV-31', 'BTV-40', 'BIOT-792'], A: ['BIOT-1078'] },
  'pedir-tests.html': { B: ['BTV-40', 'BTV-41'], A: ['BTV-3', 'BIOT-924', 'BIOT-792'] },
  'pagos.html': { B: ['BTV-39'], A: ['BTV-67', 'BIOT-932'] },
  'notificaciones.html': { B: ['BIOT-1051', 'BTV-37'], A: ['BTV-45', 'BIOT-786', 'BIOT-1035', 'BIOT-1071'] },
  'cuenta.html': { A: ['BTV-2', 'BTV-3', 'BIOT-924'] },
  'ajustes.html': { A: ['BTV-45', 'BIOT-880', 'BIOT-941'] },
  'vacios/index.html': {},
  'correos-todos.html': { A: ['BIOT-786', 'BIOT-1000', 'BIOT-672'] },
  'emails-cuenta.html': { B: ['BIOT-1083', 'BTV-68'], A: ['BIOT-1000', 'BIOT-672'] },
  'emails-pedidos.html': { B: ['BIOT-1083', 'BIOT-1076', 'BIOT-880', 'BIOT-892'], A: ['BIOT-786', 'BIOT-1000', 'BIOT-672', 'BIOT-1054'] },
  'emails-recordatorio.html': { B: ['BTV-36', 'BIOT-1054'], A: ['BIOT-1036'] },
  'emails-entrega.html': { B: ['BTV-36', 'BIOT-1054'], A: ['BIOT-1036'] },
  'emails-informe.html': { A: ['BIOT-786'] },
  'emails-informe-usuario.html': { A: ['BIOT-786'] },
  'emails-laboratorio.html': { A: ['BIOT-786'] },
  'emails-recogida-domicilio.html': { A: ['BIOT-773'] },
  'emails-etiqueta.html': { A: ['BIOT-773'] },
  'emails-paquete-camino.html': {},
  'emails-recordatorio-formulario.html': {},
  'emails-traspaso.html': {},
  'emails-cuestionario.html': { A: ['BIOT-786', 'BIOT-1054'] },
  'email-formulario-recibido.html': { B: ['BTV-51'], A: ['BIOT-655'] },
  'usuarios-admin.html': { B: ['BIOT-1079'], A: ['BIOT-1032', 'BIOT-1080', 'BIOT-1081', 'BTV-57', 'BTV-60', 'BTV-61', 'BTV-62'] },
  'profesionales-admin.html': { B: ['BIOT-1052'], A: ['BTV-5', 'BTV-6', 'BTV-69', 'BIOT-916'] },
  'pedidos-admin.html': { B: ['BIOT-1053'], A: ['BIOT-960', 'BIOT-959', 'BIOT-1047'] },
  'pedido-nuevo-admin.html': { B: ['BTV-52'], A: [] },
};
const ST = '<div markdown="1" style="background:#E8F0F4;border-left:4px solid #3E6B83;border-radius:6px;padding:6px 14px;margin:10px 0 18px">\n\n';
const J = k => '[' + k + '](https://biotasmart.atlassian.net/browse/' + k + ')';
function dependencias(f) {
  const d = DEP[f]; if (!d) return '';
  const B = d.B || [], A = d.A || [];
  if (!B.length && !A.length) return '\n\n'+ST+'🛠 **Desarrollo:** aislado, sin issues pendientes.\n\n</div>';
  return '\n\n'+ST+'🛠 **Desarrollo:** ' + (B.length ? '🔒 bloqueado hasta que se hagan ' + B.map(J).join(', ') : 'no bloqueado') + (A.length ? ' · afectado por ' + A.map(J).join(', ') : '') + '\n\n</div>';
}
const hoy = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
const sh = c => cp.execSync(c, { encoding: 'utf8' }).trim();
function fecha(f) {
  const files = f === 'vacios/index.html' ? 'vacios' : f;
  if (sh(`git status --porcelain -- ${files}`)) return hoy;          // cambiado y aún sin commit
  const d = sh(`git log -1 --format=%cd --date=format:%d/%m/%Y -- ${files}`);
  return d || hoy;
}
const linea = ([n, f, t]) => '[' + n + '](' + f + ')' + (t ? ' · ' + t : '') + ' · _actualizado ' + fecha(f) + '_';
let total = 0;
const filas = MODULOS.map(m => {
  let o = '## ' + m.t + '\n\n';
  if (m.main) { o += '**' + linea(m.main) + '**' + dependencias(m.main[1]) + '\n\n'; total++; }
  m.flujos.forEach(fl => { o += '### ' + fl[0] + '\n\n' + linea(['Abrir mockup', fl[1], fl[2]]) + dependencias(fl[1]) + '\n\n'; total++; });
  return o;
}).join('');

const md = `# Portada de mockups

Prototipos HTML (datos de ejemplo, anonimizados) de la plataforma para centros, con el **diseño nuevo de la plataforma (v3.18)**.
Ordenados por módulos: cada módulo tiene su mockup principal y, debajo, los flujos concretos que se han diseñado dentro de él.

**Última actualización de la página:** ${hoy}

${filas}---

Los nombres de archivo no cambian, para no romper los enlaces de Jira. Si ves una versión antigua, pulsa Ctrl+F5: GitHub guarda la copia anterior hasta 10 minutos.
`;
fs.writeFileSync('README.md', md);
console.log('README.md regenerado (' + total + ' mockups)');
