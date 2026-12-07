/**
 * Reescribe por completo CONTENIDO_CURSO_PRIMEROS_AUXILIOS.md
 * con voz propia Finstruvial — sin referencias a fuentes externas.
 *
 * Uso: node scripts/rewrite-contenido-completo.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MD = path.join(ROOT, "CONTENIDO_CURSO_PRIMEROS_AUXILIOS.md");

let cardIndex = 0;

function resetCards() {
  cardIndex = 0;
}

function card(title, body) {
  cardIndex += 1;
  return `### Card ${cardIndex}: ${title}\n\n${body.trim()}\n`;
}

function imageBlock(etiqueta, ruta) {
  return `> [IMAGEN]  \n> **Etiqueta:** ${etiqueta}  \n> **Ruta:** \`${ruta}\`  \n`;
}

function moduleSection(num, title, duration, outcome, cards) {
  resetCards();
  const body = cards.map((c) => card(c.title, c.body)).join("\n");
  return `## MÓDULO ${num}. ${title}\n\n**Duración sugerida:** ${duration}  \n**Resultado de aprendizaje:** ${outcome}\n\n${body}\n---\n`;
}

const HEADER = `# Primeros Auxilios

Capacitación **Primeros Auxilios** — Fundación Finstruvial. Formación orientada a la respuesta inicial ante urgencias médicas y al soporte vital básico en entornos comunitarios y prehospitalarios.

**Estructura:** Introducción + 9 módulos temáticos (PCR, Trauma, Vía Aérea, Conceptos Iniciales, Cardiovascular, Respiratorio, Neurológico, Abdominal/Medio Interno, Anexos).

---

## Convención de marcos de imagen

Cada bloque \`[IMAGEN]\` indica un marco listo para pegar en HTML o para ubicar el archivo en disco:

\`\`\`html
<figure class="card-image card-image-stacked card-image-class">
  <div class="card-image-placeholder" role="img" aria-label="RUTA_AQUI"></div>
  <figcaption class="card-image-label">RUTA_AQUI</figcaption>
</figure>
\`\`\`

| Campo | Significado |
|-------|-------------|
| **Etiqueta** | Descripción breve de lo que debe mostrar la imagen |
| **Ruta** | Ruta relativa del archivo (crear en \`assets/img/claseN/\`) |
| **Nota** | Descripción visual sugerida para la ilustración |

---

`;

const FOOTER = `## Resumen de rutas de imágenes por módulo

| Módulo | Carpeta | Imágenes temáticas | Genéricas |
|--------|---------|-------------------|-----------|
| 1 PCR | \`assets/img/clase1/\` | algoritmo-rcp-inicial, cadena-supervivencia, compresiones-toracicas, desfibrilacion-parches, algoritmo-fv-tv, algoritmo-aesp-asistolia | imagen-1.jpg … imagen-7.jpg |
| 2 Trauma | \`assets/img/clase2/\` | evaluacion-primaria-abcde, neumotorax-tension-puncion, mapa-radicular-medular | imagen-1.jpg … |
| 3 Vía Aérea | \`assets/img/clase3/\` | intubacion-orotraqueal, secuencia-rapida-intubacion, cricotiroidotomia-anatomia | imagen-1.jpg … |
| 4 Conceptos | \`assets/img/clase4/\` | dolor-abdominal-localizacion, dolor-pecho-localizacion, compromiso-pulmonar-segmentos | imagen-1.jpg … |
| 5 Cardiovascular | \`assets/img/clase5/\` | valoracion-dolor-pecho | imagen-1.jpg … |
| 6 Respiratorio | \`assets/img/clase6/\` | valoracion-disnea | imagen-1.jpg … |
| 7 Neurológico | \`assets/img/clase7/\` | valoracion-cefalea, escala-glasgow | imagen-1.jpg … |
| 8 Abd/MI | \`assets/img/clase8/\` | valoracion-dolor-abdominal, acido-base-arbol | imagen-1.jpg … |
| 9 Anexos | \`assets/img/clase9/\` | anafilaxia-adrenalina, regla-9-quemaduras, formulas-emergencias | imagen-1.jpg … |

**Portadas del inicio (index.html):** \`assets/img/modulo-N-primeros-auxilios.jpg\` (N = 1…9).

---

## Próximos pasos sugeridos

1. Insertar ilustraciones según la ruta indicada en cada marco [IMAGEN].
2. Guardar archivos en las rutas indicadas (crear carpetas \`assets/img/clase1/\` … \`clase9/\`).
3. Ejecutar \`node scripts/scaffold-image-frames.mjs\` tras generar HTML desde este contenido.
4. Completar \`classData\` en \`curso-app.js\` con quiz, escenarios y juegos por módulo.

---

*Contenido elaborado para Fundación Finstruvial — Curso Primeros Auxilios (Aula Virtual).*
`;

function buildIntro() {
  resetCards();
  const cards = [
    {
      title: "Presentación del curso",
      body: `**Primeros Auxilios** de Finstruvial nace como recurso práctico para quienes enfrentan urgencias en la calle, el trabajo o el entorno comunitario: una guía pensada para actuar con criterio cuando cada segundo cuenta.

Hablamos de emergencia médica cuando un evento súbito pone en juego la vida o altera de forma grave la salud. En esos primeros instantes, lo que hagamos —o dejemos de hacer— marca la diferencia entre la recuperación y el daño irreversible.

Formarse en primeros auxilios no es memorizar recetas: es aprender a priorizar, a ordenar la escena y a distinguir lo urgente de lo que puede esperar. Una respuesta metódica salva; la improvisación desordenada suele empeorar el cuadro.

Este programa pone al paciente en el centro y traduce la urgencia en pasos claros, aplicables por personal de primer respondiente, equipos de seguridad y cualquier persona capacitada.`,
    },
    {
      title: "Mapa temático del curso",
      body: `Recorrido por los nueve bloques del programa:

1. **PCR** — Paro cardiorrespiratorio  
2. **Tx** — Trauma  
3. **VA** — Vía aérea  
4. **CI** — Conceptos iniciales  
5. **CV** — Cardiovascular  
6. **RESP** — Respiratorio  
7. **NEURO** — Neurológico  
8. **ABD/MI** — Abdomen y medio interno  
9. **Ax** — Anexos y situaciones especiales`,
    },
  ];
  return `## INTRODUCCIÓN AL CURSO\n\n${cards.map((c) => card(c.title, c.body)).join("\n")}\n---\n`;
}

const MOD1_CARDS = [
  {
    title: "¿Qué es el paro cardiorrespiratorio?",
    body: `El **paro cardiorrespiratorio (PCR)** ocurre cuando el corazón deja de bombear sangre de forma efectiva y la persona deja de respirar por sí sola.

**En la práctica lo reconocemos así:** víctima que no reacciona, no ventila de manera útil y no tiene pulso perceptible. En ocasiones persiste una respiración agónica breve; aun así, debe tratarse como PCR.

Antes del colapso pueden aparecer dolor precordial, sensación de ahogo, palpitaciones, signos de shock o confusión. Quien esté cerca y haya recibido formación puede iniciar soporte vital hasta la llegada del SME.

El reloj se acorta de forma drástica: la ventana útil se mide en minutos, no en horas. **La respuesta inmediata es RCP de calidad**; no hay atajos ni alternativas equivalentes.`,
  },
  {
    title: "Etiología — Regla de las 5H y 5T",
    body: `**Orígenes frecuentes:** evento coronario agudo y sus complicaciones; arritmias primarias o secundarias a otra enfermedad de base.

Para orientar la búsqueda de causas reversibles en el paro, usamos la **regla de las 5H y 5T**:

| 5H | 5T |
|----|-----|
| Hipoxia | Tóxicos (Tabletas) |
| Hipovolemia | Taponamiento cardíaco |
| Hipotermia | Trombosis pulmonar |
| Hidrogeniones (Acidosis) | Trombosis coronaria |
| Hipo/Hiperkalemia | Tensión (neumotórax a tensión) |`,
  },
  {
    title: "RCP básica y RCP avanzada",
    body: `**RCP básica:** alternancia de compresiones torácicas y ventilaciones para sostener perfusión y oxigenación hasta recuperar ritmo espontáneo. En la práctica actual incluye, cuando existe, el **DEA**.

**RCP avanzada (AVCA):** añade monitorización continua, vía aérea definitiva, acceso vascular, fármacos, tratamiento de causas diferenciales, ventilación avanzada, marcapasos y cuidados post-reanimación, a cargo de personal especializado.`,
  },
  {
    title: "Fibrilación ventricular y desfibrilación precoz",
    body: `En la mayoría de los PCR extrahospitalarios el ritmo inicial es **fibrilación ventricular (FV)** —cerca del 90% de los casos— y el tratamiento que salva vidas es la **desfibrilación eléctrica**.

La probabilidad de salida con función neurológica aceptable cae entre un 2% y un 10% por cada minuto sin desfibrilar; después de diez minutos el escenario se vuelve crítico.

Gran parte de las muertes súbitas cardíacas ocurren fuera del hospital. Por eso la formación comunitaria en reconocimiento de FV y uso de DEA es pieza clave de la cadena de supervivencia.

${imageBlock(
  "Algoritmo RCP básico — flujo inicial (No responde → No respira → Activar SME → Comprimir fuerte y rápido → Desfibrilar)",
  "assets/img/clase1/algoritmo-rcp-inicial.jpg"
)}`,
  },
  {
    title: "Cadena de supervivencia",
    body: `Sobrevivir a un paro cardíaco exige enlazar, sin pausas largas, una secuencia de intervenciones. Cada eslabón omitido o tardío reduce las chances de un buen desenlace.

**Los cinco eslabones:**

1. **Acceso precoz** — Reconocer la emergencia y activar el SME sin demora.
2. **RCP básica precoz** — Compresiones de alta calidad desde el primer minuto.
3. **Desfibrilación precoz** — El eslabón con mayor impacto en ritmos desfibrilables.
4. **AVCA precoz** — Soporte avanzado para consolidar la reanimación.
5. **Manejo post-paro** — Cuidados dirigidos a la función cerebral y la recuperación.

${imageBlock(
  "Diagrama cadena de supervivencia (5 eslabones)",
  "assets/img/clase1/cadena-supervivencia.jpg"
)}`,
  },
  {
    title: "Acceso al paciente y seguridad",
    body: `**Antes de tocar al paciente, interrogamos la escena:**

- ¿Qué ocurrió? (desmayo, choque, agresión, ahogamiento, electrocución, quemadura…)
- ¿Dónde estamos? (vía pública, industria, vivienda, autopista…)
- ¿En qué contexto? (mecanismo, hora, posibles riesgos residuales)

Cada escenario impone precauciones: trauma → protección de **columna cervical (CC)**; ahogamiento → hipotermia y CC; electrocución → cortar energía; quemadura → vigilar vía aérea.

**Seguridad primero:** no reanimar en medio del fuego, sin aislar la corriente eléctrica o en carril sin señalización. Solo con escena controlada procedemos a la valoración inicial.`,
  },
  {
    title: "Valoremos un caso — Activación del SME",
    body: `**Escenario:** mujer de unos 60 años refiere ahogo, pierde el conocimiento y cae. Estamos a pocos pasos.

**Secuencia recomendada:**

1. Escanear el entorno → confirmar que es seguro acercarse.
2. Evaluar conciencia: estímulo verbal y táctil («¿Me escucha?»). Si hay sospecha de lesión cervical, **evitar movimientos bruscos**.
3. **Si responde:** mantener posición, revisar lesiones visibles y pedir apoyo.
4. **Si no responde:** asumir PCR potencial → **activar SME de inmediato**.

Al pedir ayuda, designe a **una persona concreta**: «Usted, con camisa azul, llame al 911 ahora». Las órdenes genéricas al grupo suelen quedar sin ejecutar.

**Memorice el número de emergencias de su localidad.**

${imageBlock(
  "Secuencia valoración de conciencia y activación SME",
  "assets/img/clase1/imagen-1.jpg"
)}`,
  },
  {
    title: "Compresiones torácicas",
    body: `Inicie la RCP **por las compresiones**, no por la vía aérea.

**Puntos técnicos esenciales:**

- Víctima en decúbito supino, superficie rígida, cuello alineado.
- Rescatador de rodillas, hombros alineados con el tórax de la víctima.
- Talón de la mano en el centro del pecho (nivel de las tetillas), sobre el esternón.
- Manos entrelazadas; brazos extendidos; comprimir sin flexionar codos; profundidad **≥5 cm**.
- Ritmo **≥100 compresiones por minuto**.
- Relación **30 compresiones : 2 ventilaciones (30C/2V)**; cinco ciclos antes de reevaluar.
- Interrumpir lo menos posible.

${imageBlock(
  "Posición correcta de manos y compresiones torácicas",
  "assets/img/clase1/compresiones-toracicas.jpg"
)}`,
  },
  {
    title: "Permeabilizar vía aérea y ventilaciones",
    body: `Tras 30 compresiones, administre **2 ventilaciones** con maniobra de inclinación de cabeza y elevación de mentón si no hay sospecha de trauma cervical; con trauma, use **tracción mandibular**.

Cada insuflación dura cerca de un segundo y debe elevar el tórax de forma visible. Evite ventilar en exceso: la hiperventilación reduce el retorno venoso y empeora la perfusión.`,
  },
  {
    title: "Desfibrilación",
    body: `**DEA:** encender, colocar parches según diagrama, dejar analizar. Si recomienda descarga, gritar «¡Alto!» y asegurar que nadie toque al paciente antes de pulsar.

**Desfibrilador manual:** un solo choque de **360 J** (o equivalente bifásico, mínimo 200 J). Repetir cada dos minutos si persiste FV o TV sin pulso.

La desfibrilación temprana es el único tratamiento eficaz de la FV. En espacio público el equipo debería estar disponible en menos de cinco minutos; en hospital, en menos de tres.

${imageBlock(
  "Colocación de parches del desfibrilador",
  "assets/img/clase1/desfibrilacion-parches.jpg"
)}`,
  },
  {
    title: "RCP avanzada — Ritmos en el monitor",
    body: `| Ritmo | Características |
|-------|-----------------|
| **FV** | Actividad eléctrica caótica, sin complejos QRS identificables |
| **TV sin pulso** | QRS anchos ≥0,12 s, FC >100/min, sin pulso palpable |
| **AESP** | Actividad eléctrica organizada sin pulso (incluye disociación electromecánica) |
| **Asistolia** | Línea isoelectrica; ausencia de actividad eléctrica |

Ante duda entre FV fina y asistolia, cambie de derivación y aumente la ganancia del monitor antes de decidir.`,
  },
  {
    title: "Acciones en FV/TV sin pulso",
    body: `**Secuencia resumida:**

1. RCP básica: cinco ciclos 30C/2V hasta disponer de desfibrilador.
2. **Primera descarga 360 J** → continuar RCP mientras el equipo recarga.
3. Revisar ritmo. Si sigue FV/TV: **adrenalina 1 mg EV** cada 3–5 min.
4. Nueva descarga → valorar **amiodarona 300 mg** en bolo (segunda dosis 150 mg).
5. Ciclo: RCP (2 min) → fármaco → evaluar → descarga.

**Dosis de referencia:** adrenalina 1 mg EV c/3–5 min; amiodarona 300 mg + 150 mg; si no hay amiodarona, lidocaína según protocolo.

${imageBlock(
  "Algoritmo FV/TV sin pulso (flujograma completo)",
  "assets/img/clase1/algoritmo-fv-tv.jpg"
)}`,
  },
  {
    title: "Acciones en AESP / Asistolia",
    body: `Mantenga RCP básica cinco ciclos hasta conectar el monitor. Ritmo **no desfibrilable** → medidas avanzadas y **búsqueda activa de causa (5H y 5T)**.

- Hipovolemia → reanimación con volumen.
- Hipoxia → optimizar oxigenación y ventilación.
- Taponamiento cardíaco → pericardiocentesis.
- Neumotórax a tensión → descompresión con aguja en 2.º espacio intercostal, línea medioclavicular.
- Hipotermia → recalentamiento dirigido.

**Adrenalina 1 mg EV** cada 3–5 min. Asistolia refractaria pese a RCP adecuada puede ser criterio para suspender maniobras, según protocolo y contexto clínico.

${imageBlock(
  "Algoritmo AESP/Asistolia y regla 5H-5T",
  "assets/img/clase1/algoritmo-aesp-asistolia.jpg"
)}`,
  },
  {
    title: "Drogas en el PCR",
    body: `| Droga | Cuándo | Dosis | Efecto principal |
|-------|--------|-------|------------------|
| **Adrenalina** | FV/TV refractaria; AESP/Asistolia | 1 mg EV c/3–5 min | Vasoconstricción, perfusión coronaria/cerebral |
| **Vasopresina** | Alternativa a adrenalina | 40 UI EV única vez | Vasoconstrictor no adrenérgico |
| **Amiodarona** | FV/TV persistente post-adrenalina | 300 mg bolo + 150 mg | Antiarrítmico |
| **Lidocaína** | Si no hay amiodarona | 1 mg/kg bolo | Antiarrítmico |
| **Bicarbonato** | Hiperkalemia, intoxicación TCA, RCP prolongada | 1 mEq/kg | Buffer |

**Advertencia:** bolo de adrenalina fuera del contexto de PCR puede precipitar FV.`,
  },
  {
    title: "Resumen conceptual PCR",
    body: `- Detección temprana y activación del SME sin demora.
- Iniciar RCP hasta el desfibrilador; **empezar por compresiones**.
- Secuencia **30C/2V × 5 ciclos**; ≥100/min, profundidad ≥5 cm, mínimas pausas.
- Desfibrilación: **un choque de 360 J** por vez en ritmos indicados.
- Adrenalina: primera vasopresora; amiodarona: primer antiarrítmico en FV/TV persistente.
- Evitar hiperventilación.
- Las maniobras avanzadas no deben interrumpir las compresiones de forma prolongada.

${imageBlock(
  "Resumen visual cadena de supervivencia y puntos clave RCP",
  "assets/img/clase1/imagen-2.jpg"
)}`,
  },
];

const MOD2_CARDS = [
  {
    title: "Manejo inicial del paciente traumatizado",
    body: `**Trauma:** lesión corporal cuando la energía aplicada —contusión, penetración, caída, explosión— supera los límites de tolerancia del organismo.

Es una de las principales causas de muerte evitable en edades jóvenes y adultas activas.

**Curva trimodal de mortalidad:**

1. **Inmediata** — Lesiones catastróficas de cerebro, tronco, médula alta, aorta o corazón. Solo prevenible con medidas de seguridad.
2. **Temprana** (minutos a horas) — Hematomas intracraneales, hemotórax, laceraciones de vísceras huecas, fracturas pélvicas graves. **Aquí la atención inicial cambia el pronóstico.**
3. **Tardía** (días a semanas) — Sepsis y falla orgánica múltiple.

${imageBlock(
  "Curva trimodal de muerte por trauma",
  "assets/img/clase2/muerte-trimodal-trauma.jpg"
)}`,
  },
  {
    title: "Protocolo secuencial",
    body: `Secuencia estándar del politraumatizado:

1. Evaluación primaria.  
2. Resucitación simultánea de hallazgos mortales.  
3. Evaluación secundaria exhaustiva.  
4. Estudios e intervenciones iniciales.  
5. Reevaluación continua.  
6. Traslado o ingreso a cuidado definitivo.

El principio rector: **tratar primero lo que mata más rápido**, sin saltar pasos por la ansiedad del momento.`,
  },
  {
    title: "Evaluación primaria — A y B",
    body: `**A — Vía aérea con control de columna cervical:**

- Escuchar habla, tos, estridor.
- Aspirar secreciones; cánula oro o nasofaríngea si hace falta.
- Inmovilizar cuello ante cualquier sospecha de lesión.
- Intubar si no se logra permeabilidad.

**B — Respiración efectiva:**

- Inspección, palpación, percusión y auscultación torácica.
- Frecuencia respiratoria, saturación, trabajo respiratorio.
- Oxígeno suplementario; ventilación asistida si precisa.
- Descartar neumotórax a tensión, hemotórax masivo y tórax inestable.

${imageBlock(
  "Evaluación primaria ABCDE — esquema",
  "assets/img/clase2/evaluacion-primaria-abcde.jpg"
)}`,
  },
  {
    title: "Evaluación primaria — C, D y E",
    body: `**C — Circulación y control de hemorragia:**

- Pulso, presión arterial, color, temperatura, llenado capilar.
- Compresión directa, torniquete cuando esté indicado.
- Acceso venoso; cristaloides o hemoderivados según tipo de shock.

**D — Estado neurológico:**

- Escala de Glasgow (GCS): apertura ocular + respuesta verbal + motora.
- Tamaño y reactividad pupilar; déficits focales.

**E — Exposición completa y control ambiental:**

- Retirar ropa para buscar lesiones ocultas.
- Evitar hipotermia: mantas térmicas, fluidos tibios.`,
  },
  {
    title: "Evaluación secundaria y estudios",
    body: `Examen **de cabeza a pies** en orden: cráneo, cuello, tórax, abdomen, pelvis, extremidades y columna.

**Estudios iniciales en politrauma estable o tras estabilización:**

- Radiografía de tórax.
- Radiografía de pelvis.
- FAST ecográfico o lavado peritoneal según protocolo local.
- TAC corporal cuando la hemodinamia lo permita.`,
  },
  {
    title: "Shock en trauma y TEC",
    body: `**Shock traumático:** en la mayoría de los casos es **hemorrágico**. Reponga volumen, transfunda si corresponde y localice el sangrado.

**Trauma encefalocraneano (TEC):**

- Sospecha de fractura de base: equimosis periorbitaria, otorraquia o rinorraquia, hemotímpano, signo de Battle. **Evitar SNG** en estos pacientes.
- Prevenir daño secundario: mantener TAM >90 mmHg; pO₂ ~80 mmHg; pCO₂ ~35 mmHg.
- TAC cerebral urgente; derivación neuroquirúrgica precoz.

${imageBlock(
  "Signos de fractura de base de cráneo",
  "assets/img/clase2/signos-fractura-base-craneo.jpg"
)}`,
  },
  {
    title: "Trauma medular y de tórax",
    body: `**Lesión medular sospechada:** inconsciencia, dolor cervical, deformidad, alteración del sensorio tras caída o impacto.

**NNHTT — Amenazas torácicas inmediatas:**

| Entidad | Conducta inicial |
|---------|------------------|
| Neumotórax a tensión | Descompresión con aguja 2.º EIC línea medioclavicular |
| Neumotórax abierto | Oclusión parcial con apósito de tres lados |
| Hemotórax masivo | Shock + tubo de toracostomía + preparar toracotomía |
| Tórax inestable | O₂, inmovilización, analgesia, intubación precoz |
| Taponamiento cardíaco | Líquidos EV; pericardiocentesis o ventana subxifoidea |

${imageBlock(
  "Descompresión neumotórax a tensión — sitio de punción",
  "assets/img/clase2/neumotorax-tension-puncion.jpg"
)}`,
  },
  {
    title: "Trauma abdominopélvico y extremidades",
    body: `**Abdomen:** vigilar signos tempranos de shock. Bazo, hígado y riñón son vísceras «no compresibles» y vulnerables en trauma contuso. Antibióticos empíricos si hay sospecha de perforación gastrointestinal.

**Laparotomía de urgencia:** líquido libre sin causa clara, hipotensión refractaria, peritonismo, neumoperitoneo, evisceración.

**Pelvis:** Rx anteroposterior (una de las tres radiografías iniciales). Buscar equimosis, inestabilidad mecánica, sangre en meato uretral.

**Síndrome compartimental:** dolor desproporcionado, tensión muscular, dolor al estiramiento pasivo, pulsos disminuidos.

${imageBlock(
  "Mapa de distribución radicular medular (motilidad y sensibilidad)",
  "assets/img/clase2/mapa-radicular-medular.jpg"
)}`,
  },
  {
    title: "Categorización y trauma score",
    body: `**Triage:** con múltiples víctimas, clasificar gravedad y ordenar atención según probabilidad de salvar vidas.

**Trauma Score Revisado (TSR):** instrumento para estratificar rápidamente al politraumatizado en la escena o en urgencias.

${imageBlock(
  "Tabla Trauma Score Revisado",
  "assets/img/clase2/imagen-1.jpg"
)}`,
  },
];

const MOD3_CARDS = [
  {
    title: "Manejo de la vía aérea en emergencias",
    body: `Sin oxígeno, el cerebro sufre daño en pocos minutos: **la vía aérea (VA) es la primera prioridad** en cualquier paciente crítico.

**Obstrucciones frecuentes:** lengua caída en inconsciencia, secreciones, sangre, vómito, cuerpo extraño, edema, trauma, inhalación de humo.

**Obstrucción por cuerpo extraño en adulto consciente:** compresiones abdominales (maniobra de Heimlich). En lactante: golpes interescapulares alternados con compresiones torácicas.

${imageBlock(
  "Factores de obstrucción de vía aérea",
  "assets/img/clase3/factores-obstruccion-va.jpg"
)}`,
  },
  {
    title: "Permeabilizar y auxiliares simples",
    body: `**Maniobras de apertura:**

- Inclinación de cabeza y elevación de mentón (sin sospecha de lesión cervical).
- Tracción mandibular (con sospecha de trauma cervical).
- Cánula orofaríngea (Guedel) en paciente sin reflejo de deglución.
- Cánula nasofaríngea en paciente semiconsciente.

**Ventilación con bolsa-válvula-máscara:** técnica universal de rescate con oxígeno al 100% cuando esté disponible.

${imageBlock(
  "Auxiliares para mantener vía aérea permeable (Guedel, nasofaríngea)",
  "assets/img/clase3/auxiliares-va-permeable.jpg"
)}`,
  },
  {
    title: "Intubación orotraqueal (IOT)",
    body: `**Indicaciones:** imposibilidad de mantener VA permeable, insuficiencia respiratoria grave, protección frente a aspiración, PCR en maniobras avanzadas.

**Calibres habituales:** tubo N.º 7 en mujer, N.º 8 en hombre adulto.

**Verificación post-IOT — mnemotecnia MONA:**

1. **M** — Mala posición del tubo (esofágico o muy profundo).
2. **O** — Obstrucción intraluminal.
3. **N** — Neumotórax.
4. **A** — Avería del equipo de ventilación.

**Complicaciones:** intubación esofágica, aspiración, trauma de vía aérea, intubación selectiva del bronquio derecho.

${imageBlock(
  "Secuencia de intubación orotraqueal — visualización de glotis",
  "assets/img/clase3/intubacion-orotraqueal.jpg"
)}`,
  },
  {
    title: "Secuencia de Rápida Intubación (SRI)",
    body: `Método estructurado para intubar a un paciente que aún ventila por sí mismo, minimizando el tiempo sin oxígeno.

**Regla de las P:**

| P | Acción |
|---|--------|
| **Preparación** | Oxígeno, aspiración, laringoscopio, tubos, fármacos, plan B |
| **Plan B** | Máscara laríngea, set de cricotiroidotomía, vía alternativa |
| **Posición** | Operador a la cabecera; cuello neutro o inmovilizado |
| **Preoxigenación** | O₂ 100% durante 3–5 minutos |
| **Premedicación** | Lidocaína, atropina, fentanilo según perfil del paciente |
| **Poner en órbita** | Inducción: propofol, etomidato, midazolam o ketamina |
| **Parálisis** | Succinilcolina, rocuronio o vecuronio |
| **Presión cricoidea** | Maniobra de Sellick |
| **Poner el tubo** | Laringoscopía en menos de 30 segundos |
| **Posición del tubo** | Auscultación, capnografía, Rx de tórax |
| **Protección del tubo** | Fijación y neumotaponamiento |

${imageBlock(
  "Algoritmo vía aérea difícil y regla de las P (SRI)",
  "assets/img/clase3/secuencia-rapida-intubacion.jpg"
)}`,
  },
  {
    title: "Vía aérea de rescate",
    body: `**Si falla la IOT — algoritmo de no pánico:**

1. Mantener la calma.  
2. Pedir ayuda adicional.  
3. Ventilar con bolsa-válvula-máscara.  
4. Si no ventila → intentar intubar.  
5. Si no intuba → volver a ventilar.  
6. Si no ventila ni intuba → **cricotiroidotomía por punción o quirúrgica**.

**Otras vías:** intubación nasotraqueal, fibroscopio, guía de mandril.

**Cricotiroidotomía:** palpar cartílago tiroides → membrana cricotiroidea → acceso de emergencia.

${imageBlock(
  "Anatomía cricotiroidotomía y vía aérea quirúrgica",
  "assets/img/clase3/cricotiroidotomia-anatomia.jpg"
)}`,
  },
  {
    title: "Síntesis vía aérea",
    body: `- Sin VA no hay oxigenación: es el primer eslabón del soporte vital.
- Antes de intubar, defina siempre un **plan B**.
- La SRI es el estándar en paciente que respira con indicación de IOT.
- Use **MONA** para confirmar tubo recién colocado.
- Ante fracaso total de ventilación e intubación → cricotiroidotomía.

${imageBlock(
  "Auxiliares para ventilación y oxigenación",
  "assets/img/clase3/imagen-1.jpg"
)}`,
  },
];

const MOD4_CARDS = [
  {
    title: "Decisiones en emergencias",
    body: `| Tipo de decisión | Pregunta guía |
|------------------|---------------|
| Predecisión | ¿El cuadro está claro? Si no, observar y reevaluar. |
| Triage | ¿A quién atendemos primero? |
| Resucitación | ¿Qué estabiliza ahora mismo? |
| Diagnósticas | ¿Qué prueba confirma o descarta? |
| Terapéuticas | ¿Cuál es el tratamiento de elección? |
| Disposición | ¿Alta segura, observación o internación? |
| Valoración | ¿Las decisiones fueron acertadas? |

En urgencias, **el caso permanece abierto** hasta demostrar que el paciente no enfrenta riesgo vital oculto.`,
  },
  {
    title: "Seguridad en la escena",
    body: `**Riesgos según el lugar:**

- **Vía pública:** siniestro vial, agresión, autopista, cables energizados, incendio.
- **Domicilio:** accesos, horario, actitud de acompañantes, armas posibles.
- **Sala de emergencias:** dinámica familiar, agitación, riesgo de contagio.

**Conducta base:** no ingresar sin confirmar seguridad; usar EPP (guantes, protección ocular, mascarilla); alejar a la víctima del peligro residual; leer la escena como un mapa antes de intervenir.`,
  },
  {
    title: "Primer contacto y valoración vital inicial",
    body: `**Primer contacto:** comprobar permeabilidad de vía aérea, calidad de la respiración y estado de la circulación (pulso, sangrado, color).

Si hay amenaza vital: **oxígeno, acceso venoso, monitor cardíaco, pulsioximetría y signos vitales completos.**

**Secuencia general:**

1. Vía aérea, respiración y circulación.  
2. O₂, vía EV, monitor y oxímetro.  
3. Constantes vitales.  
4. Interrogatorio dirigido.  
5. Examen focalizado.  
6. ECG, imágenes y laboratorio según sospecha.

Trate al mismo tiempo que evalúa: cada hallazgo mortal se corrige en el acto.

${imageBlock(
  "Flujo primer contacto y sistemática de atención",
  "assets/img/clase4/primer-contacto-abc.jpg"
)}`,
  },
  {
    title: "Interrogatorio dirigido",
    body: `**Motivo de consulta:** reconstruir cronológicamente qué pasó, cuándo, cómo y dónde; inicio, duración, intensidad, calidad del síntoma y factores que lo modulan.

**Antecedentes personales:** alergias, medicación actual, enfermedades, cirugías, antecedentes familiares, hábitos (tabaco, alcohol, sustancias).

**Revisión por aparatos:** general, respiratorio, cardiovascular, digestivo, genitourinario, neurológico, musculoesquelético y piel.`,
  },
  {
    title: "Valoración del síntoma — Regla CALMAE",
    body: `| Letra | Significado |
|-------|-------------|
| **C** | Cantidad y Calidad (tipo, intensidad, descripción) |
| **A** | Aparición, inicio y duración |
| **L** | Localización e irradiación |
| **M** | Modificadores (qué lo mejora o empeora) |
| **A** | Signos y síntomas asociados |
| **E** | Evaluar con serenidad y sin saltar pasos |

${imageBlock(
  "Dolor abdominal — etiologías según localización",
  "assets/img/clase4/dolor-abdominal-localizacion.jpg"
)}`,
  },
  {
    title: "Electrocardiografía básica",
    body: `**Escala del papel:** cuadradito = 1 mm = 0,04 s (horizontal) / 0,1 mV (vertical). Cuadrado grande = 5 mm = 0,20 s / 0,5 mV.

**Lectura sistemática:**

- Ritmo: ¿sinusal? ¿regular?
- Frecuencia: <60 bradicardia; >100 taquicardia.
- Intervalos: PR <0,20 s; QRS <0,12 s; QTc <0,43 s.
- Buscar isquemia, hipertrofias y bloqueos.

**Valores de referencia:** PR 0,12–0,20 s; QRS <0,12 s; QTc <0,43 s.

${imageBlock(
  "Dolor de pecho — etiologías según localización",
  "assets/img/clase4/dolor-pecho-localizacion.jpg"
)}`,
  },
  {
    title: "Ritmos cardíacos esenciales",
    body: `- **Ritmo sinusal:** onda P positiva en II, FC 60–100, regular.
- **Fibrilación auricular:** ritmo irregular, ondas P no discernibles.
- **Taquicardia ventricular:** QRS ancho, FC 150–250, regular.
- **Fibrilación ventricular:** trazado caótico sin QRS definidos.
- **Bradicardia sinusal:** FC <60 con ondas P normales.

Compare siempre con ECG previos del paciente cuando existan.`,
  },
  {
    title: "Radiografía de tórax y laboratorio",
    body: `**Rx de tórax:** valorar parénquima, silueta cardíaca, mediastino, diafragma, neumotórax y derrame pleural.

**Segmentos pulmonares:** correlacionar hallazgos radiológicos con la zona anatómica afectada.

**Laboratorio en urgencias:** hemograma, electrolitos, función renal, biomarcadores cardíacos, gasometría y pruebas dirigidas según el cuadro.

${imageBlock(
  "Compromiso pulmonar por segmentos en Rx tórax",
  "assets/img/clase4/compromiso-pulmonar-segmentos.jpg"
)}`,
  },
];

const MOD5_CARDS = [
  {
    title: "Dolor de pecho — Valoración inicial",
    body: `Los diagnósticos diferenciales varían según la localización del dolor (consulte el mapa del módulo 4).

**Abordaje inicial del dolor torácico:**

- Valoración vital, oxígeno, vía venosa y monitorización continua.
- **ECG en los primeros diez minutos.**
- Historia con enfoque CALMAE y factores de riesgo cardiovascular.
- Constantes, auscultación cardíaca y pulmonar.

${imageBlock(
  "Algoritmo valoración inicial dolor de pecho",
  "assets/img/clase5/valoracion-dolor-pecho.jpg"
)}`,
  },
  {
    title: "Infarto agudo de miocardio (IAM)",
    body: `**Diagnóstico:** dolor isquémico típico más elevación del ST (IAMCEST) o troponinas elevadas sin elevación de ST (IAMSEST).

**IAMCEST:** aspirina, nitratos si no hay contraindicación, analgesia con morfina si dolor intenso, anticoagulación y **reperfusión urgente** (angioplastia primaria o fibrinólisis según tiempos y recursos).

**El daño miocárdico es función del tiempo:** cuanto antes se restablezca el flujo coronario, mejor el pronóstico.`,
  },
  {
    title: "Síndrome coronario agudo y otras causas",
    body: `- **SCA sin elevación de ST:** troponinas positivas; antiagregación y anticoagulación según riesgo.
- **Disección aórtica:** dolor desgarrador migratorio; diferencia de presión entre brazos; angioTAC urgente.
- **TEP:** disnea súbita, dolor pleurítico, taquicardia; D-dímero y angioTAC según probabilidad.
- **Pericarditis aguda:** dolor pleurítico, roce pericárdico, elevación difusa del ST.`,
  },
  {
    title: "Hipotensión y shock",
    body: `| Tipo | Causa | Hallazgos clave |
|------|-------|-----------------|
| Hipovolémico | Hemorragia, deshidratación | Taquicardia, hipotensión, llenado capilar lento |
| Cardiogénico | IAM, arritmia, IC descompensada | Estertores, extremidades frías |
| Distributivo | Séptico, anafiláctico | Vasodilatación, piel caliente al inicio |
| Obstructivo | TEP, taponamiento, neumotórax a tensión | Ingurgitación yugular, hipotensión |

Tratar la causa de fondo y dar soporte hemodinámico (líquidos, vasopresores) según el mecanismo.`,
  },
  {
    title: "Insuficiencia cardíaca y edema agudo de pulmón",
    body: `**IC congestiva / EAP:** disnea que despierta por la noche, ortopnea, estertores bibasales, ingurgitación yugular.

**Manejo inicial:** oxígeno, posición semisentada, furosemida intravenosa, nitratos, morfina si persiste el dolor o la ansiedad, CPAP/BiPAP cuando esté disponible.`,
  },
  {
    title: "Arritmias — Bradicardia y taquicardias",
    body: `**Bradicardia sintomática:** atropina 0,5–1 mg EV; si no responde, marcapaso transcutáneo o transvenoso.

**Taquicardias:** diferenciar QRS ancho vs estrecho. TV inestable → cardioversión sincronizada. TSV estable → maniobras vagales y adenosina.

**Cardioversión eléctrica:** sincronizada en taquicardias con pulso; energía inicial típica 50–100 J sincronizados, ajustar según ritmo.`,
  },
  {
    title: "Crisis hipertensiva",
    body: `**Emergencia hipertensiva:** presión muy elevada con daño agudo de órgano blanco (encefalopatía, IAM, EAP, disección aórtica, eclampsia).

**Urgencia hipertensiva:** HTA severa sin lesión orgánica aguda demostrada.

Reduzca la presión arterial de forma **gradual**; evite caídas bruscas. En disección aórtica: betabloqueantes primero, luego vasodilatadores IV.

${imageBlock(
  "Algoritmo taquicardia con pulso / sin pulso",
  "assets/img/clase5/imagen-1.jpg"
)}`,
  },
];

const MOD6_CARDS = [
  {
    title: "Disnea — Valoración inicial",
    body: `**Disnea:** percepción subjetiva de falta de aire o esfuerzo respiratorio excesivo.

**Evaluar:** frecuencia respiratoria, SpO₂, uso de musculatura accesoria, capacidad de hablar frases completas, cianosis, auscultación, Rx de tórax y gasometría si hay duda de la gravedad.

**Diagnósticos a descartar:** asma, EPOC, neumonía, TEP, EAP, neumotórax, aspiración de cuerpo extraño.

${imageBlock(
  "Algoritmo valoración inicial disnea",
  "assets/img/clase6/valoracion-disnea.jpg"
)}`,
  },
  {
    title: "Crisis asmática",
    body: `**Hallazgos:** sibilancias espiratorias, prolongación de la espiración, taquipnea, hipoxemia.

**Tratamiento:** salbutamol nebulizado o MDI con cámara; bromuro de ipratropio; corticoides sistémicos; oxígeno si SpO₂ <94%; adrenalina IM si hay componente anafiláctico.

**Señales de gravedad extrema:** tórax silencioso, cianosis, agotamiento respiratorio, alteración de conciencia → preparar intubación.`,
  },
  {
    title: "EPOC descompensada",
    body: `Exacerbación con aumento de disnea, mayor volumen y purulencia del esputo, y trabajo respiratorio creciente.

**Conducta:** broncodilatadores de acción rápida, corticoides sistémicos, antibióticos si hay sospecha infecciosa; oxígeno titulado (objetivo SpO₂ 88–92% en EPOC conocido); BiPAP si acidosis respiratoria o fatiga.`,
  },
  {
    title: "Neumonía aguda de la comunidad (NAC)",
    body: `Cuadro típico: fiebre, tos productiva, expectoración y dolor pleurítico con infiltrado en Rx.

**Criterios de hospitalización:** escala CURB-65 elevada, hipoxemia, comorbilidades relevantes o falla al tratamiento ambulatorio.

**Antibióticos:** según guía local, gravedad y factores de riesgo del paciente.

${imageBlock(
  "Criterios CURB-65 neumonía",
  "assets/img/clase6/imagen-1.jpg"
)}`,
  },
];

const MOD7_CARDS = [
  {
    title: "Cefalea — Valoración inicial",
    body: `**Banderas rojas:** inicio en trueno («la peor de su vida»), fiebre con rigidez de nuca, déficit neurológico focal, alteración de conciencia, trauma reciente, inmunosupresión o embarazo.

**Hemorragia subaracnoidea (HSA):** cefalea súbita intensa, rigidez meníngea, fotofobia. TAC sin contraste; si es normal y la sospecha persiste, punción lumbar.

${imageBlock(
  "Algoritmo valoración inicial cefalea",
  "assets/img/clase7/valoracion-cefalea.jpg"
)}`,
  },
  {
    title: "Síncope",
    body: `Pérdida breve de conciencia por **hipoperfusión cerebral global**, con recuperación espontánea.

**Etiologías:** vasovagal, cardíaca (arritmia, estenosis aórtica), ortostática, neurológica.

**Estudio inicial:** ECG de 12 derivaciones, constantes en decúbito y bipedestación, historia de palpitaciones, dolor torácico o esfuerzo desencadenante.`,
  },
  {
    title: "Accidente cerebrovascular (ACV)",
    body: `**Diferenciar isquémico vs hemorrágico** con TAC sin contraste de urgencia.

**Ictus isquémico:** valorar trombólisis intravenosa dentro de la ventana del protocolo institucional. **Cada minuto sin reperfusión destruye tejido cerebral.**

**Medidas generales:** soporte vital, oxígeno si hipoxemia, control prudente de glucemia y presión arterial (evitar descensos agresivos salvo >220/120 mmHg), neuroimagen y traslado a unidad de ictus.`,
  },
  {
    title: "Convulsiones y estado de conciencia alterado",
    body: `**Convulsión activa:** proteger de traumatismos, oxígeno, acceso venoso, benzodiacepina (diazepam o midazolam), investigar causa (hipoglucemia, intoxicación, infección).

**Estado epiléptico:** crisis >5 minutos o repetidas sin recuperación entre ellas → escalonar tratamiento según protocolo.`,
  },
  {
    title: "Escala de Glasgow y meningitis",
    body: `**Glasgow (GCS):**

| Componente | Puntuación |
|------------|------------|
| Apertura ocular | 1–4 |
| Respuesta verbal | 1–5 |
| Respuesta motora | 1–6 |

**Total 3–15.** GCS ≤8 → valorar intubación para proteger la vía aérea.

**Meningitis aguda:** fiebre, cefalea, rigidez de nuca, fotofobia. Iniciar antibióticos empíricos **antes** de la punción lumbar si el procedimiento se retrasa más de 30 minutos. Dexametasona según protocolo local.

${imageBlock(
  "Escala de Glasgow — tabla visual",
  "assets/img/clase7/escala-glasgow.jpg"
)}`,
  },
];

const MOD8_CARDS = [
  {
    title: "Dolor abdominal — Valoración inicial",
    body: `Aplique **CALMAE** y el mapa anatómico del módulo 4 para orientar la sospecha.

**Urgencias quirúrgicas:** apendicitis, colecistitis, obstrucción intestinal, perforación, isquemia mesentérica.

**Aneurisma de aorta abdominal (AAA) roto:** dolor abdominal o lumbar pulsátil, masa palpable, shock. TAC urgente; no retrasar cirugía si hay ruptura confirmada.

${imageBlock(
  "Algoritmo valoración dolor abdominal",
  "assets/img/clase8/valoracion-dolor-abdominal.jpg"
)}`,
  },
  {
    title: "Hemorragia digestiva",
    body: `**Hemorragia digestiva alta (HDA):** hematemesis o melena. Causas frecuentes: úlcera péptica, varices esofágicas, gastritis erosiva. Acceso venoso, reposición de volumen, transfusión si precisa; endoscopía urgente.

**Hemorragia digestiva baja (HDB):** hematoquecia. Causas: diverticulosis, angiodisplasia, neoplasia. Priorizar estabilización hemodinámica.`,
  },
  {
    title: "Cólico renal",
    body: `Dolor lumbar intenso que irradia a flanco e ingle, a menudo con náuseas y hematuria microscópica o macroscópica.

**Tratamiento:** analgesia (AINE u opioides según contraindicaciones), hidratación, TAC si hay sospecha de obstrucción complicada o infección asociada.`,
  },
  {
    title: "Cetoacidosis diabética (CAD)",
    body: `**Criterios:** glucemia >250 mg/dL, cetonemia o cetonuria, acidosis metabólica (pH <7,3, bicarbonato <18 mEq/L).

**Manejo:** solución salina IV, insulina regular en infusión continua, corrección de potasio (administrar solo si K <3,3 mEq/L), buscar desencadenante (infección, omisión de insulina, evento agudo).`,
  },
  {
    title: "Equilibrio ácido-base y electrolitos",
    body: `**Acidosis metabólica:** con anión gap elevado (CAD, sepsis, intoxicaciones) vs normal (diarrea, fístulas).

**Potasio:** hipokalemia → arritmias; hiperkalemia → ondas T picudas y QRS ancho; tratamiento escalonado (gluconato de calcio, insulina + glucosa, resinas).

**Sodio:** corregir lentamente para evitar mielinolisis pontina (hiponatremia) o edema cerebral (hipernatremia).

${imageBlock(
  "Árbol diagnóstico acidosis metabólica",
  "assets/img/clase8/acido-base-arbol.jpg"
)}`,
  },
];

const MOD9_CARDS = [
  {
    title: "Reacción anafiláctica",
    body: `**Cuadro:** urticaria, angioedema, broncoespasmo e hipotensión tras exposición a alérgeno (alimento, fármaco, picadura).

**Tratamiento de primera línea:** **adrenalina IM** 0,3–0,5 mg (0,01 mg/kg en pediatría) en cara anterolateral del muslo; repetir cada 5–15 min si no hay mejoría. Añadir oxígeno, líquidos IV, antihistamínicos y corticoides.

${imageBlock(
  "Algoritmo anafilaxia — dosis adrenalina IM",
  "assets/img/clase9/anafilaxia-adrenalina.jpg"
)}`,
  },
  {
    title: "Síndrome febril e intoxicaciones",
    body: `**Fiebre sin foco infeccioso claro:** medicamentos, neoplasia, enfermedad autoinmune, hipertermia maligna.

**Intoxicación por monóxido de carbono:** cefalea, náuseas, confusión; la pulsioximetría puede ser **normal** (no detecta carboxihemoglobina). Oxígeno al 100% o cámara hiperbárica según gravedad.

**Intoxicaciones frecuentes:** antidepresivos tricíclicos (QRS ancho, convulsiones → bicarbonato); paracetamol (N-acetilcisteína); opioides (naloxona).`,
  },
  {
    title: "Quemaduras, golpe de calor e hipotermia",
    body: `**Quemaduras:** estimar superficie con la regla del 9; reponer líquidos según extensión y profundidad. Priorizar vía aérea si hubo inhalación de humo, acceso venoso, analgesia y curación estéril.

**Golpe de calor:** temperatura >40 °C con alteración neurológica. Enfriamiento activo, hidratación y monitorización continua.

**Hipotermia:** recalentamiento pasivo (leve) o activo (moderada/severa). Manipular con suavidad para no desencadenar arritmias.`,
  },
  {
    title: "Otros cuadros frecuentes",
    body: `- **Dolor lumbar:** banderas rojas — síndrome de cauda equina, infección, fractura patológica, neoplasia.
- **Ataque de pánico:** diagnóstico de exclusión; hiperventilación y parestesias peribucales.
- **Vértigo:** periférico (benigno, sin déficit neurológico) vs central (déficit focal, cefalea severa).
- **Gripe vs resfío común:** cuadros de vías altas con distinta intensidad y duración.`,
  },
  {
    title: "Fórmulas y datos de referencia",
    body: `**Parámetros respiratorios, cardiovasculares, hemodinámicos, soluciones de rehidratación, insuficiencia renal aguda, función hepática y equivalencias de corticoides** — disponibles en las tablas de referencia rápida del material complementario del curso.

${imageBlock(
  "Tabla fórmulas y parámetros de emergencia",
  "assets/img/clase9/formulas-emergencias.jpg"
)}`,
  },
];

function buildContent() {
  return [
    HEADER,
    buildIntro(),
    moduleSection(
      1,
      "PARO CARDIORRESPIRATORIO (PCR)",
      "4 horas",
      "El participante reconocerá un PCR, activará el SME, iniciará RCP básica, aplicará desfibrilación y comprenderá los algoritmos de RCP avanzada.",
      MOD1_CARDS
    ),
    moduleSection(
      2,
      "TRAUMA (Tx)",
      "4 horas",
      "El participante aplicará el protocolo secuencial del paciente traumatizado (evaluación primaria ABCDE, resucitación, evaluación secundaria).",
      MOD2_CARDS
    ),
    moduleSection(
      3,
      "VÍA AÉREA (VA)",
      "3 horas",
      "El participante identificará obstrucciones de vía aérea, aplicará maniobras de permeabilización y conocerá las técnicas de intubación y vía aérea de rescate.",
      MOD3_CARDS
    ),
    moduleSection(
      4,
      "CONCEPTOS INICIALES (CI)",
      "3 horas",
      "El participante aplicará la sistemática de decisiones en emergencias, seguridad en escena, interrogatorio dirigido e interpretación básica de ECG y Rx tórax.",
      MOD4_CARDS
    ),
    moduleSection(
      5,
      "CARDIOVASCULAR (CV)",
      "3 horas",
      "El participante valorará dolor de pecho, identificará síndromes coronarios agudos, arritmias, shock e insuficiencia cardíaca.",
      MOD5_CARDS
    ),
    moduleSection(
      6,
      "RESPIRATORIO (RESP)",
      "2 horas",
      "El participante valorará disnea, identificará crisis asmática, EPOC descompensada y neumonía aguda.",
      MOD6_CARDS
    ),
    moduleSection(
      7,
      "NEUROLÓGICO (NEURO)",
      "3 horas",
      "El participante valorará cefalea, síncope, ACV, convulsiones y alteración del estado de conciencia.",
      MOD7_CARDS
    ),
    moduleSection(
      8,
      "ABDOMINAL (ABD) Y MEDIO INTERNO (MI)",
      "3 horas",
      "El participante valorará dolor abdominal, hemorragia digestiva y trastornos del medio interno (cetoacidosis, equilibrio ácido-base, electrolitos).",
      MOD8_CARDS
    ),
    moduleSection(
      9,
      "ANEXOS (Ax)",
      "2 horas",
      "El participante reconocerá situaciones especiales frecuentes en emergencias y consultará tablas de referencia rápida.",
      MOD9_CARDS
    ),
    FOOTER,
  ].join("\n");
}

function main() {
  const content = buildContent();
  fs.writeFileSync(MD, content, "utf8");
  const cardCount =
    2 +
    MOD1_CARDS.length +
    MOD2_CARDS.length +
    MOD3_CARDS.length +
    MOD4_CARDS.length +
    MOD5_CARDS.length +
    MOD6_CARDS.length +
    MOD7_CARDS.length +
    MOD8_CARDS.length +
    MOD9_CARDS.length;
  console.log(`Escrito: ${MD}`);
  console.log(`Tarjetas: intro 2 + módulos ${cardCount - 2} = ${cardCount} total`);
}

main();
