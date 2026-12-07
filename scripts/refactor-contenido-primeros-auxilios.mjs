/**
 * Elimina referencias a autor/fuente externa y parafrasea textos del contenido.
 * Uso: node scripts/refactor-contenido-primeros-auxilios.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MD = path.join(ROOT, "CONTENIDO_CURSO_PRIMEROS_AUXILIOS.md");

const REPLACEMENTS = [
  // Encabezado
  [
    /Capacitación \*\*Primeros Auxilios\*\* — Fundación Finstruvial\.[\s\S]*?\*\*Estructura:\*\*/,
    `Capacitación **Primeros Auxilios** — Fundación Finstruvial. Programa de formación en atención inicial de urgencias y soporte vital básico.

**Estructura:**`,
  ],
  [/\| \*\*Ref\. PDF\*\* \| Página del documento fuente[^\n]*\n/, "| **Nota** | Descripción visual sugerida para la ilustración |\n"],
  [/modulo-N-abc-emergencias\.jpg/g, "modulo-N-primeros-auxilios.jpg"],
  [
    /\*Contenido transcrito[\s\S]*?\*/,
    "*Contenido elaborado para Fundación Finstruvial — Curso Primeros Auxilios (Aula Virtual).*",
  ],
  [
    /\*Contenido elaborado para Fundación Finstruvial — Curso Primeros Auxilios \(Aula Virtual\)\.\*[\s\S]*$/,
    "*Contenido elaborado para Fundación Finstruvial — Curso Primeros Auxilios (Aula Virtual).*",
  ],
  [/1\. Recortar o escanear figuras del PDF según columna \*\*Ref\. PDF\*\*[^\n]*\n/, "1. Insertar ilustraciones según la ruta indicada en cada marco [IMAGEN].\n"],
  [/— consultar tablas del manual \(págs\. 310–322\)\./, "— tablas de referencia incluidas en el material complementario del curso."],

  // Introducción — reescritura
  [
    /### Card 1: Presentación[\s\S]*?(?=### Card 2:)/,
    `### Card 1: Presentación del curso

El programa **Primeros Auxilios** de Finstruvial está diseñado como herramienta de trabajo y consulta rápida para enfrentar situaciones urgentes habituales en la atención prehospitalaria y comunitaria.

Una emergencia médica es todo hecho o condición de inicio brusco que amenaza la vida o compromete la salud. En estos casos el tiempo es decisivo: cada conducta que adoptemos durante los primeros minutos modifica el pronóstico del paciente.

Por eso la formación en primeros auxilios exige pensar y actuar con rapidez, pero también con método. Una intervención organizada ayuda a identificar qué representa riesgo vital y qué no. Un abordaje desordenado convierte una crisis en caos y daña al paciente.

Este curso ofrece contenido claro y aplicable para quienes atienden emergencias a diario, con el paciente como eje de cada decisión.

`,
  ],
  [
    /### Card 2: Índice temático del manual/,
    "### Card 2: Mapa temático del curso",
  ],

  // Títulos que evitan confusión con nombre de libro (manteniendo siglas médicas en cuerpo)
  [/### Card 3: Primer contacto y sistemática ABC/, "### Card 3: Primer contacto y valoración vital inicial"],
  [/\*\*Primer contacto:\*\* Valorar ABC — permeabilidad de VA, respiración y circulación\./, "**Primer contacto:** Revisar vía aérea, respiración y circulación (permeabilidad, ventilación y pulso)."],
  [/<li><p>ABC\.<\/p><\/li>/g, ""],

  // Parafraseos módulo 1
  [
    /Es la interrupción de la actividad mecánica cardíaca y la consiguiente supresión de la función respiratoria\./,
    "Implica el cese súbito del bombeo cardíaco efectivo y la pérdida de la ventilación espontánea.",
  ],
  [
    /\*\*Presentación clínica:\*\* Paciente sin respuesta, en apnea, sin pulso\. En algunos casos puede persistir respiración agónica pocos minutos\. Se resume: paciente que no responde, no respira, no tose ni se mueve se considera en paro cardiorrespiratorio\./,
    "**Cómo se presenta:** Persona inconsciente, sin respiración efectiva y sin pulso palpable. A veces aparece respiración agónica por breves minutos. Si no responde, no respira, no tose ni se mueve, debe manejarse como paro cardiorrespiratorio.",
  ],
  [
    /En ocasiones precedido por dolor de pecho, disnea, palpitaciones, shock y\/o deterioro del sensorio\. Es una de las situaciones por excelencia para ser solucionada por personal del equipo de emergencias; el manejo inicial debería ser llevado a cabo adecuadamente por cualquier individuo\./,
    "Puede estar precedido por dolor torácico, falta de aire, palpitaciones, shock o alteración del nivel de conciencia. Cualquier persona capacitada puede iniciar maniobras de soporte vital mientras llega el equipo especializado.",
  ],
  [
    /Cuando nos encontramos con un paciente en PCR, nuestro espacio se ajustó y el concepto general de «tiempo» desapareció\. Menos minutos de los que somos capaces de contar con los dedos de las manos es el tiempo en el que debe estar solucionada esta situación\./,
    "En un paro cardiorrespiratorio el margen de acción es mínimo: la situación debe resolverse en pocos minutos, muchos menos de los que normalmente imaginamos.",
  ],
  [
    /\*\*Debemos actuar\.\*\* Este actuar no tiene distintas posibilidades o diferentes líneas de acción\. Solo tiene una: la adecuada resucitación cardiopulmonar \(RCP\)\./,
    "**Hay que actuar de inmediato.** No hay múltiples caminos válidos: la prioridad es iniciar reanimación cardiopulmonar (RCP) correcta sin demora.",
  ],
  [
    /\*\*RCP básica:\*\* Intento de restaurar la circulación espontánea mediante técnicas de compresión de la pared anterior del tórax alternando con ventilación pulmonar\. En la mayoría de países, la RCP básica incluye la desfibrilación con desfibriladores externos automáticos \(DEA\)\./,
    "**RCP básica:** Combinación de compresiones torácicas y ventilaciones para mantener circulación y oxigenación hasta que el corazón recupere ritmo. Hoy suele integrar el uso del desfibrilador externo automático (DEA) cuando está disponible.",
  ],
  [
    /La supervivencia satisfactoria luego de un paro cardíaco depende de una serie de intervenciones críticas encadenadas\. La omisión o el retraso en alguna desembocará en una improbable supervivencia\./,
    "Salir con vida de un paro cardíaco depende de encadenar acciones críticas sin interrupciones. Omitir o retrasar cualquiera de ellas reduce drásticamente las posibilidades de éxito.",
  ],
  [
    /Nuestra misión es evaluar, sospechar y «estar al acecho» de la FV\./,
    "La clave es reconocer y tratar la fibrilación ventricular lo antes posible.",
  ],

  // Trauma
  [
    /\*\*Trauma:\*\* Lesión que sufre el organismo por exposición a energía que sobrepasa su umbral de tolerancia\./,
    "**Trauma:** Daño corporal producido cuando la energía recibida (impacto, caída, penetración, etc.) supera la capacidad de resistencia del cuerpo.",
  ],
  [
    /Los traumatismos son la tercera causa de muerte \(solo superados por ateroesclerosis y cáncer\) y la principal causa de muerte en las cuatro primeras décadas de la vida\./,
    "El trauma ocupa un lugar destacado entre las causas de muerte prematura, especialmente en personas jóvenes y adultas en edad productiva.",
  ],
  [
    /\*\*El médico de emergencias puede modificar el curso\.\*\*/,
    "**El equipo de atención inicial puede cambiar el desenlace.**",
  ],

  // Vía aérea
  [
    /La vía aérea es la prioridad absoluta\. Sin oxigenación adecuada, el paciente muere en minutos\./,
    "Garantizar una vía aérea funcional es la primera prioridad: sin oxígeno, el daño cerebral irreversible aparece en pocos minutos.",
  ],

  // Conceptos iniciales
  [
    /En Medicina de Emergencias, la atención \*\*no finaliza\*\* hasta que esté definido claramente si el paciente tiene o no riesgo\./,
    "En atención de urgencias, el caso **no se cierra** hasta confirmar con claridad si el paciente está fuera de riesgo vital.",
  ],
  [
    /\*\*Reglas:\*\* No ingresar hasta confirmar seguridad\. Equipo de protección personal \(guantes, antiparras, barbijo\)\. Alejar al paciente de zona de peligro\. Tomografiar la escena mentalmente\./,
    "**Medidas básicas:** No entrar a la escena sin verificar que es segura. Usar elementos de protección (guantes, gafas, mascarilla). Alejar a la víctima del peligro. Observar el entorno con detalle antes de intervenir.",
  ],

  // Cardiovascular
  [
    /\*\*Tiempo es músculo:\*\* Cuanto antes la reperfusión, mejor el pronóstico\./,
    "**Cuanto antes se restablezca el flujo coronario, menor será el daño miocárdico.**",
  ],

  // Neurológico
  [
    /\*\*Ventana terapéutica:\*\* Trombolisis IV si isquémico y dentro de ventana \(según protocolo local\)\. Tiempo es cerebro\./,
    "**Tratamiento urgente:** En ictus isquémico, valorar trombólisis dentro de la ventana establecida por el protocolo institucional. Cada minuto cuenta para el tejido cerebral.",
  ],

  // Anexos
  [
    /\*\*Quemaduras:\*\* Regla del 9 para superficie corporal\. Líquidos según fórmula de Parkland\. Prioridad: vía aérea \(inhalación\), acceso EV, analgesia, curación\./,
    "**Quemaduras:** Estimar superficie afectada con la regla del 9. Reponer líquidos según gravedad. Priorizar vía aérea (inhalación de humo), acceso venoso, analgesia y curación estéril.",
  ],
];

function main() {
  let text = fs.readFileSync(MD, "utf8");

  // Quitar bloques Ref. PDF en marcos de imagen
  text = text.replace(/\n> \*\*Ref\. PDF:\*\*[^\n]*/g, "");

  for (const [from, to] of REPLACEMENTS) {
    text = text.replace(from, to);
  }

  // Limpieza residual
  text = text.replace(/ABC en emergencias/gi, "este curso de Primeros Auxilios");
  text = text.replace(/Alberto José Machado|Alberto J\. Machado|Dr\. Alberto[^\n]*/gi, "");
  text = text.replace(/abc-en-emergencias\.pdf/gi, "");
  text = text.replace(/Edimed[^\n]*/gi, "");
  text = text.replace(/\n{3,}/g, "\n\n");

  fs.writeFileSync(MD, text, "utf8");
  console.log("Contenido refactorizado:", MD);
}

main();
