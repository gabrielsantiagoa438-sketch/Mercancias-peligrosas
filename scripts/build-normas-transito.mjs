/**
 * Genera el curso "Normas de Transito y Seguridad Vial" (5 modulos)
 * con marcos de imagen (.card-image-placeholder) intercalados.
 *
 * Uso: node scripts/build-normas-transito.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  COURSE_INFO,
  INDEX_EXTRA,
  MODULES,
  CARDS_BY_MODULE,
  FINAL_CATEGORIES,
} from "./normas-transito-content.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_BUST = { css: "normas4", js: "normas3" };
const IMAGES_PER_CLASS = 5;
const IMAGES_PER_CLASS_BY_MODULE = { 5: 7 };

function imagesPerClass(modId) {
  return IMAGES_PER_CLASS_BY_MODULE[modId] ?? IMAGES_PER_CLASS;
}
const ACCENTS = ["accent-blue", "accent-green", "accent-yellow", "accent-red"];

const ACTIVITIES = {
  1: {
    scenario: {
      text: "En una reunion comunitaria preguntan por que Colombia adoptó el enfoque Sistema Seguro. Como participante del curso, que explicas?",
      options: [
        { text: "Porque los conductores son los unicos responsables de los siniestros", result: "El Sistema Seguro reconoce responsabilidad compartida.", points: 0 },
        { text: "Porque el sistema debe tolerar el error humano y evitar muertes graves", result: "Correcto. Ninguna muerte en la via es aceptable.", points: 2 },
        { text: "Porque solo importa la infraestructura vial", result: "El enfoque integra personas, vehiculos, velocidades y atencion a victimas.", points: 0 },
      ],
    },
    game: {
      type: "truefalse",
      prompt: "Verdadero o falso sobre seguridad vial y Sistema Seguro.",
      statements: [
        { text: "La siniestralidad vial es un problema de salud publica.", correct: true, explanation: "OMS y ANSV." },
        { text: "La responsabilidad vial es solo del conductor.", correct: false, explanation: "Es compartida entre todos los actores del sistema." },
        { text: "El PNSV 2022-2031 incorpora gobernanza transversal.", correct: true, explanation: "Decreto 1430 de 2022." },
        { text: "Los motociclistas no son usuarios vulnerables.", correct: false, explanation: "Son uno de los grupos mas afectados en Colombia." },
      ],
    },
  },
  2: {
    scenario: {
      text: "Un conductor le muestra licencia vencida y SOAT caducado. Que normativa aplica y que procede?",
      options: [
        { text: "No hay infraccion si el vehiculo es particular", result: "La documentacion obligatoria aplica a todos.", points: 0 },
        { text: "Aplicar Ley 769: documentos obligatorios e infracciones correspondientes", result: "Correcto. Codigo Nacional de Transito.", points: 2 },
        { text: "Solo advertir verbalmente sin base legal", result: "Las autoridades actuan conforme al marco normativo.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena de mayor a menor jerarquia normativa basica del transito.",
      steps: [
        "Ley 769 de 2002 — Codigo Nacional de Transito",
        "Ley 2251 de 2022 — Ley Julian Esteban",
        "Decreto 1079 de 2015 — Reglamentacion sector transporte",
        "Resolucion Unica 45295 de 2022 — Compilatorio transito",
      ],
    },
  },
  3: {
    scenario: {
      text: "En una curva cerrada hay senal preventiva pero el conductor acelera. Que tipo de senal debio interpretar?",
      options: [
        { text: "Informativa de destino", result: "Las preventivas advierten riesgos.", points: 0 },
        { text: "Preventiva que exige reducir velocidad y aumentar precaucion", result: "Correcto. Anticipar condiciones peligrosas.", points: 2 },
        { text: "Reglamentaria de prohibicion de curvas", result: "No existe prohibicion de curvas; hay advertencia.", points: 0 },
      ],
    },
    game: {
      type: "matchcolor",
      prompt: "Asocia el tipo de senal con su funcion.",
      pairs: [
        { situation: "PARE / CEDA EL PASO", color: "Reglamentaria" },
        { situation: "Curva peligrosa adelante", color: "Preventiva" },
        { situation: "Destino / servicios", color: "Informativa" },
        { situation: "Linea continua en calzada", color: "Marca vial" },
      ],
      colors: ["Reglamentaria", "Preventiva", "Informativa", "Marca vial"],
    },
  },
  4: {
    scenario: {
      text: "Un motociclista circula sin casco por zona urbana. Que principio del Sistema Seguro y que deber incumple?",
      options: [
        { text: "Solo es recomendacion usar casco", result: "El casco certificado es obligatorio.", points: 0 },
        { text: "Incumple deber de proteccion personal; aumenta riesgo de lesiones graves", result: "Correcto. Comportamiento seguro del actor vial.", points: 2 },
        { text: "Es derecho circular sin casco en ciudad", result: "La norma exige casco certificado.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona actores viales vulnerables segun la normativa.",
      items: [
        { text: "Peatones", correct: true, explanation: "Alta vulnerabilidad." },
        { text: "Ciclistas", correct: true, explanation: "Usuarios vulnerables." },
        { text: "Camiones de carga pesada", correct: false, explanation: "No se clasifican como vulnerables." },
        { text: "Ninos y adultos mayores", correct: true, explanation: "Proteccion especial Ley 2251." },
        { text: "Personas con movilidad reducida", correct: true, explanation: "Accesibilidad universal." },
      ],
    },
  },
  5: {
    scenario: {
      text: "Conductor consulta como prevenir siniestros en via lluviosa de montaña. Que recomiendas?",
      options: [
        { text: "Mantener velocidad habitual para no retrasar el transito", result: "Debe reducir velocidad y aumentar distancia.", points: 0 },
        { text: "Reducir velocidad, aumentar distancia, luces y evitar maniobras bruscas", result: "Correcto. Prevencion del riesgo vial.", points: 2 },
        { text: "Usar el celular para avisar que va tarde", result: "Distraccion aumenta el riesgo.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona factores de riesgo prevenibles.",
      items: [
        { text: "Exceso de velocidad", correct: true, explanation: "Principal factor modificable." },
        { text: "Uso del celular al conducir", correct: true, explanation: "Distraccion." },
        { text: "Conduccion bajo efectos del alcohol", correct: true, explanation: "Cero tolerancia." },
        { text: "Color del vehiculo", correct: false, explanation: "No es factor de riesgo directo." },
        { text: "No usar cinturon o casco", correct: true, explanation: "Elementos de proteccion." },
      ],
    },
  },
};

const QUIZZES = {
  1: [
    { text: "Según el PNSV 2022-2031, la seguridad vial busca principalmente:", options: ["Aumentar flujo vehicular", "Prevenir muertes y lesiones por siniestros viales", "Reducir impuestos de tránsito"], correct: 1, explanation: "Decreto 1430 de 2022." },
    { text: "Un componente del Sistema Seguro es:", options: ["Multas máximas", "Velocidades seguras", "Eliminar peatones"], correct: 1, explanation: "Cinco componentes ANSV." },
    { text: "La responsabilidad compartida implica que:", options: ["Solo el conductor responde", "Todos los actores del sistema asumen compromisos", "Solo el Estado responde"], correct: 1, explanation: "Principio del Sistema Seguro." },
    { text: "La ANSV fue creada por la Ley:", options: ["769 de 2002", "1702 de 2013", "2251 de 2022"], correct: 1, explanation: "Agencia Nacional de Seguridad Vial." },
    { text: "Grupo especialmente afectado por siniestralidad en Colombia:", options: ["Motociclistas", "Solo conductores de bus", "Solo ciclistas profesionales"], correct: 0, explanation: "ONSV y ANSV." },
    { text: "El Sistema Seguro parte de la premisa de que:", options: ["Algunas muertes en la vía son aceptables", "Ninguna muerte en las vías es aceptable", "Solo importa la infraestructura"], correct: 1, explanation: "Enfoque Sistema Seguro." },
    { text: "La siniestralidad vial es considerada por la OMS y la ANSV como:", options: ["Problema de salud pública", "Asunto exclusivamente policial", "Tema económico sin impacto social"], correct: 0, explanation: "Problemática de la siniestralidad vial." },
  ],
  2: [
    { text: "El Código Nacional de Tránsito Terrestre es la Ley:", options: ["1503 de 2011", "769 de 2002", "361 de 1997"], correct: 1, explanation: "Norma base del tránsito." },
    { text: "La Ley Julián Esteban corresponde a la Ley:", options: ["2251 de 2022", "769 de 2002", "1702 de 2013"], correct: 0, explanation: "Protección de vulnerables." },
    { text: "Documento obligatorio del vehículo:", options: ["SOAT vigente", "Factura de compra", "Manual del propietario"], correct: 0, explanation: "Ley 769." },
    { text: "El PESV se regula principalmente en la Resolución:", options: ["45295 de 2022", "40595 de 2022", "769 de 2002"], correct: 1, explanation: "Metodología PESV." },
    { text: "Autoridad nacional en seguridad vial:", options: ["ANSV", "Solo alcaldías", "Solo CEAs"], correct: 0, explanation: "Ley 1702 de 2013." },
    { text: "Conducir bajo efectos del alcohol es:", options: ["Infracción de tránsito", "Solo recomendación", "Permitido en vías rurales"], correct: 0, explanation: "Código Nacional de Tránsito." },
    { text: "El Decreto 1079 de 2015 es el:", options: ["Decreto Único Reglamentario del Sector Transporte", "Código Penal", "Plan Nacional de Seguridad Vial"], correct: 0, explanation: "Compila reglamentación del sector." },
    { text: "Sanción posible por infracción de tránsito:", options: ["Curso pedagógico obligatorio", "Exención de SOAT", "Licencia automática"], correct: 0, explanation: "Infracciones y sanciones." },
  ],
  3: [
    { text: "Las señales reglamentarias son de cumplimiento:", options: ["Opcional", "Obligatorio", "Solo informativo"], correct: 1, explanation: "Prohibiciones y obligaciones." },
    { text: "Las señales preventivas sirven para:", options: ["Advertir riesgos", "Indicar destinos turísticos", "Imponer multas"], correct: 0, explanation: "Anticipar peligros." },
    { text: "Las marcas viales son señalización:", options: ["Horizontal", "Aérea", "Sonora"], correct: 0, explanation: "Sobre la calzada." },
    { text: "Semáforos son dispositivos de:", options: ["Regulación del tránsito", "Solo decoración urbana", "Señalización turística"], correct: 0, explanation: "Control de circulación." },
    { text: "El Manual de Señalización Vial es expedido por:", options: ["Ministerio de Transporte", "Ministerio de Salud", "Solo alcaldías"], correct: 0, explanation: "Desarrollo técnico Ley 769." },
    { text: "Las señales informativas facilitan:", options: ["Orientación y guía de destinos", "Sanciones administrativas", "Prohibición de circulación"], correct: 0, explanation: "Señales informativas." },
  ],
  4: [
    { text: "Un actor vial es:", options: ["Solo quien conduce", "Toda persona que usa las vías", "Solo agentes de tránsito"], correct: 1, explanation: "Peatones, ciclistas, conductores, etc." },
    { text: "Deber del peatón:", options: ["Cruzar por cualquier punto sin mirar", "Utilizar cruces peatonales", "Circular por la calzada siempre"], correct: 1, explanation: "Ley 769." },
    { text: "Elemento obligatorio del motociclista:", options: ["Casco certificado", "Guantes de lujo", "Parlante en el casco"], correct: 0, explanation: "Protección personal." },
    { text: "Según ANSV, más del 90 % de siniestros involucran:", options: ["Factores humanos", "Solo fallas mecánicas", "Solo clima"], correct: 0, explanation: "Factores humanos." },
    { text: "Principio de convivencia vial:", options: ["Respeto por la vida", "Competencia agresiva", "Prioridad del vehículo más grande"], correct: 0, explanation: "Cultura vial." },
    { text: "Los usuarios con movilidad reducida tienen derecho a:", options: ["Accesibilidad universal", "Circular solo en vehículo particular", "Exención total de normas"], correct: 0, explanation: "Leyes 361, 1346, 1618." },
  ],
  5: [
    { text: "El exceso de velocidad:", options: ["Reduce el tiempo de reacción disponible", "Mejora siempre la seguridad", "No afecta la gravedad del impacto"], correct: 0, explanation: "Física del siniestro." },
    { text: "Usar celular al conducir es:", options: ["Factor de distracción", "Recomendado en semáforos", "Obligatorio para GPS"], correct: 0, explanation: "Distracción cognitiva y manual." },
    { text: "Política frente al alcohol al conducir:", options: ["Cero tolerancia", "Permitido en cantidad mínima", "Solo multa leve"], correct: 0, explanation: "Prevención del riesgo." },
    { text: "Elemento que reduce gravedad de lesiones:", options: ["Cinturón de seguridad", "Música alta", "Ventanas abiertas"], correct: 0, explanation: "Protección pasiva." },
    { text: "Conducción defensiva implica:", options: ["Anticipar riesgos y decidir con seguridad", "Conducir siempre al límite máximo", "Confiar en que otros cumplen normas"], correct: 0, explanation: "Movilidad segura." },
    { text: "La prevención del riesgo vial busca:", options: ["Identificar y controlar factores que aumentan siniestros", "Eliminar toda normativa", "Aumentar velocidad en vías"], correct: 0, explanation: "Introducción módulo 5." },
  ],
};

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function jsString(v) {
  return JSON.stringify(v);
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

function moduleImagePlaceholder(imageFile) {
  const imagePath = `assets/img/modulos/${imageFile}`;
  return `<figure class="card-image card-image-module">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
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
  return [...new Set(slots)].sort((a, b) => a - b);
}

function prepareCards(modId, rawCards) {
  const maxImages = imagesPerClass(modId);
  const cards = rawCards.map((c) => ({
    title: c.title,
    body: c.body,
    imageBelow: false,
    skipImage: !!c.skipImage,
    imageSlot: c.imageSlot ? Number(c.imageSlot) : null,
  }));

  const usedNumbers = new Set();
  const result = cards.map((card) => ({ ...card }));

  result.forEach((card, index) => {
    if (card.imageSlot >= 1 && card.imageSlot <= maxImages) {
      usedNumbers.add(card.imageSlot);
      result[index] = {
        ...card,
        body: `${classImagePlaceholder(modId, card.imageSlot)}\n${card.body}`,
      };
    }
  });

  const remaining = maxImages - usedNumbers.size;
  if (remaining <= 0) return result;

  const eligible = result.map((c, index) => ({
    index,
    skip: c.skipImage || c.imageSlot || c.body.includes("card-image-placeholder"),
  }));
  const eligibleIndices = eligible.filter((e) => !e.skip).map((e) => e.index);
  const slots = pickInterleavedImageSlots(
    eligibleIndices.length,
    Math.min(remaining, eligibleIndices.length),
  );
  const freeNumbers = [...Array(maxImages + 1).keys()]
    .slice(1)
    .filter((n) => !usedNumbers.has(n));

  slots.forEach((slotIdx, i) => {
    const cardIndex = eligibleIndices[slotIdx];
    const imageNumber = freeNumbers[i];
    if (cardIndex === undefined || imageNumber === undefined) return;
    result[cardIndex] = {
      ...result[cardIndex],
      body: `${classImagePlaceholder(modId, imageNumber)}\n${result[cardIndex].body}`,
    };
  });

  return result;
}

function cardHtml(card, accent, idx) {
  const hasMedia = card.body.includes("card-image-placeholder");
  const layout = ["full", ...(hasMedia ? ["has-media"] : [])].join(" ");
  const cardIndex = String(idx + 1).padStart(2, "0");
  return `      <article class="card ${accent} ${layout}">
        <header class="card-header"><span class="card-index" aria-hidden="true">${cardIndex}</span><h2>${escapeHtml(card.title)}</h2></header>
        <div class="lesson-content">${card.body}
        </div>
      </article>`;
}

function buildNav(active) {
  const links = [
    ["Inicio", "./index.html", "home"],
    ...MODULES.map((m) => [`Modulo ${m.id}`, `./clase${m.id}.html`, String(m.id)]),
    ["Evaluacion", "./evaluacion-final.html", "final"],
  ];
  return links
    .map(([label, href, key]) => {
      const cls = active === key ? ' class="active"' : "";
      return `<a href="${href}"${cls}>${label}</a>`;
    })
    .join("\n        ");
}

function buildClassPage(mod, cards) {
  const prev = mod.id === 1 ? ["Inicio", "./index.html"] : [`Modulo ${mod.id - 1}`, `./clase${mod.id - 1}.html`];
  const next =
    mod.id === MODULES.length
      ? ["Evaluacion final", "./evaluacion-final.html"]
      : [`Modulo ${mod.id + 1}`, `./clase${mod.id + 1}.html`];
  const act = ACTIVITIES[mod.id];
  const cardsHtml = cards.map((c, i) => cardHtml(c, ACCENTS[i % ACCENTS.length], i)).join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modulo ${mod.id} - ${escapeHtml(mod.title)}</title>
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
        <span class="eyebrow">Modulo ${mod.id} · ${escapeHtml(mod.duration)}</span>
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
        <div data-quiz></div>
      </article>
      <article class="activity-card">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#128657;</span><h2>Escenario</h2></header>
        <div data-scenario></div>
      </article>
      <article class="activity-card wide">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#127919;</span><h2>Reto del modulo</h2></header>
        <div data-special-game></div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="${prev[1]}">Anterior: ${prev[0]}</a>
        <a class="nav-btn primary-btn" href="${next[1]}">Siguiente: ${next[0]}</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | ${escapeHtml(COURSE_INFO.name)}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildIndex() {
  const cards = MODULES.map(
    (m, i) => `      <article class="card ${ACCENTS[i % ACCENTS.length]} module-card">
        ${moduleImagePlaceholder(m.imageFile)}
        <h3>Modulo ${m.id}</h3>
        <p class="module-card-topic">${escapeHtml(m.short)}</p>
        <p class="module-card-desc">${escapeHtml(m.description)}</p>
        <p class="muted">${escapeHtml(m.duration)}</p>
        <a class="doc-link" href="./clase${m.id}.html">Abrir modulo</a>
      </article>`,
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(COURSE_INFO.name)} - Finstruvial</title>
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
        <h1>${escapeHtml(COURSE_INFO.name)}</h1>
        <p class="lead">${COURSE_INFO.hours} horas | ${MODULES.length} módulos | ${escapeHtml(COURSE_INFO.type)} | ${escapeHtml(COURSE_INFO.area)}</p>
        <p class="lead">Modalidad: ${escapeHtml(COURSE_INFO.modality)} | Certificación: ${escapeHtml(COURSE_INFO.certification)}</p>
        <p class="lead">Dirigido a: ${escapeHtml(COURSE_INFO.audience)}</p>
        <p class="lead">Requisito de ingreso: ${escapeHtml(COURSE_INFO.requirement)}</p>
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./clase1.html">Comenzar modulo 1</a>
          <a class="nav-btn success-btn" href="./evaluacion-final.html">Evaluacion final</a>
          <a class="nav-btn warning-btn" href="./material-imagenes.html">Catalogo de imagenes</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Progreso general</span>
        <p class="lead"><strong data-home-approved>0/${MODULES.length}</strong> modulos aprobados</p>
        <p class="lead">Promedio actual: <strong data-home-average>0%</strong></p>
        <p class="lead">Nivel: <strong data-home-badge>En entrenamiento</strong></p>
        <div class="progress-track"><div class="progress-fill" data-home-progress-fill></div></div>
        <p class="muted" data-home-progress-label>0% de modulos aprobados</p>
        <button class="nav-btn warning-btn" type="button" data-reset-scores style="margin-top:12px;">Reiniciar puntajes</button>
      </aside>
    </section>

    <section class="grid">
${cards}
    </section>

    <section class="home-info" aria-label="Metodología, recursos y evaluación">
      <div class="home-info-head">
        <span class="eyebrow">Información del curso</span>
        <h2 class="home-info-heading">Metodología, recursos y criterios de evaluación</h2>
      </div>
      <div class="grid home-info-grid">
      <article class="card accent-blue home-info-card">
        <h3 class="home-info-title">${escapeHtml(INDEX_EXTRA.methodology.title)}</h3>
        <div class="lesson-content">${INDEX_EXTRA.methodology.body}
        </div>
      </article>
      <article class="card accent-green home-info-card">
        <h3 class="home-info-title">${escapeHtml(INDEX_EXTRA.resources.title)}</h3>
        <div class="lesson-content">${INDEX_EXTRA.resources.body}
        </div>
      </article>
      <article class="card accent-yellow home-info-card">
        <h3 class="home-info-title">${escapeHtml(INDEX_EXTRA.evaluation.title)}</h3>
        <div class="lesson-content">${INDEX_EXTRA.evaluation.body}
        </div>
      </article>
      </div>
    </section>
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
  <title>Evaluacion final - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="final">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion">
        ${buildNav("final")}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card">
        <span class="eyebrow">Evaluacion final</span>
        <h1>Ruleta de retos — ${escapeHtml(COURSE_INFO.name)}</h1>
        <p class="lead">Gira la ruleta, responde retos de los 5 modulos y acumula puntos para obtener tu certificacion virtual.</p>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Puntaje final</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntos</span><strong data-final-score>0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-final-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-final-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-final-wrong>0</strong></div>
        </div>
        <p class="lead">Nivel: <strong data-final-level>Aprendiz</strong></p>
        <div class="progress-track"><div class="progress-fill" data-final-progress-fill></div></div>
        <p class="muted" data-final-progress-label>0/15 retos</p>
      </aside>
    </section>

    <section class="grid">
      <article class="card accent-blue full wheel-panel">
        <h2>Ruleta de categorias</h2>
        <div class="wheel-wrap">
          <canvas id="wheelCanvas" width="320" height="320"></canvas>
          <button class="nav-btn primary-btn slot-lever-btn" type="button" data-spin>Girar ruleta</button>
        </div>
        <p class="muted" data-final-tip>Presiona girar para comenzar.</p>
      </article>
      <article class="card accent-green full final-panel">
        <h2>Reto actual</h2>
        <div data-final-question></div>
      </article>
      <article class="card accent-yellow full">
        <h2>Historial de respuestas</h2>
        <div data-history></div>
      </article>
    </section>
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

function ensureImageDirs(allPaths) {
  for (const rel of allPaths) {
    fs.mkdirSync(path.dirname(path.join(ROOT, rel)), { recursive: true });
  }
}

function collectImagePaths(cardsByModule) {
  const paths = new Set();
  for (const m of MODULES) paths.add(`assets/img/modulos/${m.imageFile}`);
  for (const cards of Object.values(cardsByModule)) {
    for (const c of cards) {
      const matches = c.body.matchAll(/assets\/img\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp)/g);
      for (const m of matches) paths.add(m[0]);
    }
  }
  return [...paths];
}

function main() {
  const classData = {};
  const finalQuestions = [];
  const cardsByModule = {};
  const report = { course: COURSE_INFO.name, modules: [] };

  for (const mod of MODULES) {
    const cards = prepareCards(mod.id, CARDS_BY_MODULE[mod.id]);
    cardsByModule[mod.id] = cards;
    const quiz = QUIZZES[mod.id];
    const category = FINAL_CATEGORIES[mod.id - 1];

    for (const q of quiz) {
      finalQuestions.push({ category, text: q.text, options: q.options, correct: q.correct });
    }

    classData[mod.id] = {
      title: mod.short,
      quiz,
      scenario: ACTIVITIES[mod.id].scenario,
      game: ACTIVITIES[mod.id].game,
    };

    fs.writeFileSync(path.join(ROOT, `clase${mod.id}.html`), buildClassPage(mod, cards), "utf8");

    report.modules.push({
      id: mod.id,
      title: mod.title,
      cards: cards.length,
      quiz: quiz.length,
      images: cards.map((c) => c.body).join("").match(/card-image-placeholder/g)?.length || 0,
    });
  }

  fs.writeFileSync(path.join(ROOT, "index.html"), buildIndex(), "utf8");
  fs.writeFileSync(path.join(ROOT, "evaluacion-final.html"), buildEvalFinal(), "utf8");

  ensureImageDirs(collectImagePaths(cardsByModule));

  const enginePath = path.join(ROOT, "curso-app.js");
  const engine = fs.readFileSync(enginePath, "utf8");
  const engineTail = engine.slice(engine.indexOf("\nlet currentScore = 0;"));

  const header = `const COURSE_PROGRESS_VERSION = "normas-transito-v1";
const STORAGE_PREFIX = "curso-normas-transito";
const CLASS_KEYS = ["1", "2", "3", "4", "5"];

${serializeClassData(classData)}

${serializeFinalQuestions(finalQuestions)}
`;

  let newEngine = header + engineTail;

  const catBlock = `  const categories = ${jsString(FINAL_CATEGORIES)};
  const colors = ["#003893", "#0f766e", "#fcd116", "#ce1126", "#7c3aed"];
  const tipsByCategory = {
    "${FINAL_CATEGORIES[0]}": "Repasa Modulo 1: Sistema Seguro, siniestralidad y responsabilidad compartida.",
    "${FINAL_CATEGORIES[1]}": "Repasa Modulo 2: Ley 769, Ley 2251, PESV y documentacion obligatoria.",
    "${FINAL_CATEGORIES[2]}": "Repasa Modulo 3: senales reglamentarias, preventivas, informativas y marcas viales.",
    "${FINAL_CATEGORIES[3]}": "Repasa Modulo 4: derechos, deberes y comportamientos de actores viales.",
    "${FINAL_CATEGORIES[4]}": "Repasa Modulo 5: prevencion de velocidad, distracciones, alcohol y EPP."
  };`;

  newEngine = newEngine.replace(/const categories = \[[\s\S]*?\};\n\n  let angle = 0;/, catBlock + "\n\n  let angle = 0;");

  newEngine = newEngine.replace(
    /if \(finalScore >= passingScore\) level = "[^"]+";/,
    'if (finalScore >= passingScore) level = "Ciudadano vial certificado";',
  );
  newEngine = newEngine.replace(
    /else if \(finalScore >= 14\) level = "[^"]+";/,
    'else if (finalScore >= 14) level = "Conductor responsable";',
  );
  newEngine = newEngine.replace(
    /else if \(finalScore >= 6\) level = "[^"]+";/,
    'else if (finalScore >= 6) level = "Aprendiz en formacion";',
  );

  fs.writeFileSync(enginePath, newEngine, "utf8");
  fs.writeFileSync(path.join(__dirname, "build-report.json"), JSON.stringify({ ...report, finalQuestions: finalQuestions.length }, null, 2), "utf8");

  console.log("Build OK — Normas de Transito y Seguridad Vial");
  console.log(JSON.stringify(report, null, 2));
  console.log(`Final questions: ${finalQuestions.length}`);
}

main();
