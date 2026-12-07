// filtro por unidad y buscador de actividades
const campoBusqueda = document.getElementById('buscador');
const botonesFiltro = document.querySelectorAll('.boton-filtro');
const tarjetas = document.querySelectorAll('.tarjeta-actividad');
const mensajeVacio = document.getElementById('mensaje-vacio');
let unidadActual = 'todas';

function mostrarTarjetas() {
  const texto = campoBusqueda ? campoBusqueda.value.toLowerCase().trim() : '';
  let visibles = 0;
  tarjetas.forEach(function (tarjeta) {
    const titulo = tarjeta.querySelector('.card-title').textContent.toLowerCase();
    const sirveUnidad = unidadActual === 'todas' || tarjeta.dataset.unidad === unidadActual;
    const sirveTexto = titulo.includes(texto);
    const mostrar = sirveUnidad && sirveTexto;
    tarjeta.classList.toggle('d-none', !mostrar);
    if (mostrar) { visibles += 1; }
  });
  if (mensajeVacio) { mensajeVacio.classList.toggle('d-none', visibles > 0); }
}

botonesFiltro.forEach(function (boton) {
  boton.addEventListener('click', function () {
    unidadActual = boton.dataset.filtro;
    botonesFiltro.forEach(function (otro) { otro.classList.remove('active'); });
    boton.classList.add('active');
    mostrarTarjetas();
  });
});

if (campoBusqueda) { campoBusqueda.addEventListener('input', mostrarTarjetas); }
