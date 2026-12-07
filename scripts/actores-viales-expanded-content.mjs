/**
 * Contenido desarrollado para módulos 3–5 del curso (Peatón, Ciclista, Infraestructura y Prevención).
 * El Word fuente solo trae sílabo; aquí se expande cada tema del programa.
 */

function p(text) {
  return `<p>${text}</p>`;
}

function ul(items) {
  return `<ul>${items.map((t) => `<li><p>${t}</p></li>`).join("")}</ul>`;
}

export const EXPANDED_MODULE_CARDS = {
  3: [
    {
      title: "El peatón como actor vulnerable",
      imageSlot: 1,
      body: `${p("El peatón es quien se desplaza a pie por la vía pública. En Colombia es un actor vial prioritario dentro del Sistema Seguro, porque no cuenta con estructura de protección frente a un impacto vehicular.")}
${p("Comprender su rol permite ejercer derechos sin poner en riesgo la vida propia ni la de otros usuarios de la vía.")}
${ul([
  "Transitar preferiblemente por andenes y zonas peatonales.",
  "Cruzar solo en pasos autorizados y con semáforo favorable.",
  "Mantener atención permanente al entorno.",
])}`,
    },
    {
      title: "Derechos y deberes del peatón",
      imageSlot: 2,
      body: `${p("La Ley 769 de 2002 (Código Nacional de Tránsito) regula los derechos y deberes de los peatones en los artículos 55 al 59.")}
<h3>Derechos</h3>
${ul([
  "Utilizar andenes y zonas peatonales.",
  "Cruzar por pasos peatonales señalizados.",
  "Tener prelación en cruces debidamente señalizados.",
  "Ser protegido como usuario vulnerable del sistema vial.",
])}
<h3>Deberes</h3>
${ul([
  "Transitar por andenes y espacios destinados al peatón.",
  "Cruzar por sitios autorizados.",
  "Respetar semáforos y señales de tránsito.",
  "No invadir la calzada de forma imprudente.",
])}
<h3>Prohibiciones relevantes</h3>
${ul([
  "Cruzar por lugares no autorizados.",
  "Transitar sobre vías férreas.",
  "Invadir carriles vehiculares sin necesidad.",
  "Ubicarse en sitios que dificulten la movilidad.",
])}`,
    },
    {
      title: "Uso seguro de andenes y pasos peatonales",
      body: `${p("El andén es el espacio diseñado para el desplazamiento peatonal. Usarlo reduce el contacto directo con vehículos y disminuye el riesgo de atropello.")}
${p("Antes de cruzar un paso peatonal: deténgase en el borde, mire a izquierda y derecha, confirme que los conductores ceden el paso y cruce con decisión, sin correr ni retroceder.")}
${ul([
  "No caminar pegado al borde de la calzada si existe andén.",
  "En zonas sin andén, transitar por el lado opuesto al flujo vehicular y con máxima visibilidad.",
  "En pasos elevados o subterráneos, seguir la señalización y no saltar barreras.",
])}`,
    },
    {
      title: "Cruce seguro de intersecciones",
      imageSlot: 3,
      body: `${p("Las intersecciones concentran conflictos entre peatones y vehículos. Son el escenario de gran parte de los atropellos.")}
${p("Regla práctica: si el semáforo peatonal está en rojo, espere. Si no hay semáforo, cruce solo donde haya visibilidad y el conductor pueda frenar a tiempo.")}
${ul([
  "No cruzar entre vehículos detenidos sin verificar el carril opuesto.",
  "Evitar cruces diagonales o en curva.",
  "Hacer contacto visual con conductores cuando sea posible.",
  "Conceder especial atención a vehículos que giran a la derecha o izquierda.",
])}`,
    },
    {
      title: "Riesgos asociados a distracciones",
      body: `${p("El uso del celular, audífonos a alto volumen o conversaciones que absorben la atención aumentan el riesgo de no percibir vehículos, ciclistas u obstáculos.")}
${ul([
  "Guardar el celular al cruzar la vía.",
  "Retirar audífonos en intersecciones y zonas escolares.",
  "No asumir que un conductor lo ha visto solo porque usted lo ve.",
])}
${p("La distracción es un factor de riesgo modificable: basta con mantener los sentidos orientados al entorno.")}`,
    },
    {
      title: "Protección de niños y adultos mayores",
      imageSlot: 4,
      body: `${p("Niños y adultos mayores presentan menor percepción del riesgo o menor capacidad de reacción. Requieren acompañamiento y entornos seguros.")}
${ul([
  "Cruzar de la mano con menores de edad en vías con tráfico.",
  "Usar pasos peatonales cercanos a colegios y parques.",
  "Reducir velocidad de aproximación los conductores en zonas escolares.",
  "Respetar rampas y tiempos extendidos de cruce para adultos mayores.",
])}
${p("La Ley Julián Esteban (2251 de 2022) refuerza la protección de la niñez y la educación vial desde edades tempranas.")}`,
    },
    {
      title: "Movilidad de personas con discapacidad",
      body: `${p("La accesibilidad universal beneficia a personas con movilidad reducida, usuarios de sillas de ruedas, bastones o movilidad asistida.")}
${ul([
  "Utilizar rampas, rebajes y pasos accesibles cuando existan.",
  "No obstruir rutas accesibles con obstáculos o comercio informal.",
  "Los conductores deben respetar espacios reservados y no estacionar sobre rampas.",
])}
${p("Una ciudad inclusiva reduce barreras y permite desplazamientos autónomos y seguros.")}`,
    },
    {
      title: "Síntesis y resultado de aprendizaje",
      body: `${p("Al finalizar este módulo usted debe estar en capacidad de aplicar medidas de autoprotección durante los desplazamientos peatonales.")}
${ul([
  "Reconocer sus derechos y cumplir sus deberes.",
  "Elegir rutas con infraestructura peatonal.",
  "Cruzar con protocolo seguro en intersecciones.",
  "Eliminar distracciones y acompañar a poblaciones vulnerables.",
])}
${p("Recuerde: el peatón también es responsable de su seguridad. La norma protege, pero la prevención salva vidas.")}`,
    },
  ],
  4: [
    {
      title: "El ciclista en la vía pública",
      imageSlot: 1,
      body: `${p("El ciclista y el conductor de triciclo son actores viales no motorizados con derecho a circular, pero expuestos a impactos por su baja masa y protección limitada.")}
${p("La movilidad en bicicleta aporta salud, sostenibilidad y economía, siempre que se circule con normas claras y elementos de protección.")}
${ul([
  "Circular por la derecha de la vía o por ciclorruta.",
  "Respetar señales y semáforos.",
  "Mantener distancia prudente respecto a vehículos y peatones.",
])}`,
    },
    {
      title: "Derechos y deberes del ciclista",
      imageSlot: 2,
      body: `${p("El Código Nacional de Tránsito y la Ley 1811 de 2016 (Ley Pro-Bici) reconocen la bicicleta como medio de transporte legítimo.")}
<h3>Deberes principales (Art. 94 y 95 CNT)</h3>
${ul([
  "Circular por la derecha de la calzada o por infraestructura ciclista.",
  "Respetar señales de tránsito y límites de velocidad.",
  "Utilizar luces y elementos reflectivos de noche.",
  "Señalizar giros y maniobras con el brazo.",
  "No transitar por vías expresas o de alto flujo cuando esté prohibido.",
])}
${p("El incumplimiento puede generar comparendos, inmovilización del vehículo o responsabilidad en caso de siniestro.")}`,
    },
    {
      title: "Normas de circulación",
      body: `${p("La bicicleta es un vehículo no motorizado. Debe integrarse al flujo sin poner en riesgo a peatones ni a otros conductores.")}
${ul([
  "Circular en el mismo sentido del tráfico.",
  "No zigzaguear ni adelantar por la acera.",
  "Anticipar frenadas y mantener manos listas para frenar.",
  "En grupo, circular en fila cuando el ancho de la vía lo exija.",
])}`,
    },
    {
      title: "Uso adecuado de ciclorrutas",
      imageSlot: 3,
      body: `${p("La ciclorruta es infraestructura exclusiva o preferente para bicicletas. Su uso reduce conflictos con vehículos motorizados.")}
${ul([
  "Respetar el sentido de circulación señalizado.",
  "Ceder el paso al peatón en cruces compartidos.",
  "No estacionar obstáculos que bloqueen la ciclorruta.",
  "Reducir velocidad al cruzar entradas de vehículos.",
])}
${p("Si no hay ciclorruta, transitar lo más a la derecha posible sin invadir el carril de los vehículos de forma impredecible.")}`,
    },
    {
      title: "Elementos de protección personal",
      imageSlot: 4,
      body: `${p("El casco certificado reduce gravemente el riesgo de trauma craneoencefálico. Las luces y reflectivos mejoran la visibilidad nocturna.")}
${ul([
  "Casco ajustado y con cierre bajo la barbilla.",
  "Luz delantera blanca y trasera roja en condiciones de poca luz.",
  "Ropa clara o chaleco reflectivo.",
  "Campana o aviso sonoro para alertar a peatones.",
  "Revisión periódica de frenos, llantas y cadena.",
])}
${p("La Ley Pro-Bici promueve el uso de la bicicleta y fortalece la protección del ciclista en el espacio público.")}`,
    },
    {
      title: "Señalización manual de maniobras",
      body: `${p("Comunicar intenciones reduce siniestros. Antes de girar o cambiar de carril, revise, señalice y maniobre con suavidad.")}
${ul([
  "Brazo izquierdo extendido: giro o cambio a la izquierda.",
  "Brazo derecho extendido o brazo izquierdo en ángulo: giro a la derecha.",
  "Brazo hacia abajo: disminución de velocidad o detención.",
])}
${p("La señalización manual complementa luces direccionales en bicicletas que las tengan.")}`,
    },
    {
      title: "Convivencia con vehículos motorizados",
      imageSlot: 5,
      body: `${p("La convivencia segura exige distancia lateral, anticipación y respeto mutuo entre ciclistas y conductores.")}
${ul([
  "Evitar permanecer en el punto ciego de camiones y buses.",
  "No competir por espacio con vehículos de mayor tamaño.",
  "Los conductores deben dejar al menos 1,5 m al adelantar a un ciclista (buena práctica internacional).",
  "En lluvia, aumentar distancia de frenado y reducir velocidad.",
])}`,
    },
    {
      title: "Síntesis y resultado de aprendizaje",
      body: `${p("Al finalizar este módulo usted debe implementar prácticas seguras durante la circulación en bicicleta o triciclo.")}
${ul([
  "Circular con casco, luces y bicicleta en buen estado.",
  "Usar ciclorrutas y respetar normas de tránsito.",
  "Señalizar maniobras y convivir con otros actores viales.",
])}
${p("Pedalear con responsabilidad es parte de la cultura ciudadana y del Sistema Seguro.")}`,
    },
  ],
  5: [
    {
      title: "Infraestructura para actores no motorizados",
      imageSlot: 1,
      body: `${p("La infraestructura vial condiciona la seguridad de peatones y ciclistas. Andenes continuos, cruces visibles y ciclorrutas separadas reducen la probabilidad y la gravedad de los siniestros.")}
${p("El Plan Nacional de Seguridad Vial 2022–2031 promueve entornos seguros bajo el enfoque de Sistema Seguro.")}
${ul([
  "Jerarquía vial: priorizar peatón y ciclista en diseño urbano.",
  "Intervenciones de bajo costo: rebajes, pintura, refugios peatonales.",
  "Mantenimiento: baches y señales dañadas aumentan el riesgo.",
])}`,
    },
    {
      title: "Señalización peatonal",
      imageSlot: 2,
      body: `${p("La señalización orienta el comportamiento seguro del peatón y del conductor.")}
${ul([
  "Pasos peatonales: líneas en el pavimento y señales verticales.",
  "Semáforos peatonales: respetar tiempos de cruce.",
  "Señales de zona escolar: reducción de velocidad y mayor vigilancia.",
  "Señalización temporal en obras: rutas alternas y desvíos peatonales.",
])}
${p("Las señales reglamentarias son de obligatorio cumplimiento para todos los actores viales.")}`,
    },
    {
      title: "Señalización para ciclistas",
      imageSlot: 3,
      body: `${p("Las ciclorrutas, ciclovías y carriles bici deben estar señalizados con pictogramas, colores y demarcación clara.")}
${ul([
  "Inicio y fin de ciclorruta.",
  "Cruces ciclistas con prioridad señalizada.",
  "Prohibición de circulación motorizada en carriles exclusivos.",
  "Advertencias en zonas de alto conflicto.",
])}`,
    },
    {
      title: "Zonas escolares y pasos seguros",
      body: `${p("Los entornos escolares concentran niños peatones y ciclistas en horas pico. Requieren velocidades bajas, señalización reforzada y presencia de adultos responsables.")}
${ul([
  "Respetar límites de velocidad en zona escolar.",
  "No estacionar en pasos peatonales ni entradas de colegios.",
  "Implementar rutas seguras al colegio (camino escolar).",
])}`,
    },
    {
      title: "Ciclorrutas, ciclovías y accesibilidad",
      imageSlot: 4,
      body: `${p("La ciclorruta es vía exclusiva para bicicletas; la ciclovía puede compartirse temporalmente con peatones según señalización.")}
${ul([
  "Rampas de accesibilidad en andenes y edificios públicos.",
  "Rebajes en esquinas para sillas de ruedas y cochecitos.",
  "Iluminación adecuada en pasos peatonales y ciclorrutas.",
])}
${p("La infraestructura inclusiva beneficia a toda la comunidad.")}`,
    },
    {
      title: "Factores de riesgo en la movilidad activa",
      imageSlot: 5,
      body: `${p("Los siniestros viales con actores no motorizados suelen asociarse a factores humanos, vehiculares y del entorno.")}
${ul([
  "Exceso de velocidad de vehículos motorizados.",
  "Distracción (celular, pantallas, audífonos).",
  "Alcohol y sustancias psicoactivas.",
  "Infraestructura deficiente o señalización ausente.",
  "Baja visibilidad nocturna o climática.",
])}`,
    },
    {
      title: "Distracciones y uso del celular",
      body: `${p("Mirar el celular al cruzar o pedalear reduce el tiempo de reacción y la percepción del peligro.")}
${ul([
  "Peatón: guardar el dispositivo antes de cruzar.",
  "Ciclista: no usar el celular mientras se conduce.",
  "Conductor: cero uso de celular sin manos libres; idealmente no usarlo en movimiento.",
])}`,
    },
    {
      title: "Condiciones climáticas y visibilidad",
      body: `${p("Lluvia, niebla y oscuridad aumentan distancias de frenado y reducen la visibilidad.")}
${ul([
  "Usar ropa clara y elementos reflectivos.",
  "Encender luces del vehículo o bicicleta.",
  "Aumentar distancia de seguimiento y reducir velocidad.",
  "Evitar cruces apresurados con pavimento resbaloso.",
])}`,
    },
    {
      title: "Prevención y autocuidado",
      imageSlot: 6,
      body: `${p("La prevención identifica factores de riesgo y aplica controles antes de que ocurra un siniestro.")}
${ul([
  "Planificar rutas con menor conflicto vehicular.",
  "Elegir horarios de menor flujo cuando sea posible.",
  "Capacitarse en primeros auxilios básicos.",
  "Reportar infraestructura dañada a autoridades locales.",
])}
${p("La seguridad vial es responsabilidad compartida: Estado, empresa, comunidad y cada actor vial.")}`,
    },
    {
      title: "Síntesis del módulo",
      body: `${p("Al finalizar este módulo usted reconoce la importancia de la infraestructura, la señalización y la prevención para proteger a peatones y ciclistas.")}
${ul([
  "Interpretar señales peatonales y ciclistas.",
  "Identificar factores de riesgo modificables.",
  "Aplicar medidas de autocuidado en cualquier desplazamiento.",
])}
${p("Ninguna meta justifica llegar tarde si no llega con vida. El Sistema Seguro parte de que ninguna muerte en la vía es aceptable.")}`,
    },
  ],
};
