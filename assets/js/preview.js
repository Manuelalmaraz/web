let iframeDocument = null;
let zoomNivel = 1;

document.addEventListener('DOMContentLoaded', inicializarVistaPrevia);

function inicializarVistaPrevia() {
  console.log('👁️ Vista previa inicializada');

  const iframe = document.getElementById('plantilla-iframe');
  if (iframe) {
    iframe.onload = function () {
      iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
      console.log('📄 Documento del iframe accesible');
    };
  }

  configurarBotonesZoom();

  configurarBotonDescarga();
}

function actualizarPlantillaEnVivo() {
  if (!iframeDocument) {
    console.warn('⚠️ Documento del iframe no disponible aún');
    return;
  }

  const datos = obtenerDatosFormulario();

  actualizarInformacionPersonal(datos);

  actualizarResumen(datos);

  actualizarExperiencias(datos);

  actualizarEducacion(datos);

  actualizarHabilidades(datos);

  actualizarIdiomas(datos);
}

function obtenerDatosFormulario() {
  const formulario = document.getElementById('formulario-cv');
  if (!formulario) return {};

  const formData = new FormData(formulario);
  const datos = {
    experiencias: [],
    educacion: [],
  };

  for (let [key, value] of formData.entries()) {
    if (key.includes('[]')) {
      const keyName = key.replace('[]', '');
      if (!datos[keyName]) {
        datos[keyName] = [];
      }
      datos[keyName].push(value);
    } else {
      datos[key] = value;
    }
  }

  if (datos['experiencia-puesto']) {
    const cantidad = Array.isArray(datos['experiencia-puesto'])
      ? datos['experiencia-puesto'].length
      : 1;

    for (let i = 0; i < cantidad; i++) {
      const puesto = Array.isArray(datos['experiencia-puesto'])
        ? datos['experiencia-puesto'][i]
        : datos['experiencia-puesto'];

      if (puesto && puesto.trim()) {
        datos.experiencias.push({
          puesto: puesto || '',
          empresa: Array.isArray(datos['experiencia-empresa'])
            ? datos['experiencia-empresa'][i]
            : datos['experiencia-empresa'] || '',
          inicio: Array.isArray(datos['experiencia-inicio'])
            ? datos['experiencia-inicio'][i]
            : datos['experiencia-inicio'] || '',
          fin: Array.isArray(datos['experiencia-fin'])
            ? datos['experiencia-fin'][i]
            : datos['experiencia-fin'] || '',
          descripcion: Array.isArray(datos['experiencia-descripcion'])
            ? datos['experiencia-descripcion'][i]
            : datos['experiencia-descripcion'] || '',
        });
      }
    }
  }

  if (datos['educacion-titulo']) {
    const cantidad = Array.isArray(datos['educacion-titulo'])
      ? datos['educacion-titulo'].length
      : 1;

    for (let i = 0; i < cantidad; i++) {
      const titulo = Array.isArray(datos['educacion-titulo'])
        ? datos['educacion-titulo'][i]
        : datos['educacion-titulo'];

      if (titulo && titulo.trim()) {
        datos.educacion.push({
          titulo: titulo || '',
          institucion: Array.isArray(datos['educacion-institucion'])
            ? datos['educacion-institucion'][i]
            : datos['educacion-institucion'] || '',
          inicio: Array.isArray(datos['educacion-inicio'])
            ? datos['educacion-inicio'][i]
            : datos['educacion-inicio'] || '',
          fin: Array.isArray(datos['educacion-fin'])
            ? datos['educacion-fin'][i]
            : datos['educacion-fin'] || '',
        });
      }
    }
  }

  return datos;
}

function actualizarInformacionPersonal(datos) {
  const nombre = iframeDocument.getElementById('cv-nombre');
  if (nombre && datos.nombreCompleto) {
    nombre.textContent = datos.nombreCompleto.toUpperCase();
  }

  const titulo = iframeDocument.getElementById('cv-titulo-profesional');
  if (titulo && datos.tituloProfesional) {
    titulo.textContent = datos.tituloProfesional;
  }

  const email = iframeDocument.getElementById('cv-email');
  if (email && datos.email) {
    email.textContent = datos.email;
  }

  const telefono = iframeDocument.getElementById('cv-telefono');
  if (telefono && datos.telefono) {
    telefono.textContent = datos.telefono;
  }

  const ubicacion = iframeDocument.getElementById('cv-ubicacion');
  if (ubicacion && datos.ubicacion) {
    ubicacion.textContent = datos.ubicacion;
  }

  const nit = iframeDocument.getElementById('cv-linkedin');
  if (nit && datos.nit) {
    nit.textContent = datos.nit;
  }

  const genero = iframeDocument.getElementById('cv-genero');
  if (genero && datos.genero) {
    genero.textContent = datos.genero;
  }
}

function actualizarResumen(datos) {
  const resumen = iframeDocument.getElementById('cv-resumen');
  if (resumen && datos.resumen) {
    resumen.textContent = datos.resumen;
  }
}

function actualizarExperiencias(datos) {
  const contenedor = iframeDocument.getElementById('cv-experiencias');
  if (!contenedor || !datos.experiencias || datos.experiencias.length === 0) {
    return;
  }

  contenedor.innerHTML = '';

  datos.experiencias.forEach((exp, index) => {
    if (!exp.puesto) return;

    const fechaInicio = formatearFecha(exp.inicio);
    const fechaFin = formatearFecha(exp.fin) || 'Presente';

    const expHTML = `
            <article class="cv-item ${
              iframeDocument.querySelector('.cv-timeline-item')
                ? 'cv-timeline-item'
                : ''
            }">
                ${
                  iframeDocument.querySelector(
                    '.cv-item-encabezado, .cv-item-superior, .cv-item-cabecera'
                  )
                    ? `
                    <div class="cv-item-encabezado cv-item-superior cv-item-cabecera">
                        <div class="cv-item-info cv-item-info-principal">
                            <h3 class="cv-item-titulo">${exp.puesto}</h3>
                            <p class="cv-item-subtitulo">${exp.empresa}</p>
                        </div>
                        <span class="cv-item-fecha">${fechaInicio} - ${fechaFin}</span>
                    </div>
                `
                    : `
                    <h3 class="cv-item-titulo">${exp.puesto}</h3>
                    <p class="cv-item-subtitulo">${exp.empresa}</p>
                    <p class="cv-item-fecha">${fechaInicio} - ${fechaFin}</p>
                `
                }
                <div class="cv-item-descripcion">
                    ${formatearDescripcion(exp.descripcion)}
                </div>
            </article>
        `;

    contenedor.innerHTML += expHTML;
  });
}

function actualizarEducacion(datos) {
  const contenedor = iframeDocument.getElementById('cv-educacion');
  if (!contenedor || !datos.educacion || datos.educacion.length === 0) {
    return;
  }

  contenedor.innerHTML = '';

  datos.educacion.forEach((edu, index) => {
    if (!edu.titulo) return;

    const eduHTML = `
            <article class="cv-item ${
              iframeDocument.querySelector('.cv-timeline-item')
                ? 'cv-timeline-item'
                : ''
            }">
                ${
                  iframeDocument.querySelector(
                    '.cv-item-encabezado, .cv-item-superior, .cv-item-cabecera'
                  )
                    ? `
                    <div class="cv-item-encabezado cv-item-superior cv-item-cabecera">
                        <div class="cv-item-info cv-item-info-principal">
                            <h3 class="cv-item-titulo">${edu.titulo}</h3>
                            <p class="cv-item-subtitulo">${edu.institucion}</p>
                        </div>
                        <span class="cv-item-fecha">${edu.inicio} - ${edu.fin}</span>
                    </div>
                `
                    : `
                    <h3 class="cv-item-titulo">${edu.titulo}</h3>
                    <p class="cv-item-subtitulo">${edu.institucion}</p>
                    <p class="cv-item-fecha">${edu.inicio} - ${edu.fin}</p>
                `
                }
            </article>
        `;

    contenedor.innerHTML += eduHTML;
  });
}

function actualizarHabilidades(datos) {
  const contenedor = iframeDocument.getElementById('cv-habilidades');
  if (!contenedor || !datos.habilidades) {
    return;
  }

  const habilidades = datos.habilidades
    .split(/[\n,]/)
    .map((h) => h.trim().replace(/^[•\-\*]\s*/, ''))
    .filter((h) => h);

  if (habilidades.length === 0) return;

  contenedor.innerHTML = '';

  const usaBarraProgreso = iframeDocument.querySelector(
    '.cv-barra-progreso, .cv-progreso-barra'
  );
  const usaPunto = iframeDocument.querySelector('.cv-habilidad-punto');
  const usaCard = iframeDocument.querySelector('.cv-habilidad-card');
  const usaIcono = iframeDocument.querySelector('.cv-habilidad-icono');

  habilidades.forEach((habilidad, index) => {
    let habilidadHTML = '';
    const porcentaje = Math.max(70, 90 - index * 3);

    if (usaBarraProgreso) {
      habilidadHTML = `
                <div class="cv-habilidad-item cv-progreso">
                    <p class="cv-habilidad-nombre cv-progreso-nombre">${habilidad}</p>
                    <div class="cv-barra-progreso cv-progreso-barra">
                        <div class="cv-barra-progreso-lleno cv-progreso-lleno" style="width: ${porcentaje}%;"></div>
                    </div>
                </div>
            `;
    } else if (usaCard) {
      habilidadHTML = `
                <div class="cv-habilidad-card cv-habilidad">
                    <span class="cv-habilidad-nombre">${habilidad}</span>
                </div>
            `;
    } else if (usaPunto) {
      habilidadHTML = `
                <div class="cv-habilidad">
                    <div class="cv-habilidad-punto"></div>
                    <span class="cv-habilidad-texto cv-habilidad-nombre">${habilidad}</span>
                </div>
            `;
    } else if (usaIcono) {
      habilidadHTML = `
                <div class="cv-habilidad">
                    <div class="cv-habilidad-icono"></div>
                    <span class="cv-habilidad-texto cv-habilidad-nombre">${habilidad}</span>
                </div>
            `;
    } else {
      habilidadHTML = `
                <div class="cv-habilidad">
                    <span class="cv-habilidad-nombre cv-habilidad-texto">${habilidad}</span>
                </div>
            `;
    }

    contenedor.innerHTML += habilidadHTML;
  });
}

function actualizarIdiomas(datos) {
  const contenedor = iframeDocument.getElementById('cv-idiomas');
  if (!contenedor || !datos.idiomas) {
    return;
  }

  const idiomas = datos.idiomas
    .split(/[\n,]/)
    .map((i) => i.trim().replace(/^[•\-\*]\s*/, ''))
    .filter((i) => i);

  if (idiomas.length === 0) return;

  contenedor.innerHTML = '';

  const usaBadge = iframeDocument.querySelector('.cv-idioma-badge');
  const usaPunto = iframeDocument.querySelector('.cv-idioma-punto');
  const usaItem = iframeDocument.querySelector('.cv-idioma-item');

  idiomas.forEach((idioma) => {
    const partes = idioma.split(/[-–]/);
    const nombre = partes[0].trim();
    const nivel = partes[1] ? partes[1].trim() : 'Fluido';

    let idiomaHTML = '';

    if (usaBadge) {
      idiomaHTML = `
                <div class="cv-idioma-badge">
                    <span class="cv-idioma-nombre">${nombre}</span>
                    <span class="cv-idioma-nivel">${nivel}</span>
                </div>
            `;
    } else if (usaPunto) {
      idiomaHTML = `
                <div class="cv-idioma">
                    <div class="cv-idioma-punto"></div>
                    <span class="cv-idioma-nombre">${nombre}</span>
                    <span class="cv-idioma-nivel">${nivel}</span>
                </div>
            `;
    } else if (usaItem) {
      idiomaHTML = `
                <div class="cv-idioma-item cv-idioma">
                    <span class="cv-idioma-nombre">${nombre}</span>
                    <span class="cv-idioma-nivel">${nivel}</span>
                </div>
            `;
    } else {
      idiomaHTML = `
                <div class="cv-idioma">
                    <span class="cv-idioma-nombre">${nombre}</span>
                </div>
            `;
    }

    contenedor.innerHTML += idiomaHTML;
  });
}

function formatearFecha(fecha) {
  if (!fecha) return '';

  if (fecha.includes('-')) {
    const [año, mes] = fecha.split('-');
    const meses = [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ];
    return `${meses[parseInt(mes) - 1]} ${año}`;
  }

  return fecha;
}

function formatearDescripcion(descripcion) {
  if (!descripcion) return '';

  const lineas = descripcion.split('\n').filter((l) => l.trim());

  if (lineas.length > 1) {
    return `<ul>${lineas
      .map((l) => `<li>${l.trim().replace(/^[•\-\*]\s*/, '')}</li>`)
      .join('')}</ul>`;
  }

  return `<p>${descripcion}</p>`;
}

function configurarBotonesZoom() {
  const botonZoomMas = document.getElementById('boton-zoom-mas');
  const botonZoomMenos = document.getElementById('boton-zoom-menos');

  if (botonZoomMas) {
    botonZoomMas.addEventListener('click', aumentarZoom);
  }

  if (botonZoomMenos) {
    botonZoomMenos.addEventListener('click', disminuirZoom);
  }
}

function aumentarZoom() {
  if (zoomNivel < 1.5) {
    zoomNivel += 0.1;
    aplicarZoom();
  }
}

function disminuirZoom() {
  if (zoomNivel > 0.5) {
    zoomNivel -= 0.1;
    aplicarZoom();
  }
}

function aplicarZoom() {
  const iframe = document.getElementById('plantilla-iframe');
  if (iframe) {
    iframe.style.transform = `scale(${zoomNivel})`;
    iframe.style.transformOrigin = 'top center';
  }
}

function configurarBotonDescarga() {
  const botonDescarga = document.getElementById('boton-descargar');

  if (botonDescarga) {
    botonDescarga.addEventListener('click', () => {
      if (window.verificarPago) {
        window.verificarPago();
      }
    });
  }
}

window.actualizarPlantillaEnVivo = actualizarPlantillaEnVivo;

console.log(' Preview.js cargado correctamente');
