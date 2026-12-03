// Regenera README.md (la portada de la web) con la lista de mockups y su fecha de última actualización.
// Uso: node _tools/gen-readme.js   (desde la raíz del repo, antes de hacer commit)
const fs = require('fs'), cp = require('child_process');
const T = id => `[${id}](https://biotasmart.atlassian.net/browse/${id})`;
const ROWS = [
  ['Inicio', 'inicio.html', T('BTV-14')],
  ['Usuarios (listado)', 'listado-pacientes.html', ''],
  ['Nuevo usuario', 'alta-paciente.html', ''],
  ['Ficha del usuario · informe del test', 'ficha-informe.html', ''],
  ['Ficha del usuario · vincular un test (con y sin stock, con un test en curso)', 'ficha-vincular.html', ''],
  ['Ficha del usuario · clínica online: enlace de pago y cuestionario', 'ficha-online.html', ''],
  ['Ficha del usuario · cambio de sede con la recogida ya solicitada (F19)', 'ficha-cambio-sede.html', T('BTV-42')],
  ['Ficha del usuario · cuestionario en consulta, entrega de la muestra y recogida (solo este flujo)', 'ficha-formulario.html', ''],
  ['Notificaciones del profesional (cambios de fecha de entrega, cuestionarios, informes…)', 'notificaciones.html', ''],
  ['Stock', 'stock-tests.html', ''],
  ['Pedidos, factura y cancelar solicitud (F16)', 'pagos.html', T('BTV-39')],
  ['Profesionales (vista de administración): métricas con desglose y una tarjeta por profesional', 'profesionales-admin.html', ''],
  ['Cambio de profesional con consentimiento: ficha, correo donde el usuario acepta, e Inicio de los dos profesionales', 'cambio-profesional.html', ''],
  ['Correo «Formulario recibido» rehecho: etiquetas en negrita, sin repetir el tubo y con botón a la ficha', 'email-formulario-recibido.html', ''],
  ['Pedidos (vista de administración): filtros a dos niveles y acciones rápidas', 'pedidos-admin.html', ''],
  ['Nueva solicitud de pago (administración): los errores ya no se repiten', 'pedido-nuevo-admin.html', ''],
  ['Gestión de tests (vista de administración): avanzar el estado de un clic con deshacer', 'gestion-tests-admin.html', ''],
  ['Pedir más tests y revisar la solicitud (F17 / F18)', 'pedir-tests.html', T('BTV-40') + ' · ' + T('BTV-41')],
  ['Vincular test, con pedir tests si no hay stock', 'activar-test.html', T('BTV-40')],
  ['Editar cuenta: datos personales y direcciones de entrega (desde el desplegable del centro)', 'cuenta.html', ''],
  ['Ajustes: cobros con Stripe, avisos y acceso (mismo desplegable)', 'ajustes.html', ''],
  ['Estados vacíos', 'vacios/index.html', ''],
  ['Emails de entrega de la muestra (F13)', 'emails-recordatorio.html', T('BTV-36')],
  ['Emails de la entrega de la muestra: lo que recibe el usuario y la clínica (consulta o domicilio)', 'emails-entrega.html', T('BTV-36')],
];
const hoy = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
const sh = c => cp.execSync(c, { encoding: 'utf8' }).trim();
function fecha(f) {
  const files = f === 'vacios/index.html' ? 'vacios' : f;
  if (sh(`git status --porcelain -- ${files}`)) return hoy;          // cambiado y aún sin commit
  const d = sh(`git log -1 --format=%cd --date=format:%d/%m/%Y -- ${files}`);
  return d || hoy;
}
const filas = ROWS.map(([n, f, t]) => `| ${n} | [${f}](${f}) | ${t || '—'} | ${fecha(f)} |`).join('\n');
const md = `# Mockups plataforma BiotaSmart

Prototipos HTML (datos de ejemplo, anonimizados) de la plataforma para centros, con el **diseño nuevo de la plataforma (v3.18)**.
Abre cualquier mockup desde la tabla. Todos comparten \`tema.css\`, \`tema.js\` y la carpeta \`assets/\` (fuentes, logo e imágenes).

**Última actualización de la página:** ${hoy}

| Módulo / flujo | Mockup | Ticket | Actualizado |
|---|---|---|---|
${filas}

Los nombres de archivo no cambian, para no romper los enlaces de Jira. Si ves una versión antigua, pulsa Ctrl+F5: GitHub guarda la copia anterior hasta 10 minutos.
`;
fs.writeFileSync('README.md', md);
console.log('README.md regenerado (' + ROWS.length + ' mockups)');
