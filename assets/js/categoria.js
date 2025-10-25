document.addEventListener('DOMContentLoaded', inicializarCategorias);

function inicializarCategorias() {
  console.log('📂 Página de categorías inicializada');

  configurarEfectosHover();

  configurarRastreoCategoria();
}

function configurarEfectosHover() {
  const cards = document.querySelectorAll('.categoria-card');

  cards.forEach((card) => {
    card.addEventListener('mouseenter', function () {
      const icono = this.querySelector('.categoria-icono');
      if (icono) {
        icono.style.transform = 'scale(1.1) rotate(5deg)';
      }
    });

    card.addEventListener('mouseleave', function () {
      const icono = this.querySelector('.categoria-icono');
      if (icono) {
        icono.style.transform = 'scale(1) rotate(0deg)';
      }
    });
  });
}

function configurarRastreoCategoria() {
  const botones = document.querySelectorAll('.boton-categoria');

  botones.forEach((boton) => {
    boton.addEventListener('click', function (e) {
      const card = this.closest('.categoria-card');
      const categoria = card.getAttribute('data-categoria');

      localStorage.setItem('categoriaSeleccionada', categoria);

      console.log(` Categoría seleccionada: ${categoria}`);

      card.style.transform = 'scale(0.95)';
      card.style.opacity = '0.8';

      setTimeout(() => {}, 200);
    });
  });
}

function obtenerCategoriaActual() {
  return localStorage.getItem('categoriaSeleccionada') || null;
}

function limpiarCategoria() {
  localStorage.removeItem('categoriaSeleccionada');
}

window.categoriaUtils = {
  obtenerCategoriaActual,
  limpiarCategoria,
};

console.log('✅ Categoria.js cargado correctamente');
