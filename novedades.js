/* Novedades de los mockups: cada pantalla enseña solo las suyas, a quien abre el enlace tras una actualización.
   Para publicar una tanda nueva: cambia `version` (cualquier texto distinto: así la guía vuelve a salir) y reescribe `items`.
   Cada novedad: pagina (ruta desde la raíz), tambien (otras páginas del mismo módulo, opcional), sel (elemento a resaltar, opcional),
   modo (presencial|online|hibrido: en qué tipo de consulta se ve, opcional), t (título), d (texto). */
var FICHAS = ['ficha-con-test.html', 'ficha-sin-test.html', 'ficha-informe.html', 'ficha-vincular.html', 'ficha-online.html', 'ficha-cambio-sede.html'];
window.NOVEDADES = {
  version: '2026-12-16-4',
  fecha: '16 dic',
  items: [
    { pagina: 'emails-cuenta.html', sel: '#segTipo', t: 'Emails de creación de cuenta: invitación y recordatorios',
      d: 'Invitación y recordatorio de activación (3 pasos en online / híbrida, 2 en presencial) dos recordatorios de Stripe y el correo nuevo «Tu cuenta de Stripe está lista», con los pasos para enviar un enlace de pago.' },
    { pagina: 'emails-pedidos.html', sel: '#mailBox', t: 'Email de pago recibido',
      d: 'Asunto nuevo «¡Recibido! Estamos preparando tu pedido», «Hola» con el nombre de contacto, texto de preparación del pedido sin iniciales y la factura en «Pedidos y pagos».' },
    { pagina: 'emails-pedidos.html', sel: '#mailBox2', t: 'Email «Tienes un pedido de biotasmart»',
      d: 'Asunto que indica que el pedido está pendiente de pago, detalle del pedido con el diseño de Pedidos y pagos y fecha límite de pago marcada.' },
    { pagina: 'inicio.html', sel: '#accCuest', t: 'Mandar cuestionario desde Inicio',
      d: 'Elige al usuario y se lo mandas por correo, o copia el enlace. Es un cuestionario general para toda la cuenta. Está en todos los tipos de consulta, también en online.' },
    { pagina: 'ficha-formulario.html', sel: '#bRellenarL', t: 'Cuestionario: foto de la etiqueta del tubo',
      d: 'En este mockup solo se puede enviar el cuestionario o rellenarlo en consulta. En los dos casos la primera pregunta es subir la foto de la etiqueta del tubo, con una foto de ejemplo. El enlace que copias ahora se abre de verdad y enseña el cuestionario tal como lo ve el usuario.' },
    { pagina: 'alta-paciente.html', sel: '#demobar', t: 'Nuevo usuario: cuenta presencial u online',
      d: 'Este mockup ya no contempla cuentas híbridas: solo puedes elegir consulta presencial u online (barra negra de arriba). En online, el test va solo a domicilio.' },
    { pagina: 'listado-pacientes.html', sel: '.tabla-us td:last-child .btn-pdf', t: 'Columna Informe',
      d: 'Nueva columna con el icono de descarga del PDF: activo si el informe está listo, apagado si no. Las columnas están además repartidas con el mismo espacio.' },
    { pagina: 'vacios/index.html', tambien: ['vacios/mockup-pacientes-vacio.html', 'vacios/mockup-pagos-vacio.html', 'vacios/mockup-stock-vacio.html'], sel: '#demobar', t: 'Estados vacíos por tipo de consulta',
      d: 'Inicio, Usuarios, Pedidos y Stock vacíos siguen el diseño actual y cambian según sea presencial, online o híbrido (barra negra de arriba). En Inicio, «Para hoy» ya no deja un hueco blanco cuando no hay nada pendiente.' },
    { pagina: 'ajustes.html', sel: '#sInf', t: 'Quién recibe el informe',
      d: 'Nuevo apartado que explica que el informe completo llega solo a la clínica y que ella decide qué le entrega al usuario. Además, el texto del formulario de los tests online ocupa todo el ancho.' },
    { pagina: 'ficha-online.html', tambien: FICHAS, demo: 'pendiente', sel: '#estado', t: '1 · Test pendiente de pago: aún sin número',
      d: 'Cuando envías un enlace de pago, el test todavía no existe, así que no tiene número de test. En la ficha solo ves el estado «Pendiente de pago» (la etiqueta amarilla). El número aparece cuando el usuario paga y se envía el tubo.' },
    { pagina: 'ficha-online.html', tambien: FICHAS, demo: 'pendiente', sel: '#bRellenarL', t: '2 · Rellenar el formulario antes de que pague',
      d: 'En online puedes rellenar el formulario en consulta aunque el usuario aún no tenga el test. «Rellenar en consulta» está activo; «Enviar» sigue apagado hasta que tenga el test.' },
    { pagina: 'ficha-online.html', tambien: FICHAS, demo: 'rellenado', sel: '.entrega .aviso', t: '3 · Aviso: formulario hecho, test pendiente',
      d: 'Después de guardar el formulario, el estado sigue siendo «Pendiente de pago» y aparece este aviso: ha rellenado el formulario, pero todavía no tiene el test. Cuando pague, no tendrá que rellenarlo otra vez.' },
    { pagina: 'usuarios-admin.html', sel: '.tabla-min th:nth-child(4)', t: 'Stock y usuarios: estados de los tubos',
      d: 'La pantalla se llama ahora «Stock y usuarios». El código del tubo va en la segunda columna; cada estado muestra el seguimiento del transportista y un botón «Avanzar» al siguiente estado; al pulsar la fila se ve el historial con la referencia de Packlink. Si un usuario tiene más de un tubo (María Gómez y Pablo Ortega), sale una fila con su nombre y debajo cada tubo como subfila; pulsa al usuario para ocultarlos o volver a mostrarlos.' },
    { pagina: 'pagos.html', sel: '.tabla-min th:last-child', t: 'Pedidos: columna Acciones',
      d: 'Los pedidos pendientes de pago tienen un menú de tres puntos con Copiar enlace, Anular enlace y Renovar enlace. Si anulas el enlace, el pedido lo indica y solo se puede renovar.' },
    { pagina: 'stock-tests.html', sel: '.tabla-min th:last-child', t: 'Columna Acciones',
      d: 'Cada tubo tiene un menú de tres puntos al final de la fila con sus acciones: Vincular (si está libre) o Quitar usuario (si está con alguien), y Mover de sede.' }
  ]
};
