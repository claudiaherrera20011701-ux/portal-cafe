function mostrarSeccion(idSeccion, botonSeleccionado) {
  const secciones = document.querySelectorAll('.seccion-contenido');
  secciones.forEach(seccion => {
    seccion.classList.remove('activa');
  });

  const botones = document.querySelectorAll('.btn-nav');
  botones.forEach(boton => {
    boton.classList.remove('activo');
  });

  document.getElementById(idSeccion).classList.add('activa');
  botonSeleccionado.classList.add('activo');
}