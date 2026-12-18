/* Novedades de los mockups: cada pantalla enseña solo las suyas, a quien abre el enlace tras una actualización.
   Para publicar una tanda nueva: cambia `version` (cualquier texto distinto: así la guía vuelve a salir) y reescribe `items`.
   Cada novedad: pagina (ruta desde la raíz), tambien (otras páginas del mismo módulo, opcional), sel (elemento a resaltar, opcional),
   modo (presencial|online|hibrido: en qué tipo de consulta se ve, opcional), t (título), d (texto). */
var FICHAS = ['ficha-con-test.html', 'ficha-sin-test.html', 'ficha-informe.html', 'ficha-vincular.html', 'ficha-online.html', 'ficha-cambio-sede.html'];
window.NOVEDADES = {
  version: '2026-12-17-5',
  fecha: '17 dic',
  items: [
    { pagina: 'alta-paciente.html', sel: '#alta', t: 'Alta sin envío del test', d: 'El alta solo recoge los datos del usuario y qué incluye el informe. Ya no hay «Envío del test» ni dirección: el test se da después, vinculando un tubo del stock o mandando el enlace de pago.' },
    { pagina: 'inicio.html', sel: '#quickNota', t: '«Vincular test» desde Inicio', d: 'En la nota del enlace de pago, «Vincular test» es un enlace: abre directamente el popup para vincular un test a un usuario (usuario, qué incluye el informe y tubo).' },
    { pagina: 'alta-paciente.html', sel: '#gEnf', t: 'Informe intestinal + «Mujer» opcional', d: 'Ya no se elige entre Nutrición y Mujer: el informe es siempre el intestinal y «+ Mujer» suma la parte de las hormonas. Por defecto va solo el intestinal. Igual en el alta, el enlace de pago y al vincular un test.' },
    { pagina: 'formulario-usuario.html', sel: '#fBan', t: 'Cuestionario ya rellenado: se puede editar', d: 'Si el usuario vuelve a entrar en el enlace, ve sus respuestas bloqueadas. Para cambiarlas pulsa «Editar respuestas»; al terminar, «Guardar cambios». Pruébalo en los estados «Ya rellenado» de arriba.' },
    { pagina: 'usuarios-admin-proveedor.html', sel: '.prov-in', t: 'Proveedor y estado de la muestra', d: 'Nuevo mockup de Stock y usuarios de admin: columna «Proveedor» editable (por defecto Zymo, para guardar los que se están probando) y columna «Muestra» con los problemas y las repeticiones.' },
    { pagina: 'listado-pacientes.html', tambien: ['stock-tests.html', 'usuarios-admin.html'], t: 'Enfoque en las tablas: dos opciones', d: 'El enfoque sale en una columna propia o, como en la plataforma ahora, debajo del tipo de test. Cámbialo con el selector «Enfoque en tablas» de abajo a la izquierda.' },
    { pagina: 'inicio.html', sel: '#filaEnf', t: 'Aviso: usuario sin enfoque de test', d: 'Todos los usuarios tienen que tener enfoque; sin él no se puede hacer el test. Si alguien escaneó el QR y no lo eligió, sale aquí en «Para hoy» con el botón «Elegir enfoque».' },
    { pagina: 'emails-pedidos.html', sel: '#mailBox8b', t: 'Factura separada: pedido enviado y pedido llegado',
      d: 'Ahora son dos correos a la clínica: «Tu pedido ha salido» cuando se envía (nuevo, sin factura) y «Factura … · tu pedido ha llegado» cuando llega a la clínica, con la factura en PDF.' },
    { pagina: 'ficha-informe.html', tambien: FICHAS.filter(function (f) { return f !== 'ficha-informe.html'; }), sel: '.dato:has(#enfDato)', t: 'Ficha del usuario: «Enfoque del test»',
      d: 'Nuevo dato en la columna izquierda, encima de «Contacto»: dice si el informe del usuario es de Nutrición o de Mujer. Al vincular otro test se actualiza con el enfoque elegido.' },
    { pagina: 'ficha-vincular.html', t: 'Vincular otro test: primero el enfoque',
      d: 'Si el usuario se repite el test, la ventana pide primero el enfoque del informe (sale marcado el del último test y puedes cambiarlo) y después el tubo. Lo mismo ocurre en «Vincular a un usuario».' },
    { pagina: 'alta-paciente.html', sel: '.consent', t: 'Nuevo usuario: avisos en rojo',
      d: 'Si falta confirmar la dirección o el consentimiento, el aviso sale en rojo con un «!», se baja hasta él y aparece «Faltan datos por completar». El enfoque del informe se elige en esta pantalla.' },
    { pagina: 'usuarios-admin.html', sel: '#fEstado', t: 'Incidencias en Stock y usuarios', d: 'Si un tubo tiene una incidencia (por ejemplo, el laboratorio lo devuelve por «overfilled») aparece solo, en rojo, en el estado del tubo, con un filtro «Con incidencia» y el detalle arriba del historial.' },
    { pagina: 'usuarios-admin.html', sel: '#bStock', t: 'Stock y usuarios: añadir stock sin enfoque',
      d: '«Añadir stock» es ahora un botón destacado y solo pide Intestinal o Vaginal. Tabla con la columna «Enfoque» (— si el tubo no tiene usuario), clínica con buscador y «Ocultar datos de prueba» junto a «Ordenar por».' },
    { pagina: 'listado-pacientes.html', tambien: ['stock-tests.html', 'pagos.html'], t: 'Columna «Enfoque» en las tablas',
      d: 'Todas las tablas que muestran el tipo de test enseñan ahora también el enfoque: usuarios, stock y pedidos. Los usuarios salen con los dos apellidos.' },
    { pagina: 'tipo-de-tubo.html', t: 'Recorrido: tubo sin enfoque',
      d: 'Todos los flujos afectados en un solo mockup, por pestañas: añadir stock, nuevo pedido, pedir más tests, pedidos, alta de usuario y enlace de pago.' }
  ]
};
