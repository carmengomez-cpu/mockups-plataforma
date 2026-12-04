/* Novedades de los mockups: cada pantalla enseña solo las suyas, a quien abre el enlace tras una actualización.
   Para publicar una tanda nueva: cambia `version` (cualquier texto distinto: así la guía vuelve a salir) y reescribe `items`.
   Cada novedad: pagina (ruta desde la raíz), tambien (otras páginas del mismo módulo, opcional), sel (elemento a resaltar, opcional),
   modo (presencial|online|hibrido: en qué tipo de consulta se ve, opcional), t (título), d (texto). */
var FICHAS = ['ficha-con-test.html', 'ficha-sin-test.html', 'ficha-informe.html', 'ficha-vincular.html', 'ficha-online.html', 'ficha-cambio-sede.html', 'ficha-formulario.html'];
window.NOVEDADES = {
  version: '2026-12-04-4',
  fecha: '4 dic',
  items: [
    { pagina: 'inicio.html', sel: '#accCuest', t: 'Enviar formulario desde Inicio',
      d: 'Elige al usuario y se lo mandas por correo, o copia el enlace del formulario. Es un formulario único para toda la cuenta.' },
    { pagina: 'ficha-online.html', tambien: FICHAS, modo: 'online', sel: '#testSel', t: 'Formulario rellenado antes de tener el test',
      d: 'En online, el usuario puede rellenar el formulario en consulta aunque aún no haya pagado. Elige el test «Pendiente de pago» del desplegable (aún sin número de test): verás «Rellenar en consulta» y, al guardarlo, el aviso «ha rellenado el formulario, pero todavía no tiene el test».' },
    { pagina: 'alta-paciente.html', modo: 'online', sel: '#tEnvio', t: 'Nuevo usuario online: solo a domicilio',
      d: 'Un usuario online (o híbrido marcado como online) ya no puede recibir el test «a consulta»: solo a domicilio.' },
    { pagina: 'listado-pacientes.html', sel: '.tabla-us td:last-child .btn-pdf', t: 'Columna Informe',
      d: 'Nueva columna con el icono de descarga del PDF: activo si el informe está listo, apagado si no. Las columnas están además repartidas con el mismo espacio.' },
    { pagina: 'vacios/index.html', tambien: ['vacios/mockup-pacientes-vacio.html', 'vacios/mockup-pagos-vacio.html', 'vacios/mockup-stock-vacio.html'], sel: '#demobar', t: 'Estados vacíos por tipo de consulta',
      d: 'Inicio, Usuarios, Pedidos y Stock vacíos siguen el diseño actual y cambian según sea presencial, online o híbrido (barra negra de arriba).' },
    { pagina: 'ajustes.html', sel: '#sInf', t: 'Quién recibe el informe',
      d: 'Nuevo apartado que explica que el informe completo llega solo a la clínica y que ella decide qué le entrega al usuario. Además, el texto del formulario de los tests online ocupa todo el ancho.' },
    { pagina: 'ficha-online.html', tambien: FICHAS, modo: 'online', sel: '#testSel', t: 'Pendiente de pago: sin número de test',
      d: 'Al enviar un enlace de pago, el test todavía no tiene número: se le asigna cuando paga y se envía el tubo. Mientras tanto la ficha muestra «Pendiente de pago».' },
    { pagina: 'stock-tests.html', sel: '#bulk', t: 'Acciones siempre visibles',
      d: '«Vincular a un usuario» y «Mover de sede» están siempre en la barra sobre la lista (apagadas hasta que marcas un test). Al mover de sede, la lista de destino ya no incluye la sede en la que están los tubos.' }
  ]
};
