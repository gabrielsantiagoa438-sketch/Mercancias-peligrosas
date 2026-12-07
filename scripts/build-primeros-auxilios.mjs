/**
 * Genera el curso "Primeros Auxilios" desde CONTENIDO_CURSO_PRIMEROS_AUXILIOS.md
 * Mismo look, ondas radar, gamificacion y cards a ancho completo.
 *
 * Uso: node scripts/build-primeros-auxilios.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONTENT_MD = path.join(ROOT, "CONTENIDO_CURSO_PRIMEROS_AUXILIOS.md");
const CACHE_BUST = { css: "pa7", js: "pa7" };
const CLASS_PASS_PERCENT = 60;
const VIEWPORT_META = "width=device-width, initial-scale=1.0, viewport-fit=cover";
const ACCENTS = ["accent-blue", "accent-green", "accent-yellow", "accent-red"];
const WHEEL_SLICE_COLORS = [
  "#CE1126", "#EA580C", "#003893", "#334155", "#B91C1C",
  "#0284C7", "#4338CA", "#D97706", "#65A30D", "#2563eb",
  "#7c3aed", "#059669", "#f59e0b", "#e11d48", "#0891b2",
];

function wheelColorsForCategories(count) {
  return Array.from({ length: count }, (_, i) => WHEEL_SLICE_COLORS[i % WHEEL_SLICE_COLORS.length]);
}
const IMAGES_PER_CLASS = 4;

const COURSE_INFO = {
  name: "Primeros Auxilios",
  hours: "27 horas",
  modules: 9,
  modality: "Presencial, Virtual o Mixta",
  certification: "Certificado de Asistencia",
  audience: "Comunidad en general, empresas, estudiantes y personal de primer respondiente",
  requirement: "Ninguno",
};

const MODULE_DEFS = [
  {
    id: 1,
    navLabel: "Mod. 1",
    short: "RCP y paro cardiorrespiratorio",
    slug: "pcr",
    title: "MODULO 1. PARO CARDIORRESPIRATORIO (PCR)",
    duration: "4 Horas",
    description: "RCP basica y avanzada, cadena de supervivencia, desfibrilacion y farmacologia en PCR.",
    imageFile: "modulo-1-pcr.jpg",
  },
  {
    id: 2,
    navLabel: "Mod. 2",
    short: "Trauma",
    slug: "trauma",
    title: "MODULO 2. TRAUMA (Tx)",
    duration: "4 Horas",
    description: "Evaluacion primaria ABCDE, shock, TEC, torax, abdomen y extremidades.",
    imageFile: "modulo-2-trauma.jpg",
  },
  {
    id: 3,
    navLabel: "Mod. 3",
    short: "Via aerea",
    slug: "via-aerea",
    title: "MODULO 3. VIA AEREA (VA)",
    duration: "3 Horas",
    description: "Permeabilizacion, intubacion, SRI y vias aereas de rescate.",
    imageFile: "modulo-3-via-aerea.jpg",
  },
  {
    id: 4,
    navLabel: "Mod. 4",
    short: "Conceptos iniciales",
    slug: "conceptos",
    title: "MODULO 4. CONCEPTOS INICIALES (CI)",
    duration: "3 Horas",
    description: "Seguridad en escena, valoracion vital, interrogatorio, ECG y Rx torax.",
    imageFile: "modulo-4-conceptos.jpg",
  },
  {
    id: 5,
    navLabel: "Mod. 5",
    short: "Cardiovascular",
    slug: "cardiovascular",
    title: "MODULO 5. CARDIOVASCULAR (CV)",
    duration: "3 Horas",
    description: "Dolor de pecho, IAM, arritmias, shock e insuficiencia cardiaca.",
    imageFile: "modulo-5-cardiovascular.jpg",
  },
  {
    id: 6,
    navLabel: "Mod. 6",
    short: "Respiratorio",
    slug: "respiratorio",
    title: "MODULO 6. RESPIRATORIO (RESP)",
    duration: "2 Horas",
    description: "Disnea, asma, EPOC y neumonia aguda.",
    imageFile: "modulo-6-respiratorio.jpg",
  },
  {
    id: 7,
    navLabel: "Mod. 7",
    short: "Neurologico",
    slug: "neurologico",
    title: "MODULO 7. NEUROLOGICO (NEURO)",
    duration: "3 Horas",
    description: "Cefalea, ACV, convulsiones, Glasgow y meningitis.",
    imageFile: "modulo-7-neurologico.jpg",
  },
  {
    id: 8,
    navLabel: "Mod. 8",
    short: "Abdomen y medio interno",
    slug: "abdomen",
    title: "MODULO 8. ABDOMINAL Y MEDIO INTERNO",
    duration: "3 Horas",
    description: "Dolor abdominal, hemorragia digestiva, CAD y electrolitos.",
    imageFile: "modulo-8-abdomen.jpg",
  },
  {
    id: 9,
    navLabel: "Mod. 9",
    short: "Anexos",
    slug: "anexos",
    title: "MODULO 9. ANEXOS (Ax)",
    duration: "2 Horas",
    description: "Anafilaxia, quemaduras, toxicos, hipotermia y formulas de referencia.",
    imageFile: "modulo-9-anexos.jpg",
  },
];

const FINAL_CATEGORIES = MODULE_DEFS.map((m) => m.short);

const TIPS_BY_CATEGORY = Object.fromEntries(
  MODULE_DEFS.map((m) => [
    m.short,
    `Repasa Modulo ${m.id}: ${m.description.split(".")[0]}.`,
  ]),
);

const VIDEO_GALLERY = [
  {
    title: "Primeros auxilios y primer respondiente",
    url: "https://youtube.com/playlist?list=PLVm5ma5b5jKJoXmPNbT_s5Mx9ws4IYogx",
    playlist: true,
  },
  { title: "Primeros auxilios basicos", url: "https://youtu.be/8yttS8dS0R4" },
  { title: "Como hacer RCP en adultos", url: "https://youtu.be/lG--e0vGX3w" },
  { title: "Como hacer RCP en bebes y ninos", url: "https://youtu.be/fUHFgLcXJQ0" },
  { title: "Atragantamiento en adultos — que hacer", url: "https://youtu.be/zxeLPrDMHwc" },
  { title: "Que hacer si te atragantas estando solo", url: "https://youtu.be/ubA596XWuiY" },
  { title: "Atragantamiento en bebes — que hacer", url: "https://youtu.be/jY0aSdHh0KU" },
  { title: "Picaduras de abejas", url: "https://youtu.be/fIYIJ4-hHrE" },
  { title: "Mordeduras de serpiente", url: "https://youtu.be/1iUtbJAWwQc" },
];

function moduleById(id) {
  return MODULE_DEFS.find((m) => m.id === id);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function youtubePlaylistIdFromUrl(url) {
  if (!url) return null;
  const m = url.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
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
  const safeTitle = escapeHtml(title);
  const playlistId = youtubePlaylistIdFromUrl(url);
  if (playlistId) {
    return `<figure class="video-embed">
  <div class="video-embed-frame">
    <iframe src="https://www.youtube.com/embed/videoseries?list=${playlistId}" title="${safeTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
  <figcaption class="muted">${safeTitle}</figcaption>
</figure>`;
  }
  const id = youtubeIdFromUrl(url);
  if (!id) return "";
  return `<figure class="video-embed">
  <div class="video-embed-frame">
    <iframe src="https://www.youtube.com/embed/${id}" title="${safeTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
  <figcaption class="muted">${safeTitle}</figcaption>
</figure>`;
}

function imageFigureFromPath(imagePath, extraClass = "card-image-class") {
  const p = imagePath.replace(/^`|`$/g, "").trim();
  return `<figure class="card-image card-image-stacked ${extraClass}">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(p)}"></div>
  <figcaption class="card-image-label">${escapeHtml(p)}</figcaption>
</figure>`;
}

function classImagePlaceholder(modId, slot) {
  return imageFigureFromPath(`assets/img/clase${modId}/imagen-${slot}.jpg`);
}

function moduleImagePlaceholder(imageFile) {
  const imagePath = `assets/img/modulos/${imageFile}`;
  return `<figure class="card-image card-image-module">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function parseImageBlockquote(lines) {
  let route = "";
  let label = "";
  for (const line of lines) {
    const ruta = line.match(/\*\*Ruta:\*\*\s*`([^`]+)`/);
    const etiqueta = line.match(/\*\*Etiqueta:\*\*\s*(.+)/);
    if (ruta) route = ruta[1];
    if (etiqueta) label = etiqueta[1].trim();
  }
  if (!route) return "";
  const fig = imageFigureFromPath(route);
  return label ? `${fig}\n<p class="muted">${escapeHtml(label)}</p>` : fig;
}

function inlineMd(text) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function mdTableToHtml(rows) {
  if (!rows.length) return "";
  const cells = rows.map((r) => r.split("|").map((c) => c.trim()).filter(Boolean));
  if (cells.length < 2) return "";
  const header = cells[0];
  const body = cells.slice(2);
  let html = '<div class="table-wrap"><table><thead><tr>';
  for (const h of header) html += `<th>${inlineMd(h)}</th>`;
  html += "</tr></thead><tbody>";
  for (const row of body.length ? body : cells.slice(1)) {
    if (row.every((c) => /^[-:]+$/.test(c))) continue;
    html += "<tr>";
    for (const c of row) html += `<td>${inlineMd(c)}</td>`;
    html += "</tr>";
  }
  html += "</tbody></table></div>";
  return html;
}

function mdToHtml(raw) {
  const lines = raw.split("\n");
  const parts = [];
  let i = 0;
  let listTag = null;

  const closeList = () => {
    if (listTag) {
      parts.push(`</${listTag}>`);
      listTag = null;
    }
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      closeList();
      i += 1;
      continue;
    }

    if (trimmed.startsWith("> [IMAGEN]") || (trimmed.startsWith(">") && lines[i + 1]?.includes("[IMAGEN]"))) {
      closeList();
      const block = [];
      while (i < lines.length && (lines[i].trim().startsWith(">") || lines[i].trim() === "")) {
        if (lines[i].trim().startsWith(">")) block.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
        if (i < lines.length && lines[i].trim() === "") break;
      }
      const fig = parseImageBlockquote(block);
      if (fig) parts.push(fig);
      continue;
    }

    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      closeList();
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      parts.push(mdTableToHtml(tableLines));
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      if (listTag !== "ul") {
        closeList();
        listTag = "ul";
        parts.push("<ul>");
      }
      parts.push(`<li><p>${inlineMd(trimmed.replace(/^[-*]\s+/, ""))}</p></li>`);
      i += 1;
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      if (listTag !== "ol") {
        closeList();
        listTag = "ol";
        parts.push("<ol>");
      }
      parts.push(`<li><p>${inlineMd(trimmed.replace(/^\d+\.\s+/, ""))}</p></li>`);
      i += 1;
      continue;
    }

    if (trimmed.startsWith("**") && trimmed.endsWith("**") && !trimmed.slice(2, -2).includes("**")) {
      closeList();
      parts.push(`<p><strong>${escapeHtml(trimmed.slice(2, -2))}</strong></p>`);
      i += 1;
      continue;
    }

    if (trimmed.startsWith("---")) {
      i += 1;
      continue;
    }

    closeList();
    parts.push(`<p>${inlineMd(trimmed)}</p>`);
    i += 1;
  }
  closeList();
  return parts.join("\n");
}

function parseCardsFromSection(sectionText) {
  const chunks = sectionText.split(/^### Card \d+:\s*/m);
  const cards = [];
  for (let i = 1; i < chunks.length; i++) {
    const nl = chunks[i].indexOf("\n");
    const title = nl >= 0 ? chunks[i].slice(0, nl).trim() : chunks[i].trim();
    const bodyRaw = nl >= 0 ? chunks[i].slice(nl + 1) : "";
    const body = mdToHtml(bodyRaw.trim());
    if (title && body) cards.push({ title: title.replace(/^\d+(\.\d+)*\s+/, "").trim() || title, body });
  }
  return cards;
}

function parseContentFile() {
  const text = fs.readFileSync(CONTENT_MD, "utf8");
  const intro = [];
  const modules = {};

  const parts = text.split(/^## /m);
  for (const part of parts) {
    if (part.startsWith("INTRODUCCI")) {
      intro.push(...parseCardsFromSection(part));
    } else {
      const m = part.match(/^MÓDULO (\d+)\./);
      if (m) modules[Number(m[1])] = parseCardsFromSection(part);
    }
  }
  return { intro, modules };
}

function pickInterleavedImageSlots(totalCards, imageCount) {
  if (totalCards <= 0 || imageCount <= 0) return [];
  const count = Math.min(imageCount, totalCards);
  const minGap = count >= 6 ? 3 : count >= 4 ? 2 : 1;
  const slots = [];
  for (let i = 0; i < count; i++) {
    let index = Math.round(((i + 1) * (totalCards - 1)) / (count + 1));
    while (slots.some((s) => Math.abs(s - index) < minGap) && index < totalCards - 1) index += 1;
    while (slots.some((s) => Math.abs(s - index) < minGap) && index > 0) index -= 1;
    slots.push(index);
  }
  return [...new Set(slots)].sort((a, b) => a - b);
}

function collectImagePathsFromCards(cards) {
  const paths = [];
  const re = /aria-label="(assets\/img\/clase\d+\/[^"]+)"/g;
  for (const card of cards) {
    let match;
    while ((match = re.exec(card.body)) !== null) {
      paths.push(match[1]);
    }
  }
  return paths;
}

function assertNoDuplicateImages(modId, cards) {
  const paths = collectImagePathsFromCards(cards);
  const counts = new Map();
  for (const p of paths) counts.set(p, (counts.get(p) || 0) + 1);
  const duplicates = [...counts.entries()].filter(([, n]) => n > 1);
  if (duplicates.length) {
    const detail = duplicates.map(([p, n]) => `${p} (${n} veces)`).join("; ");
    throw new Error(`Modulo ${modId}: imagen repetida en cards — ${detail}`);
  }
}

function validateActivities() {
  for (const mod of MODULE_DEFS) {
    const act = ACTIVITIES[mod.id];
    if (!act) throw new Error(`Falta ACTIVITIES para modulo ${mod.id}`);

    const { scenario, game } = act;
    const correctOptions = scenario.options.filter((o) => o.points > 0);
    if (correctOptions.length !== 1) {
      throw new Error(`Modulo ${mod.id} escenario: debe haber exactamente 1 opcion con puntos > 0`);
    }
    const optionTexts = scenario.options.map((o) => o.text.trim());
    if (new Set(optionTexts).size !== optionTexts.length) {
      throw new Error(`Modulo ${mod.id} escenario: hay opciones con texto duplicado`);
    }

    if (game.type === "sort") {
      const steps = game.steps.map((s) => s.trim());
      if (new Set(steps).size !== steps.length) {
        throw new Error(`Modulo ${mod.id} reto (sort): hay pasos duplicados`);
      }
      if (steps.length < 2) {
        throw new Error(`Modulo ${mod.id} reto (sort): se requieren al menos 2 pasos`);
      }
    }

    if (game.type === "identify") {
      const texts = game.items.map((i) => i.text.trim());
      if (new Set(texts).size !== texts.length) {
        throw new Error(`Modulo ${mod.id} reto (identify): hay items duplicados`);
      }
    }

    if (game.type === "matchcolor") {
      const situations = game.pairs.map((p) => p.situation.trim());
      if (new Set(situations).size !== situations.length) {
        throw new Error(`Modulo ${mod.id} reto (matchcolor): situaciones duplicadas`);
      }
    }
  }
}

function collectUsedGenericImageNums(modId, cards) {
  const re = new RegExp(`assets/img/clase${modId}/imagen-(\\d+)\\.jpg`, "g");
  const used = new Set();
  for (const card of cards) {
    let match;
    while ((match = re.exec(card.body)) !== null) {
      used.add(Number(match[1]));
    }
  }
  return used;
}

function prepareCardsWithImages(modId, rawCards) {
  const cards = rawCards.map((c) => ({ ...c }));
  const hasThematic = cards.some((c) => c.body.includes("card-image-placeholder"));
  const usedNums = collectUsedGenericImageNums(modId, cards);

  // Si el markdown ya asigna imagen-N.jpg, no inyectar genéricas (evita duplicados).
  if (usedNums.size > 0) return cards;

  const maxGeneric = hasThematic ? 2 : IMAGES_PER_CLASS;
  const eligible = cards
    .map((c, index) => ({ index, skip: c.body.includes("card-image-placeholder") }))
    .filter((e) => !e.skip)
    .map((e) => e.index);
  const slots = pickInterleavedImageSlots(eligible.length, Math.min(maxGeneric, eligible.length));
  const freeNums = [...Array(IMAGES_PER_CLASS + 1).keys()].slice(1);
  slots.forEach((slotIdx, i) => {
    const cardIndex = eligible[slotIdx];
    const num = freeNums[i];
    if (cardIndex === undefined || num === undefined) return;
    cards[cardIndex] = {
      ...cards[cardIndex],
      body: `${classImagePlaceholder(modId, num)}\n${cards[cardIndex].body}`,
    };
  });
  return cards;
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

function buildNav(active, moduleCount) {
  const links = [
    ["Inicio", "./index.html", "home"],
    ...MODULE_DEFS.slice(0, moduleCount).map((m) => [m.navLabel, `./clase${m.id}.html`, String(m.id)]),
    ["Galeria", "./galeria-videos.html", "galeria"],
    ["Evaluacion", "./evaluacion-final.html", "final"],
  ];
  return links
    .map(([label, href, key]) => {
      const cls = active === key ? ' class="active"' : "";
      return `<a href="${href}"${cls}>${label}</a>`;
    })
    .join("\n        ");
}

function buildTopbar(active, moduleCount, navLabel = "Navegacion del curso") {
  return `<header class="topbar">
      <div class="topbar-row">
        <a class="brand" href="./index.html">
          <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
          <span>FINSTRUVIAL</span>
        </a>
        <button type="button" class="mobile-nav-toggle" aria-expanded="false" aria-controls="course-mobile-nav">
          <span class="mobile-nav-toggle-label">Menu</span>
          <span class="mobile-nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>
      </div>
      <div class="mobile-nav-overlay" hidden></div>
      <nav class="module-nav" id="course-mobile-nav" aria-label="${escapeHtml(navLabel)}">
        ${buildNav(active, moduleCount)}
      </nav>
    </header>`;
}

function buildClassPage(mod, cards) {
  const prevMod = mod.id > 1 ? moduleById(mod.id - 1) : null;
  const nextMod = mod.id < MODULE_DEFS.length ? moduleById(mod.id + 1) : null;
  const prev = mod.id === 1 ? ["Inicio", "./index.html"] : [prevMod.navLabel, `./clase${mod.id - 1}.html`];
  const next =
    mod.id === MODULE_DEFS.length
      ? ["Evaluacion final", "./evaluacion-final.html"]
      : [nextMod.navLabel, `./clase${mod.id + 1}.html`];
  const cardsHtml = cards.map((c, i) => cardHtml(c, ACCENTS[i % ACCENTS.length], i)).join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  <title>${escapeHtml(mod.navLabel)} - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="${mod.id}">
  <main class="app-shell">
    ${buildTopbar(String(mod.id), MODULE_DEFS.length)}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">${escapeHtml(mod.navLabel)} · ${escapeHtml(mod.duration)}</span>
        <h1>${escapeHtml(mod.title)}</h1>
        <p class="lead">${escapeHtml(mod.description)}</p>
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
  const cards = MODULE_DEFS.map(
    (m) => `      <article class="card module-theme-${m.id} module-card">
        ${moduleImagePlaceholder(m.imageFile)}
        <h3>${escapeHtml(m.navLabel)}</h3>
        <p class="module-card-topic">${escapeHtml(m.short)}</p>
        <p class="module-card-desc">${escapeHtml(m.description)}</p>
        <p class="muted">${escapeHtml(m.duration)}</p>
        <a class="doc-link" href="./clase${m.id}.html">Abrir seccion</a>
      </article>`,
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  <title>${escapeHtml(COURSE_INFO.name)} - Finstruvial</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="home">
  <main class="app-shell">
    ${buildTopbar("home", MODULE_DEFS.length, "Navegacion principal")}

    <section class="hero">
      <article class="hero-card">
        <span class="eyebrow">Capacitacion en emergencias</span>
        <h1>${escapeHtml(COURSE_INFO.name)}</h1>
        <p class="lead">${escapeHtml(COURSE_INFO.hours)} | ${MODULE_DEFS.length} modulos | Curso de Capacitacion</p>
        <p class="lead">Modalidad: ${escapeHtml(COURSE_INFO.modality)} | Certificacion: ${escapeHtml(COURSE_INFO.certification)}</p>
        <p class="lead">Dirigido a: ${escapeHtml(COURSE_INFO.audience)}</p>
        <p class="lead">Requisito de ingreso: ${escapeHtml(COURSE_INFO.requirement)}</p>
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./clase1.html">Comenzar modulo 1</a>
          <a class="nav-btn warning-btn" href="./galeria-videos.html">Galeria de videos</a>
          <a class="nav-btn success-btn" href="./evaluacion-final.html">Evaluacion final</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Progreso general</span>
        <p class="lead"><strong data-home-approved>0/${MODULE_DEFS.length}</strong> modulos aprobados</p>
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

${buildHomeVideoBanner()}

    <section class="home-info" aria-label="Metodologia y evaluacion">
      <div class="home-info-head">
        <span class="eyebrow">Informacion del curso</span>
        <h2 class="home-info-heading">Metodologia, recursos y criterios de evaluacion</h2>
      </div>
      <div class="grid home-info-grid">
      <article class="card accent-red home-info-card">
        <h3 class="home-info-title">Metodologia</h3>
        <div class="lesson-content"><p>Exposicion, talleres, analisis de casos clinicos, videos, simulacion de escenarios y evaluacion gamificada por modulo.</p></div>
      </article>
      <article class="card accent-blue home-info-card">
        <h3 class="home-info-title">Recursos</h3>
        <div class="lesson-content"><p>Manual del participante, guias visuales de algoritmos (RCP, trauma, via aerea), material de apoyo Finstruvial y plataforma virtual interactiva.</p></div>
      </article>
      <article class="card accent-yellow home-info-card">
        <h3 class="home-info-title">Evaluacion</h3>
        <div class="lesson-content"><p>Aprobacion por modulo: ${CLASS_PASS_PERCENT}% del puntaje. Evaluacion final con ruleta de retos. Certificado con 80% de asistencia.</p></div>
      </article>
      </div>
    </section>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildHomeVideoBanner() {
  const count = VIDEO_GALLERY.length;
  return `    <section class="home-video-banner" aria-label="Acceso a galeria de videos">
      <article class="card accent-blue home-video-banner-card">
        <div class="home-video-banner-inner">
          <div class="home-video-banner-visual" aria-hidden="true">
            <span class="home-video-play-ring"></span>
            <span class="home-video-play-icon">&#9654;</span>
          </div>
          <div class="home-video-banner-copy">
            <span class="eyebrow">Recursos audiovisuales</span>
            <h2 class="home-video-banner-title">Galeria de videos</h2>
            <p class="muted">${count} recursos audiovisuales (playlist y videos) sobre RCP, atragantamiento, picaduras y emergencias frecuentes. Acceso libre en cualquier momento, sin necesidad de aprobar modulos.</p>
            <div class="pill-row">
              <a class="nav-btn primary-btn" href="./galeria-videos.html">Ver galeria de videos</a>
            </div>
          </div>
        </div>
      </article>
    </section>`;
}

function buildGaleriaVideos() {
  const accents = ACCENTS;
  const cardsHtml = VIDEO_GALLERY.map((video, i) => {
    const accent = accents[i % accents.length];
    const index = String(i + 1).padStart(2, "0");
    const playlistClass = video.playlist ? " card-video-gallery-playlist" : "";
    const linkLabel = video.playlist ? "Ver playlist en YouTube" : "Ver en YouTube";
    return `      <article class="card ${accent} card-video-gallery${playlistClass}">
        <header class="card-header"><span class="card-index" aria-hidden="true">${index}</span><h2>${escapeHtml(video.title)}</h2></header>
        <div class="lesson-content">
${youtubeEmbed(video.url, video.title)}
          <p class="muted"><a href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer">${linkLabel}</a></p>
        </div>
      </article>`;
  }).join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  <title>Galeria de videos - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="galeria">
  <main class="app-shell">
    ${buildTopbar("galeria", MODULE_DEFS.length)}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Recursos audiovisuales</span>
        <h1>Galeria de videos</h1>
        <p class="lead">Videos de apoyo sobre primeros auxilios, RCP, atragantamiento y emergencias frecuentes. Esta seccion esta siempre disponible, sin requisito de aprobacion por modulo.</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a>
          <a class="nav-btn primary-btn" href="./clase1.html">Ir a Modulo 1</a>
        </div>
      </article>
    </section>

    <section class="grid video-gallery-grid" aria-label="Lista de videos">
${cardsHtml}
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="./index.html">Inicio</a>
        <a class="nav-btn primary-btn" href="./clase1.html">Modulo 1</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | Primeros Auxilios</p>
    </footer>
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
  <meta name="viewport" content="${VIEWPORT_META}">
  <title>Evaluacion final - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="final">
  <main class="app-shell">
    ${buildTopbar("final", MODULE_DEFS.length)}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Evaluacion final</span>
        <h1>Ruleta de retos</h1>
        <p class="lead">Gira la ruleta y responde retos de todos los modulos de Primeros Auxilios.</p>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Tu desempeno</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntaje</span><strong data-final-score>0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-final-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-final-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-final-wrong>0</strong></div>
        </div>
        <p class="lead">Nivel: <strong data-final-level>Aprendiz</strong></p>
        <div class="progress-track"><div class="progress-fill" data-final-progress-fill></div></div>
        <p class="muted" data-final-progress-label>0/15 retos</p>
        <p class="muted" data-final-tip>Completa retos para subir de nivel.</p>
      </aside>
    </section>

    <section class="grid">
      <article class="card accent-yellow full wheel-panel">
        <header class="card-header"><span class="card-index" aria-hidden="true">01</span><h2>Ruleta de categorias</h2></header>
        <div class="lesson-content wheel-wrap">
          <canvas id="wheelCanvas" width="320" height="320" aria-label="Ruleta de evaluacion"></canvas>
          <button class="nav-btn primary-btn" type="button" data-spin>Girar ruleta</button>
        </div>
      </article>
      <article class="card accent-red full final-panel">
        <header class="card-header"><span class="card-index" aria-hidden="true">02</span><h2>Reto actual</h2></header>
        <div data-final-question></div>
      </article>
      <article class="card accent-yellow full">
        <header class="card-header"><span class="card-index" aria-hidden="true">03</span><h2>Historial</h2></header>
        <div data-history></div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="./clase${MODULE_DEFS.length}.html">Volver al ultimo modulo</a>
        <a class="nav-btn primary-btn" href="./index.html">Inicio</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | ${escapeHtml(COURSE_INFO.name)}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

// --- Actividades gamificadas por modulo ---
const QUIZZES = {
  1: [
    { text: "El PCR se define como:", options: ["Fiebre alta", "Interrupcion de actividad cardiaca y respiratoria", "Dolor abdominal"], correct: 1, explanation: "Paro cardiorrespiratorio." },
    { text: "El ritmo inicial mas frecuente en PCR es:", options: ["Bradicardia sinusal", "Fibrilacion ventricular", "Ritmo sinusal"], correct: 1, explanation: "FV ~90%." },
    { text: "La secuencia de compresiones y ventilaciones es:", options: ["15C/2V", "30C/2V", "5C/1V"], correct: 1, explanation: "Guia AHA/ILCOR." },
    { text: "Ante inconsciencia lo primero tras valorar seguridad es:", options: ["Dar agua", "Activar el SME", "Sentar al paciente"], correct: 1, explanation: "Cadena de supervivencia." },
    { text: "La adrenalina en PCR se administra:", options: ["1 mg EV cada 3-5 min", "10 mg una vez", "Solo por via oral"], correct: 0, explanation: "Vasopresor de eleccion." },
  ],
  2: [
    { text: "La evaluacion primaria en trauma sigue:", options: ["ABCDE", "SOCRATES", "SOAP"], correct: 0, explanation: "Protocolo ATLS." },
    { text: "Neumotorax a tension se trata inicialmente con:", options: ["Descompresion con aguja", "Intubacion sola", "Observacion"], correct: 0, explanation: "2do EIC." },
    { text: "En trauma la muerte temprana ocurre en:", options: ["Minutos a horas", "Solo anos despues", "Nunca es modificable"], correct: 0, explanation: "Ventana de oportunidad." },
    { text: "Control de columna cervical es parte de:", options: ["Letra A", "Letra E", "Solo laboratorio"], correct: 0, explanation: "Via aerea segura." },
    { text: "Signo de fractura de base de craneo:", options: ["Equimosis periorbitaria", "Dolor de rodilla", "Tos seca"], correct: 0, explanation: "Ojos de mapache." },
  ],
  3: [
    { text: "Si no se puede ventilar ni intubar se realiza:", options: ["Cricotiroidotomia", "Alta medica", "Esperar"], correct: 0, explanation: "Via aerea de rescate." },
    { text: "MONA tras IOT incluye verificar:", options: ["Mala colocacion del tubo", "Solo pulso", "Solo temperatura"], correct: 0, explanation: "Mnemotecnia MONA." },
    { text: "La SRI incluye la regla de las:", options: ["P", "C", "T"], correct: 0, explanation: "Preparacion, Plan B, etc." },
    { text: "Preoxigenacion antes de IOT dura:", options: ["3 a 5 minutos con O2 100%", "30 segundos", "No es necesaria"], correct: 0, explanation: "Reserva de oxigeno." },
    { text: "Maniobra de Sellick presiona:", options: ["Cartilago cricoides", "Esternon", "Mandibula"], correct: 0, explanation: "Presion cricoidea." },
  ],
  4: [
    { text: "En emergencias el primer contacto evalua:", options: ["Via aerea, respiracion y circulacion", "Solo pulso", "Solo alergias"], correct: 0, explanation: "Valoracion vital inicial." },
    { text: "CALMAE sirve para valorar:", options: ["Sintoma motivo de consulta", "Solo laboratorio", "Solo Rx"], correct: 0, explanation: "Anamnesis dirigida." },
    { text: "QRS normal dura menos de:", options: ["0,12 seg", "0,30 seg", "1 seg"], correct: 0, explanation: "ECG basico." },
    { text: "No ingresar a escena hasta:", options: ["Confirmar seguridad", "Tomar fotos", "Llamar familia"], correct: 0, explanation: "Seguridad del rescatador." },
    { text: "Frecuencia cardiaca mayor a 100 es:", options: ["Taquicardia", "Bradicardia", "Asistolia"], correct: 0, explanation: "ECG." },
  ],
  5: [
    { text: "IAM con elevacion de ST requiere:", options: ["Reperfusion urgente", "Solo reposo en casa", "Nada"], correct: 0, explanation: "Tiempo es musculo." },
    { text: "Dolor desgarrador migratorio sugiere:", options: ["Diseccion aortica", "Gastritis leve", "Contractura"], correct: 0, explanation: "Emergencia vascular." },
    { text: "Shock cardiogenico presenta:", options: ["Hipotension y congestion", "Solo fiebre", "Solo prurito"], correct: 0, explanation: "Fallo de bomba." },
    { text: "EAP se trata con:", options: ["O2, diureticos, nitratos", "Solo antibioticos", "Ejercicio"], correct: 0, explanation: "Edema agudo pulmon." },
    { text: "TV inestable con pulso requiere:", options: ["Cardioversion sincronizada", "Alta", "Observacion 24h"], correct: 0, explanation: "Arritmia grave." },
  ],
  6: [
    { text: "Crisis asmatica grave puede requerir:", options: ["Intubacion", "Solo antihistaminico", "Nada"], correct: 0, explanation: "Fallo ventilatorio." },
    { text: "En EPOC la SpO2 objetivo suele ser:", options: ["88-92%", "100% siempre", "70%"], correct: 0, explanation: "Evitar hiperoxia." },
    { text: "Disnea subita con dolor pleuritico sugiere evaluar:", options: ["TEP", "Solo ansiedad", "Solo anemia"], correct: 0, explanation: "Diagnostico diferencial." },
    { text: "NAC grave puede requerir:", options: ["Internacion y antibioticos", "Solo paracetamol", "Reposo sin evaluar"], correct: 0, explanation: "Neumonia." },
    { text: "Sibilancias y prolongacion espiratoria orientan a:", options: ["Broncoespasmo", "IAM", "Colecistitis"], correct: 0, explanation: "Asma/EPOC." },
  ],
  7: [
    { text: "Cefalea en trueno sugiere:", options: ["Hemorragia subaracnoidea", "Migrana leve", "Sinusitis sola"], correct: 0, explanation: "Bandera roja." },
    { text: "ACV isquemico agudo requiere:", options: ["Neuroimagen urgente", "Esperar 48h", "Solo analgesicos"], correct: 0, explanation: "Ventana terapeutica." },
    { text: "GCS menor o igual a 8 sugiere:", options: ["Proteger via aerea", "Alta inmediata", "Solo observacion"], correct: 0, explanation: "Intubacion." },
    { text: "Convulsion activa se trata con:", options: ["Benzodiacepina", "Solo suero oral", "Nada"], correct: 0, explanation: "Estado epileptico." },
    { text: "Rigidez de nuca y fiebre orientan a:", options: ["Meningitis", "Gastritis", "Lumbalgia"], correct: 0, explanation: "Infeccion SNC." },
  ],
  8: [
    { text: "CAD presenta:", options: ["Hiperglucemia y cetonas", "Solo hipoglucemia", "Solo hipertension"], correct: 0, explanation: "Cetoacidosis." },
    { text: "Dolor abdominal con masa pulsatil:", options: ["Aneurisma aorta", "Apendicitis sola", "Gastritis"], correct: 0, explanation: "Emergencia vascular." },
    { text: "HDA se manifiesta con:", options: ["Hematemesis o melena", "Solo diarrea", "Solo tos"], correct: 0, explanation: "Hemorragia digestiva alta." },
    { text: "Hiperkalemia grave puede causar:", options: ["Arritmias", "Solo prurito", "Solo cefalea"], correct: 0, explanation: "Electrolitos." },
    { text: "Colico renal tipico:", options: ["Dolor lumbar irradiado", "Dolor toracico opresivo", "Solo mareo"], correct: 0, explanation: "Litiasis." },
  ],
  9: [
    { text: "Anafilaxia se trata con adrenalina:", options: ["IM en muslo", "Solo oral", "No se usa"], correct: 0, explanation: "Primera linea." },
    { text: "Intoxicacion por CO:", options: ["O2 al 100%", "Solo agua", "Indiferente"], correct: 0, explanation: "Monoxido de carbono." },
    { text: "Regla del 9 se usa en:", options: ["Quemaduras", "Fracturas", "Meningitis"], correct: 0, explanation: "Superficie corporal." },
    { text: "Hipotermia severa requiere:", options: ["Recalentamiento activo", "Banos frios", "Nada"], correct: 0, explanation: "Emergencia termica." },
    { text: "Golpe de calor:", options: ["Enfriamiento activo urgente", "Abrigar mas", "Solo antipireticos"], correct: 0, explanation: "Hipertermia." },
  ],
};

const ACTIVITIES = {
  1: {
    scenario: {
      text: "Encuentras a una persona inconsciente en la via publica. No respira. Que haces primero?",
      options: [
        { text: "Buscar documentos del paciente", result: "Primero seguridad y activacion SME.", points: 0 },
        { text: "Verificar seguridad, activar SME e iniciar compresiones 30C/2V", result: "Correcto. Cadena de supervivencia.", points: 2 },
        { text: "Dar agua si despierta", result: "Paciente inconsciente sin respiracion = PCR.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena la cadena de supervivencia.",
      steps: ["Acceso precoz", "RCP basica precoz", "Desfibrilacion precoz", "AVCA precoz", "Manejo post-paro"],
    },
  },
  2: {
    scenario: {
      text: "Polit raumatizado con hipotension, timpanismo y hipoventilacion derecha.",
      options: [
        { text: "Solo analgesia y observacion", result: "Sospecha neumotorax a tension.", points: 0 },
        { text: "ABCDE y descompresion con aguja si corresponde", result: "Correcto. Prioridad vital.", points: 2 },
        { text: "Rx de pie antes de cualquier accion", result: "No demorar tratamiento.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona componentes de evaluacion primaria ABCDE.",
      items: [
        { text: "Via aerea permeable", correct: true, explanation: "Letra A." },
        { text: "Buena respiracion", correct: true, explanation: "Letra B." },
        { text: "Circulacion y hemorragias", correct: true, explanation: "Letra C." },
        { text: "Solo pedir TAC de rutina", correct: false, explanation: "No es ABCDE." },
        { text: "Deficit neurologico", correct: true, explanation: "Letra D." },
      ],
    },
  },
  3: {
    scenario: {
      text: "Paciente con obstruccion total de via aerea, no ventila con mascarilla.",
      options: [
        { text: "Reintentar IOT o via aerea quirurgica", result: "Correcto. Algoritmo de via aerea.", points: 2 },
        { text: "Alta a domicilio", result: "Obstruccion total es vital.", points: 0 },
        { text: "Solo oxigeno nasal", result: "Insuficiente.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Verdadero o falso sobre via aerea.", statements: [
      { text: "La SRI incluye preoxigenacion.", correct: true, explanation: "Regla de las P." },
      { text: "MONA verifica colocacion del tubo.", correct: true, explanation: "Post-IOT." },
      { text: "Cricotiroidotomia es primera opcion siempre.", correct: false, explanation: "Via de rescate." },
      { text: "Maniobra de Sellick presiona cricoides.", correct: true, explanation: "Presion cricoidea." },
    ]},
  },
  4: {
    scenario: {
      text: "Llegas a escena de accidente con cable electrico caido cerca de la victima.",
      options: [
        { text: "Correr a retirar al paciente", result: "Riesgo de electrocucion.", points: 0 },
        { text: "Asegurar escena, desconectar fuente y luego atender", result: "Correcto. Seguridad primero.", points: 2 },
        { text: "Solo tomar signos vitales desde la zona de riesgo", result: "Seguridad del rescatador.", points: 0 },
      ],
    },
    game: { type: "matchcolor", prompt: "Asocia elemento CALMAE con significado.", pairs: [
      { situation: "Localizacion del dolor", color: "L" },
      { situation: "Intensidad del sintoma", color: "C" },
      { situation: "Factores que empeoran", color: "M" },
      { situation: "Tiempo de evolucion", color: "A" },
    ], colors: ["L", "C", "M", "A"] },
  },
  5: {
    scenario: {
      text: "Paciente con dolor toracico opresivo, sudoracion y nauseas. ECG con elevacion de ST.",
      options: [
        { text: "Alta con paracetamol", result: "Sospecha IAMCEST.", points: 0 },
        { text: "Activar protocolo de reperfusion y monitorizacion", result: "Correcto. SCA.", points: 2 },
        { text: "Esperar troponina de 24h sin tratamiento", result: "Demora pronostica.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Cardiovascular en emergencias.", statements: [
      { text: "IAMCEST requiere reperfusion urgente.", correct: true, explanation: "Tiempo es musculo." },
      { text: "EAP se trata con oxigeno y diureticos.", correct: true, explanation: "Insuficiencia cardiaca." },
      { text: "TV inestable no requiere cardioversion.", correct: false, explanation: "Requiere tratamiento." },
      { text: "Diseccion aortica puede dar dolor desgarrador.", correct: true, explanation: "Emergencia." },
    ]},
  },
  6: {
    scenario: {
      text: "Paciente EPOC con disnea progresiva, uso de musculos accesorios y cianosis.",
      options: [
        { text: "O2 titulado, broncodilatadores y valorar BiPAP", result: "Correcto. Exacerbacion.", points: 2 },
        { text: "O2 al 100% sin monitorizar por horas", result: "Riesgo de hipercapnia.", points: 0 },
        { text: "Solo sedacion", result: "No trata causa.", points: 0 },
      ],
    },
    game: { type: "identify", prompt: "Medidas en crisis asmatica.", items: [
      { text: "Salbutamol nebulizado", correct: true, explanation: "Broncodilatador." },
      { text: "Corticoides sistemicos", correct: true, explanation: "Antiinflamatorio." },
      { text: "Oxigeno si hipoxemia", correct: true, explanation: "Soporte." },
      { text: "Ignorar silencio auscultatorio", correct: false, explanation: "Signo de gravedad." },
    ]},
  },
  7: {
    scenario: {
      text: "Paciente con cefalea subita maxima, rigidez de nuca y vomitos.",
      options: [
        { text: "Analgesia y alta", result: "Sospecha HSA.", points: 0 },
        { text: "Neuroimagen urgente y manejo en unidad adecuada", result: "Correcto. Bandera roja.", points: 2 },
        { text: "Solo antihistaminico", result: "No aborda gravedad.", points: 0 },
      ],
    },
    game: { type: "sort", prompt: "Ordena escala de Glasgow (componentes).", steps: ["Apertura ocular", "Respuesta verbal", "Respuesta motora"] },
  },
  8: {
    scenario: {
      text: "Diabetico con nauseas, respiracion profunda y glucemia 420 mg/dL.",
      options: [
        { text: "Solo dieta blanda", result: "Sospecha CAD.", points: 0 },
        { text: "Liquidos EV, insulina y control de potasio", result: "Correcto. CAD.", points: 2 },
        { text: "Alta inmediata", result: "Emergencia metabolica.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Abdomen y medio interno.", statements: [
      { text: "CAD tiene hiperglucemia y cetonas.", correct: true, explanation: "Criterios." },
      { text: "HDA puede dar melena.", correct: true, explanation: "Digestiva alta." },
      { text: "Hiperkalemia no afecta corazon.", correct: false, explanation: "Arritmias." },
      { text: "AAA puede ser catastrofico.", correct: true, explanation: "Vascular." },
    ]},
  },
  9: {
    scenario: {
      text: "Paciente con urticaria, estridor y hipotension tras picadura.",
      options: [
        { text: "Adrenalina IM, O2 y liquidos EV", result: "Correcto. Anafilaxia.", points: 2 },
        { text: "Solo antihistaminico oral", result: "Insuficiente en anafilaxia.", points: 0 },
        { text: "Observar sin tratamiento", result: "Riesgo vital.", points: 0 },
      ],
    },
    game: { type: "identify", prompt: "Emergencias en anexos.", items: [
      { text: "Quemaduras: regla del 9", correct: true, explanation: "Superficie." },
      { text: "CO: oxigeno 100%", correct: true, explanation: "Intoxicacion." },
      { text: "Golpe de calor: enfriar activamente", correct: true, explanation: "Hipertermia." },
      { text: "Hipotermia: bano frio", correct: false, explanation: "Recalentar." },
    ]},
  },
};

function jsString(v) {
  return JSON.stringify(v);
}

function serializeClassData(classData) {
  const lines = ["const classData = {"];
  for (const [id, d] of Object.entries(classData)) {
    lines.push(`  ${id}: {`);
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

function patchCursoApp(classData, finalQuestions) {
  const enginePath = path.join(ROOT, "curso-app.js");
  let engine = fs.readFileSync(enginePath, "utf8");
  const tailStart = engine.indexOf("\nlet currentScore = 0;");
  const tail = tailStart >= 0 ? engine.slice(tailStart) : "";

  const head = `const COURSE_PROGRESS_VERSION = "primeros-auxilios-v2";
const STORAGE_PREFIX = "curso-primeros-auxilios";
const CLASS_KEYS = ${jsString(MODULE_DEFS.map((m) => String(m.id)))};
const CLASS_PASS_PERCENT = ${CLASS_PASS_PERCENT};

${serializeClassData(classData)}

${serializeFinalQuestions(finalQuestions)}
`;

  fs.writeFileSync(enginePath, head + tail, "utf8");

  engine = fs.readFileSync(enginePath, "utf8");
  engine = engine.replace(/const categories = \[[\s\S]*?\];/, `const categories = ${jsString(FINAL_CATEGORIES)};`);
  const colorList = wheelColorsForCategories(FINAL_CATEGORIES.length);
  const colors = colorList.map((c) => JSON.stringify(c)).join(", ");
  engine = engine.replace(/const colors = \[[\s\S]*?\];/, `const colors = [${colors}];`);
  engine = engine.replace(
    /const tipsByCategory = \{[\s\S]*?\};/,
    `const tipsByCategory = ${JSON.stringify(TIPS_BY_CATEGORY, null, 2)};`,
  );
  engine = engine.replace(/Ciudadano vial certificado/, "Primer respondedor certificado");
  engine = engine.replace(/Conductor responsable/, "Auxiliar de emergencias");
  fs.writeFileSync(enginePath, engine, "utf8");
}

function main() {
  if (!fs.existsSync(CONTENT_MD)) {
    console.error("No se encuentra:", CONTENT_MD);
    process.exit(1);
  }

  validateActivities();

  const { intro, modules } = parseContentFile();
  const classData = {};
  const finalQuestions = [];
  const report = { course: COURSE_INFO.name, modules: [] };

  for (const mod of MODULE_DEFS) {
    let rawCards = modules[mod.id] || [];
    if (mod.id === 1 && intro.length) rawCards = [...intro, ...rawCards];
    const cards = prepareCardsWithImages(mod.id, rawCards);
    assertNoDuplicateImages(mod.id, cards);
    const quiz = QUIZZES[mod.id];
    const category = FINAL_CATEGORIES[mod.id - 1];
    for (const q of quiz) finalQuestions.push({ category, ...q });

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
      images: (cards.map((c) => c.body).join("").match(/card-image-placeholder/g) || []).length,
    });
  }

  fs.writeFileSync(path.join(ROOT, "index.html"), buildIndex(), "utf8");
  fs.writeFileSync(path.join(ROOT, "galeria-videos.html"), buildGaleriaVideos(), "utf8");
  fs.writeFileSync(path.join(ROOT, "evaluacion-final.html"), buildEvalFinal(), "utf8");
  patchCursoApp(classData, finalQuestions);

  fs.mkdirSync(path.join(ROOT, "assets", "img", "modulos"), { recursive: true });
  for (const mod of MODULE_DEFS) {
    fs.mkdirSync(path.join(ROOT, "assets", "img", `clase${mod.id}`), { recursive: true });
  }

  for (let i = MODULE_DEFS.length + 1; i <= 25; i++) {
    const orphan = path.join(ROOT, `clase${i}.html`);
    if (fs.existsSync(orphan)) {
      fs.unlinkSync(orphan);
      console.log(`Eliminado: clase${i}.html (huérfano)`);
    }
  }

  fs.writeFileSync(path.join(ROOT, "scripts", "build-report.json"), JSON.stringify(report, null, 2), "utf8");

  console.log(`Curso "${COURSE_INFO.name}" generado: ${MODULE_DEFS.length} modulos + galeria de videos.`);
  report.modules.forEach((m) => console.log(`  Mod ${m.id}: ${m.cards} cards, ${m.images} imagenes`));
}

main();
