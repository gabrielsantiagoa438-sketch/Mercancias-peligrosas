import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const JSON_PATH =
  process.env.MASTERIYO_JSON ||
  "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json";
const CACHE_BUST = { css: "aux22", js: "aux9" };
const ONLY_MODULE = process.env.ONLY_MODULE ? Number(process.env.ONLY_MODULE) : null;
const CLASS_IMAGES_MIN = 3;
const CLASS_IMAGES_MAX = 7;
const MAX_CARDS_PER_MODULE = 28;
const CARD_BODY_MAX_CHARS = 900;
const CARD_PLAIN_MAX_CHARS = 520;

const ACCENTS = ["accent-blue", "accent-green", "accent-yellow", "accent-red"];
const MODULES = [
  {
    id: 1,
    sectionId: 410,
    short: "Marco normativo",
    slug: "marco-normativo",
    imageFile: "modulo-1-marco-normativo.jpg",
    description: "Ley 769, funciones del auxiliar de transito y normas de convivencia vial.",
  },
  {
    id: 2,
    sectionId: 380,
    short: "SG-SST",
    slug: "sg-sst",
    imageFile: "modulo-2-sg-sst.jpg",
    description: "Riesgos laborales, EPP y procedimientos seguros en la labor vial.",
  },
  {
    id: 3,
    sectionId: 383,
    short: "PMT",
    slug: "pmt",
    imageFile: "modulo-3-pmt.jpg",
    description: "Planes de manejo de transito: elaboracion, autorizacion y supervision.",
  },
  {
    id: 4,
    sectionId: 388,
    short: "Senalizacion vial",
    slug: "senalizacion",
    imageFile: "modulo-4-senalizacion-vial.jpg",
    description: "Senales verticales, horizontales, tunel y dispositivos de control.",
  },
  {
    id: 5,
    sectionId: 400,
    short: "Obras en la via",
    slug: "obras",
    imageFile: "modulo-5-obras-via.jpg",
    description: "Zonas de obra, canalizacion, dispositivos y control del transito.",
  },
  {
    id: 6,
    sectionId: 399,
    short: "Eventos especiales",
    slug: "eventos",
    imageFile: "modulo-6-eventos-especiales.jpg",
    description: "Senalizacion para eventos programables y no programables en la via.",
  },
  {
    id: 7,
    sectionId: 724,
    short: "Primeros auxilios",
    slug: "primeros-auxilios",
    imageFile: "modulo-7-primeros-auxilios.jpg",
    description: "Atencion inicial en accidentes, emergencias traumaticas y NUSE 123.",
  },
  {
    id: 8,
    sectionId: 404,
    short: "Etica y servicio",
    slug: "etica",
    imageFile: "modulo-8-etica-servicio.jpg",
    description: "Etica profesional, comunicacion asertiva y servicio al ciudadano.",
  },
];

const FINAL_CATEGORIES = [
  "Marco Normativo",
  "SG-SST",
  "PMT",
  "Senalizacion",
  "Obras Viales",
  "Eventos Especiales",
  "Primeros Auxilios",
  "Etica Vial",
];

const ACTIVITIES = {
  1: {
    scenario: {
      text: "En un cruce aglomerado un conductor ignora la senal y casi atropella a un peaton. Usted es auxiliar de transito.",
      options: [
        { text: "Gritarle insultos para intimidarlo", result: "Empeora el conflicto y pierde autoridad moral.", points: 0 },
        { text: "Intervenir con calma, recordar la norma y orientar el flafico", result: "Correcto. La cortesia y el control profesional mejoran la seguridad vial.", points: 2 },
        { text: "Ignorar la situacion porque no es su turno", result: "El auxiliar debe garantizar convivencia y cumplimiento normativo.", points: 0 },
      ],
    },
    game: {
      type: "truefalse",
      prompt: "Verdadero o falso segun Ley 769 y manual de senalizacion.",
      statements: [
        { text: "La via incluye calzada, andenes y zonas de estacionamiento.", correct: true, explanation: "Conceptos del Articulo 2 de la Ley 769." },
        { text: "El auxiliar de transito puede omitir el EPP si hace calor.", correct: false, explanation: "El EPP es obligatorio durante la jornada." },
        { text: "La cortesia vial contribuye a la seguridad.", correct: true, explanation: "Normas de comportamiento y cortesia en la via." },
        { text: "Transitar ebrio solo afecta al conductor.", correct: false, explanation: "Pone en riesgo a peatones y demas actores viales." },
      ],
    },
  },
  2: {
    scenario: {
      text: "Inicia turno en zona de obra bajo lluvia. Hay riesgo de resbalon y visibilidad reducida.",
      options: [
        { text: "Trabajar sin chaleco para no mojarse", result: "Reduce visibilidad y viola SG-SST.", points: 0 },
        { text: "Verificar EPP, procedimiento seguro y delimitar zona", result: "Correcto. Prevencion de riesgos laborales del auxiliar vial.", points: 2 },
        { text: "Parar labores sin avisar al supervisor", result: "Debe reportar y aplicar procedimiento definido.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona elementos de EPP del auxiliar de transito.",
      items: [
        { text: "Chaleco reflectivo", correct: true, explanation: "Alta visibilidad." },
        { text: "Silbato o medio sonoro", correct: true, explanation: "Comunicacion en campo." },
        { text: "Sandalias abiertas", correct: false, explanation: "Calzado inadecuado." },
        { text: "Guantes segun tarea", correct: true, explanation: "Proteccion segun riesgo." },
        { text: "Audifonos con musica alta", correct: false, explanation: "Impide escuchar el entorno." },
      ],
    },
  },
  3: {
    scenario: {
      text: "Intervencion en via principal requiere desviar transito por 48 horas.",
      options: [
        { text: "Improvisar conos sin plan escrito", result: "Un PMT exige documentacion y criterios tecnicos.", points: 0 },
        { text: "Elaborar y presentar PMT con canalizacion y senalizacion", result: "Correcto. Componentes y autorizacion del plan.", points: 2 },
        { text: "Cerrar la via sin aviso a movilidad", result: "Requiere autorizacion y seguimiento institucional.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena pasos basicos de un PMT.",
      steps: [
        "Identificar tipo de intervencion",
        "Definir esquema de canalizacion",
        "Seleccionar senales y dispositivos",
        "Presentar documento tecnico",
        "Obtener autorizacion",
        "Ejecutar y supervisar en campo",
      ],
    },
  },
  4: {
    scenario: {
      text: "Debe señalizar adelanto de curva cerrada en via rural de montaña.",
      options: [
        { text: "Solo pintar flecha en el pavimento", result: "Se requiere senalizacion vertical y horizontal complementaria.", points: 0 },
        { text: "Combinar senales reglamentarias, preventivas y dispositivos", result: "Correcto. Sistema integrado de senalizacion.", points: 2 },
        { text: "Usar cualquier color llamativo disponible", result: "Colores y formas estan normalizados.", points: 0 },
      ],
    },
    game: {
      type: "matchcolor",
      prompt: "Asocia el tipo de senal con su funcion principal.",
      pairs: [
        { situation: "PARE / CEDA EL PASO", color: "Reglamentaria" },
        { situation: "Curva peligrosa adelante", color: "Preventiva" },
        { situation: "Nombre de via / destino", color: "Informativa" },
        { situation: "Linea continua amarilla", color: "Horizontal" },
      ],
      colors: ["Reglamentaria", "Preventiva", "Informativa", "Horizontal"],
    },
  },
  5: {
    scenario: {
      text: "Zona de obra sin transicion adecuada: conductores invaden carril contrario.",
      options: [
        { text: "Ampliar cierre sin recalcular transiciones", result: "Diseno geometrico debe ser coherente.", points: 0 },
        { text: "Revisar transiciones, taper y dispositivos de canalizacion", result: "Correcto. Control en zonas de obra.", points: 2 },
        { text: "Retirar todas las senales para no confundir", result: "Empeora el riesgo en obra.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona dispositivos propios de zonas de obra.",
      items: [
        { text: "Conos y barreras plasticas", correct: true, explanation: "Canalizacion temporal." },
        { text: "Luces ambar intermitentes", correct: true, explanation: "Advertencia en obra." },
        { text: "Panel CB", correct: true, explanation: "Dispositivo de control." },
        { text: "Semáforo peatonal fijo sin obra", correct: false, explanation: "No es dispositivo temporal de obra." },
      ],
    },
  },
  6: {
    scenario: {
      text: "Marcha civica recorre varias cuadras el domingo. Debe actualizar la senalizacion.",
      options: [
        { text: "Dejar senales fijas de ayer", result: "EEP/EENP requieren actualizacion dinamica.", points: 0 },
        { text: "Desplazar dispositivos conforme avance el evento", result: "Correcto. Senalizacion para eventos especiales.", points: 2 },
        { text: "Cerrar toda la ciudad", result: "Debe ser proporcional al evento.", points: 0 },
      ],
    },
    game: {
      type: "truefalse",
      prompt: "Eventos especiales programables y no programables.",
      statements: [
        { text: "Un EEP puede planificarse con anticipacion.", correct: true, explanation: "Eventos programables." },
        { text: "Un EENP no requiere adaptacion rapida.", correct: false, explanation: "Los no programables exigen respuesta inmediata." },
        { text: "La senalizacion debe ser clara para conductores y peatones.", correct: true, explanation: "Principios fundamentales." },
        { text: "Solo importa la senalizacion vertical.", correct: false, explanation: "Se usan multiples elementos." },
      ],
    },
  },
  7: {
    scenario: {
      text: "Accidente de transito: un herido sangra y otro esta inconsciente pero respira.",
      options: [
        { text: "Mover a todos al carril rapidamente", result: "Riesgo de agravar lesiones.", points: 0 },
        { text: "Proteger escena, llamar 123, presion en hemorragia y posicion lateral si respira", result: "Correcto. Atencion inicial en emergencias traumaticas.", points: 2 },
        { text: "Dar agua al inconsciente", result: "Contraindicado en persona inconsciente.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena acciones de primer respondiente en accidente.",
      steps: [
        "Verificar seguridad de la escena",
        "Activar NUSE 123",
        "Evaluar victimas",
        "Controlar hemorragia visible",
        "No mover si hay sospecha de trauma grave",
        "Entregar informacion al equipo de respuesta",
      ],
    },
  },
  8: {
    scenario: {
      text: "Un conductor agresivo se niega a obedecer indicacion en interseccion.",
      options: [
        { text: "Responder con la misma agresividad", result: "Escala el conflicto.", points: 0 },
        { text: "Mantener comunicacion asertiva y solicitar apoyo si es necesario", result: "Correcto. Etica y servicio al ciudadano.", points: 2 },
        { text: "Retirarse y dejar el cruce descontrolado", result: "Debe garantizar continuidad segura.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona actitudes eticas del auxiliar de transito.",
      items: [
        { text: "Respeto al ciudadano", correct: true, explanation: "Servicio publico." },
        { text: "Imparcialidad en la norma", correct: true, explanation: "Etica profesional." },
        { text: "Humillacion publica al infractor", correct: false, explanation: "Prohibido." },
        { text: "Comunicacion clara y calmada", correct: true, explanation: "Comunicacion asertiva." },
        { text: "Aceptar sobornos", correct: false, explanation: "Corrupcion." },
      ],
    },
  },
};

const EXTRA_QUIZ = {
  7: [
    { text: "Ante accidente de transito lo primero es:", options: ["Mover victimas", "Verificar seguridad de la escena", "Tomar fotos"], correct: 1, explanation: "Proteger escena y auxiliares." },
    { text: "Ante hemorragia externa se aplica:", options: ["Presion directa con gasa", "Torniquete siempre", "Agua con jabon en la herida abierta"], correct: 0, explanation: "Presion directa 10-15 minutos." },
    { text: "Si la victima respira pero esta inconsciente:", options: ["Posicion lateral de seguridad", "Dar liquidos", "Sentarla"], correct: 0, explanation: "Proteger via aerea." },
    { text: "Numero de emergencias medicas en Bogota:", options: ["119", "123", "112"], correct: 1, explanation: "NUSE 123 activa SEMD." },
    { text: "El auxiliar NO debe:", options: ["Dar primeros auxilios basicos", "Retirar objetos incrustados", "Informar al 123"], correct: 1, explanation: "No retirar objetos incrustados." },
  ],
  8: [
    { text: "Comunicacion asertiva implica:", options: ["Agredir verbalmente", "Expresar con respeto y claridad", "Guardar silencio"], correct: 1, explanation: "Asertividad con respeto." },
    { text: "Ante conflicto en la via el auxiliar debe:", options: ["Escalar la pelea", "Modular y buscar solucion segura", "Ignorar"], correct: 1, explanation: "Manejo de conflictos." },
    { text: "La etica profesional exige:", options: ["Favoritismos", "Imparcialidad", "Soborno"], correct: 1, explanation: "Servicio imparcial." },
    { text: "Cultura vial promueve:", options: ["Competencia agresiva", "Respeto mutuo", "Exceso de velocidad"], correct: 1, explanation: "Convivencia y seguridad." },
    { text: "El auxiliar representa:", options: ["Solo a si mismo", "Autoridad de transito y servicio ciudadano", "Al conductor"], correct: 1, explanation: "Rol publico." },
  ],
};

function stripHtml(html) {
  return (html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function stripTitleEmoji(text) {
  let s = (text || "").normalize("NFC");
  s = s.replace(/\d\uFE0F?\u20E3\s*/gu, "");
  s = s.replace(/^\uFE0F+\s*/u, "");
  s = s.replace(/^️\s*/u, "");
  const lead =
    /^[\s\uFE0E\uFE0F\u200D]*(?:[\u{1F300}-\u{1FAFF}]|[\u{2600}-\u{27BF}]|\u2139)\s*/u;
  while (lead.test(s)) {
    s = s.replace(lead, "");
  }
  s = s.replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2139]+$/gu, "");
  return s.replace(/\s+/g, " ").trim();
}

function cleanTitle(title) {
  return stripTitleEmoji(stripHtml(title));
}

function cleanLessonHtml(html) {
  if (!html) return "";
  return html
    .replace(/\sdata-start="[^"]*"/g, "")
    .replace(/\sdata-end="[^"]*"/g, "")
    .replace(/\sdata-is-only-node=""/g, "")
    .replace(/<br\s*\/?>/gi, "<br>")
    .trim();
}

function youtubeIdFromUrl(url) {
  if (!url) return null;
  const m =
    url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) ||
    url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
}

function youtubeEmbed(url, title = "Video del curso") {
  const id = youtubeIdFromUrl(url);
  if (!id) return "";
  const safeTitle = escapeHtml(title);
  return `<figure class="video-embed">
  <div class="video-embed-frame">
    <iframe src="https://www.youtube.com/embed/${id}" title="${safeTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
  <figcaption class="muted">${safeTitle}</figcaption>
</figure>`;
}

function imagePlaceholder(label = "Agrega tu imagen aqui") {
  return `<figure class="card-image card-image-stacked"><div class="card-image-placeholder" role="img" aria-label="Espacio reservado para imagen">${escapeHtml(label)}</div></figure>`;
}

function moduleImagePlaceholder(imageFile) {
  const imagePath = `assets/img/modulos/${imageFile}`;
  return `<figure class="card-image card-image-module">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function classImagePlaceholder(modId, slot) {
  const imagePath = `assets/img/clase${modId}/imagen-${slot}.jpg`;
  return `<figure class="card-image card-image-stacked card-image-class">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function signImagePlaceholder(modId, filename) {
  const imagePath = `assets/img/clase${modId}/${filename}.jpg`;
  return `<figure class="card-image card-image-stacked card-image-sign">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function normalizeForMatch(text) {
  return cleanTitle(text || "")
    .replace(/ñ/gi, "n")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const SIGN_TYPE_IN_HTML =
  /[Ss]e(?:ñ|n)ales?\s+(?:[Rr]eglamentarias|[Pp]reventivas|[Ii]nformativas)/;
const SIGN_SECTION_SPLIT =
  /(?=<h[1-4][^>]*>[\s\S]*?[Ss]e(?:ñ|n)ales?\s+(?:[Rr]eglamentarias|[Pp]reventivas|[Ii]nformativas))/i;

function detectSignType(title, body = "") {
  const sources = [title, ...[...(body || "").matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi)].map((m) => m[1])];
  const plainBody = normalizeForMatch(stripHtml(body).slice(0, 220));

  for (const source of sources) {
    const norm = normalizeForMatch(source);
    if (!norm) continue;
    if (/senales?\s+reglamentarias/.test(norm) || /\bsro\b/.test(norm)) return "reglamentarias";
    if (/senales?\s+preventivas/.test(norm) || /\bsppo\b/.test(norm) || /\bspo\b/.test(norm)) return "preventivas";
    if (/senales?\s+informativas/.test(norm) || /\bsio\b/.test(norm) || /\bitd\b/.test(norm)) return "informativas";
  }

  if (/^son senales?\s+informativas/.test(plainBody) || /^las senales?\s+informativas/.test(plainBody)) {
    return "informativas";
  }
  if (/^las senales?\s+preventivas/.test(plainBody)) return "preventivas";
  if (/^las senales?\s+reglamentarias/.test(plainBody)) return "reglamentarias";

  return null;
}

function signImageFilename(modId, card, signType, usedNames) {
  const titleNorm = normalizeForMatch(card.title);
  let base = `senales-${signType}`;
  if (/obra|sro|sppo|spo|transitor|itp|zonas de obra/.test(titleNorm)) {
    base = `${base}-obras`;
  } else if (/evento|especial|eenp|eep/.test(titleNorm)) {
    base = `${base}-eventos`;
  }

  let filename = base;
  let counter = 2;
  while (usedNames.has(filename)) {
    filename = `${base}-${counter++}`;
  }
  usedNames.add(filename);
  return filename;
}

function cardNeedsSignExampleImage(card) {
  if (detectSignType(card.title, card.body)) return true;
  const plain = stripHtml(card.body || "");
  const titleNorm = normalizeForMatch(card.title);
  if (/senal/.test(titleNorm) && /ejemplos/i.test(plain)) return true;
  if (/tipos de senales/.test(titleNorm)) return true;
  return false;
}

function splitSignExampleCards(cards) {
  return cards.flatMap((card) => {
    const body = card.body || "";
    const signHeadingMatches = body.match(new RegExp(`<h[1-4][^>]*>[\\s\\S]*?${SIGN_TYPE_IN_HTML.source}`, "gi"));
    if (!signHeadingMatches || signHeadingMatches.length < 2) return [card];

    const parts = body
      .split(SIGN_SECTION_SPLIT)
      .map((part) => part.trim())
      .filter((part) => stripHtml(part).length > 35);

    if (parts.length <= 1) return [card];

    const result = [];
    const firstIsSignSection = SIGN_TYPE_IN_HTML.test(parts[0]);

    if (!firstIsSignSection) {
      result.push({ title: card.title, body: parts[0] });
    }

    const signParts = firstIsSignSection ? parts : parts.slice(1);
    for (const part of signParts) {
      const heading = part.match(/^<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i);
      const sectionTitle = heading ? cleanTitle(heading[1]) : card.title;
      const sectionBody = heading ? part.replace(heading[0], "").trim() : part;
      result.push({
        title: sectionTitle.replace(/^[\d.\s🟥🟨🟦🔹ℹ️ℹ]+/u, "").trim() || sectionTitle,
        body: sectionBody || part,
      });
    }

    return result.length > 1 ? result : [card];
  });
}

function attachImageToCard(card, placeholder) {
  const body = card.body || "";
  const { startsWithVideo, hasVideo, textAfterVideo } = cardBodyMetrics(body);
  const imageBelow = startsWithVideo || (hasVideo && textAfterVideo.length < 40);

  return {
    ...card,
    body: imageBelow ? (body ? `${body}\n${placeholder}` : placeholder) : placeholder + (body ? `\n${body}` : ""),
    imageBelow,
  };
}

function injectSignExampleImages(cards, modId) {
  const usedNames = new Set();

  return cards.map((card) => {
    if (!cardNeedsSignExampleImage(card)) return card;

    const signType = detectSignType(card.title, card.body);
    if (!signType) return card;

    const cleaned = { ...card, body: stripImagePlaceholders(card.body) };
    const filename = signImageFilename(modId, cleaned, signType, usedNames);
    return attachImageToCard(cleaned, signImagePlaceholder(modId, filename));
  });
}

function stripImagePlaceholders(html) {
  return (html || "").replace(/<figure class="card-image[^"]*">[\s\S]*?<\/figure>\s*/gi, "").trim();
}

function cardBodyMetrics(body) {
  const plain = stripHtml(body || "");
  const startsWithVideo = /^\s*<figure class="video-embed"/.test(body || "");
  const hasVideo = (body || "").includes("video-embed");
  const textAfterVideo = (body || "").replace(/^\s*<figure class="video-embed">[\s\S]*?<\/figure>\s*/i, "").trim();
  return { plain, startsWithVideo, hasVideo, textAfterVideo };
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanCardBody(card) {
  const title = (card.title || "").trim();
  let body = card.body || "";

  if (title) {
    body = body.replace(new RegExp(`^\\s*<h[23][^>]*>\\s*${escapeRegex(title)}\\s*<\\/h[23]>\\s*`, "i"), "");
  }

  body = body
    .replace(/<h[23][^>]*>\s*(?:&nbsp;|\u00a0|\s)*<\/h[23]>/gi, "")
    .replace(/(<p>\s*(?:&nbsp;|\u00a0|\s)*<\/p>\s*)+/gi, "")
    .trim();

  return { ...card, body };
}

function splitHtmlSections(html) {
  const parts = (html || "")
    .split(/(?=<h[23][^>]*>)/i)
    .map((part) => part.trim())
    .filter((part) => stripHtml(part).length > 30);

  if (parts.length <= 1) return [];

  return parts.map((part) => {
    const heading = part.match(/^<h([23])[^>]*>([\s\S]*?)<\/h\1>/i);
    if (!heading) return { title: "", body: part };
    return {
      title: cleanTitle(heading[2]),
      body: part.replace(heading[0], "").trim(),
    };
  });
}

function splitOversizedCard(card) {
  const body = card.body || "";
  const { plain } = cardBodyMetrics(body);
  if (plain.length <= CARD_PLAIN_MAX_CHARS && body.length <= CARD_BODY_MAX_CHARS) {
    return [cleanCardBody(card)];
  }

  const sections = splitHtmlSections(body);
  if (sections.length <= 1) {
    return [cleanCardBody(card)];
  }

  return sections.map((section, index) =>
    cleanCardBody({
      title: section.title || (index === 0 ? card.title : ""),
      body: section.body || "",
    }),
  );
}

function removeEmptyCards(cards) {
  return cards.filter((card) => {
    const { plain, hasVideo } = cardBodyMetrics(card.body);
    if (hasVideo) return true;
    return plain.length >= 20;
  });
}

function mergeCardBodies(first, second) {
  const firstMetrics = cardBodyMetrics(first.body);
  const secondMetrics = cardBodyMetrics(second.body);
  let body = first.body;

  if (firstMetrics.hasVideo && secondMetrics.hasVideo) {
    body = firstMetrics.plain.length >= secondMetrics.plain.length ? first.body : second.body;
  } else if (firstMetrics.hasVideo && !secondMetrics.hasVideo) {
    body = `${first.body}\n${second.body}`.trim();
  } else if (!firstMetrics.hasVideo && secondMetrics.hasVideo) {
    body = `${second.body}\n${first.body}`.trim();
  } else if (secondMetrics.plain.length > firstMetrics.plain.length) {
    body = second.body;
  }

  return cleanCardBody({
    title: first.title || second.title,
    body,
    imageBelow: first.imageBelow || second.imageBelow,
  });
}

function dedupeCardsByTitle(cards) {
  const out = [];
  const seen = new Map();

  for (const card of cards) {
    const key = (card.title || "").toLowerCase().trim();
    if (!key) {
      out.push(card);
      continue;
    }

    const previous = seen.get(key);
    if (!previous) {
      seen.set(key, card);
      out.push(card);
      continue;
    }

    const merged = mergeCardBodies(previous, card);
    const index = out.indexOf(previous);
    out[index] = merged;
    seen.set(key, merged);
  }

  return out;
}

function refineCards(cards) {
  let refined = cards.flatMap((card) => splitOversizedCard(card));
  refined = removeEmptyCards(refined);
  refined = dedupeCardsByTitle(refined);
  refined = refined.map((card) => cleanCardBody(card));
  refined = removeEmptyCards(refined);
  refined = splitSignExampleCards(refined);
  refined = removeEmptyCards(refined);

  if (refined.length > MAX_CARDS_PER_MODULE) {
    refined = refined.slice(0, MAX_CARDS_PER_MODULE);
  }

  return refined;
}

function computeGenericImageCount(totalCards, thematicCount = 0) {
  if (totalCards <= 0) return 0;
  const scaled = Math.round(totalCards / 4);
  const target = Math.min(CLASS_IMAGES_MAX, Math.max(CLASS_IMAGES_MIN, scaled));
  if (!thematicCount) return target;
  const reduction = Math.min(target - CLASS_IMAGES_MIN, Math.floor(thematicCount * 0.6));
  return Math.max(CLASS_IMAGES_MIN, target - reduction);
}

function pickInterleavedImageSlots(totalCards, imageCount) {
  if (totalCards <= 0 || imageCount <= 0) return [];

  const count = Math.min(imageCount, totalCards);
  const minGap = count >= 6 ? 3 : count >= 4 ? 2 : 1;
  const slots = [];

  for (let i = 0; i < count; i++) {
    let index = Math.round(((i + 1) * (totalCards - 1)) / (count + 1));
    while (slots.some((slot) => Math.abs(slot - index) < minGap) && index < totalCards - 1) index += 1;
    while (slots.some((slot) => Math.abs(slot - index) < minGap) && index > 0) index -= 1;
    slots.push(index);
  }

  slots.sort((a, b) => a - b);
  for (let i = 1; i < slots.length; i++) {
    if (slots[i] - slots[i - 1] < minGap) {
      slots[i] = Math.min(slots[i - 1] + minGap, totalCards - 1);
    }
  }

  return slots;
}

function stripGenericImagePlaceholders(html) {
  return (html || "")
    .replace(/<figure class="card-image[^"]*">[\s\S]*?imagen-\d+\.jpg[\s\S]*?<\/figure>\s*/gi, "")
    .trim();
}

function injectClassImages(cards, modId) {
  const cleaned = cards.map((card) => ({ ...card, body: stripGenericImagePlaceholders(card.body) }));
  const thematicCount = cleaned.filter((card) => (card.body || "").includes("card-image-sign")).length;
  const eligible = cleaned
    .map((card, index) => ({ card, index }))
    .filter(({ card }) => !(card.body || "").includes("card-image-placeholder"));

  const imageCount = computeGenericImageCount(cleaned.length, thematicCount);
  const slots = pickInterleavedImageSlots(eligible.length, imageCount);
  const targetIndices = slots.map((slot) => eligible[slot]?.index).filter((index) => index !== undefined);

  let imageNumber = 0;
  return cleaned.map((card, index) => {
    if (targetIndices.indexOf(index) === -1) return card;
    imageNumber += 1;
    return attachImageToCard(card, classImagePlaceholder(modId, imageNumber));
  });
}

function processContentHtml(html, { videoUrl, videoTitle } = {}) {
  let out = cleanLessonHtml(html || "");
  out = out.replace(/<img\b[^>]*>/gi, "");
  out = out.replace(
    /<a[^>]+href=["'](https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    (_match, url, label) => youtubeEmbed(url, stripHtml(label) || "Video"),
  );
  out = out.replace(
    /(https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[^\s<"']+)/gi,
    (url) => youtubeEmbed(url, videoTitle || "Video"),
  );
  if (videoUrl && !out.includes("youtube.com/embed/")) {
    out = `${youtubeEmbed(videoUrl, videoTitle || "Video de la leccion")}\n${out}`;
  }
  out = out.replace(
    /<h([23])[^>]*>\s*(<figure class="card-image">[\s\S]*?<\/figure>)\s*<\/h\1>/gi,
    "$2",
  );
  out = out.replace(/<p>\s*(<figure class="card-image">[\s\S]*?<\/figure>)\s*<\/p>/gi, "$1");
  return out.trim();
}

function extractCourseIntroVideo(html) {
  const m = (html || "").match(/https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  return m ? `https://youtu.be/${m[1]}` : null;
}

function collectSupportVideos(j) {
  const sectionId = 674;
  return j.lessons
    .filter((l) => Number(l.post_parent) === sectionId && l.postmeta?._video_source_url?.[0])
    .sort((a, b) => Number(a.menu_order) - Number(b.menu_order))
    .map((l) => ({
      title: cleanTitle(l.post_title),
      url: l.postmeta._video_source_url[0],
    }));
}

function splitIntoCards(html) {
  const cleaned = html;
  if (!cleaned || cleaned.length < 80) return [];

  const parts = cleaned.split(/(?=<h[23][^>]*>)/i).filter((p) => stripHtml(p).length > 35);
  if (parts.length <= 1) {
    return [{ title: "", body: cleaned }];
  }
  return parts.map((part) => {
    const m = part.match(/^<h([23])[^>]*>([\s\S]*?)<\/h\1>/i);
    if (m) {
      return { title: cleanTitle(m[2]), body: part.replace(m[0], "").trim() };
    }
    return { title: "", body: part.trim() };
  });
}

function parseQuestion(q) {
  let text = stripHtml(q.post_excerpt);
  if (!text || text.length < 10) {
    const opts = JSON.parse(q.post_content || "[]");
    const correct = opts.find((o) => o.correct);
    if (correct && correct.name && !/^Option \d/.test(correct.name)) {
      text = "Segun la normativa de auxiliar de transito, seleccione la opcion correcta sobre: " + correct.name.replace(/^[A-D]\.\s*/, "").slice(0, 80);
    } else {
      text = "Seleccione la respuesta correcta:";
    }
  }
  text = text.replace(/^PREGUNTA \d+\.\s*/i, "").trim();
  const rawOpts = JSON.parse(q.post_content || "[]");
  if (rawOpts.some((o) => /^Option \d/.test(o.name))) return null;
  const options = rawOpts.map((o) => o.name.replace(/^[A-D]\.\s*/, "").trim());
  const correct = rawOpts.findIndex((o) => o.correct);
  if (correct < 0 || options.length < 2) return null;
  return {
    text,
    options,
    correct,
    explanation: "Respuesta segun el modulo del curso Auxiliar de Transito.",
  };
}

function jsString(value) {
  return JSON.stringify(value);
}

function buildNav(active) {
  const links = [
    ["Inicio", "./index.html", "home"],
    ...MODULES.map((m) => [`Clase ${m.id}`, `./clase${m.id}.html`, String(m.id)]),
    ["Evaluacion", "./evaluacion-final.html", "final"],
  ];
  return links
    .map(([label, href, key]) => {
      const cls = active === key ? ' class="active"' : "";
      return `<a href="${href}"${cls}>${label}</a>`;
    })
    .join("\n        ");
}

function analyzeCard(card) {
  const body = card.body || "";
  const plain = stripHtml(body);
  const hasPlaceholder = body.includes("card-image-placeholder");
  const hasVideo = body.includes("video-embed");
  const listItems = (body.match(/<li\b/gi) || []).length;
  const listBlocks = (body.match(/<ol|<ul/gi) || []).length;
  const isLong =
    plain.length > 650 ||
    body.length > 1100 ||
    listItems >= 3 ||
    listBlocks >= 1 ||
    body.includes("<blockquote");
  const isShort = plain.length < 320 && !hasPlaceholder && !hasVideo && listBlocks === 0;
  const videoOnly = hasVideo && plain.length < 80;
  return { body, hasPlaceholder, hasVideo, isLong, isShort, videoOnly, plain };
}

function stackMediaAboveText(html) {
  const figures = html.match(/<figure class="card-image[^"]*">[\s\S]*?<\/figure>/g);
  if (!figures?.length) return html;
  const stacked = figures.map((fig) =>
    fig.replace(/class="card-image[^"]*"/, 'class="card-image card-image-stacked"'),
  );
  let rest = html;
  for (const fig of figures) rest = rest.replace(fig, "");
  rest = rest.trim();
  return rest ? `${stacked.join("\n")}\n${rest}` : stacked.join("\n");
}

function stackMediaBelowText(html) {
  const figures = html.match(/<figure class="card-image[^"]*">[\s\S]*?<\/figure>/g);
  if (!figures?.length) return html;
  const stacked = figures.map((fig) =>
    fig.replace(/class="card-image[^"]*"/, 'class="card-image card-image-stacked"'),
  );
  let rest = html;
  for (const fig of figures) rest = rest.replace(fig, "");
  rest = rest.trim();
  return rest ? `${rest}\n${stacked.join("\n")}` : stacked.join("\n");
}

function cardHtml(card, accent, idx) {
  const { body: rawBody, hasPlaceholder, videoOnly } = analyzeCard(card);
  let body = rawBody;

  const layout = ["full"];
  if (hasPlaceholder) layout.push("has-media");
  if (card.imageBelow) layout.push("has-media-below");
  if (videoOnly) layout.push("card-video");

  if (hasPlaceholder) {
    body = body
      .replace(/<div class="content-media-split">[\s\S]*?<\/div>/gi, (block) =>
        block
          .replace(/<figure class="card-image card-image-side"/g, '<figure class="card-image card-image-stacked"')
          .replace(/<div class="content-media-text">/g, "")
          .replace(/<\/div>\s*<\/div>$/g, ""),
      )
      .replace(/class="card-image card-image-(?:side|compact)"/g, 'class="card-image card-image-stacked"')
      .replace(/class="card-image"/g, 'class="card-image card-image-stacked"');
    body = card.imageBelow ? stackMediaBelowText(body) : stackMediaAboveText(body);
  }

  const layoutClass = ` ${layout.join(" ")}`;
  const cardIndex = String(idx + 1).padStart(2, "0");
  const title = card.title
    ? `<header class="card-header"><span class="card-index" aria-hidden="true">${cardIndex}</span><h2>${escapeHtml(card.title)}</h2></header>`
    : idx === 0
      ? ""
      : `<header class="card-header"><span class="card-index" aria-hidden="true">${cardIndex}</span><h3>Tema ${idx + 1}</h3></header>`;
  return `      <article class="card ${accent}${layoutClass}">
        ${title}
        <div class="lesson-content">${body}
        </div>
      </article>`;
}

function buildClassPage(mod, cards, activityMeta) {
  const prev = mod.id === 1 ? ["Inicio", "./index.html"] : [`Clase ${mod.id - 1}`, `./clase${mod.id - 1}.html`];
  const next =
    mod.id === 8
      ? ["Evaluacion final", "./evaluacion-final.html"]
      : [`Clase ${mod.id + 1}`, `./clase${mod.id + 1}.html`];

  const cardsHtml = cards
    .map((c, i) => cardHtml(c, ACCENTS[i % ACCENTS.length], i))
    .join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Clase ${mod.id} - ${escapeHtml(mod.title)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="${mod.id}">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion del curso">
        ${buildNav(String(mod.id))}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Modulo ${mod.id}</span>
        <h1>${escapeHtml(mod.title)}</h1>
        <p class="lead">${escapeHtml(mod.lead)}</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="${prev[1]}">Anterior: ${prev[0]}</a>
          <a class="nav-btn primary-btn" href="${next[1]}">Siguiente: ${next[0]}</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Estado de juego</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntaje</span><strong data-hud-score>0/0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-hud-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-hud-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-hud-wrong>0</strong></div>
        </div>
        <div class="progress-track"><div class="progress-fill" data-hud-progress-fill></div></div>
        <p class="muted" data-hud-progress-label>0% completado</p>
      </aside>
    </section>

    <section class="grid">
${cardsHtml}
    </section>

    <section class="activities">
      <article class="activity-card">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#10067;</span><h2>Quiz del modulo</h2></header>
        <p class="lead">Preguntas del curso original Masteriyo.</p>
        <div data-quiz></div>
      </article>
      <article class="activity-card">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#128657;</span><h2>Escenario</h2></header>
        <p class="lead">${escapeHtml(activityMeta.scenarioLead)}</p>
        <div data-scenario></div>
      </article>
      <article class="activity-card wide">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#127919;</span><h2>Reto: ${escapeHtml(activityMeta.gameTitle)}</h2></header>
        <p class="lead">${escapeHtml(activityMeta.gameLead)}</p>
        <div data-special-game></div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="${prev[1]}">Anterior: ${prev[0]}</a>
        <a class="nav-btn primary-btn" href="${next[1]}">Siguiente: ${next[0]}</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | Auxiliar de Transito</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildIndex(modules, { introVideo, supportVideos }) {
  const introEmbed = introVideo ? youtubeEmbed(introVideo, "Vision general del curso") : "";
  const supportBlock =
    supportVideos.length > 0
      ? `<section class="grid">
      <article class="card accent-blue full">
        <h2>Videos complementarios</h2>
        <p class="lead">Material audiovisual del curso (YouTube).</p>
        <div class="video-grid">
${supportVideos.map((v) => youtubeEmbed(v.url, v.title)).join("\n")}
        </div>
      </article>
    </section>`
      : "";

  const cards = modules
    .map(
      (m, i) => `      <article class="card ${ACCENTS[i % ACCENTS.length]} module-card">
        ${moduleImagePlaceholder(m.imageFile)}
        <h3>Modulo ${m.id}</h3>
        <p class="module-card-topic">${escapeHtml(m.short)}</p>
        <p class="module-card-desc">${escapeHtml(m.description)}</p>
        <a class="doc-link" href="./clase${m.id}.html">Abrir modulo</a>
      </article>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Curso Auxiliar de Transito - Finstruvial</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="home">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion principal">
        ${buildNav("home")}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card">
        <span class="eyebrow">Aula virtual gamificada</span>
        <h1>Curso Auxiliar de Transito</h1>
        <p class="lead">Formacion para regular y apoyar la movilidad vial conforme a la Ley 769 de 2002 y el Manual de Senalizacion Vial. 80 horas | 8 modulos | evaluaciones por modulo y ruleta final.</p>
        ${introEmbed}
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./clase1.html">Comenzar modulo 1</a>
          <a class="nav-btn success-btn" href="./evaluacion-final.html">Evaluacion final</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Progreso general</span>
        <p class="lead"><strong data-home-approved>0/8</strong> modulos aprobados</p>
        <p class="lead">Promedio actual: <strong data-home-average>0%</strong></p>
        <p class="lead">Nivel: <strong data-home-badge>En entrenamiento</strong></p>
        <div class="progress-track">
          <div class="progress-fill" data-home-progress-fill></div>
        </div>
        <p class="muted" data-home-progress-label>0% de modulos aprobados</p>
        <button class="nav-btn warning-btn" type="button" data-reset-scores style="margin-top:12px;">Reiniciar puntajes</button>
      </aside>
    </section>

    <section class="grid">
${cards}
      <article class="card accent-red">
        <h3>Evaluacion final</h3>
        <p>Ruleta con retos de los 8 modulos.</p>
        <a class="doc-link" href="./evaluacion-final.html">Presentar evaluacion</a>
      </article>
    </section>
    ${supportBlock}
    <footer class="footer-nav"><p class="footer-copy">AULA VIRTUAL Finstruvial | AUXILIAR DE TRANSITO</p></footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildEvalFinal() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Evaluacion Final - Auxiliar de Transito</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="final">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav">
        ${buildNav("final")}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Cierre gamificado</span>
        <h1>Ruleta Final - Auxiliar de Transito</h1>
        <p class="lead">Gira la ruleta, responde 15 retos por categoria y demuestra tu dominio. Cada acierto suma 2 puntos (3 con racha de 3). Aprobacion: 22 puntos.</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="./clase8.html">Volver a modulo 8</a>
          <a class="nav-btn primary-btn" href="./index.html">Inicio</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">HUD evaluacion</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntaje</span><strong data-final-score>0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-final-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-final-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-final-wrong>0</strong></div>
        </div>
        <p class="muted">Nivel: <strong data-final-level>Aprendiz</strong></p>
        <div class="progress-track"><div class="progress-fill" data-final-progress-fill></div></div>
        <p class="muted" data-final-progress-label>0/15 retos</p>
      </aside>
    </section>

    <section class="wheel-layout">
      <article class="wheel-panel">
        <h2 style="text-align:center;">Ruleta de categorias</h2>
        <div class="wheel-wrap">
          <canvas id="wheelCanvas" width="320" height="320"></canvas>
          <div class="pointer" aria-hidden="true"></div>
        </div>
        <button class="nav-btn primary-btn" data-spin style="width:100%;">Girar ruleta</button>
        <p class="lead" data-final-tip style="margin-top:12px;">Pista: aprovecha racha de 3 para ganar puntos extra.</p>
      </article>
      <article class="final-panel">
        <h2>Reto activo</h2>
        <div data-final-question>
          <p class="lead">Gira la ruleta para recibir un reto por categoria.</p>
        </div>
      </article>
    </section>

    <section class="activity-card">
      <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#128203;</span><h2>Historial de retos</h2></header>
      <div class="history" data-history>
        <div class="history-item">Aun no has respondido. Gira la ruleta para empezar.</div>
      </div>
    </section>

    <footer class="footer-nav"><p class="footer-copy">Curso Auxiliar de Transito | Evaluacion final</p></footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function serializeClassData(classData) {
  const lines = ["const classData = {"];
  for (const key of Object.keys(classData).sort((a, b) => Number(a) - Number(b))) {
    const d = classData[key];
    lines.push(`  ${key}: {`);
    lines.push(`    title: ${jsString(d.title)},`);
    lines.push(`    quiz: ${JSON.stringify(d.quiz, null, 4).replace(/^/gm, "    ").trim()},`);
    lines.push(`    scenario: ${JSON.stringify(d.scenario, null, 4).replace(/^/gm, "    ").trim()},`);
    lines.push(`    game: ${JSON.stringify(d.game, null, 4).replace(/^/gm, "    ").trim()}`);
    lines.push(`  },`);
  }
  lines.push("};");
  return lines.join("\n");
}

function serializeFinalQuestions(questions) {
  const lines = ["const finalQuestions = ["];
  for (const q of questions) {
    lines.push(
      `  { category: ${jsString(q.category)}, text: ${jsString(q.text)}, options: ${jsString(q.options)}, correct: ${q.correct} },`,
    );
  }
  lines.push("];");
  return lines.join("\n");
}

function main() {
  const raw = fs.readFileSync(JSON_PATH, "utf8");
  const j = JSON.parse(raw);
  const course = j.courses[0];
  const classData = {};
  const finalQuestions = [];
  const moduleMeta = [];

  for (const mod of MODULES) {
    const section = j.sections.find((s) => Number(s.ID) === mod.sectionId);
    const title = cleanTitle(section?.post_title || mod.short);
    const lessons = j.lessons
      .filter((l) => Number(l.post_parent) === mod.sectionId && l.post_type === "mto-lesson")
      .sort((a, b) => Number(a.menu_order) - Number(b.menu_order));

    let cards = [];
    for (const lesson of lessons) {
      const lessonTitle = cleanTitle(lesson.post_title);
      const content = lesson.post_content || "";
      const videoUrl = lesson.postmeta?._video_source_url?.[0];
      const processed = processContentHtml(content, { videoUrl, videoTitle: lessonTitle });
      if (content.length < 50 && !videoUrl) continue;
      if (content.length < 50 && videoUrl) {
        cards.push({ title: lessonTitle, body: processed });
        continue;
      }
      const chunks = splitIntoCards(processed);
      if (chunks.length === 0) {
        cards.push({ title: lessonTitle, body: processed });
      } else {
        for (const chunk of chunks) {
          const chunkBody = (chunk.body || "").trim();
          if (!chunkBody && !chunk.title) continue;
          cards.push({
            title: chunk.title || lessonTitle,
            body: chunkBody || (chunks.length === 1 ? processed : ""),
          });
        }
      }
    }
    if (cards.length === 0) {
      cards.push({
        title: title,
        body: `<p>Contenido del modulo ${mod.id}. Revise material de apoyo institucional.</p>`,
      });
    }
    cards = refineCards(cards);
    cards = injectSignExampleImages(cards, mod.id);
    cards = injectClassImages(cards, mod.id);

    const quizId = j.quizzes.find((q) => Number(q.post_parent) === mod.sectionId)?.ID;
    let quiz = [];
    if (quizId) {
      quiz = j.questions
        .filter((q) => Number(q.post_parent) === Number(quizId))
        .sort((a, b) => Number(a.menu_order) - Number(b.menu_order))
        .map(parseQuestion)
        .filter(Boolean);
    }
    if (quiz.length === 0 && EXTRA_QUIZ[mod.id]) {
      quiz = EXTRA_QUIZ[mod.id];
    }
    if (quiz.length === 0) {
      quiz = [
        {
          text: `Pregunta de repaso del modulo ${mod.id}: ${mod.short}`,
          options: ["Opcion incorrecta A", "Opcion correcta", "Opcion incorrecta C"],
          correct: 1,
          explanation: "Repaso del modulo.",
        },
      ];
    }

    const category = FINAL_CATEGORIES[mod.id - 1];
    for (const q of quiz) {
      finalQuestions.push({
        category,
        text: q.text,
        options: q.options,
        correct: q.correct,
      });
    }

    classData[mod.id] = {
      title: title.replace(/^MÓDULO \d+:\s*/i, "").trim(),
      quiz,
      scenario: ACTIVITIES[mod.id].scenario,
      game: ACTIVITIES[mod.id].game,
    };

    const firstLesson = lessons.find((l) => (l.post_content || "").length > 100);
    const lead = stripHtml(firstLesson?.post_content || course.post_content).slice(0, 280) + "...";

    moduleMeta.push({
      id: mod.id,
      title,
      short: mod.short,
      imageFile: mod.imageFile,
      description: mod.description,
      lead: lead || `Modulo ${mod.id} del curso Auxiliar de Transito.`,
      cards,
      activityMeta: {
        scenarioLead: "Decide la accion correcta como auxiliar de transito.",
        gameTitle: ACTIVITIES[mod.id].game.prompt.slice(0, 50),
        gameLead: ACTIVITIES[mod.id].game.prompt,
      },
    });
  }

  const introVideo = extractCourseIntroVideo(course.post_content);
  const supportVideos = collectSupportVideos(j);

  // Write HTML
  if (!ONLY_MODULE) {
    fs.writeFileSync(path.join(ROOT, "index.html"), buildIndex(moduleMeta, { introVideo, supportVideos }), "utf8");
    fs.writeFileSync(path.join(ROOT, "evaluacion-final.html"), buildEvalFinal(), "utf8");
  }
  for (const mod of moduleMeta) {
    if (ONLY_MODULE && mod.id !== ONLY_MODULE) continue;
    fs.writeFileSync(
      path.join(ROOT, `clase${mod.id}.html`),
      buildClassPage(mod, mod.cards, mod.activityMeta),
      "utf8",
    );
  }

  // Remove old clase7-only if we're 8 modules - clase7 is overwritten; delete nothing

  if (ONLY_MODULE) {
    console.log(`Regenerated clase${ONLY_MODULE}.html only.`);
    return;
  }

  // Patch curso-app.js
  const enginePath = path.join(ROOT, "curso-app.js");
  const engine = fs.readFileSync(enginePath, "utf8");
  const engineTail = engine.slice(engine.indexOf("\nlet currentScore = 0;"));

  const header = `const COURSE_PROGRESS_VERSION = "auxiliar-transito-v1";
const STORAGE_PREFIX = "curso-auxiliar-transito";
const CLASS_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8"];

${serializeClassData(classData)}

${serializeFinalQuestions(finalQuestions)}
`;

  let newEngine = header + engineTail;

  const catBlock = `  const categories = ${jsString(FINAL_CATEGORIES)};
  const colors = ["#003893", "#0f766e", "#fcd116", "#ce1126", "#7c3aed", "#0891b2", "#f59e0b", "#64748b"];
  const tipsByCategory = {
    "${FINAL_CATEGORIES[0]}": "Repasa Modulo 1: Ley 769, funciones del auxiliar y cortesia vial.",
    "${FINAL_CATEGORIES[1]}": "Repasa Modulo 2: SG-SST, riesgos laborales y EPP.",
    "${FINAL_CATEGORIES[2]}": "Repasa Modulo 3: PMT, componentes y autorizacion.",
    "${FINAL_CATEGORIES[3]}": "Repasa Modulo 4: senales verticales, horizontales y dispositivos.",
    "${FINAL_CATEGORIES[4]}": "Repasa Modulo 5: zonas de obra y canalizacion.",
    "${FINAL_CATEGORIES[5]}": "Repasa Modulo 6: eventos especiales EEP y EENP.",
    "${FINAL_CATEGORIES[6]}": "Repasa Modulo 7: primeros auxilios en accidentes.",
    "${FINAL_CATEGORIES[7]}": "Repasa Modulo 8: etica, comunicacion y servicio ciudadano."
  };`;

  newEngine = newEngine.replace(
    /const categories = \[[\s\S]*?\};\n\n  let angle = 0;/,
    catBlock + "\n\n  let angle = 0;",
  );

  newEngine = newEngine.replace(
    /if \(finalScore >= passingScore\) level = "Primer respondiente certificado";/,
    'if (finalScore >= passingScore) level = "Auxiliar de transito certificado";',
  );
  newEngine = newEngine.replace(
    /else if \(finalScore >= 14\) level = "Respondiente avanzado";/,
    'else if (finalScore >= 14) level = "Auxiliar avanzado";',
  );
  newEngine = newEngine.replace(
    /else if \(finalScore >= 6\) level = "Respondiente en formacion";/,
    'else if (finalScore >= 6) level = "Auxiliar en formacion";',
  );

  fs.writeFileSync(enginePath, newEngine, "utf8");

  const report = {
    modules: moduleMeta.map((m) => ({
      id: m.id,
      title: m.title,
      cards: m.cards.length,
      quiz: classData[m.id].quiz.length,
    })),
    finalQuestions: finalQuestions.length,
  };
  fs.writeFileSync(path.join(ROOT, "scripts", "build-report.json"), JSON.stringify(report, null, 2), "utf8");
  console.log("Build OK:", JSON.stringify(report, null, 2));
}

main();
