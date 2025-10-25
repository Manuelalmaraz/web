function mejorarTextoConIA(textoOriginal, campoId) {
  return new Promise((resolve) => {
    const demora = 1000 + Math.random() * 1000;

    setTimeout(() => {
      let textoMejorado = '';

      if (campoId === 'resumen') {
        textoMejorado = mejorarResumen(textoOriginal);
      } else if (campoId.includes('experiencia-descripcion')) {
        textoMejorado = mejorarDescripcionExperiencia(textoOriginal);
      } else {
        textoMejorado = mejorarTextoGenerico(textoOriginal);
      }

      resolve(textoMejorado);
    }, demora);
  });
}

function mejorarResumen(texto) {
  const mejoras = [
    {
      patron: /soy\s+(\w+)/gi,
      reemplazo: 'Profesional en $1 con',
    },
    {
      patron: /tengo\s+(\d+)\s+años/gi,
      reemplazo: 'cuento con $1 años',
    },
    {
      patron: /trabajo\s+en/gi,
      reemplazo: 'me especializo en',
    },
    {
      patron: /hago/gi,
      reemplazo: 'desarrollo',
    },
  ];

  let mejorado = texto;

  mejoras.forEach((mejora) => {
    mejorado = mejorado.replace(mejora.patron, mejora.reemplazo);
  });

  if (mejorado.length < 100) {
    mejorado +=
      ' Orientado a resultados y con fuerte capacidad de trabajo en equipo.';
  }

  mejorado = mejorado.charAt(0).toUpperCase() + mejorado.slice(1);

  return mejorado;
}

function mejorarDescripcionExperiencia(texto) {
  let lineas = texto.split('\n').filter((l) => l.trim());

  let mejorado = lineas
    .map((linea) => {
      linea = linea.trim();

      if (
        !linea.startsWith('•') &&
        !linea.startsWith('-') &&
        !linea.startsWith('*')
      ) {
        linea = '• ' + linea;
      }

      linea = linea.replace(/hice/gi, 'Desarrollé');
      linea = linea.replace(/hago/gi, 'Desarrollo');
      linea = linea.replace(/trabajé/gi, 'Colaboré');
      linea = linea.replace(/uso/gi, 'Utilizo');
      linea = linea.replace(/ayudé/gi, 'Contribuí');

      linea = linea.replace(/^([•\-\*]\s*)([a-z])/, (match, bullet, letter) => {
        return bullet + letter.toUpperCase();
      });

      return linea;
    })
    .join('\n');

  return mejorado;
}

function mejorarTextoGenerico(texto) {
  let mejorado = texto;

  mejorado = mejorado.replace(/muy bien/gi, 'excelente');
  mejorado = mejorado.replace(/muy bueno/gi, 'destacado');
  mejorado = mejorado.replace(/bastante/gi, 'considerable');

  return mejorado;
}

function sugerirHabilidades(tituloProfesional) {
  const titulo = tituloProfesional.toLowerCase();

  const sugerencias = {
    desarrollador: [
      '• JavaScript / TypeScript',
      '• React / Vue / Angular',
      '• Node.js / Express',
      '• Python / Django',
      '• Git / GitHub',
      '• SQL / NoSQL',
      '• API REST / GraphQL',
      '• Docker / Kubernetes',
    ],
    diseñador: [
      '• Adobe Photoshop',
      '• Adobe Illustrator',
      '• Figma / Sketch',
      '• UI/UX Design',
      '• Prototipado',
      '• Design Systems',
      '• Adobe XD',
      '• Responsive Design',
    ],
    marketing: [
      '• Google Analytics',
      '• SEO / SEM',
      '• Social Media Marketing',
      '• Email Marketing',
      '• Content Strategy',
      '• Google Ads',
      '• Facebook Ads',
      '• Copywriting',
    ],
    ingeniero: [
      '• Gestión de Proyectos',
      '• AutoCAD',
      '• Análisis de Datos',
      '• Metodologías Ágiles',
      '• Resolución de Problemas',
      '• Microsoft Office',
      '• Trabajo en Equipo',
      '• Liderazgo',
    ],
    default: [
      '• Trabajo en Equipo',
      '• Comunicación Efectiva',
      '• Resolución de Problemas',
      '• Gestión del Tiempo',
      '• Adaptabilidad',
      '• Pensamiento Crítico',
      '• Liderazgo',
      '• Microsoft Office',
    ],
  };

  for (let clave in sugerencias) {
    if (titulo.includes(clave)) {
      return sugerencias[clave].join('\n');
    }
  }

  return sugerencias['default'].join('\n');
}

window.mejorarTextoConIA = mejorarTextoConIA;
window.sugerirHabilidades = sugerirHabilidades;

console.log('IA Mock cargado correctamente');
