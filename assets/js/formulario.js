let pasoActual = 1;
const totalPasos = 5;
let datosFormulario = {};

document.addEventListener('DOMContentLoaded', inicializarFormulario);

function inicializarFormulario() {
  console.log('Formulario inicializado');
  cargarPlantillaSeleccionada();
  configurarPasos();
  configurarBotonesAgregar();
  configurarActualizacionEnVivo();
  configurarHabilidadesEnter();
  configurarSelectorFoto();
  configurarBotonesIA();
  configurarBotonDescarga();
  actualizarBarraProgreso();
}

function cargarPlantillaSeleccionada() {
  const plantilla = localStorage.getItem('plantillaSeleccionada');
  const iframe = document.getElementById('plantilla-iframe');

  if (!iframe) {
    console.error('Iframe no encontrado');
    return;
  }

  if (plantilla) {
    iframe.src = `./plantillas/${plantilla}.html`;
    console.log(`Cargando plantilla: ${plantilla}`);
  } else {
    iframe.src = './plantillas/modernas/moderna_1.html';
    console.log('No hay plantilla seleccionada, usando moderna_1');
  }

  iframe.onload = function () {
    console.log('Plantilla cargada en iframe');
    setTimeout(() => {
      if (window.actualizarPlantillaEnVivo) {
        window.actualizarPlantillaEnVivo();
      }
    }, 500);
  };
}

function configurarPasos() {
  const botonesPaso = document.querySelectorAll('.paso');
  const botonAnterior = document.getElementById('boton-anterior');
  const botonSiguiente = document.getElementById('boton-siguiente');

  botonesPaso.forEach((boton, index) => {
    boton.addEventListener('click', () => {
      irAPaso(index + 1);
    });
  });

  if (botonAnterior) {
    botonAnterior.addEventListener('click', () => {
      if (pasoActual > 1) {
        irAPaso(pasoActual - 1);
      }
    });
  }

  if (botonSiguiente) {
    botonSiguiente.addEventListener('click', (e) => {
      e.preventDefault();

      if (pasoActual < totalPasos) {
        if (validarPasoActual()) {
          irAPaso(pasoActual + 1);
        }
      } else {
        finalizarFormulario();
      }
    });
  }

  mostrarPaso(1);
}

function irAPaso(numeroPaso) {
  if (numeroPaso < 1 || numeroPaso > totalPasos) return;
  pasoActual = numeroPaso;
  mostrarPaso(numeroPaso);
  actualizarBarraProgreso();
}

function mostrarPaso(numeroPaso) {
  document.querySelectorAll('.paso-contenido').forEach((paso) => {
    paso.classList.remove('activo');
  });

  const pasoActivo = document.getElementById(`paso-${numeroPaso}`);
  if (pasoActivo) {
    pasoActivo.classList.add('activo');
  }

  document.querySelectorAll('.paso').forEach((paso, index) => {
    paso.classList.remove('activo', 'completado');
    if (index + 1 === numeroPaso) {
      paso.classList.add('activo');
    } else if (index + 1 < numeroPaso) {
      paso.classList.add('completado');
    }
  });

  const botonAnterior = document.getElementById('boton-anterior');
  const botonSiguiente = document.getElementById('boton-siguiente');
  const textoSiguiente = document.getElementById('texto-siguiente');

  if (botonAnterior) {
    botonAnterior.style.display = numeroPaso === 1 ? 'none' : 'flex';
  }

  if (botonSiguiente && textoSiguiente) {
    if (numeroPaso === totalPasos) {
      textoSiguiente.textContent = 'Finalizar';
    } else {
      textoSiguiente.textContent = 'Siguiente';
    }
  }
}

function validarPasoActual() {
  return true;
}

function actualizarBarraProgreso() {
  const progreso = (pasoActual / totalPasos) * 100;
  const barraProgreso = document.querySelector('.progreso-linea');
  if (barraProgreso) {
    barraProgreso.style.width = `${progreso}%`;
  }
}

function configurarActualizacionEnVivo() {
  const formulario = document.getElementById('formulario-cv');
  if (!formulario) return;

  formulario.addEventListener('input', () => {
    if (window.actualizarPlantillaEnVivo) {
      window.actualizarPlantillaEnVivo();
    }
  });

  formulario.addEventListener('change', () => {
    if (window.actualizarPlantillaEnVivo) {
      window.actualizarPlantillaEnVivo();
    }
  });
}

function configurarHabilidadesEnter() {
  const campoHabilidades = document.getElementById('habilidades');
  if (!campoHabilidades) return;

  campoHabilidades.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const posicion = campoHabilidades.selectionStart;
      const texto = campoHabilidades.value;
      const antes = texto.substring(0, posicion);
      const despues = texto.substring(posicion);
      campoHabilidades.value = antes + '\n• ' + despues;
      campoHabilidades.selectionStart = posicion + 3;
      campoHabilidades.selectionEnd = posicion + 3;
      if (window.actualizarPlantillaEnVivo) {
        window.actualizarPlantillaEnVivo();
      }
    }
  });

  campoHabilidades.addEventListener('focus', () => {
    if (campoHabilidades.value === '') {
      campoHabilidades.value = '• ';
    }
  });
}

function configurarSelectorFoto() {
  const fotoCirculo = document.querySelector('.foto-placeholder');
  const inputFoto = document.getElementById('foto-perfil');

  if (!fotoCirculo || !inputFoto) return;

  fotoCirculo.addEventListener('click', () => {
    inputFoto.click();
  });

  inputFoto.addEventListener('change', (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    if (!archivo.type.startsWith('image/')) {
      alert('Por favor selecciona una imagen valida');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evento) => {
      const img =
        fotoCirculo.querySelector('img') || document.createElement('img');
      img.src = evento.target.result;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '50%';
      fotoCirculo.innerHTML = '';
      fotoCirculo.appendChild(img);
      localStorage.setItem('fotoPerfil', evento.target.result);
      actualizarFotoEnPlantilla(evento.target.result);
    };
    reader.readAsDataURL(archivo);
  });
}

function actualizarFotoEnPlantilla(urlFoto) {
  const iframe = document.getElementById('plantilla-iframe');
  if (!iframe || !iframe.contentDocument) return;

  const fotoPlantilla = iframe.contentDocument.querySelector(
    '.cv-foto, .cv-foto-grande, .cv-foto-contenedor'
  );
  if (fotoPlantilla) {
    fotoPlantilla.innerHTML = `<img src="${urlFoto}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  }
}

function configurarBotonesAgregar() {
  const botonAgregarExp = document.getElementById('agregar-experiencia');
  if (botonAgregarExp) {
    botonAgregarExp.addEventListener('click', agregarExperiencia);
  }

  const botonAgregarEdu = document.getElementById('agregar-educacion');
  if (botonAgregarEdu) {
    botonAgregarEdu.addEventListener('click', agregarEducacion);
  }

  configurarBotonesEliminar();
}

function agregarExperiencia() {
  const experienciaNumero =
    document.querySelectorAll('.experiencia-item').length + 1;

  const nuevaExperiencia = `
    <article class="experiencia-item">
      <header class="item-encabezado">
        <h3 class="item-titulo">Experiencia ${experienciaNumero}</h3>
        <button type="button" class="boton-eliminar-item" onclick="eliminarItem(this)" aria-label="Eliminar experiencia">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </header>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Cargo</label>
        <input type="text" class="campo-entrada" name="experiencia-puesto[]" placeholder="Cargo o posicion">
      </div>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Empresa</label>
        <input type="text" class="campo-entrada" name="experiencia-empresa[]" placeholder="Nombre de la empresa">
      </div>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Fecha de Inicio</label>
        <input type="date" class="campo-entrada" name="experiencia-inicio[]" value="2023-03-01">
      </div>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Fecha de Finalizacion</label>
        <input type="date" class="campo-entrada" name="experiencia-fin[]" value="2025-01-31">
      </div>
      
      <label class="checkbox-campo">
        <input type="checkbox" name="experiencia-actual[]">
        <span>Trabajo aqui actualmente</span>
      </label>
      
      <div class="grupo-campo campo-con-ia">
        <label class="etiqueta-campo">Responsabilidades</label>
        <textarea class="campo-textarea" name="experiencia-descripcion[]" rows="4" placeholder="Describe tus principales responsabilidades y logros en este puesto" style="padding-bottom: 50px;"></textarea>
        <button type="button" class="boton-ia" aria-label="Mejorar texto con inteligencia artificial">Puedes mejorarlo con IA</button>
      </div>
    </article>
  `;

  document
    .getElementById('experiencias-lista')
    .insertAdjacentHTML('beforeend', nuevaExperiencia);

  const nuevosInputs = document
    .getElementById('experiencias-lista')
    .lastElementChild.querySelectorAll('input, textarea');
  nuevosInputs.forEach((input) => {
    input.addEventListener('input', function () {
      if (window.actualizarPlantillaEnVivo) {
        window.actualizarPlantillaEnVivo();
      }
    });
  });

  if (window.actualizarPlantillaEnVivo) {
    window.actualizarPlantillaEnVivo();
  }
}

function agregarEducacion() {
  const educacionNumero =
    document.querySelectorAll('.educacion-item').length + 1;

  const nuevaEducacion = `
    <article class="educacion-item">
      <header class="item-encabezado">
        <h3 class="item-titulo">Educacion ${educacionNumero}</h3>
        <button type="button" class="boton-eliminar-item" onclick="eliminarItem(this)" aria-label="Eliminar educacion">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </header>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Titulo</label>
        <input type="text" class="campo-entrada" name="educacion-titulo[]" placeholder="Titulo obtenido">
      </div>
      
      <div class="grupo-campo">
        <label class="etiqueta-campo">Institucion</label>
        <input type="text" class="campo-entrada" name="educacion-institucion[]" placeholder="Nombre de la institucion">
      </div>
      
      <div class="grupo-campo-doble">
        <div class="grupo-campo">
          <label class="etiqueta-campo">Ano de Inicio</label>
          <input type="number" class="campo-entrada" name="educacion-inicio[]" placeholder="2019" min="1990" max="2030" value="2019">
        </div>
        <div class="grupo-campo">
          <label class="etiqueta-campo">Ano de Finalizacion</label>
          <input type="number" class="campo-entrada" name="educacion-fin[]" placeholder="2023" min="1990" max="2030" value="2023">
        </div>
      </div>
    </article>
  `;

  document
    .getElementById('educacion-lista')
    .insertAdjacentHTML('beforeend', nuevaEducacion);

  const nuevosInputs = document
    .getElementById('educacion-lista')
    .lastElementChild.querySelectorAll('input');
  nuevosInputs.forEach((input) => {
    input.addEventListener('input', function () {
      if (window.actualizarPlantillaEnVivo) {
        window.actualizarPlantillaEnVivo();
      }
    });
  });

  if (window.actualizarPlantillaEnVivo) {
    window.actualizarPlantillaEnVivo();
  }
}

function eliminarItem(boton) {
  const item = boton.closest('.experiencia-item, .educacion-item');
  if (item) {
    item.remove();
    if (window.actualizarPlantillaEnVivo) {
      window.actualizarPlantillaEnVivo();
    }
  }
}

function configurarBotonesEliminar() {
  document.querySelectorAll('.boton-eliminar-item').forEach((boton) => {
    boton.addEventListener('click', function () {
      eliminarItem(this);
    });
  });
}

function configurarBotonesIA() {
  document.querySelectorAll('.boton-ia').forEach((boton) => {
    boton.addEventListener('click', function () {
      const campoId = this.dataset.campo;
      mejorarConIA(campoId);
    });
  });
}

function mejorarConIA(campoId) {
  const campo = document.getElementById(campoId);
  if (!campo) return;

  const textoOriginal = campo.value.trim();

  if (!textoOriginal) {
    alert('Por favor escribe algo primero para que la IA pueda mejorarlo');
    return;
  }

  if (window.mejorarTextoConIA) {
    campo.disabled = true;
    const boton = document.querySelector(`[data-campo="${campoId}"]`);
    if (boton) {
      boton.classList.add('cargando');
      boton.textContent = 'Mejorando...';
    }

    window.mejorarTextoConIA(textoOriginal, campoId).then((textoMejorado) => {
      campo.value = textoMejorado;
      campo.disabled = false;

      if (window.actualizarPlantillaEnVivo) {
        window.actualizarPlantillaEnVivo();
      }

      if (boton) {
        boton.classList.remove('cargando');
        boton.textContent = 'Puedes mejorarlo con IA';
      }
    });
  }
}

function finalizarFormulario() {
  console.log('Formulario finalizado');
  guardarDatosFormulario();
  mostrarModalFinalizado();
}

function guardarDatosFormulario() {
  const formulario = document.getElementById('formulario-cv');
  if (!formulario) return;

  const formData = new FormData(formulario);
  const datos = {};

  for (let [key, value] of formData.entries()) {
    datos[key] = value;
  }

  localStorage.setItem('datosCV', JSON.stringify(datos));
  console.log('Datos guardados en localStorage');
}

function mostrarModalFinalizado() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.3s ease;
  `;

  overlay.innerHTML = `
    <div style="
      background: white;
      padding: 40px;
      border-radius: 12px;
      max-width: 450px;
      width: 90%;
      text-align: center;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    ">
      <h2 style="
        font-size: 1.5rem;
        font-weight: 700;
        margin-bottom: 15px;
        color: #1f2937;
      ">
        Curriculum Vitae Finalizado
      </h2>
      <p style="
        font-size: 1rem;
        color: #6b7280;
        margin-bottom: 30px;
        line-height: 1.5;
      ">
        Tu curriculum esta listo para descargar
      </p>
      <button onclick="cerrarModalFinalizado()" style="
        padding: 12px 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        color: white;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        font-size: 1rem;
        transition: transform 0.2s;
      " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
        Aceptar
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      cerrarModalFinalizado();
    }
  });
}

function cerrarModalFinalizado() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) {
    modal.remove();
  }
}

function configurarBotonDescarga() {
  const botonDescargar = document.getElementById('boton-descargar');
  if (botonDescargar) {
    botonDescargar.addEventListener('click', function () {
      const nombre = document.getElementById('nombreCompleto')?.value.trim();
      const titulo = document.getElementById('tituloProfesional')?.value.trim();
      const email = document.getElementById('email')?.value.trim();

      if (!nombre || !titulo || !email) {
        alert(
          'Por favor completa los campos obligatorios:\n\n- Nombre Completo\n- Titulo Profesional\n- Correo Electronico'
        );
        return;
      }

      descargarCVEnWord();
    });
  }
}

async function descargarCVEnWord() {
  const botonDescargar = document.getElementById('boton-descargar');
  const textoOriginal = botonDescargar.innerHTML;
  botonDescargar.innerHTML = 'Descargando...';
  botonDescargar.disabled = true;

  try {
    const iframe = document.getElementById('plantilla-iframe');
    const htmlContent = iframe.contentDocument.documentElement.outerHTML;

    const nombre = document.getElementById('nombreCompleto').value;

    const blob = new Blob([htmlContent], { type: 'application/msword' });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_${nombre.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      alert('Curriculum descargado exitosamente');
    }, 500);
  } catch (error) {
    console.error('Error al descargar:', error);
    alert(
      'Hubo un error al descargar. Intenta con Ctrl+P para guardar como PDF.'
    );
  } finally {
    botonDescargar.innerHTML = textoOriginal;
    botonDescargar.disabled = false;
  }
}

window.eliminarItem = eliminarItem;
window.descargarCV = descargarCVEnWord;
window.cerrarModalFinalizado = cerrarModalFinalizado;

console.log('Formulario.js cargado correctamente');
