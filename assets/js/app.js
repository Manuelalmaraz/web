const CONFIG = {
  nombreApp: 'CV Creator',
  version: '1.0.0',
  limiteIAGratuito: 3,
  duracionAnimacion: 300,
};

const Estado = {
  usuario: null,
  plantillaSeleccionada: null,
  datosCV: null,
  planActual: 'gratuito',
  usosIAHoy: 0,
  tema: 'claro',
};

document.addEventListener('DOMContentLoaded', inicializarApp);

function inicializarApp() {
  console.log(`🚀 ${CONFIG.nombreApp} v${CONFIG.version} - Iniciando...`);

  cargarEstadoGuardado();

  configurarEncabezado();
  configurarTema();
  verificarLocalStorage();

  console.log(' Aplicación inicializada correctamente');
}

function cargarEstadoGuardado() {
  try {
    const plantilla = localStorage.getItem('plantillaSeleccionada');
    if (plantilla) {
      Estado.plantillaSeleccionada = plantilla;
      console.log(`📋 Plantilla cargada: ${plantilla}`);
    }

    // Cargar datos del CV
    const datosCV = localStorage.getItem('datosCV');
    if (datosCV) {
      Estado.datosCV = JSON.parse(datosCV);
      console.log('📄 Datos del CV cargados');
    }

    // Cargar usos de IA del día
    const usosIA = localStorage.getItem('usosIAHoy');
    const fechaUsos = localStorage.getItem('fechaUsosIA');
    const fechaHoy = obtenerFechaHoy();

    if (fechaUsos === fechaHoy && usosIA) {
      Estado.usosIAHoy = parseInt(usosIA);
    } else {
      // Es un nuevo día, reiniciar contador
      Estado.usosIAHoy = 0;
      localStorage.setItem('usosIAHoy', '0');
      localStorage.setItem('fechaUsosIA', fechaHoy);
    }

    // Cargar plan del usuario
    const plan = localStorage.getItem('planUsuario');
    if (plan) {
      Estado.planActual = plan;
    }

    // Cargar tema
    const tema = localStorage.getItem('tema');
    if (tema) {
      Estado.tema = tema;
    }
  } catch (error) {
    console.error(' Error al cargar estado:', error);
  }
}

function guardarEstado() {
  try {
    if (Estado.plantillaSeleccionada) {
      localStorage.setItem(
        'plantillaSeleccionada',
        Estado.plantillaSeleccionada
      );
    }

    if (Estado.datosCV) {
      localStorage.setItem('datosCV', JSON.stringify(Estado.datosCV));
    }

    localStorage.setItem('usosIAHoy', Estado.usosIAHoy.toString());
    localStorage.setItem('fechaUsosIA', obtenerFechaHoy());
    localStorage.setItem('planUsuario', Estado.planActual);
    localStorage.setItem('tema', Estado.tema);

    console.log('Estado guardado correctamente');
  } catch (error) {
    console.error('Error al guardar estado:', error);
  }
}

function limpiarEstado() {
  if (
    confirm('¿Estás seguro de que quieres borrar todos los datos guardados?')
  ) {
    localStorage.clear();
    Estado.plantillaSeleccionada = null;
    Estado.datosCV = null;
    Estado.usosIAHoy = 0;
    console.log('🗑️ Estado limpiado completamente');
    location.reload();
  }
}

function configurarEncabezado() {
  const encabezado = document.querySelector('.encabezado');

  if (!encabezado) return;

  let ultimoScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollActual = window.pageYOffset;

    if (scrollActual > 50) {
      encabezado.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
      encabezado.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }

    ultimoScroll = scrollActual;
  });
}

function configurarTema() {
  aplicarTema(Estado.tema);

  const botonTema = document.querySelector('.boton-cambiar-tema');
  if (botonTema) {
    botonTema.addEventListener('click', alternarTema);
  }
}

function aplicarTema(tema) {
  if (tema === 'oscuro') {
    document.body.classList.add('tema-oscuro');
  } else {
    document.body.classList.remove('tema-oscuro');
  }
  Estado.tema = tema;
  guardarEstado();
}

function alternarTema() {
  const nuevoTema = Estado.tema === 'claro' ? 'oscuro' : 'claro';
  aplicarTema(nuevoTema);
  console.log(`🎨 Tema cambiado a: ${nuevoTema}`);
}

function verificarUsosIA() {
  if (Estado.planActual === 'premium' || Estado.planActual === 'empresas') {
    return true;
  }

  if (Estado.usosIAHoy >= CONFIG.limiteIAGratuito) {
    mostrarLimiteIA();
    return false;
  }

  return true;
}

function incrementarUsosIA() {
  Estado.usosIAHoy++;
  guardarEstado();

  const restantes = CONFIG.limiteIAGratuito - Estado.usosIAHoy;
  if (restantes > 0) {
    console.log(`Usos de IA restantes hoy: ${restantes}`);
  } else {
    console.log('Límite de IA alcanzado por hoy');
  }
}

function mostrarLimiteIA() {
  const mensaje = `
        Has alcanzado el límite de ${CONFIG.limiteIAGratuito} mejoras con IA por día.
        
        ✨ Actualiza a Premium para mejoras ilimitadas.
    `;

  if (window.galeriaUtils && window.galeriaUtils.mostrarNotificacion) {
    window.galeriaUtils.mostrarNotificacion('Límite de IA alcanzado', 'error');
  } else {
    alert(mensaje);
  }
}

function obtenerFechaHoy() {
  const hoy = new Date();
  const dia = String(hoy.getDate()).padStart(2, '0');
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const año = hoy.getFullYear();
  return `${año}-${mes}-${dia}`;
}

function formatearFecha(fecha) {
  const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(fecha).toLocaleDateString('es-ES', opciones);
}

function verificarLocalStorage() {
  if (typeof Storage === 'undefined') {
    console.warn('LocalStorage no está disponible');
    alert(
      'Tu navegador no soporta almacenamiento local. Algunas funciones podrían no funcionar correctamente.'
    );
    return false;
  }
  console.log(' LocalStorage disponible');
  return true;
}

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validarTelefono(telefono) {
  const regex = /^[\d\s\-\+\(\)]+$/;
  return regex.test(telefono) && telefono.replace(/\D/g, '').length >= 8;
}

function validarURL(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function validarTextoNoVacio(texto) {
  return texto && texto.trim().length > 0;
}

function limpiarTexto(texto) {
  return texto.trim().replace(/\s+/g, ' ');
}

function truncarTexto(texto, longitudMaxima = 100) {
  if (texto.length <= longitudMaxima) return texto;
  return texto.substring(0, longitudMaxima) + '...';
}

function contarPalabras(texto) {
  return texto.trim().split(/\s+/).length;
}

function formatearTelefono(telefono) {
  const numeros = telefono.replace(/\D/g, '');
  if (numeros.length === 10) {
    return `(${numeros.slice(0, 3)}) ${numeros.slice(3, 6)}-${numeros.slice(
      6
    )}`;
  }
  return telefono;
}

function formatearMoneda(cantidad) {
  return new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  }).format(cantidad);
}

function esDispositivoMovil() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

function esPantallaGrande() {
  return window.innerWidth >= 1024;
}

function esPantallaPequena() {
  return window.innerWidth < 768;
}

window.addEventListener('error', (evento) => {
  console.error(' Error capturado:', evento.error);
});

window.addEventListener('unhandledrejection', (evento) => {
  console.error('❌ Promesa rechazada no manejada:', evento.reason);
});

function animarElemento(
  elemento,
  animacion = 'fadeIn',
  duracion = CONFIG.duracionAnimacion
) {
  elemento.style.animation = `${animacion} ${duracion}ms ease-out`;

  elemento.addEventListener(
    'animationend',
    () => {
      elemento.style.animation = '';
    },
    { once: true }
  );
}

async function copiarAlPortapapeles(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    console.log('📋 Texto copiado al portapapeles');
    return true;
  } catch (error) {
    console.error('❌ Error al copiar:', error);
    return false;
  }
}

function debounce(funcion, retraso = 300) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcion.apply(this, args), retraso);
  };
}

window.appUtils = {
  obtenerEstado: () => Estado,
  guardarEstado,
  limpiarEstado,

  verificarUsosIA,
  incrementarUsosIA,

  obtenerFechaHoy,
  formatearFecha,

  validarEmail,
  validarTelefono,
  validarURL,
  validarTextoNoVacio,

  limpiarTexto,
  truncarTexto,
  contarPalabras,

  formatearTelefono,
  formatearMoneda,

  esDispositivoMovil,
  esPantallaGrande,
  esPantallaPequena,

  animarElemento,
  copiarAlPortapapeles,
  debounce,

  alternarTema,
};

window.APP_CONFIG = Object.freeze(CONFIG);

console.log('✨ Utilidades principales disponibles globalmente');
console.log('📊 Estado actual:', Estado);
