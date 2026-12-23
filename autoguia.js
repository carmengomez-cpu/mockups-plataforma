/* Autoguía de la plataforma: cada pestaña (y sus pantallas) explica para qué sirve y qué puedes hacer en ella.
   Sale sola la primera vez que se abre la pantalla (desde http/https; en local, añade ?guia=1) y después queda el botón «Guía».
   Si cambias los textos, cambia `version` (cualquier texto distinto) y la guía vuelve a salir sola.
   Cada paso: pagina (ruta desde la raíz), tambien (otras páginas de la misma pestaña, opcional), sel (elemento a resaltar, opcional),
   modo (presencial|online|hibrido: en qué tipo de consulta se ve, opcional), t (título), d (texto).
   Las novedades de cada tanda ya no van aquí: son para el equipo de desarrollo (novedades.js y el documento del sprint). */
var GUIA_FICHAS = ['ficha-con-test.html', 'ficha-sin-test.html', 'ficha-informe.html', 'ficha-vincular.html', 'ficha-online.html', 'ficha-cambio-sede.html', 'ficha-formulario.html'];
function guiaFicha(o) { o.pagina = 'ficha-informe.html'; o.tambien = GUIA_FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }); return o; }
var GUIA_SEDE = GUIA_FICHAS.concat(['aviso-cambio-sede.html', 'aviso-cambio-sede-ficha.html']);
window.AUTOGUIA = {
  version: 'guia-2026-12-21b',
  items: [
    /* Inicio */
    { pagina: 'inicio.html', sel: '#bus', t: 'Buscador', d: 'Escribe cualquier dato: número de test, nombre del usuario, número de pedido o sede. Si el test está en tu stock, lo vinculas desde aquí a un usuario nuevo (solo con su correo) o a uno que ya tengas.' },
    { solo: ['presencial', 'hibrido'], pagina: 'inicio.html', sel: '#accNuevo', t: 'Nuevo usuario', d: 'Da de alta a un usuario nuevo en tu centro.' },
    { pagina: 'inicio.html', sel: '#accCuest', t: 'Mandar cuestionario', d: 'Le envías al usuario el cuestionario general de tu cuenta, por correo o con el enlace.' },
    { solo: ['presencial', 'hibrido'], pagina: 'inicio.html', sel: '#accPedir', t: 'Pedir más tests', d: 'Pides stock de tests para tu clínica; llega en 3-4 días laborables. <b>Cuando llegue a la clínica, debes vincular cada test a un usuario.</b>' },
    { pagina: 'inicio.html', sel: '#avisos', t: 'Avisos de tus pedidos', d: 'Si tienes muestras listas para recoger o un pedido de tests en camino, te lo cuenta aquí, con el botón para solicitar la recogida o ver el pedido.' },
    { pagina: 'inicio.html', sel: '#cardHoy', t: 'Para hoy', d: 'Las tareas pendientes con tus usuarios, por ejemplo cuestionarios sin rellenar o muestras sin entregar. Cada una lleva su botón para enviar el recordatorio.' },
    { solo: ['hibrido'], pagina: 'inicio.html', sel: '#quickCard', t: 'Nuevo enlace de pago', d: 'Solo para cuando el usuario compra el test online: eliges qué incluye el informe y le envías el enlace. Si le das el test en mano, usa «Vincular test»: con el enlace se cobraría otra vez.' },
    { solo: ['online'], pagina: 'inicio.html', sel: '#quickCard', t: 'Nuevo enlace de pago', d: 'Así se crea un usuario online: escribe su correo, elige qué incluye el informe y envía el enlace. <b>El usuario aparece en Usuarios con su correo y el estado «Pendiente de pago»</b>; cuando rellene sus datos y pague, verás todos sus datos.' },
    { pagina: 'inicio.html', sel: '.etapas', t: 'Dónde están tus test', d: 'Cada test pasa por etapas: en tu centro, cuestionario enviado, listo para recoger, en el laboratorio e informe listo. Toca una etapa para ver quién está en ella.' },

    /* Usuarios */
    { solo: ['presencial', 'hibrido'], pagina: 'listado-pacientes.html', sel: '#accNuevoU', t: 'Nuevo usuario', d: 'Da de alta a un usuario. No necesitas tener tests: se lo vinculas más adelante desde su ficha.' },
    { solo: ['presencial', 'hibrido'], pagina: 'listado-pacientes.html', sel: '#accVincular', t: 'Vincular test', d: 'Entrega un tubo de tu stock a un usuario que ya tienes. <b>Al vincularlo, el usuario recibe el formulario.</b>' },
    { pagina: 'listado-pacientes.html', sel: '#q', t: 'Buscar y filtrar', d: 'Busca por nombre, correo o código de tubo, y filtra por fecha o por estado para encontrar a un usuario enseguida.' },
    { pagina: 'listado-pacientes.html', sel: '#rows', t: 'La lista de usuarios', d: 'Cada fila muestra el test y su enfoque, el estado, la fecha, la sede, la última novedad y el informe. Pulsa una fila para abrir la ficha del usuario.' },
    { solo: ['online'], pagina: 'listado-pacientes.html', sel: '#rows', t: 'Usuarios online', d: 'En una cuenta online no se crean usuarios a mano: nacen al enviar el enlace de pago. <b>Aparecen con su correo y el estado «Pendiente de pago»</b>; cuando rellenan sus datos y pagan, verás todos sus datos.' },

    /* Ficha del usuario (dentro de Usuarios) */
    guiaFicha({ t: 'Ficha del usuario', d: 'Aquí está todo lo de un usuario. Te explico cada botón, de arriba abajo y de izquierda a derecha.' }),
    guiaFicha({ sel: '.edit-ic', t: 'Editar usuario', d: 'Abre los datos del usuario (nombre, correo, teléfono y dirección) para editarlos.' }),
    guiaFicha({ sel: '#testSel', sipantalla: true, t: 'Elegir test', d: 'Si el usuario tiene varios tests, aquí eliges cuál ves: la ficha, el proceso y el informe cambian con él.' }),
    guiaFicha({ solo: ['online'], sel: '#bLink', sipantalla: true, t: 'Enviar enlace de pago', d: 'Le mandas al usuario el enlace para que pague el test. Cuando pague, le enviamos el test a casa. No puedes enviar otro hasta que llegue el informe del actual.' }),
    guiaFicha({ solo: ['presencial', 'hibrido'], sel: '#bLink', sipantalla: true, t: 'Vincular test', d: 'Asocia un test de tu stock a este usuario. <b>Es lo que hace que le llegue el formulario.</b> No puedes vincular otro hasta que llegue el informe del actual.' }),
    guiaFicha({ solo: ['presencial', 'hibrido'], sel: '#paySede', sipantalla: true, t: 'Pago del test', d: 'Indica que el test sale de tu stock y que el cobro lo haces tú en el centro. No hay enlace de pago.' }),
    guiaFicha({ solo: ['online', 'hibrido'], sel: '#payOnline', sipantalla: true, t: 'Pago del test', d: 'Aquí está el enlace de pago de este usuario y si ya ha pagado o sigue «Pendiente de pago».' }),
    guiaFicha({ sel: '.sends > div:nth-child(2)', t: 'Formulario', d: 'Aquí gestionas el cuestionario del usuario. «Enviar» se lo manda por correo para que lo rellene en casa, y «Rellenar en consulta» lo rellenas tú con él delante. Debajo ves si ya lo ha enviado o completado. Se activa en cuanto el usuario tiene un test vinculado.' }),
    guiaFicha({ sel: '#sede', t: 'Sede del usuario', d: 'Si cambias la sede, los tests e informes del usuario pasan a gestionarse desde la nueva. Si tenía una recogida ya solicitada, te pregunta si la pides en la sede nueva o la mantienes donde estaba.' }),
    guiaFicha({ sel: '.dato:has(#enfDato)', t: 'Informe del test', d: 'El informe es siempre el intestinal. Aquí ves si además lleva «+ Mujer».' }),
    guiaFicha({ sel: '#proceso', t: 'Proceso del test', d: 'Muestra en qué punto está el test del usuario, desde el pago y el formulario hasta que llega el informe.' }),
    guiaFicha({ sel: '.cc-l', sipantalla: true, t: 'Consentimiento de correos', d: 'Si el usuario no ha aceptado recibir los correos de su test, aparece en rojo («Correos sin aceptar»). Púlsalo para confirmar su consentimiento; después sale en verde con la fecha.' }),
    guiaFicha({ sel: '.tab-f[data-tab=informe]', t: 'Informe', d: 'El informe del test. Es siempre el intestinal; si lleva «+ Mujer», también aparece aquí.' }),
    guiaFicha({ sel: '.tab-f[data-tab=microbiota]', t: 'Microbiota', d: 'Los resultados de la microbiota del usuario.' }),
    guiaFicha({ sel: '.tab-f[data-tab=formulario]', t: 'Formulario', d: 'Las respuestas que ha dado el usuario en el cuestionario.' }),
    guiaFicha({ sel: '.tab-f[data-tab=notas]', t: 'Notas', d: 'Tus apuntes sobre el usuario.' }),
    guiaFicha({ sel: '#bConsulta', t: 'Modo consulta', d: 'Abre la pantalla pensada para enseñar el informe al usuario durante la consulta.' }),
    guiaFicha({ sel: '#tools .solo-informe.borde', sipantalla: true, t: 'Descargar PDF', d: 'Descarga el informe en PDF.' }),
    guiaFicha({ sel: '#tools .solo-informe.negro', sipantalla: true, t: 'Enviarme el PDF por correo', d: 'Te manda el informe en PDF a tu correo, para que lo tengas o se lo reenvíes al usuario.' }),

    /* Nuevo usuario */
    { pagina: 'alta-paciente.html', sel: '#alta', t: 'Nuevo usuario', d: 'El alta solo recoge los datos del usuario. El test se le da después: vinculando un tubo de tu stock o enviándole un enlace de pago.' },
    { pagina: 'alta-paciente.html', sel: '#gTest', sipantalla: true, t: 'Tipo de test', d: 'Si tu cuenta trabaja también con el test vaginal, eliges aquí si el usuario es de microbiota intestinal o vaginal. El vaginal no lleva enfoque: al elegirlo desaparece «Qué incluye el informe».' },
    { pagina: 'alta-paciente.html', sel: '#gEnf', sipantalla: true, t: 'Qué incluye el informe', d: 'El informe intestinal va siempre. Marca «+ Mujer» solo si quieres sumar la parte de las hormonas.' },
    { pagina: 'alta-paciente.html', sel: '.consent', t: 'Consentimiento', d: 'Antes de guardar hay que confirmar el consentimiento. Si falta algo, el aviso sale en rojo y te lleva hasta él.' },

    /* Pedidos */
    { pagina: 'pagos.html', sel: '#fEstado', t: 'Filtros', d: 'Filtra los pedidos por estado (pendiente de pago, pagado o solicitud cancelada) y por fecha de solicitud o de pago.' },
    { pagina: 'pagos.html', sel: '#list', t: 'Pedidos y pagos', d: 'Aquí sigues el estado de tus pedidos de stock, con su pago y su envío, y descargas las facturas. Los pendientes de pago salen primero. Pulsa un pedido para ver su detalle.' },
    { pagina: 'pagos.html', t: 'Detalle del pedido', d: 'Ves el resumen y el seguimiento del envío, descargas la factura y puedes cancelar la solicitud mientras esté pendiente de pago. Para pedir más tests, ve a «Stock de tests».' },

    /* Stock */
    { pagina: 'stock-tests.html', sel: 'div:has(> .kpi)', t: 'Tu stock', d: 'Cuántos tubos tienes libres en el centro, cuántos están vinculados a usuarios y cuántos van en camino.' },
    { pagina: 'stock-tests.html', sel: '#accEntregar', t: 'Vincular a un usuario', d: 'El test sale del stock en cuanto se lo das a un usuario. <b>Vincularlo es lo que hace que le llegue el formulario</b>: si pides tests para ti y no los vinculas, no se envía nada.' },
    { pagina: 'stock-tests.html', sel: 'a.acc-st[href*=\"pedir-tests\"]', t: 'Pedir más', d: 'Pides stock de tests para tu clínica, sin mínimo; llega en 3-4 días laborables. <b>Cuando llegue a la clínica, debes vincular cada test a un usuario</b>: es lo que hace que le llegue el formulario. El estado del pedido y su factura los ves en «Pedidos y pagos».' },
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
    { pagina: 'ajustes.html', sel: '#sInf', t: 'Quién recibe el informe', d: 'El informe completo te llega solo a ti. El usuario no recibe nada solo: tú decides qué le entregas desde su ficha.' },

    /* Cambio de sede: en toda ficha */
    { pagina: 'aviso-cambio-sede.html', tambien: ['aviso-cambio-sede-ficha.html'], sel: '#sede', t: 'Sede del usuario', d: 'Si cambias la sede, los tests e informes del usuario pasan a gestionarse desde la nueva. Si tenía una recogida ya solicitada, te pregunta si la pides en la sede nueva o la mantienes donde estaba.' },

    /* Juntar recogidas (administración) */
    { pagina: 'recogidas-juntar-admin.html', sel: '#jPar', t: 'Elige la recogida', d: 'A la izquierda está la recogida actual del tubo; a la derecha, las que puedes juntar con ella. Cada tubo muestra su tipo de test, Intestinal o Vaginal.' },
    { pagina: 'recogidas-juntar-admin.html', sel: '#jAviso', t: 'Cambio de fecha', d: 'Te dice si juntar retrasa la recogida (en ámbar) o la adelanta (en verde), con las dos fechas.' },
    { pagina: 'recogidas-juntar-admin.html', sel: '#jRes', t: 'Así quedará', d: 'Los tubos que irán en la misma caja y el envío que se queda.' },
    { pagina: 'recogidas-juntar-admin.html', sel: '#jTarea', t: 'Después, en Packlink', d: 'El borrador que se queda sin tubos hay que eliminarlo en Packlink, sin pagarlo.' },
    { pagina: 'recogidas-juntar-admin.html', sel: '.jn-chk', t: 'Avisar a la clínica', d: 'Si lo marcas, la clínica recibe un aviso de que el tubo irá en la misma recogida.' },
    { pagina: 'recogidas-juntar-admin.html', sel: '#jSi', t: 'Juntar recogida', d: 'Confirma la unión de las dos recogidas.' },

    /* Estados vacíos */
    { solo: ['presencial', 'hibrido'], pagina: 'vacios/index.html', sel: '#accNuevo', t: 'Nuevo usuario', d: 'Empieza por aquí: da de alta a tu primer usuario.' },
    { pagina: 'vacios/index.html', sel: '#accCuest', t: 'Enviar formulario', d: 'Podrás enviar el formulario en cuanto el usuario tenga un test vinculado en su perfil.' },
    { solo: ['presencial', 'hibrido'], pagina: 'vacios/index.html', sel: '#accPedir', t: 'Pedir más tests', d: 'Si tu consulta es presencial o híbrida, pides stock de tests para tu clínica. <b>Cuando llegue, debes vincular cada test a un usuario.</b> En una cuenta online no hay stock.' },
    { pagina: 'vacios/index.html', sel: '#cardHoy', t: 'Para hoy', d: 'Aquí verás los recordatorios del día: cuestionarios sin rellenar, muestras sin entregar y recogidas por pedir. Mientras no haya nada, te propone activar tu cuenta de Stripe para cobrar los tests que vendas online.' },
    { solo: ['hibrido'], pagina: 'vacios/index.html', sel: '#quickCard', t: 'Nuevo enlace de pago', d: 'Solo para cuando el usuario compra el test online. Si le das el test en mano, usa «Vincular test»: con el enlace se cobraría otra vez.' },
    { solo: ['online'], pagina: 'vacios/index.html', sel: '#quickCard', t: 'Nuevo enlace de pago', d: 'Así se crea un usuario online: escribe su correo, elige qué incluye el informe y envía el enlace. <b>El usuario aparece en Usuarios con su correo y el estado «Pendiente de pago»</b>; cuando rellene sus datos y pague, verás todos sus datos.' },
    { pagina: 'vacios/index.html', sel: '.etapas', t: 'Dónde están tus test', d: 'Cuando haya tests en marcha, verás aquí en qué etapa está cada uno. Ahora todas están a cero.' },
    { solo: ['presencial', 'hibrido'], pagina: 'vacios/mockup-pacientes-vacio.html', sel: '#accNuevoU', t: 'Nuevo usuario', d: 'Empieza por aquí: da de alta a tu primer usuario. No necesitas tener tests, se lo vinculas más adelante desde su ficha.' },
    { solo: ['presencial', 'hibrido'], pagina: 'vacios/mockup-pacientes-vacio.html', sel: '#accVincular', t: 'Vincular test', d: 'Sirve cuando ya tengas usuarios y tests en stock: eliges al usuario y el tubo, y <b>al vincularlo el usuario recibe el formulario</b>.' },
    { solo: ['presencial', 'hibrido'], pagina: 'vacios/mockup-pacientes-vacio.html', sel: '.vac', t: 'Aún no tienes usuarios', d: 'Cuando des de alta usuarios, aquí verás cada uno con su test, su estado y su informe. Si todavía no tienes tests, pídelos desde «Pedir tests».' },
    { solo: ['online'], pagina: 'vacios/mockup-pacientes-vacio.html', sel: '.vac', t: 'Aún no tienes usuarios', d: 'Un usuario online se crea al enviarle el enlace de pago desde Inicio. <b>Aparecerá aquí con su correo y el estado «Pendiente de pago»</b>; cuando rellene sus datos y pague, verás todos sus datos.' },
    { pagina: 'vacios/mockup-pagos-vacio.html', sel: '.vac', t: 'Aún no tienes pedidos de stock', d: 'Aquí seguirás el estado de tus pedidos de stock y descargarás sus facturas. Para pedir tests, ve a «Stock de tests».' },
    { pagina: 'vacios/mockup-stock-vacio.html', sel: 'a.acc-st[href*=\"pedir-tests\"]', t: 'Pedir más', d: 'Pides stock de tests para tu clínica, sin mínimo; llega en 3-4 días laborables. <b>Cuando llegue a la clínica, debes vincular cada test a un usuario</b>: es lo que hace que le llegue el formulario. El estado del pedido y su factura los ves en «Pedidos y pagos».' },
    { pagina: 'vacios/mockup-stock-vacio.html', sel: '.vac', t: 'Aún no tienes tests en stock', d: 'Cuando tengas stock, aquí verás cada tubo con su estado. Mientras tanto, puedes dar de alta usuarios igualmente.' },

    /* Flujos: vincular test, pedir más tests, enlace de pago, cambio de profesional */
    { pagina: 'activar-test.html', tambien: ['pedir-tests.html'], t: 'Vincular un test a un usuario', d: 'Eliges al usuario, qué incluye el informe (el intestinal va siempre; «+ Mujer» es opcional) y el tubo de tu stock. <b>Al vincularlo, el usuario recibe el formulario.</b>' },
    { pagina: 'activar-test.html', tambien: ['pedir-tests.html'], t: 'Si no tienes tests en stock', d: 'Te lo dice y puedes pedir más desde ahí mismo. Pedir tests solo llena tu stock: <b>hasta que no vinculas un tubo a un usuario, no se le envía nada</b>.' },
    { pagina: 'activar-test.html', tambien: ['pedir-tests.html'], t: 'Pedir más tests', d: 'Eliges cuántos tests de cada tipo, revisas la dirección de entrega y pagas con tarjeta o por transferencia. Llegan en 3-4 días laborables.' },
    { pagina: 'enviar-link-rapido.html', tambien: ['enviar-link.html'], sel: '#quick', t: 'Nuevo enlace de pago', d: 'Elige al usuario (o escribe su correo), marca si el informe lleva «+ Mujer» y pulsa «Enviar enlace». Cada enlace es para 1 test y 1 usuario.' },
    { pagina: 'enviar-link-rapido.html', tambien: ['enviar-link.html'], t: 'Qué recibe el usuario', d: 'Un correo de BIOTASMART en nombre de tu centro, con el enlace para comprar y pagar su test. Lo verás en Usuarios desde ese momento. Si le das el test en mano, no uses el enlace: usa «Vincular test».' },
    { pagina: 'cambio-profesional.html', t: 'Editar usuario', d: 'Cambia nombre, apellidos, correo, teléfono y fecha de nacimiento. El correo es obligatorio: hace falta para avisarle y pedirle el consentimiento cuando cambie de profesional.' },
    { pagina: 'cambio-profesional.html', t: 'Cambiar de profesional', d: 'Eliges el profesional nuevo, la sede y el motivo. Si el profesional nuevo es de otra empresa y el usuario tiene tests, se le pide su consentimiento por correo antes de que el cambio se complete.' },

    /* Administración */
    { pagina: 'usuarios-admin.html', sel: '#bStock', tambien: ['usuarios-admin-proveedor.html'], t: 'Añadir stock', d: 'Da de alta tubos por su código de barras: eliges el tipo de test (intestinal o vaginal) y dónde quedan.' },
    { pagina: 'usuarios-admin.html', sel: '#bNuevo', tambien: ['usuarios-admin-proveedor.html'], t: 'Nuevo usuario', d: 'Da de alta a un usuario.' },
    { pagina: 'usuarios-admin.html', tambien: ['usuarios-admin-proveedor.html'], sel: '#fQ', t: 'Buscar y filtrar', d: 'Filtra por clínica y estado, oculta los datos de prueba y ordena por último cambio de estado, fecha de alta o código.' },
    { pagina: 'usuarios-admin.html', tambien: ['usuarios-admin-proveedor.html'], sel: '#list', t: 'Todos los tubos y usuarios', d: 'Los tubos de la Lanzadera y de las clínicas, en cualquier estado. Pulsa una fila para ver su historial de estados; si un tubo tiene una incidencia, sale en rojo.' },
    { pagina: 'usuarios-admin-proveedor.html', sel: '.prov-in', t: 'Proveedor y muestra', d: 'La columna «Proveedor» se puede editar (por defecto Zymo) y la columna «Muestra» recoge los problemas y las repeticiones.' },
    { pagina: 'profesionales-admin.html', sel: '#kpis', t: 'Quién usa la plataforma', d: 'Resumen de hoy: cuántos profesionales han entrado y cuántos tienen informes sin ver. Con «Etiqueta» y los filtros acotas la lista.' },
    { pagina: 'profesionales-admin.html', sel: '#pros', t: 'Cada profesional', d: 'Pulsa un profesional para ver cómo usa la plataforma y editar su configuración. Los que ya no trabajan con nosotros están en Inactivos.' },
    { pagina: 'profesionales-admin.html', sel: '#bNuevo', t: 'Nuevo profesional', d: 'Da de alta a un profesional nuevo.' },
    { pagina: 'profesionales-admin.html', sel: '#bExp', t: 'Exportar', d: 'Descarga la lista de profesionales.' },
    { pagina: 'pedidos-admin.html', sel: '#bNueva', t: 'Nueva solicitud', d: 'Crea una solicitud de pago para un centro: eliges el centro y los tests que va a pedir.' },
    { pagina: 'pedidos-admin.html', sel: '#aComprobar', t: 'Comprobar pagos', d: 'Revisa ahora si hay pagos nuevos. Debajo ves cuándo fue la última comprobación.' },
    { pagina: 'pedidos-admin.html', sel: '#aTarifa', t: 'Tarifa y facturas', d: 'La tarifa por test (con los precios por centro) y la descarga de las facturas de los pedidos pagados.' },
    { pagina: 'pedidos-admin.html', sel: '#list', t: 'Solicitudes de pago de los centros', d: 'Cada solicitud con su estado: pendiente de pago, pagado, entregado o cancelado. Filtra por origen, centro, sede, forma de pago, estado o fechas.' },
    { pagina: 'pedido-nuevo-admin.html', sel: '#cen', t: 'Centro y tests', d: 'Elige el centro y añade una línea por cada tipo de test que va a pedir (mínimo, 1 tubo por pedido). El total definitivo lo calcula el servidor al guardar.' },
    { pagina: 'pedido-nuevo-admin.html', sel: '#notas', t: 'Notas internas', d: 'Solo las ve el equipo; el centro no.' },
    { pagina: 'pedido-nuevo-admin.html', sel: '#bEnv', t: 'Guardar', d: '«Guardar borrador» deja la solicitud sin enviar. «Guardar y enviar» se la manda al centro.' }
  ]
};
