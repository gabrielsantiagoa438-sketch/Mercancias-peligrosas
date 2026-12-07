/** Contenido integral — transcrito del documento fuente del curso */

function ul(items) {
  return `<ul>${items.map((i) => `<li><p>${i}</p></li>`).join("")}</ul>`;
}

function ol(items) {
  return `<ol>${items.map((i) => `<li><p>${i}</p></li>`).join("")}</ol>`;
}

export const COURSE_INFO = {
  name: "Normas de Tránsito y Seguridad Vial",
  hours: 8,
  type: "Curso de Capacitación",
  area: "Seguridad Vial",
  modality: "Presencial, Virtual o Mixta",
  certification: "Certificado de Asistencia",
  audience:
    "Conductores, motociclistas, peatones, ciclistas, empresas, estudiantes, funcionarios públicos y comunidad en general",
  requirement: "Ninguno",
};

export const INDEX_EXTRA = {
  methodology: {
    title: "Metodología",
    body: `<p>El curso se desarrollará mediante:</p>
${ul([
  "Exposición magistral.",
  "Talleres prácticos.",
  "Análisis de casos.",
  "Videos educativos.",
  "Actividades participativas.",
  "Evaluación diagnóstica y final.",
])}`,
  },
  resources: {
    title: "Recursos de formación",
    body: `<h3>Talento humano</h3>
${ul(["Instructor en Seguridad Vial.", "Profesional en Tránsito y Transporte."])}
<h3>Recursos físicos</h3>
${ul(["Aula de capacitación.", "Computador.", "Video beam.", "Sistema de sonido."])}
<h3>Material didáctico</h3>
${ul(["Presentaciones.", "Manual del participante.", "Señales de tránsito.", "Guías de trabajo."])}`,
  },
  evaluation: {
    title: "Criterios de evaluación",
    body: `<div class="table-wrap"><table>
<thead><tr><th>Criterio</th><th>Porcentaje</th></tr></thead>
<tbody>
<tr><td>Participación</td><td>20%</td></tr>
<tr><td>Talleres</td><td>30%</td></tr>
<tr><td>Evaluación teórica</td><td>40%</td></tr>
<tr><td>Actitud y compromiso</td><td>10%</td></tr>
</tbody>
</table></div>`,
  },
};

export const MODULES = [
  {
    id: 1,
    short: "Seguridad vial",
    slug: "seguridad-vial",
    imageFile: "modulo-1-seguridad-vial.jpg",
    title: "MÓDULO 1. INTRODUCCIÓN A LA SEGURIDAD VIAL",
    duration: "1 Hora",
    description: "Concepto de seguridad vial, Sistema Seguro, siniestralidad, factores de riesgo y responsabilidad compartida.",
    lead: "La seguridad vial constituye una responsabilidad compartida entre todos los actores viales. Este módulo aborda el enfoque Sistema Seguro, la problemática de la siniestralidad y los factores de riesgo.",
  },
  {
    id: 2,
    short: "Normatividad",
    slug: "normatividad",
    imageFile: "modulo-2-normatividad.jpg",
    title: "MÓDULO 2. NORMATIVIDAD DE TRÁNSITO",
    duration: "2 Horas",
    description: "Ley 769, Ley Julián Esteban, Decreto 1079, resoluciones PESV y única compilatoria, autoridades, infracciones y documentación.",
    lead: "Marco jurídico colombiano del tránsito: Código Nacional de Tránsito Terrestre, reformas recientes, PESV y competencias de las autoridades.",
  },
  {
    id: 3,
    short: "Señalización vial",
    slug: "senalizacion",
    imageFile: "modulo-3-senalizacion.jpg",
    title: "MÓDULO 3. SEÑALIZACIÓN VIAL",
    duration: "2 Horas",
    description: "Señales reglamentarias, preventivas, informativas, marcas viales, dispositivos de regulación e interpretación.",
    lead: "La señalización vial constituye uno de los componentes más importantes del sistema de movilidad y seguridad vial.",
  },
  {
    id: 4,
    short: "Actores viales",
    slug: "actores-viales",
    imageFile: "modulo-4-actores-viales.jpg",
    title: "MÓDULO 4. ACTORES VIALES Y COMPORTAMIENTOS SEGUROS",
    duration: "2 Horas",
    description: "Derechos, deberes y conductas seguras de peatones, ciclistas, motociclistas, conductores, pasajeros y usuarios con movilidad reducida.",
    lead: "La movilidad es una actividad social en la que interactúan permanentemente diferentes actores viales, cada uno con características, necesidades y niveles de vulnerabilidad distintos.",
  },
  {
    id: 5,
    short: "Prevención del riesgo",
    slug: "prevencion",
    imageFile: "modulo-5-prevencion.jpg",
    title: "MÓDULO 5. PREVENCIÓN DEL RIESGO VIAL",
    duration: "1 Hora",
    description: "Exceso de velocidad, distracciones, alcohol, elementos de protección y recomendaciones para movilidad segura.",
    lead: "La prevención del riesgo vial constituye uno de los pilares fundamentales de la seguridad vial y del enfoque de Sistema Seguro.",
  },
];

export const CARDS_BY_MODULE = {
  1: [
    {
      title: "Información general del curso",
      body: `<div class="table-wrap"><table>
<thead><tr><th>Ítem</th><th>Descripción</th></tr></thead>
<tbody>
<tr><td>Nombre del Curso</td><td>Normas de Tránsito y Seguridad Vial</td></tr>
<tr><td>Tipo de Formación</td><td>Curso de Capacitación</td></tr>
<tr><td>Área de Formación</td><td>Seguridad Vial</td></tr>
<tr><td>Intensidad Horaria</td><td>8 Horas</td></tr>
<tr><td>Modalidad</td><td>Presencial, Virtual o Mixta</td></tr>
<tr><td>Certificación</td><td>Certificado de Asistencia</td></tr>
<tr><td>Dirigido a</td><td>Conductores, motociclistas, peatones, ciclistas, empresas, estudiantes, funcionarios públicos y comunidad en general</td></tr>
<tr><td>Requisito de Ingreso</td><td>Ninguno</td></tr>
</tbody>
</table></div>`,
    },
    {
      title: "Justificación",
      body: `<p>La seguridad vial constituye una responsabilidad compartida entre todos los actores viales. El desconocimiento de las normas de tránsito, la inadecuada percepción del riesgo y los comportamientos inseguros en la vía continúan siendo factores determinantes en la ocurrencia de siniestros viales.</p>
<p>Este curso busca fortalecer las competencias ciudadanas y técnicas de los participantes mediante el conocimiento de la normatividad vigente, la identificación de riesgos y la promoción de conductas seguras que contribuyan a la protección de la vida y la reducción de la siniestralidad vial.</p>`,
    },
    {
      title: "Objetivo general",
      body: `<p>Fortalecer los conocimientos, habilidades y actitudes de los participantes en materia de tránsito y seguridad vial, promoviendo el cumplimiento de las normas y el desarrollo de comportamientos seguros que contribuyan a la protección de la vida en las vías.</p>`,
    },
    {
      title: "Objetivos específicos",
      body: ul([
        "Identificar la normatividad básica relacionada con el tránsito y la seguridad vial.",
        "Reconocer los deberes y derechos de los diferentes actores viales.",
        "Interpretar correctamente la señalización vial.",
        "Identificar factores de riesgo asociados a la movilidad.",
        "Promover comportamientos seguros y responsables en la vía.",
        "Sensibilizar sobre la importancia de la cultura vial y el respeto por la vida.",
      ]),
    },
    {
      title: "Competencia general",
      skipImage: true,
      body: `<p>Aplicar las normas de tránsito y los principios de seguridad vial en el desarrollo de actividades de movilidad, contribuyendo a la prevención de siniestros y a la protección de todos los actores viales.</p>`,
    },
    {
      title: "Resultados de aprendizaje",
      body: `<p>Al finalizar el curso el participante estará en capacidad de:</p>
${ol([
  "Identificar las normas básicas de tránsito vigentes.",
  "Reconocer las señales de tránsito y su aplicación.",
  "Diferenciar los derechos y obligaciones de cada actor vial.",
  "Identificar factores de riesgo presentes en la vía.",
  "Aplicar principios de movilidad segura.",
  "Promover conductas responsables en los entornos viales.",
])}`,
    },
    {
      title: "Concepto de Seguridad Vial",
      imageSlot: 3,
      body: `<p>La seguridad vial es el conjunto de acciones, políticas, estrategias, normas, infraestructuras, vehículos y comportamientos orientados a prevenir, reducir y mitigar los riesgos asociados a la movilidad, con el propósito de proteger la vida, la integridad física y la salud de todos los usuarios de las vías.</p>
<h3>Sustento Normativo</h3>
<p>La Ley 1702 de 2013, por la cual se crea la Agencia Nacional de Seguridad Vial (ANSV), establece que la seguridad vial constituye una política pública orientada a disminuir la mortalidad y morbilidad derivada de los siniestros de tránsito.</p>
<p>Por su parte, el Plan Nacional de Seguridad Vial 2022-2031, adoptado mediante el Decreto 1430 de 2022, define la seguridad vial como:</p>
<p><em>"El conjunto de acciones, mecanismos, estrategias y medidas orientadas a prevenir y reducir el riesgo de muerte y lesiones ocasionadas por los siniestros viales."</em></p>
<h3>Referencias Normativas</h3>
${ul([
  "Ley 769 de 2002.",
  "Ley 1702 de 2013.",
  "Ley 2251 de 2022.",
  "Decreto 1430 de 2022.",
  "Plan Nacional de Seguridad Vial 2022-2031.",
  "Agencia Nacional de Seguridad Vial (ANSV).",
])}`,
    },
    {
      title: "Sistema Seguro",
      body: `<p>El Sistema Seguro es el enfoque adoptado por Colombia para la gestión de la seguridad vial, el cual reconoce que los seres humanos cometen errores y que el sistema de movilidad debe diseñarse para evitar que esos errores ocasionen muertes o lesiones graves.</p>
<p>Este enfoque parte de la premisa de que ninguna muerte en las vías es aceptable y que la responsabilidad de la seguridad vial es compartida entre quienes diseñan, operan, regulan y utilizan el sistema de transporte.</p>
<h3>Según la ANSV</h3>
<p>El Sistema Seguro se fundamenta en cinco componentes:</p>
${ol([
  "Personas seguras.",
  "Vehículos seguros.",
  "Infraestructura vial segura.",
  "Velocidades seguras.",
  "Atención integral a víctimas.",
])}
<p>El PNSV 2022-2031 amplía este enfoque incorporando la gobernanza y la gestión del conocimiento como elementos transversales.</p>
<h3>Sustento Normativo</h3>
${ul([
  "Decreto 1430 de 2022.",
  "Plan Nacional de Seguridad Vial 2022-2031.",
  "Ley 2251 de 2022.",
  "Resolución 20223040045295 de 2022 (PESV).",
  "Agencia Nacional de Seguridad Vial.",
])}
<h3>Definición Técnica</h3>
<p>El Sistema Seguro es un modelo de gestión de la seguridad vial que busca eliminar las muertes y lesiones graves mediante el diseño de un sistema de movilidad tolerante al error humano.</p>`,
    },
    {
      title: "Problemática de la Siniestralidad Vial",
      body: `<p>La siniestralidad vial corresponde al conjunto de eventos de tránsito que generan consecuencias negativas sobre las personas, los bienes y el entorno, ocasionando víctimas fatales, lesionados, daños materiales y elevados costos sociales y económicos.</p>
<p>La Organización Mundial de la Salud y la ANSV consideran la siniestralidad vial como un problema de salud pública debido a su impacto en la mortalidad, discapacidad y calidad de vida de la población.</p>
<h3>En Colombia</h3>
<p>La siniestralidad vial constituye una de las principales causas de muerte por causas externas, especialmente entre:</p>
${ul(["Motociclistas.", "Peatones.", "Ciclistas.", "Jóvenes entre 15 y 35 años."])}
<h3>Principales causas identificadas por la ANSV</h3>
${ul([
  "Exceso de velocidad.",
  "Conducción bajo efectos del alcohol o sustancias psicoactivas.",
  "Distracción al conducir.",
  "Incumplimiento de normas de tránsito.",
  "Infraestructura deficiente.",
  "Vehículos inseguros.",
  "Falta de protección de usuarios vulnerables.",
])}
<h3>Sustento Normativo</h3>
${ul([
  "Decreto 1430 de 2022.",
  "Ley 2251 de 2022.",
  "Informes del Observatorio Nacional de Seguridad Vial.",
  "Agencia Nacional de Seguridad Vial.",
])}
<h3>Definición Técnica</h3>
<p>La siniestralidad vial es la manifestación de fallas e interacciones inseguras entre las personas, los vehículos, la infraestructura y el entorno, que generan eventos de tránsito con consecuencias fatales o lesivas.</p>`,
    },
    {
      title: "Factores de Riesgo",
      body: `<p>Los factores de riesgo vial son las condiciones o circunstancias que aumentan la probabilidad de ocurrencia de un siniestro vial o la severidad de sus consecuencias.</p>
<h3>Clasificación según el Sistema Seguro</h3>
<h3>Factor Humano</h3>
${ul([
  "Exceso de velocidad.",
  "Distracción.",
  "Fatiga.",
  "Alcohol y drogas.",
  "Conductas agresivas.",
  "Uso inadecuado de elementos de protección.",
])}
<h3>Factor Vehicular</h3>
${ul([
  "Deficiencias mecánicas.",
  "Frenos defectuosos.",
  "Llantas en mal estado.",
  "Ausencia de dispositivos de seguridad.",
])}
<h3>Factor Infraestructura</h3>
${ul([
  "Deficiente señalización.",
  "Falta de iluminación.",
  "Diseño inseguro de vías.",
  "Ausencia de pasos peatonales seguros.",
])}
<h3>Factor Ambiental</h3>
${ul(["Lluvia.", "Niebla.", "Baja visibilidad.", "Condiciones climáticas adversas."])}
<h3>Sustento Normativo</h3>
${ul([
  "Plan Nacional de Seguridad Vial 2022-2031.",
  "Resolución 20223040045295 de 2022.",
  "Ley 769 de 2002.",
  "Ley 1503 de 2011.",
  "Agencia Nacional de Seguridad Vial.",
])}
<h3>Definición Técnica</h3>
<p>Son todas aquellas circunstancias humanas, técnicas, ambientales o institucionales que incrementan la probabilidad de ocurrencia de un siniestro vial o aumentan la gravedad de sus consecuencias.</p>`,
    },
    {
      title: "Responsabilidad Compartida",
      body: `<p>La responsabilidad compartida es uno de los principios fundamentales del enfoque Sistema Seguro y establece que la seguridad vial no depende únicamente de los usuarios de las vías, sino también de las entidades públicas, diseñadores de infraestructura, fabricantes de vehículos, operadores de transporte, empresas y organismos de control.</p>
<h3>Según el Sistema Seguro</h3>
<p>La responsabilidad es compartida entre:</p>
<h3>Usuarios de las vías</h3>
${ul(["Cumplir normas de tránsito.", "Adoptar comportamientos seguros."])}
<h3>Entidades gubernamentales</h3>
${ul(["Diseñar políticas públicas.", "Implementar infraestructura segura.", "Realizar control y vigilancia."])}
<h3>Empresas</h3>
${ul(["Gestionar el riesgo vial.", "Implementar PESV."])}
<h3>Fabricantes y operadores</h3>
${ul(["Garantizar vehículos seguros."])}
<h3>Organismos de emergencia</h3>
${ul(["Brindar atención oportuna a víctimas."])}
<h3>Sustento Normativo</h3>
${ul([
  "Decreto 1430 de 2022.",
  "Ley 1702 de 2013.",
  "Ley 1503 de 2011.",
  "Ley 2251 de 2022.",
  "Resolución 20223040045295 de 2022.",
])}
<h3>Definición Técnica</h3>
<p>La responsabilidad compartida es el principio mediante el cual todos los actores que intervienen en el sistema de movilidad asumen obligaciones y compromisos para prevenir siniestros viales y reducir sus consecuencias, reconociendo que la protección de la vida es una responsabilidad colectiva.</p>`,
    },
    {
      title: "Referencias bibliográficas",
      body: ul([
        "Congreso de la República. Ley 769 de 2002.",
        "Congreso de la República. Ley 1503 de 2011.",
        "Congreso de la República. Ley 1702 de 2013.",
        "Congreso de la República. Ley 2251 de 2022.",
        "Presidencia de la República. Decreto 1430 de 2022.",
        "Ministerio de Transporte. Resolución 20223040045295 de 2022.",
        "Agencia Nacional de Seguridad Vial (ANSV). Plan Nacional de Seguridad Vial 2022-2031.",
        "Observatorio Nacional de Seguridad Vial (ONSV).",
      ]),
    },
    {
      title: "Resultado de aprendizaje",
      body: `<p>Reconocer la importancia de la seguridad vial como estrategia para la protección de la vida.</p>`,
    },
  ],

  2: [
    {
      title: "Resultado de aprendizaje del módulo",
      body: `<p>Al finalizar este módulo, el participante estará en capacidad de identificar, interpretar y aplicar la normatividad básica que regula el tránsito y la seguridad vial en Colombia, reconociendo las competencias de las autoridades de tránsito, las obligaciones de los actores viales, las infracciones, sanciones y los requisitos documentales necesarios para una movilidad segura y legal.</p>`,
    },
    {
      title: "Introducción",
      body: `<p>La movilidad constituye una actividad esencial para el desarrollo social, económico y humano de cualquier territorio. Sin embargo, el uso de las vías implica riesgos que deben ser gestionados mediante un marco normativo que regule el comportamiento de los actores viales, establezca responsabilidades y garantice condiciones seguras para la circulación.</p>
<p>En Colombia, este marco jurídico se encuentra fundamentado principalmente en la Ley 769 de 2002 —Código Nacional de Tránsito Terrestre—, la Ley 2251 de 2022, conocida como Ley Julián Esteban, el Decreto 1079 de 2015 —Decreto Único Reglamentario del Sector Transporte—, la Resolución 20223040040595 de 2022 que regula los Planes Estratégicos de Seguridad Vial (PESV), y la Resolución 20223040045295 de 2022, mediante la cual el Ministerio de Transporte expidió la Resolución Única Compilatoria en materia de tránsito.</p>
<p>Estas normas establecen las reglas de comportamiento que deben observar peatones, ciclistas, motociclistas, conductores, pasajeros y autoridades de tránsito; determinan competencias institucionales; regulan los procedimientos administrativos; establecen las infracciones y sanciones; y promueven acciones orientadas a la protección de la vida y la reducción de la siniestralidad vial.</p>
<p>El conocimiento y aplicación de estas disposiciones fortalece la cultura ciudadana, fomenta el respeto por las normas y contribuye al desarrollo de una movilidad segura, sostenible y responsable.</p>`,
    },
    {
      title: "Ley 769 de 2002 — Código Nacional de Tránsito Terrestre",
      body: `<p>La Ley 769 de 2002 constituye la principal norma que regula la circulación de personas, animales y vehículos por las vías públicas y privadas abiertas al público en Colombia.</p>
<h3>¿Qué definió?</h3>
${ul([
  "Los principios rectores del tránsito terrestre.",
  "Los derechos y deberes de los actores viales.",
  "La clasificación de las vías.",
  "Las normas generales de circulación.",
  "Las señales de tránsito.",
  "Los requisitos para conducir.",
  "Las infracciones y sanciones.",
  "Los procedimientos contravencionales.",
  "Las competencias de las autoridades de tránsito.",
])}
<h3>Importancia</h3>
<p>Es la norma base sobre la cual se estructura todo el sistema de tránsito colombiano y busca garantizar la seguridad, comodidad y protección de los usuarios de las vías.</p>`,
    },
    {
      title: "Ley 2251 de 2022 — Ley Julián Esteban",
      body: `<p>Esta ley modificó parcialmente la Ley 769 de 2002 con el propósito de fortalecer la protección de los actores viales vulnerables, especialmente los niños, niñas y adolescentes.</p>
<h3>¿Qué definió?</h3>
${ul([
  "El fortalecimiento de la educación vial.",
  "La promoción de la cultura ciudadana.",
  "Medidas para la protección de menores de edad.",
  "La adopción de principios del Sistema Seguro.",
  "Estrategias para la reducción de víctimas por siniestros viales.",
])}
<h3>Importancia</h3>
<p>Incorpora una visión centrada en la protección de la vida y la prevención de los siniestros viales desde edades tempranas.</p>`,
    },
    {
      title: "Decreto 1079 de 2015 — Decreto Único Reglamentario del Sector Transporte",
      body: `<p>Compila la reglamentación expedida por el Gobierno Nacional relacionada con el transporte y el tránsito.</p>
<h3>¿Qué definió?</h3>
${ul([
  "La organización del sector transporte.",
  "La habilitación de empresas transportadoras.",
  "Las condiciones para la prestación del servicio público de transporte.",
  "Los organismos de apoyo al tránsito.",
  "Los requisitos para licencias y registros.",
  "Las reglas operativas del transporte terrestre.",
])}
<h3>Importancia</h3>
<p>Facilita la consulta y aplicación de las normas reglamentarias del sector transporte en un solo instrumento jurídico.</p>`,
    },
    {
      title: "Resolución 20223040040595 de 2022 — Plan Estratégico de Seguridad Vial (PESV)",
      body: `<p>Adoptó la metodología para el diseño, implementación y seguimiento de los Planes Estratégicos de Seguridad Vial.</p>
<h3>¿Qué definió?</h3>
${ul([
  "La integración del PESV con el SG-SST.",
  "La gestión del riesgo vial empresarial.",
  "La aplicación del ciclo PHVA.",
  "Programas de gestión de riesgos críticos.",
  "Responsabilidades de empleadores y trabajadores frente al riesgo vial.",
])}
<h3>Importancia</h3>
<p>Fortalece la prevención de siniestros viales en las organizaciones públicas y privadas.</p>`,
    },
    {
      title: "Resolución 20223040045295 de 2022 — Resolución Única Compilatoria en Materia de Tránsito",
      body: `<p>Constituye el principal instrumento reglamentario expedido por el Ministerio de Transporte en materia de tránsito.</p>
<h3>¿Qué definió?</h3>
<h3>Compilación Normativa</h3>
<p>Reunió en un único documento las disposiciones relacionadas con:</p>
${ul([
  "Tránsito.",
  "Licencias de conducción.",
  "Centros de Enseñanza Automovilística (CEA).",
  "Centros de Reconocimiento de Conductores (CRC).",
  "Registro Único Nacional de Tránsito (RUNT).",
  "Organismos de apoyo al tránsito.",
  "Señalización vial.",
  "Formación de agentes de tránsito.",
  "Vehículos y procedimientos administrativos.",
])}
<h3>Seguridad Jurídica</h3>
<p>Organizó y sistematizó normas que anteriormente se encontraban dispersas en diferentes resoluciones.</p>
<h3>Incorporación del PESV</h3>
<p>Integró la metodología establecida en la Resolución 20223040040595 de 2022.</p>
<h3>Unificación de Criterios</h3>
<p>Estableció un marco único de consulta para autoridades, organismos de tránsito, empresas y ciudadanos.</p>
<h3>Objeto de la Resolución</h3>
<p>Expedir la Resolución Única Compilatoria en materia de tránsito del Ministerio de Transporte.</p>`,
    },
    {
      title: "Autoridades de Tránsito",
      body: `<p>Son las entidades encargadas de regular, controlar y vigilar el cumplimiento de las normas de tránsito.</p>
<h3>Autoridades Competentes</h3>
${ul([
  "Ministerio de Transporte.",
  "Agencia Nacional de Seguridad Vial (ANSV).",
  "Gobernadores y Alcaldes.",
  "Organismos de Tránsito.",
  "Policía Nacional – Dirección de Tránsito y Transporte.",
  "Inspectores de Tránsito.",
  "Agentes de Tránsito y Transporte.",
])}`,
    },
    {
      title: "Infracciones y Sanciones",
      body: `<p>Las infracciones corresponden al incumplimiento de las normas establecidas en el Código Nacional de Tránsito.</p>
<h3>Principales Infracciones</h3>
${ul([
  "Exceso de velocidad.",
  "Conducir bajo efectos del alcohol.",
  "No portar documentos obligatorios.",
  "No respetar señales de tránsito.",
  "Estacionar en sitios prohibidos.",
  "Utilizar dispositivos móviles mientras se conduce.",
])}
<h3>Sanciones</h3>
${ul([
  "Amonestación.",
  "Multas.",
  "Inmovilización del vehículo.",
  "Suspensión de licencia.",
  "Cancelación de licencia.",
  "Cursos pedagógicos obligatorios.",
])}`,
    },
    {
      title: "Documentación Obligatoria",
      body: `<h3>Del Conductor</h3>
${ul(["Licencia de conducción vigente.", "Documento de identidad."])}
<h3>Del Vehículo</h3>
${ul([
  "Licencia de tránsito.",
  "SOAT vigente.",
  "Certificado de revisión técnico-mecánica y emisiones contaminantes (cuando aplique).",
])}
<h3>Para Vehículos de Servicio Público</h3>
${ul([
  "Tarjeta de operación.",
  "Documentos exigidos por la modalidad de transporte correspondiente.",
])}`,
    },
    {
      title: "Conclusión",
      body: `<p>El estudio de la Ley 769 de 2002, la Ley 2251 de 2022, el Decreto 1079 de 2015, la Resolución 20223040040595 de 2022 y la Resolución 20223040045295 de 2022 permite comprender que la seguridad vial no depende únicamente de la infraestructura o de los vehículos, sino principalmente del cumplimiento de las normas y de la actuación responsable de cada actor vial.</p>
<p>Estas disposiciones constituyen el principal marco jurídico que orienta la movilidad en Colombia, estableciendo derechos, deberes, mecanismos de control, procedimientos administrativos y estrategias de gestión del riesgo vial dirigidas a preservar la vida y reducir la siniestralidad.</p>
<p>Por tanto, el respeto por la legislación de tránsito debe entenderse no solo como una obligación legal, sino como un compromiso ético, social y ciudadano con la protección de la vida, la convivencia y la construcción de una movilidad segura para todos.</p>`,
    },
  ],

  3: [
    {
      title: "Introducción",
      body: `<p>La señalización vial constituye uno de los componentes más importantes del sistema de movilidad y seguridad vial, ya que permite regular, advertir, informar y orientar a los usuarios de las vías sobre las condiciones de circulación, los riesgos existentes y las acciones que deben adoptar para desplazarse de manera segura.</p>
<p>En Colombia, la señalización vial se encuentra reglamentada por el Código Nacional de Tránsito Terrestre (Ley 769 de 2002) y desarrollada técnicamente a través del Manual de Señalización Vial vigente, expedido por el Ministerio de Transporte, documento que establece los criterios para el diseño, instalación, mantenimiento y aplicación de los dispositivos de regulación del tránsito.</p>
<p>Las señales de tránsito, las marcas viales y los dispositivos de control constituyen un lenguaje universal que facilita la comunicación entre la infraestructura vial y los usuarios, permitiendo organizar la circulación, prevenir conflictos, reducir riesgos y proteger la vida de peatones, ciclistas, motociclistas, conductores y pasajeros.</p>
<p>El conocimiento y la correcta interpretación de la señalización vial representan una competencia fundamental para todos los actores viales, ya que contribuyen al fortalecimiento de la cultura vial, al cumplimiento de las normas de tránsito y a la construcción de entornos de movilidad más seguros y eficientes.</p>`,
    },
    {
      title: "Descripción del Módulo",
      skipImage: true,
      body: `<p>El presente módulo tiene como propósito proporcionar a los participantes los conocimientos necesarios para identificar, interpretar y aplicar correctamente los diferentes dispositivos de señalización vial establecidos en la normatividad colombiana.</p>
<p>Durante el desarrollo de la capacitación se estudiarán las señales reglamentarias, preventivas e informativas, las marcas viales, los dispositivos para la regulación del tránsito y los criterios para la adecuada interpretación de la señalización. Asimismo, se analizará la función que cumple cada elemento dentro del Sistema Seguro y su importancia en la prevención de siniestros viales.</p>
<p>A través de ejemplos prácticos y situaciones reales de movilidad, los participantes fortalecerán sus capacidades para reconocer las condiciones de la vía, tomar decisiones seguras y cumplir adecuadamente las disposiciones establecidas por las autoridades de tránsito.</p>`,
    },
    {
      title: "Señales Reglamentarias",
      imageSlot: 1,
      body: `<p>Las señales reglamentarias tienen como finalidad informar a los usuarios de las vías sobre prohibiciones, obligaciones, restricciones y limitaciones que deben cumplirse durante la circulación.</p>
<p>Estas señales poseen carácter obligatorio y su incumplimiento puede generar sanciones conforme a la legislación vigente. Su principal función es regular el comportamiento de los actores viales, garantizando el orden y la seguridad en las vías.</p>
<h3>Temas</h3>
${ul([
  "Función y características.",
  "Señales de prohibición.",
  "Señales de obligación.",
  "Señales de restricción.",
  "Aplicación en entornos urbanos y rurales.",
])}`,
    },
    {
      title: "Señales Preventivas",
      imageSlot: 3,
      body: `<p>Las señales preventivas tienen como propósito advertir a los usuarios sobre la existencia de riesgos, peligros o condiciones especiales presentes en la vía que requieren mayor atención y precaución.</p>
<p>Su correcta interpretación permite anticipar situaciones potencialmente peligrosas y adoptar conductas seguras para reducir la probabilidad de siniestros viales.</p>
<h3>Temas</h3>
${ul([
  "Identificación de riesgos en la vía.",
  "Advertencias sobre condiciones especiales.",
  "Curvas, pendientes e intersecciones.",
  "Zonas escolares y pasos peatonales.",
  "Importancia para la prevención de siniestros.",
])}`,
    },
    {
      title: "Señales Informativas",
      imageSlot: 2,
      body: `<p>Las señales informativas orientan y guían a los usuarios durante sus desplazamientos, proporcionando información relacionada con destinos, rutas, servicios y sitios de interés.</p>
<p>Estas señales facilitan la movilidad, mejoran la orientación y contribuyen a una circulación más eficiente.</p>
<h3>Temas</h3>
${ul([
  "Orientación y guía para los usuarios.",
  "Identificación de destinos y rutas.",
  "Información sobre servicios.",
  "Señales turísticas.",
  "Información general para los usuarios de las vías.",
])}`,
    },
    {
      title: "Marcas Viales",
      imageSlot: 4,
      body: `<p>Las marcas viales corresponden a la señalización horizontal aplicada sobre la superficie de la vía y tienen como objetivo complementar la señalización vertical, ordenar la circulación y orientar el comportamiento de los usuarios.</p>
<p>Estas demarcaciones permiten delimitar carriles, regular maniobras y mejorar la percepción de la infraestructura vial.</p>
<h3>Temas</h3>
${ul([
  "Líneas longitudinales.",
  "Líneas transversales.",
  "Pasos peatonales.",
  "Zonas de adelantamiento.",
  "Símbolos y leyendas sobre la calzada.",
])}`,
    },
    {
      title: "Dispositivos para la Regulación del Tránsito",
      imageSlot: 5,
      body: `<p>Los dispositivos para la regulación del tránsito son elementos físicos o tecnológicos destinados a controlar, canalizar y organizar la circulación vehicular y peatonal.</p>
<p>Su utilización permite mejorar la seguridad vial, gestionar adecuadamente los flujos de tránsito y garantizar la movilidad en condiciones normales o especiales.</p>
<h3>Temas</h3>
${ul([
  "Semáforos.",
  "Delineadores.",
  "Barreras y canalizadores.",
  "Dispositivos temporales para obras.",
  "Señalización de emergencia.",
])}`,
    },
    {
      title: "Interpretación de Señales",
      body: `<p>La interpretación adecuada de la señalización vial permite a los usuarios comprender las instrucciones, advertencias y orientaciones presentes en la vía, favoreciendo la toma de decisiones seguras.</p>
<p>Este componente integra los conocimientos adquiridos sobre todos los dispositivos de tránsito y fortalece las competencias necesarias para una movilidad responsable.</p>
<h3>Temas</h3>
${ul([
  "Jerarquía de la señalización.",
  "Lectura e interpretación de dispositivos.",
  "Toma de decisiones seguras.",
  "Casos prácticos de aplicación.",
])}`,
    },
    {
      title: "Resultado de aprendizaje",
      body: `<p>Al finalizar este módulo, el participante estará en capacidad de identificar, interpretar y aplicar correctamente los diferentes tipos de señalización vial establecidos en la normatividad colombiana, reconociendo la función de cada dispositivo y su importancia para la prevención de siniestros viales, la regulación del tránsito y la protección de la vida.</p>`,
    },
    {
      title: "Conclusión",
      body: `<p>La señalización vial constituye una herramienta esencial para la organización, regulación y seguridad de la movilidad. Su adecuada comprensión permite a los usuarios interpretar correctamente las condiciones de circulación, anticipar riesgos, cumplir las normas de tránsito y adoptar decisiones seguras durante sus desplazamientos.</p>
<p>Por ello, el conocimiento de las señales reglamentarias, preventivas e informativas, las marcas viales y los dispositivos de regulación del tránsito no solo representa una obligación legal, sino una competencia fundamental para promover una movilidad segura, responsable y orientada a la protección de la vida.</p>`,
    },
  ],

  4: [
    {
      title: "Resultado de aprendizaje del módulo",
      body: `<p>Al finalizar este módulo, el participante estará en capacidad de reconocer los derechos, deberes y responsabilidades de los diferentes actores viales, aplicando principios de convivencia, respeto y corresponsabilidad para contribuir a una movilidad segura y a la prevención de siniestros viales.</p>`,
    },
    {
      title: "Introducción",
      body: `<p>La movilidad es una actividad social en la que interactúan permanentemente diferentes actores viales, cada uno con características, necesidades y niveles de vulnerabilidad distintos. La seguridad vial depende en gran medida de la forma como estos actores se relacionan, respetan las normas y adoptan comportamientos seguros durante sus desplazamientos.</p>
<p>El enfoque de Sistema Seguro, adoptado por Colombia mediante el Plan Nacional de Seguridad Vial 2022-2031 (Decreto 1430 de 2022), reconoce que todas las personas pueden cometer errores, por lo que resulta indispensable promover una cultura de respeto, tolerancia y responsabilidad compartida que minimice los riesgos y reduzca las consecuencias de los siniestros viales.</p>
<p>La Ley 769 de 2002, la Ley 2251 de 2022, la Ley 1811 de 2016, la Ley 1503 de 2011 y demás disposiciones relacionadas establecen los derechos y deberes de los actores viales, buscando proteger especialmente a los usuarios más vulnerables como peatones, ciclistas, personas con discapacidad, niños y adultos mayores.</p>`,
    },
    {
      title: "¿Qué es un actor vial?",
      body: `<p>De acuerdo con la legislación colombiana y el enfoque de Sistema Seguro, un actor vial es toda persona que utiliza las vías públicas o privadas abiertas al público, independientemente del medio de transporte utilizado.</p>
<p>Los principales actores viales son:</p>
${ul([
  "Peatones.",
  "Ciclistas.",
  "Motociclistas.",
  "Conductores.",
  "Pasajeros.",
  "Usuarios con movilidad reducida.",
  "Operadores del transporte.",
  "Autoridades de tránsito.",
])}`,
    },
    {
      title: "Peatones",
      body: `<h3>Definición</h3>
<p>Persona que transita a pie por las vías públicas o privadas abiertas al público.</p>
<h3>Normatividad Aplicable</h3>
${ul(["Ley 769 de 2002.", "Ley 2251 de 2022.", "Decreto 1430 de 2022.", "Manual de Señalización Vial."])}
<h3>Derechos</h3>
${ul([
  "Utilizar andenes y zonas peatonales seguras.",
  "Cruzar por pasos peatonales habilitados.",
  "Recibir prioridad en los cruces señalizados.",
  "Disfrutar de infraestructura accesible y segura.",
  "Ser protegido como actor vial vulnerable.",
])}
<h3>Deberes</h3>
${ul([
  "Respetar las señales de tránsito.",
  "Utilizar los cruces peatonales.",
  "No invadir la calzada de forma imprudente.",
  "Acatar las indicaciones de las autoridades.",
])}
<h3>Comportamientos Seguros</h3>
${ul([
  "Mirar a ambos lados antes de cruzar.",
  "Evitar distracciones con celulares.",
  "Utilizar puentes peatonales cuando existan.",
  "Hacerse visible durante la noche.",
])}`,
    },
    {
      title: "Ciclistas",
      body: `<h3>Definición</h3>
<p>Persona que se desplaza mediante una bicicleta o vehículo de tracción humana.</p>
<h3>Normatividad Aplicable</h3>
${ul(["Ley 769 de 2002.", "Ley 1811 de 2016.", "Ley 2251 de 2022.", "Decreto 1079 de 2015."])}
<h3>Derechos</h3>
${ul([
  "Circular por ciclorrutas cuando existan.",
  "Compartir la vía de manera segura.",
  "Ser respetados por los demás actores viales.",
  "Disponer de infraestructura adecuada.",
])}
<h3>Deberes</h3>
${ul([
  "Respetar señales y semáforos.",
  "Circular en el sentido autorizado.",
  "Utilizar elementos reflectivos en horario nocturno.",
  "Mantener el vehículo en condiciones seguras.",
])}
<h3>Comportamientos Seguros</h3>
${ul([
  "Uso de casco certificado.",
  "Utilización de luces y elementos reflectivos.",
  "Señalización manual de maniobras.",
  "Mantener distancia de seguridad.",
])}`,
    },
    {
      title: "Motociclistas",
      body: `<h3>Definición</h3>
<p>Persona que conduce una motocicleta, motocarro o vehículo similar.</p>
<h3>Normatividad Aplicable</h3>
${ul([
  "Ley 769 de 2002.",
  "Ley 2251 de 2022.",
  "Resoluciones del Ministerio de Transporte sobre cascos certificados.",
])}
<h3>Derechos</h3>
${ul([
  "Circular conforme a la normatividad.",
  "Utilizar la infraestructura vial en igualdad de condiciones.",
  "Recibir protección por parte del Estado.",
])}
<h3>Deberes</h3>
${ul([
  "Portar licencia de conducción.",
  "Utilizar casco certificado y debidamente asegurado.",
  "Portar documentación obligatoria.",
  "Respetar límites de velocidad.",
])}
<h3>Comportamientos Seguros</h3>
${ul([
  "Evitar zigzaguear entre vehículos.",
  "No adelantar por la derecha.",
  "Mantener distancia de seguridad.",
  "Utilizar elementos de protección personal.",
])}
<h3>Principales Factores de Riesgo</h3>
${ul([
  "Exceso de velocidad.",
  "Conducción agresiva.",
  "Uso inadecuado del casco.",
  "Distracción.",
])}`,
    },
    {
      title: "Conductores",
      body: `<h3>Definición</h3>
<p>Persona habilitada para conducir vehículos automotores.</p>
<h3>Normatividad Aplicable</h3>
${ul(["Ley 769 de 2002.", "Decreto 1079 de 2015.", "Ley 1503 de 2011.", "Ley 2251 de 2022."])}
<h3>Derechos</h3>
${ul([
  "Utilizar la infraestructura vial.",
  "Recibir señalización adecuada.",
  "Contar con procedimientos justos ante las autoridades.",
])}
<h3>Deberes</h3>
${ul([
  "Respetar las normas de tránsito.",
  "Mantener condiciones físicas y mentales aptas.",
  "Portar documentos obligatorios.",
  "Proteger a los usuarios vulnerables.",
])}
<h3>Comportamientos Seguros</h3>
${ul([
  "Conducción defensiva.",
  "Respeto por los límites de velocidad.",
  "No conducir bajo efectos del alcohol.",
  "No utilizar dispositivos móviles.",
])}`,
    },
    {
      title: "Pasajeros",
      body: `<h3>Definición</h3>
<p>Persona transportada en cualquier vehículo.</p>
<h3>Derechos</h3>
${ul([
  "Recibir un servicio seguro.",
  "Utilizar vehículos en condiciones adecuadas.",
  "Contar con elementos de seguridad.",
])}
<h3>Deberes</h3>
${ul([
  "Utilizar cinturón de seguridad cuando aplique.",
  "No distraer al conductor.",
  "Respetar las normas de comportamiento durante el viaje.",
])}
<h3>Comportamientos Seguros</h3>
${ul([
  "Descender por zonas seguras.",
  "Utilizar sistemas de retención infantil cuando corresponda.",
  "Evitar comportamientos que generen riesgo.",
])}`,
    },
    {
      title: "Usuarios con movilidad reducida",
      body: `<h3>Definición</h3>
<p>Personas que presentan limitaciones físicas, sensoriales, cognitivas o condiciones temporales que dificultan su desplazamiento.</p>
<h3>Normatividad Aplicable</h3>
${ul(["Ley 361 de 1997.", "Ley 1346 de 2009.", "Ley 1618 de 2013.", "Ley 769 de 2002."])}
<h3>Derechos</h3>
${ul([
  "Accesibilidad universal.",
  "Infraestructura adaptada.",
  "Prioridad de paso.",
  "Transporte accesible.",
])}
<h3>Deberes</h3>
${ul([
  "Utilizar los espacios destinados para su movilidad cuando sea posible.",
  "Acatar las normas de tránsito.",
])}
<h3>Responsabilidad de los Demás Actores</h3>
${ul([
  "Respetar zonas preferenciales.",
  "Facilitar el desplazamiento.",
  "Brindar prioridad en cruces y accesos.",
])}`,
    },
    {
      title: "Factores humanos en la seguridad vial",
      body: `<h3>Concepto</h3>
<p>Los factores humanos corresponden a las condiciones físicas, psicológicas, cognitivas y conductuales que influyen en la forma como las personas interactúan con el sistema vial.</p>
<p>Según la Agencia Nacional de Seguridad Vial, más del 90 % de los siniestros viales presentan participación de factores humanos.</p>
<h3>Principales Factores de Riesgo</h3>
<h3>Distracción</h3>
${ul(["Uso del celular.", "Manipulación de dispositivos.", "Conversaciones que disminuyen la atención."])}
<h3>Fatiga</h3>
${ul(["Cansancio físico.", "Sueño.", "Jornadas prolongadas de conducción."])}
<h3>Alcohol y Sustancias Psicoactivas</h3>
${ul(["Disminución de reflejos.", "Alteración de la percepción del riesgo."])}
<h3>Exceso de Velocidad</h3>
${ul(["Reducción del tiempo de reacción.", "Incremento de la gravedad de las lesiones."])}
<h3>Estrés y Agresividad</h3>
${ul(["Conductas peligrosas.", "Incumplimiento de normas."])}
<h3>Exceso de Confianza</h3>
${ul(["Subestimación de riesgos.", "Maniobras inseguras."])}`,
    },
    {
      title: "Principios de convivencia y respeto en la vía",
      body: `<p>Todo actor vial debe actuar bajo los siguientes principios:</p>
${ul([
  "Respeto por la vida.",
  "Responsabilidad compartida.",
  "Tolerancia.",
  "Solidaridad.",
  "Empatía.",
  "Cumplimiento de las normas.",
  "Protección de los usuarios vulnerables.",
])}`,
    },
    {
      title: "Conclusión",
      body: `<p>La seguridad vial es una responsabilidad compartida que exige el compromiso de todos los actores viales. El conocimiento de los derechos y deberes de peatones, ciclistas, motociclistas, conductores, pasajeros y personas con movilidad reducida permite fortalecer la convivencia en las vías y reducir significativamente los factores de riesgo asociados a la movilidad.</p>
<p>La adopción de comportamientos seguros, el respeto por las normas de tránsito y la protección de los usuarios más vulnerables constituyen pilares fundamentales del Sistema Seguro y del Plan Nacional de Seguridad Vial, contribuyendo a la construcción de entornos viales más seguros, inclusivos y sostenibles para todos.</p>`,
    },
  ],

  5: [
    {
      title: "Introducción",
      imageSlot: 1,
      body: `<p>La prevención del riesgo vial constituye uno de los pilares fundamentales de la seguridad vial y del enfoque de Sistema Seguro adoptado por Colombia mediante el Plan Nacional de Seguridad Vial 2022-2031. Su propósito es identificar, controlar y reducir aquellos factores que aumentan la probabilidad de ocurrencia de siniestros viales o la gravedad de sus consecuencias.</p>
<p>Diversos estudios de la Organización Mundial de la Salud (OMS), la Agencia Nacional de Seguridad Vial (ANSV) y el Observatorio Nacional de Seguridad Vial han demostrado que gran parte de los siniestros viales están asociados a comportamientos inseguros de los actores viales, tales como el exceso de velocidad, las distracciones durante la conducción, el consumo de alcohol y sustancias psicoactivas, así como el uso inadecuado o la ausencia de elementos de protección.</p>
<p>Por esta razón, resulta indispensable promover una cultura de prevención que permita reconocer los riesgos presentes en la movilidad diaria y adoptar medidas de autocuidado orientadas a la protección de la vida. La gestión adecuada del riesgo vial no solo contribuye a reducir la siniestralidad, sino que fortalece la responsabilidad individual y colectiva frente a la seguridad de todos los usuarios de las vías.</p>`,
    },
    {
      title: "Descripción del Módulo",
      skipImage: true,
      body: `<p>El presente módulo tiene como finalidad sensibilizar a los participantes sobre los principales factores de riesgo asociados a la movilidad y proporcionar herramientas básicas para prevenir la ocurrencia de siniestros viales.</p>
<p>Durante la capacitación se analizarán las consecuencias del exceso de velocidad, las distracciones al conducir, el consumo de alcohol y sustancias psicoactivas, así como la importancia del uso adecuado de los elementos de protección personal y vehicular. De igual manera, se presentarán recomendaciones prácticas para la adopción de comportamientos seguros que permitan minimizar los riesgos durante los desplazamientos.</p>
<p>El desarrollo de este módulo busca fortalecer la percepción del riesgo, promover decisiones responsables y generar conciencia sobre la importancia de la prevención como estrategia fundamental para la protección de la vida y la construcción de una movilidad segura y sostenible.</p>`,
    },
    {
      title: "Exceso de Velocidad",
      imageSlot: 6,
      body: `<p>La velocidad es uno de los principales factores asociados a la ocurrencia y gravedad de los siniestros viales. A medida que aumenta la velocidad, disminuye el tiempo de reacción del conductor y se incrementa la energía del impacto, aumentando significativamente la probabilidad de lesiones graves o fatales.</p>
<h3>Temas</h3>
${ul([
  "Relación entre velocidad y siniestralidad.",
  "Distancia de reacción y frenado.",
  "Límites de velocidad establecidos por la normatividad.",
  "Consecuencias del exceso de velocidad.",
])}`,
    },
    {
      title: "Distracciones al Conducir",
      imageSlot: 3,
      body: `<p>Las distracciones reducen la capacidad de atención y aumentan el riesgo de cometer errores durante la conducción.</p>
<h3>Temas</h3>
${ul([
  "Uso del teléfono celular.",
  "Manipulación de dispositivos electrónicos.",
  "Distracciones visuales, manuales y cognitivas.",
  "Impacto de las distracciones en la seguridad vial.",
])}`,
    },
    {
      title: "Consumo de Alcohol y Sustancias Psicoactivas",
      imageSlot: 7,
      body: `<p>El consumo de alcohol y sustancias psicoactivas altera las capacidades físicas y mentales necesarias para una conducción segura, afectando la percepción, los reflejos, la coordinación y la toma de decisiones.</p>
<h3>Temas</h3>
${ul([
  "Efectos del alcohol en la conducción.",
  "Consecuencias legales y administrativas.",
  "Riesgos asociados al consumo de sustancias psicoactivas.",
  "Política de cero tolerancia al alcohol al conducir.",
])}`,
    },
    {
      title: "Uso de Elementos de Protección",
      imageSlot: 4,
      body: `<p>Los elementos de protección reducen significativamente la gravedad de las lesiones en caso de siniestro vial.</p>
<h3>Temas</h3>
${ul([
  "Uso correcto del casco certificado.",
  "Utilización del cinturón de seguridad.",
  "Sistemas de retención infantil.",
  "Chalecos reflectivos y elementos de visibilidad.",
  "Importancia de los dispositivos de seguridad vehicular.",
])}`,
    },
    {
      title: "Recomendaciones para una Movilidad Segura",
      skipImage: true,
      body: `<p>La prevención del riesgo vial requiere la adopción de hábitos y comportamientos responsables durante los desplazamientos.</p>
<h3>Temas</h3>
${ul([
  "Conducción defensiva.",
  "Respeto por las normas de tránsito.",
  "Planeación de los desplazamientos.",
  "Descanso adecuado antes de conducir.",
  "Respeto por los usuarios vulnerables.",
  "Gestión del riesgo durante condiciones climáticas adversas.",
])}`,
    },
    {
      title: "Resultado de aprendizaje",
      skipImage: true,
      body: `<p>Al finalizar este módulo, el participante estará en capacidad de identificar los principales factores de riesgo asociados a la movilidad, reconocer las consecuencias de los comportamientos inseguros y adoptar medidas preventivas orientadas a la protección de la vida y la reducción de los siniestros viales.</p>
<p>Identificar y prevenir los principales factores de riesgo asociados a la movilidad.</p>`,
    },
    {
      title: "Conclusión",
      skipImage: true,
      body: `<p>La prevención del riesgo vial representa una de las estrategias más efectivas para reducir la ocurrencia de siniestros y proteger la vida de todos los actores viales. Factores como el exceso de velocidad, las distracciones, el consumo de alcohol y la omisión de elementos de protección continúan siendo algunas de las principales causas de lesiones y muertes en las vías.</p>
<p>Por ello, desarrollar una adecuada percepción del riesgo, adoptar comportamientos seguros y asumir una actitud responsable frente a la movilidad constituye un compromiso individual y colectivo que contribuye al fortalecimiento de la cultura vial, la convivencia y la construcción de entornos más seguros para todos.</p>`,
    },
  ],
};

export const FINAL_CATEGORIES = [
  "Seguridad Vial",
  "Normatividad",
  "Senalizacion",
  "Actores Viales",
  "Prevencion",
];
