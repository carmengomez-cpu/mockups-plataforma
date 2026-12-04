/* Novedades de los mockups: lo que ve quien abre el enlace tras una actualización.
   Para publicar una tanda nueva: cambia `version` (cualquier texto distinto: así la guía vuelve a salir a todos) y reescribe `items`.
   Cada novedad: pagina (ruta desde la raíz), sel (elemento a resaltar, opcional), modo (presencial|online|hibrido, opcional), t (título), d (texto). */
window.NOVEDADES = {
  version: '2026-12-04-2',
  fecha: '4 dic',
  items: [
    { pagina: 'inicio.html', sel: '#accCuest', t: 'Enviar formulario desde Inicio',
      d: 'Elige al usuario y se lo mandas por correo, o copia el enlace del formulario. Es un formulario único para toda la cuenta.' },
    { pagina: 'ficha-online.html', modo: 'online', sel: '#testSel', t: 'Formulario rellenado antes de tener el test',
      d: 'En online, el usuario puede rellenar el formulario en consulta aunque aún no haya pagado. Elige el test #999001009002 (pendiente de pago): verás «Rellenar en consulta» y, al guardarlo, el aviso «ha rellenado el formulario, pero todavía no tiene el test».' },
    { pagina: 'alta-paciente.html', modo: 'online', sel: '#tEnvio', t: 'Nuevo usuario online: solo a domicilio',
      d: 'Un usuario online (o híbrido marcado como online) ya no puede recibir el test «a consulta»: solo a domicilio.' },
    { pagina: 'listado-pacientes.html', sel: '.tabla-us td:last-child .btn-pdf', t: 'Usuarios: columna Informe',
      d: 'Nueva columna con el icono de descarga del PDF: activo si el informe está listo, apagado si no. Las columnas están además repartidas con el mismo espacio.' },
    { pagina: 'vacios/index.html', sel: '#demobar', t: 'Estados vacíos por tipo de consulta',
      d: 'Inicio, Usuarios, Pedidos y Stock vacíos siguen el diseño actual y cambian según sea presencial, online o híbrido (barra negra de arriba).' },
    { pagina: 'ajustes.html', sel: '#sInf', t: 'Ajustes: quién recibe el informe',
      d: 'Nuevo apartado que explica que el informe completo llega solo a la clínica y que ella decide qué le entrega al usuario. Además, el texto del formulario de los tests online ocupa todo el ancho.' },
    { pagina: 'stock-tests.html', sel: '#bulk', t: 'Stock: acciones siempre visibles',
      d: '«Vincular a un usuario» y «Mover de sede» están siempre en la barra sobre la lista (apagadas hasta que marcas un test). Al mover de sede, la lista de destino ya no incluye la sede en la que están los tubos.' }
  ]
};
