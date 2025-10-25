document.addEventListener('DOMContentLoaded', inicializarGaleria);

function inicializarGaleria() {
  console.log('🎨 Galería de plantillas inicializada');

  configurarBotonComenzar();
  configurarNavegacion();
  configurarBotonesPlantillas();
  configurarMenuMovil();
  configurarAnimacionesScroll();
}

function configurarBotonComenzar() {
  const botonComenzar = document.getElementById('boton-comenzar');
  const seccionPlantillas = document.querySelector('.seccion-plantillas');

  if (botonComenzar && seccionPlantillas) {
    botonComenzar.addEventListener('click', () => {
      seccionPlantillas.classList.remove('ocultar');

      seccionPlantillas.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      console.log('📋 Mostrando galería de plantillas');
    });
  }
}

function configurarNavegacion() {
  const enlacesNavegacion = document.querySelectorAll('.enlace-navegacion');

  enlacesNavegacion.forEach((enlace) => {
    enlace.addEventListener('click', (e) => {
      const href = enlace.getAttribute('href');

      if (href.startsWith('#')) {
        e.preventDefault();

        const idSeccion = href.substring(1);
        const seccion = document.getElementById(idSeccion);

        if (seccion) {
          enlacesNavegacion.forEach((e) => e.classList.remove('activo'));

          enlace.classList.add('activo');

          seccion.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    });
  });

  actualizarNavegacionActiva();
}

function actualizarNavegacionActiva() {
  const secciones = document.querySelectorAll('section[id]');
  const enlacesNavegacion = document.querySelectorAll('.enlace-navegacion');

  window.addEventListener('scroll', () => {
    let seccionActual = '';

    secciones.forEach((seccion) => {
      const topSeccion = seccion.offsetTop;
      const alturaSeccion = seccion.clientHeight;

      if (window.pageYOffset >= topSeccion - 100) {
        seccionActual = seccion.getAttribute('id');
      }
    });

    enlacesNavegacion.forEach((enlace) => {
      enlace.classList.remove('activo');

      if (enlace.getAttribute('href') === `#${seccionActual}`) {
        enlace.classList.add('activo');
      }
    });
  });
}

function configurarBotonesPlantillas() {
  const botonesSeleccionar = document.querySelectorAll(
    '.boton-seleccionar-plantilla'
  );
  const botonesVista = document.querySelectorAll('.boton-vista-previa');

  botonesSeleccionar.forEach((boton) => {
    boton.addEventListener('click', () => {
      const nombrePlantilla = boton.getAttribute('data-plantilla');
      seleccionarPlantilla(nombrePlantilla);
    });
  });

  botonesVista.forEach((boton) => {
    boton.addEventListener('click', (e) => {
      e.stopPropagation();
      const tarjeta = boton.closest('.tarjeta-plantilla');
      const nombrePlantilla = tarjeta.getAttribute('data-plantilla');
      mostrarVistaPrevia(nombrePlantilla);
    });
  });
}

function seleccionarPlantilla(nombrePlantilla) {
  console.log(`Plantilla seleccionada: ${nombrePlantilla}`);

  localStorage.setItem('plantillaSeleccionada', nombrePlantilla);

  mostrarNotificacion(
    `Plantilla "${capitalizar(nombrePlantilla)}" seleccionada`,
    'exito'
  );

  setTimeout(() => {
    window.location.href = 'formulario.html';
  }, 500);
}

function mostrarVistaPrevia(nombrePlantilla) {
  console.log(`👁️ Mostrando vista previa de: ${nombrePlantilla}`);

  mostrarNotificacion(
    `Vista previa de "${capitalizar(nombrePlantilla)}"`,
    'info'
  );
}

function configurarMenuMovil() {
  const botonMenu = document.querySelector('.boton-menu-movil');
  const menuNavegacion = document.querySelector('.menu-navegacion');

  if (botonMenu && menuNavegacion) {
    botonMenu.addEventListener('click', () => {
      menuNavegacion.classList.toggle('menu-activo');
      botonMenu.classList.toggle('activo');
    });

    const enlacesMenu = menuNavegacion.querySelectorAll('.enlace-navegacion');
    enlacesMenu.forEach((enlace) => {
      enlace.addEventListener('click', () => {
        menuNavegacion.classList.remove('menu-activo');
        botonMenu.classList.remove('activo');
      });
    });
  }
}

function configurarAnimacionesScroll() {
  const elementosAnimados = document.querySelectorAll(
    '.tarjeta-caracteristica, .tarjeta-plantilla, .tarjeta-precio'
  );

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.style.opacity = '0';
          entrada.target.style.transform = 'translateY(30px)';

          setTimeout(() => {
            entrada.target.style.transition = 'all 0.5s ease-out';
            entrada.target.style.opacity = '1';
            entrada.target.style.transform = 'translateY(0)';
          }, 100);

          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  elementosAnimados.forEach((elemento) => {
    observador.observe(elemento);
  });
}

function mostrarNotificacion(mensaje, tipo = 'info') {
  const notificacion = document.createElement('div');
  notificacion.className = `notificacion notificacion-${tipo}`;
  notificacion.textContent = mensaje;

  notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${
          tipo === 'exito'
            ? '#14b8a6'
            : tipo === 'error'
            ? '#ef4444'
            : '#6366f1'
        };
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: deslizarEntrada 0.3s ease-out;
        font-weight: 600;
    `;

  document.body.appendChild(notificacion);

  setTimeout(() => {
    notificacion.style.animation = 'deslizarSalida 0.3s ease-out';
    setTimeout(() => {
      notificacion.remove();
    }, 300);
  }, 3000);
}

const estilosNotificacion = document.createElement('style');
estilosNotificacion.textContent = `
    @keyframes deslizarEntrada {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes deslizarSalida {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(estilosNotificacion);
function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function guardarProgreso(datos) {
  localStorage.setItem('datosCV', JSON.stringify(datos));
  console.log('Progreso guardado');
}

function cargarProgreso() {
  const datos = localStorage.getItem('datosCV');
  if (datos) {
    console.log('Progreso cargado');
    return JSON.parse(datos);
  }
  return null;
}

function limpiarProgreso() {
  localStorage.removeItem('datosCV');
  localStorage.removeItem('plantillaSeleccionada');
  console.log('Progreso limpiado');
}

window.galeriaUtils = {
  seleccionarPlantilla,
  mostrarVistaPrevia,
  mostrarNotificacion,
  guardarProgreso,
  cargarProgreso,
  limpiarProgreso,
  capitalizar,
};

console.log('Utilidades de galería disponibles globalmente');
