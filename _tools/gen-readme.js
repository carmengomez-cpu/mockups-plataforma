// Regenera README.md (la portada de la web) con la lista de mockups y su fecha de última actualización.
// Uso: node _tools/gen-readme.js   (desde la raíz del repo, antes de hacer commit)
const fs = require('fs'), cp = require('child_process');
const T = id => `[${id}](https://biotasmart.atlassian.net/browse/${id})`;
// Cada módulo: título (H2), mockup principal (opcional) y flujos concretos (H3, como subcarpetas del módulo).
const MODULOS = [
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
    ['Correo «Formulario recibido»: etiquetas en negrita, sin repetir el tubo y con botón a la ficha', 'email-formulario-recibido.html', ''],
  ] },
  { t: 'Mockup de Administración', main: null, flujos: [
    ['Stock y usuarios: una sola tabla con usuarios y tubos (un usuario puede tener varios), código del tubo, estado con «Avanzar», seguimiento del transportista e historial', 'usuarios-admin.html', ''],
    ['Profesionales: métricas con desglose y una tarjeta por profesional', 'profesionales-admin.html', ''],
    ['Pedidos: filtros a dos niveles y acciones rápidas', 'pedidos-admin.html', ''],
    ['Nueva solicitud de pago: los errores ya no se repiten', 'pedido-nuevo-admin.html', ''],
  ] },
];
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
  if (m.main) { o += '**' + linea(m.main) + '**\n\n'; total++; }
  m.flujos.forEach(fl => { o += '### ' + fl[0] + '\n\n' + linea(['Abrir mockup', fl[1], fl[2]]) + '\n\n'; total++; });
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
