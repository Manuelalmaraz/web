let plantillaActualModal = null;

document.addEventListener('DOMContentLoaded', inicializarGaleria);

function inicializarGaleria() {
  console.log('🎨 Galería de plantillas inicializada');

  configurarBotonesVistaPrevia();

  configurarBotonesUsarPlantilla();

  configurarModal();
}

function configurarBotonesVistaPrevia() {
  const botonesPreview = document.querySelectorAll('.boton-vista-previa');

  botonesPreview.forEach((boton) => {
    boton.addEventListener('click', function (e) {
      e.stopPropagation();
      const plantilla = this.getAttribute('data-plantilla');
      abrirModalVistaPrevia(plantilla);
    });
  });
}

function abrirModalVistaPrevia(nombrePlantilla) {
  const modal = document.getElementById('modal-vista-previa');
  const modalIframe = document.getElementById('modal-iframe');
  const modalTitulo = document.getElementById('modal-titulo-plantilla');

  if (!modal || !modalIframe) return;

  plantillaActualModal = nombrePlantilla;

  const urlActual = window.location.pathname;
  let categoria = 'modernas';

  if (urlActual.includes('profesional')) {
    categoria = 'profesionales';
  } else if (urlActual.includes('creativas')) {
    categoria = 'creativas';
  }

  modalIframe.src = `./plantillas/${categoria}/${nombrePlantilla}.html`;

  const nombreFormateado = formatearNombrePlantilla(nombrePlantilla);
  modalTitulo.textContent = `Vista Previa: ${nombreFormateado}`;

  modal.showModal();

  console.log(` Abriendo vista previa: ${nombrePlantilla}`);
}

function formatearNombrePlantilla(nombre) {
  return nombre
    .split('_')
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(' ');
}

function configurarBotonesUsarPlantilla() {
  const botones = document.querySelectorAll('.boton-usar-plantilla');

  botones.forEach((boton) => {
    boton.addEventListener('click', function () {
      const plantilla = this.getAttribute('data-plantilla');
      seleccionarPlantilla(plantilla);
    });
  });

  const botonUsarModal = document.getElementById('boton-usar-desde-modal');
  if (botonUsarModal) {
    botonUsarModal.addEventListener('click', function () {
      if (plantillaActualModal) {
        seleccionarPlantilla(plantillaActualModal);
      }
    });
  }
}

function seleccionarPlantilla(nombrePlantilla) {
  const urlActual = window.location.pathname;
  let categoria = 'modernas';

  if (urlActual.includes('profesional')) {
    categoria = 'profesionales';
  } else if (urlActual.includes('creativas')) {
    categoria = 'creativas';
  }

  const plantillaCompleta = `${categoria}/${nombrePlantilla}`;
  localStorage.setItem('plantillaSeleccionada', plantillaCompleta);

  console.log(`Plantilla seleccionada: ${plantillaCompleta}`);

  if (window.galeriaUtils && window.galeriaUtils.mostrarNotificacion) {
    const nombreFormateado = formatearNombrePlantilla(nombrePlantilla);
    window.galeriaUtils.mostrarNotificacion(
      `Plantilla "${nombreFormateado}" seleccionada`,
      'exito'
    );
  }

  setTimeout(() => {
    window.location.href = 'formulario.html';
  }, 800);
}

function configurarModal() {
  const modal = document.getElementById('modal-vista-previa');
  const botonCerrar = document.getElementById('boton-cerrar-modal');
  const botonCerrarSecundario = document.getElementById(
    'boton-cerrar-modal-secundario'
  );

  if (!modal) return;

  if (botonCerrar) {
    botonCerrar.addEventListener('click', cerrarModal);
  }

  if (botonCerrarSecundario) {
    botonCerrarSecundario.addEventListener('click', cerrarModal);
  }

  modal.addEventListener('click', function (e) {
    const modalContenido = modal.querySelector('.modal-contenido');
    if (e.target === modal && !modalContenido.contains(e.target)) {
      cerrarModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.open) {
      cerrarModal();
    }
  });
}

function cerrarModal() {
  const modal = document.getElementById('modal-vista-previa');
  const modalIframe = document.getElementById('modal-iframe');

  if (modal) {
    modal.close();
  }

  if (modalIframe) {
    modalIframe.src = '';
  }

  plantillaActualModal = null;

  console.log(' Modal cerrado');
}

document.querySelectorAll('.plantilla-card').forEach((card) => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px)';
  });

  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0)';
  });
});

if ('IntersectionObserver' in window) {
  const iframeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const iframe = entry.target;
          if (iframe.dataset.src) {
            iframe.src = iframe.dataset.src;
            iframe.removeAttribute('data-src');
          }
          iframeObserver.unobserve(iframe);
        }
      });
    },
    {
      rootMargin: '50px',
    }
  );

  document.querySelectorAll('.plantilla-iframe[data-src]').forEach((iframe) => {
    iframeObserver.observe(iframe);
  });
}

function obtenerCategoriaActual() {
  const urlActual = window.location.pathname;

  if (urlActual.includes('profesional')) {
    return 'profesionales';
  } else if (urlActual.includes('creativas')) {
    return 'creativas';
  }

  return 'modernas';
}

function obtenerPlantillaSeleccionada() {
  return localStorage.getItem('plantillaSeleccionada') || null;
}

window.galeriaPlantillasUtils = {
  abrirModalVistaPrevia,
  seleccionarPlantilla,
  cerrarModal,
  obtenerCategoriaActual,
  obtenerPlantillaSeleccionada,
};

console.log(' Galeria_plantillas.js cargado correctamente');
