/* Autoguía de la plataforma: cada pestaña (y sus pantallas) explica para qué sirve y qué puedes hacer en ella.
   Sale sola la primera vez que se abre la pantalla (desde http/https; en local, añade ?guia=1) y después queda el botón «Guía».
   Si cambias los textos, cambia `version` (cualquier texto distinto) y la guía vuelve a salir sola.
   Cada paso: pagina (ruta desde la raíz), tambien (otras páginas de la misma pestaña, opcional), sel (elemento a resaltar, opcional),
   modo (presencial|online|hibrido: en qué tipo de consulta se ve, opcional), t (título), d (texto).
   Las novedades de cada tanda ya no van aquí: son para el equipo de desarrollo (novedades.js y el documento del sprint). */
var FICHAS = ['ficha-con-test.html', 'ficha-sin-test.html', 'ficha-informe.html', 'ficha-vincular.html', 'ficha-online.html', 'ficha-cambio-sede.html'];
window.AUTOGUIA = {
  version: 'guia-2026-12-21',
  items: [
    /* Inicio */
    { pagina: 'inicio.html', sel: '#accRow', t: 'Acciones rápidas', d: 'Lo que más haces, a un clic: dar de alta a un usuario nuevo, mandarle el cuestionario o pedir más tests para tu centro.' },
    { pagina: 'inicio.html', sel: '#avisos', t: 'Avisos de tus pedidos', d: 'Si tienes muestras listas para recoger o un pedido de tests en camino, te lo cuenta aquí, con el botón para solicitar la recogida o ver el pedido.' },
    { pagina: 'inicio.html', sel: '#cardHoy', t: 'Para hoy', d: 'Las tareas pendientes con tus usuarios, por ejemplo cuestionarios sin rellenar o muestras sin entregar. Cada una lleva su botón para enviar el recordatorio.' },
    { pagina: 'inicio.html', sel: '#quickCard', modo: 'hibrido', t: 'Nuevo enlace de pago', d: 'Solo para cuando el usuario compra el test online: eliges qué incluye el informe y le envías el enlace. Si le das el test en mano, usa «Vincular test»: con el enlace se cobraría otra vez.' },
    { pagina: 'inicio.html', sel: '.etapas', t: 'Dónde están tus test', d: 'Cada test pasa por etapas: en tu centro, cuestionario enviado, listo para recoger, en el laboratorio e informe listo. Toca una etapa para ver quién está en ella.' },

    /* Usuarios */
    { pagina: 'listado-pacientes.html', sel: '#accVincular', t: 'Vincular test y nuevo usuario', d: 'Arriba a la derecha: «Vincular test» entrega un tubo de tu stock a un usuario que ya tienes y «Nuevo usuario» lo da de alta. El usuario recibe el formulario cuando le vinculas el test.' },
    { pagina: 'listado-pacientes.html', sel: '#q', t: 'Buscar y filtrar', d: 'Busca por nombre, correo o código de tubo, y filtra por fecha o por estado para encontrar a un usuario enseguida.' },
    { pagina: 'listado-pacientes.html', sel: '#rows', t: 'La lista de usuarios', d: 'Cada fila muestra el test y su enfoque, el estado, la fecha, la sede, la última novedad y el informe. Pulsa una fila para abrir la ficha del usuario.' },

    /* Ficha del usuario (dentro de Usuarios) */
    { pagina: 'ficha-informe.html', tambien: FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }), t: 'Ficha del usuario', d: 'Aquí está todo lo de un usuario: el pago del test, el formulario, su sede, el informe, los datos de contacto y la recogida de la muestra.' },
    { pagina: 'ficha-informe.html', tambien: FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }), sel: '#formSt', t: 'Formulario', d: 'Te dice si el usuario ya ha rellenado el cuestionario. Puedes enviárselo por correo o rellenarlo tú con él en consulta.' },
    { pagina: 'ficha-informe.html', tambien: FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }), sel: '.dato:has(#enfDato)', t: 'Enfoque del test', d: 'El informe es siempre el intestinal; aquí ves si además lleva «+ Mujer». Si le vinculas otro test, puedes cambiarlo.' },
    { pagina: 'ficha-informe.html', tambien: FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }), sel: '#panel', t: 'Informe, microbiota, formulario y notas', d: 'Las pestañas de la derecha: el informe del test (con descarga en PDF), la microbiota, las respuestas del formulario y tus notas.' },

    /* Nuevo usuario */
    { pagina: 'alta-paciente.html', sel: '#alta', t: 'Nuevo usuario', d: 'El alta solo recoge los datos del usuario. El test se le da después: vinculando un tubo de tu stock o enviándole un enlace de pago.' },
    { pagina: 'alta-paciente.html', sel: '#gEnf', t: 'Qué incluye el informe', d: 'El informe intestinal va siempre. Marca «+ Mujer» solo si quieres sumar la parte de las hormonas.' },
    { pagina: 'alta-paciente.html', sel: '.consent', t: 'Consentimiento', d: 'Antes de guardar hay que confirmar el consentimiento. Si falta algo, el aviso sale en rojo y te lleva hasta él.' },

    /* Pedidos */
    { pagina: 'pagos.html', sel: '#fEstado', t: 'Filtros', d: 'Filtra los pedidos por estado (pendiente de pago, pagado o solicitud cancelada) y por fecha de solicitud o de pago.' },
    { pagina: 'pagos.html', sel: '#list', t: 'Los pedidos de tu centro', d: 'Los pendientes de pago salen primero. Pulsa un pedido para ver su detalle.' },
    { pagina: 'pagos.html', t: 'Detalle del pedido y nuevo pedido', d: 'En el detalle ves el resumen y el seguimiento del envío, puedes descargar la factura y cancelar la solicitud mientras esté pendiente de pago. Con «Nuevo pedido» pides más tests.' },

    /* Stock */
    { pagina: 'stock-tests.html', sel: 'div:has(> .kpi)', t: 'Tu stock', d: 'Cuántos tubos tienes libres en el centro, cuántos están vinculados a usuarios y cuántos van en camino.' },
    { pagina: 'stock-tests.html', sel: '#accEntregar', t: 'Vincular a un usuario', d: 'El test sale del stock en cuanto se lo das a un usuario. Vincularlo es lo que hace que le llegue el formulario: si pides tests para ti y no los vinculas, no se envía nada.' },
    { pagina: 'stock-tests.html', sel: '#est', t: 'Filtrar tus tubos', d: 'Filtra por sede y por estado: libres o con un usuario. Marca uno o varios tubos para vincularlos, ver la ficha del usuario o moverlos de sede.' },
    { pagina: 'stock-tests.html', sel: '#tbody', t: 'Cada tubo, del cajón al laboratorio', d: 'La tabla muestra el código de cada tubo, su test y enfoque, el estado, la sede y desde cuándo está así.' },

    /* Notificaciones */
    { pagina: 'notificaciones.html', sel: '#fil', t: 'Todas o sin leer', d: 'Los avisos de tus usuarios: cuestionarios rellenados, muestras pendientes de entrega, informes listos… Cada aviso te llega también por correo.' },
    { pagina: 'notificaciones.html', sel: '#lista', t: 'Abrir un aviso', d: 'Pulsa un aviso para ir directo a la ficha del usuario. Con «Marcar todas como leídas» las dejas limpias de un golpe.' },

    /* Editar cuenta */
    { pagina: 'cuenta.html', sel: '#cuenta', t: 'Tus datos', d: 'Tu nombre, correo, teléfono y sede, y tu foto. Los cobros y los avisos están en «Ajustes».' },
    { pagina: 'cuenta.html', t: 'Direcciones de entrega', d: 'Guarda las direcciones de tu centro y elígelas en el pago de un pedido en vez de escribirlas cada vez. Las que uses se guardan solas.' },

    /* Ajustes */
    { pagina: 'ajustes.html', sel: '#sStripe', t: 'Cobro con Stripe', d: 'Tus usuarios online pagan en tu propia cuenta de Stripe y BIOTASMART recibe su parte automáticamente. Desde aquí vas a tu panel de Stripe.' },
    { pagina: 'ajustes.html', sel: '#sForm', t: 'Formulario de los tests online', d: 'Al entregar un pedido pagado con enlace de pago, enviamos al comprador el formulario de cada test con el nombre de tu clínica. Viene encendido; puedes apagarlo.' },
    { pagina: 'ajustes.html', sel: '#avisos', t: 'Avisos', d: 'Elige quién recibe cada aviso: las cuentas de tu clínica y, si quieres, otros correos. Un aviso sin nadie no se envía.' },
    { pagina: 'ajustes.html', sel: '#sInf', t: 'Quién recibe el informe', d: 'El informe completo te llega solo a ti. El usuario no recibe nada solo: tú decides qué le entregas desde su ficha.' }
  ]
};
