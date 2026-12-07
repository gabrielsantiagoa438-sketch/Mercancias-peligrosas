/**
 * Genera el curso "Transporte de Mercancias Peligrosas" desde CONTENIDO_CURSO_MERCANCIAS_PELIGROSAS.md
 * Mismo look, ondas radar, gamificacion y cards a ancho completo.
 *
 * Uso: node scripts/build-mercancias-peligrosas.mjs
 */
import fs from "fs";
import path from "path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "url";
import { DOCUMENT_GROUPS, ERG_ANDROID_APP } from "./documentos-mercancias.mjs";
import { EVAL_EXTENDED } from "./eval-bank-mercancias.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const COURSE_JSON = path.join(__dirname, "course-data.json");
const CACHE_BUST = { css: "mp27", js: "mp27" };
const COURSE_TOTAL_HOURS = 60;
const BRAND_NAME = "CEA SERVIAL COLOMBIA";
const BRAND_SHORT = "CEA SERVIAL";
const CLASS_PASS_PERCENT = 60;
const VIEWPORT_META = "width=device-width, initial-scale=1.0, viewport-fit=cover";
const HEAD_META = `
  <meta name="theme-color" content="#171b20">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="argo-storage-prefix" content="curso-mercancias-peligrosas">
  <meta name="argo-final-max-pts" content="45">
  <meta name="argo-class-slots" content="10">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo:wght@500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap">`;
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

function loadCourseData() {
  if (!fs.existsSync(COURSE_JSON)) {
    console.error("No se encuentra course-data.json. Ejecute: python scripts/generate-contenido-expandido.py");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(COURSE_JSON, "utf8"));
}

const courseData = loadCourseData();

function allocateModuleHours(modules, totalHours) {
  const totalLessons = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  const raw = modules.map((mod) => (mod.lessons.length / totalLessons) * totalHours);
  const ints = raw.map((hours) => Math.floor(hours));
  let remainder = totalHours - ints.reduce((sum, hours) => sum + hours, 0);
  const order = raw
    .map((hours, index) => ({ index, fraction: hours - Math.floor(hours) }))
    .sort((a, b) => b.fraction - a.fraction);
  for (let i = 0; i < remainder; i += 1) {
    ints[order[i].index] += 1;
  }
  return ints;
}

function lessonDurationLabel(minutes) {
  const low = Math.max(45, minutes - 3);
  const high = minutes + 3;
  return `${low}–${high} min`;
}

function applyCourseHourDistribution(modules) {
  const moduleHours = allocateModuleHours(modules, COURSE_TOTAL_HOURS);
  return modules.map((mod, index) => {
    const hours = moduleHours[index];
    const minutesPerLesson = Math.round((hours * 60) / mod.lessons.length);
    return {
      ...mod,
      hoursLabel: `${hours} h`,
      hoursText: `${hours} horas`,
      duration: `${hours} horas`,
      lessons: mod.lessons.map((lesson) => ({
        ...lesson,
        duration: lessonDurationLabel(minutesPerLesson),
      })),
    };
  });
}

const COURSE_INFO = {
  name: courseData.name || "Transporte de Mercancias Peligrosas",
  hours: `${COURSE_TOTAL_HOURS} horas`,
  modules: courseData.modules.length,
  lessons: courseData.stats?.lessons || 0,
  cards: courseData.stats?.cards || 0,
  modality: "Presencial, Virtual o Mixta",
  certification: "Certificado del curso basico obligatorio",
  audience: "Conductores, auxiliares de carga, personal logistico y empresas de transporte de MP",
  requirement: "Licencia de conduccion vigente (categorias segun vehiculo)",
};

const MODULE_DEFS = applyCourseHourDistribution(
  courseData.modules.map((m) => ({
    id: m.id,
    navLabel: m.navLabel,
    menuLabel: m.menuLabel,
    short: m.short,
    title: `MODULO ${m.id}. ${m.title}`,
    description: m.short,
    imageFile: m.imageFile,
    lessons: m.lessons,
  })),
);

const ALL_LESSONS = MODULE_DEFS.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleNavLabel: m.navLabel, moduleTitle: m.title })),
);

const MODULE_BY_LESSON = Object.fromEntries(ALL_LESSONS.map((l) => [String(l.id), String(l.moduleId)]));
const FIRST_LESSON_OF_MODULE = Object.fromEntries(MODULE_DEFS.map((m) => [String(m.id), m.lessons[0]?.id || m.id]));
const MODULE_EVAL_MODES = {
  1: "wheel",
  2: "dice",
  3: "cards",
  4: "slot",
  5: "wheel",
  6: "dice",
  7: "cards",
  8: "slot",
  9: "wheel",
  10: "dice",
};
const EVAL_MODE_LABELS = {
  wheel: "Ruleta 3D de categorías",
  dice: "Dado 3D de retos",
  cards: "Mazo de cartas de seguridad",
  slot: "Jackpot de categorías",
  combined: "Casino completo SERVIAL",
};

const MACHINE_RULES = {
  wheel: "Gira la ruleta para seleccionar la categoría del reto. Responde la pregunta antes de volver a girar.",
  dice: "Lanza el dado para recibir el siguiente reto del módulo. Cada lanzamiento activa una nueva pregunta.",
  cards: "Roba una carta del mazo de seguridad para descubrir el reto. Solo puedes robar una carta por ronda.",
  slot: "Tira la palanca del jackpot. Cuando los tres símbolos coincidan, se activará la pregunta del reto.",
  combined:
    "Casino SERVIAL: 1) Gira la ruleta para elegir módulo. 2) Roba la carta del reto. 3) Lanza el dado (5 o 6 suma bonificación). 4) Responde antes de continuar.",
};

function buildQuestionHint(mod, category) {
  return `Repasa ${mod.navLabel}: ${mod.short}. Enfócate en ${String(category || "aplicación").toLowerCase()}.`;
}

function buildModuleEvalGlobalHelp(goal, modeLabel) {
  return `<ul class="eval-help-list">
  <li>Activa la mecánica gamificada (<strong>${modeLabel}</strong>) para recibir cada reto.</li>
  <li>Responde <strong>${goal} preguntas</strong> del módulo. Necesitas al menos <strong>${CLASS_PASS_PERCENT}%</strong> de aciertos.</li>
  <li>Usa el botón <strong>Ayuda</strong> en cada pregunta para saber qué repasar (no revela la respuesta).</li>
  <li>Puedes <strong>reiniciar la evaluación</strong> desde esta barra, el panel lateral o el botón superior.</li>
  <li>Al entrar aquí, el asistente de voz se pausa para no interferir con la evaluación.</li>
</ul>`;
}

function buildFinalEvalGlobalHelp() {
  return `<ul class="eval-help-list">
  <li>Completa la secuencia casino: <strong>ruleta → carta → dado → respuesta</strong>.</li>
  <li>Presenta <strong>15 retos integradores</strong> de todos los módulos del curso.</li>
  <li>Cada acierto suma <strong>2 puntos</strong>; el dado puede otorgar <strong>+1</strong> de bonificación.</li>
  <li>Necesitas al menos <strong>22 puntos</strong> para aprobar la evaluación final.</li>
  <li>Usa <strong>Ayuda</strong> en cada reto si necesitas orientación sobre qué repasar.</li>
  <li>Puedes <strong>reiniciar la evaluación</strong> hasta lograr la aprobación.</li>
</ul>`;
}

function buildModuleEvalRules(mod, goal, modeLabel) {
  const mode = MODULE_EVAL_MODES[mod.id];
  return {
    quiz: `Responde ${goal} retos del ${mod.navLabel} mediante ${modeLabel.toLowerCase()}.`,
    scenario: "Analiza cada caso y elige la actuación que controla mejor el riesgo en carretera.",
    game: MACHINE_RULES[mode] || MACHINE_RULES.wheel,
  };
}

const FINAL_CATEGORIES = MODULE_DEFS.map((m) => m.short);

const TIPS_BY_CATEGORY = Object.fromEntries(
  MODULE_DEFS.map((m) => [
    m.short,
    `Repasa Modulo ${m.id}: ${m.description.split(".")[0]}.`,
  ]),
);

const VIDEO_GALLERY = [
  { title: "Implementación del Sistema Globalmente Armonizado", url: "https://www.youtube.com/watch?v=xW25YPviY54&t=25s", author: "Ministerio de Transporte" },
  { title: "Buenas prácticas de cargue y descargue de mercancías peligrosas", url: "https://www.youtube.com/watch?v=9ISAJP6ZrXA&t=2s", author: "Ministerio de Transporte" },
  { title: "Conducción de vehículos que transportan mercancías peligrosas", url: "https://www.youtube.com/watch?v=YrA1oWMMgxc&t=2s", author: "Ministerio de Transporte" },
  { title: "Atención de emergencias con mercancías peligrosas", url: "https://www.youtube.com/watch?v=IocZ1_CaPHw&t=7s", author: "Ministerio de Transporte" },
];

const DOCS_SOURCE_DIR = path.join(ROOT, "mercancias docs");
const DOCS_DEST_DIR = path.join(ROOT, "assets", "documentos");

function docSlug(name) {
  const ext = path.extname(name).toLowerCase();
  const base = path
    .basename(name, path.extname(name))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return `${base}${ext}`;
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "PDF";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function resolveSourceFile(sourceName) {
  if (!fs.existsSync(DOCS_SOURCE_DIR)) return null;
  const exact = path.join(DOCS_SOURCE_DIR, sourceName);
  if (fs.existsSync(exact)) return exact;
  const normalizedTarget = sourceName.normalize("NFC").toLowerCase();
  const match = fs
    .readdirSync(DOCS_SOURCE_DIR)
    .find((file) => file.normalize("NFC").toLowerCase() === normalizedTarget);
  return match ? path.join(DOCS_SOURCE_DIR, match) : null;
}

function copyCourseDocuments() {
  fs.mkdirSync(DOCS_DEST_DIR, { recursive: true });
  const catalog = [];
  let copied = 0;

  DOCUMENT_GROUPS.forEach((group) => {
    const items = [];
    group.items.forEach((item) => {
      const sourcePath = resolveSourceFile(item.source);
      if (!sourcePath) {
        console.warn(`Documento no encontrado: ${item.source}`);
        return;
      }
      const fileName = docSlug(path.basename(sourcePath));
      const destPath = path.join(DOCS_DEST_DIR, fileName);
      fs.copyFileSync(sourcePath, destPath);
      const size = fs.statSync(destPath).size;
      copied += 1;
      items.push({
        ...item,
        fileName,
        href: `./assets/documentos/${fileName}`,
        sizeLabel: formatFileSize(size),
      });
    });
    if (items.length) catalog.push({ ...group, items });
  });

  return { catalog, copied };
}

const DOC_GROUP_ACCENTS = {
  normativa: "accent-blue",
  sga: "accent-green",
  emergencias: "accent-yellow",
  "clases-onu": "accent-red",
};

function buildDownloadCapsulePdf(href, label = "Descargar") {
  return `<a class="normativa-capsule normativa-capsule--pdf" href="${href}" download><span class="normativa-capsule-tag" aria-hidden="true">PDF</span><span class="normativa-capsule-label">${label}</span></a>`;
}

function buildDownloadCapsuleWeb(href, label) {
  return `<a class="normativa-capsule normativa-capsule--web" href="${href}" target="_blank" rel="noopener noreferrer"><span class="normativa-capsule-tag" aria-hidden="true">Web</span><span class="normativa-capsule-label">${label}</span></a>`;
}

function buildDownloadTableRow(item, index) {
  return `              <tr>
                <th scope="row"><span class="docs-table-num" aria-hidden="true">${String(index).padStart(2, "0")}</span> ${escapeHtml(item.title)}</th>
                <td>${escapeHtml(item.description)}</td>
                <td class="normativa-table-meta">PDF · ${escapeHtml(item.sizeLabel)}</td>
                <td class="normativa-table-pdf">${buildDownloadCapsulePdf(escapeHtml(item.href))}</td>
              </tr>`;
}

function buildAppDownloadTableRow() {
  return `              <tr class="docs-row-app">
                <th scope="row">${escapeHtml(ERG_ANDROID_APP.title)}</th>
                <td>${escapeHtml(ERG_ANDROID_APP.description)}</td>
                <td class="normativa-table-meta">${escapeHtml(ERG_ANDROID_APP.meta)}</td>
                <td class="normativa-table-pdf">${buildDownloadCapsuleWeb(ERG_ANDROID_APP.url, "Google Play")}</td>
              </tr>`;
}

function buildMaterialDescargable(docCatalog) {
  let cardIndex = 1;
  const sections = docCatalog
    .map((group) => {
      const accent = DOC_GROUP_ACCENTS[group.id] || "accent-blue";
      const appRow = group.id === "emergencias" ? `${buildAppDownloadTableRow()}\n` : "";
      const rows = group.items
        .map((item) => {
          const row = buildDownloadTableRow(item, cardIndex);
          cardIndex += 1;
          return row;
        })
        .join("\n");
      return `      <article class="card ${accent} full normativa-card docs-section-card" id="docs-${group.id}" aria-labelledby="docs-${group.id}-title">
        <h2 id="docs-${group.id}-title">${escapeHtml(group.title)}</h2>
        <p class="normativa-lead">${escapeHtml(group.lead)}</p>
        <div class="normativa-table-wrap">
          <table class="normativa-table normativa-table--docs">
            <thead>
              <tr>
                <th scope="col">Documento</th>
                <th scope="col">Contenido</th>
                <th scope="col">Formato</th>
                <th scope="col">Acción</th>
              </tr>
            </thead>
            <tbody>
${appRow}${rows}
            </tbody>
          </table>
        </div>
      </article>`;
    })
    .join("\n\n");

  const totalDocs = docCatalog.reduce((sum, group) => sum + group.items.length, 0);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <title>Material descargable - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="documentos">
  <main class="app-shell">
    ${buildTopbar("documentos", null, "Material descargable")}

    <section class="hero">
      <article class="hero-card lesson-content normativa-hero">
        <span class="eyebrow">Biblioteca · CEA SERVIAL</span>
        <h1>Material descargable</h1>
        <p class="lead">${totalDocs} documentos PDF de apoyo: normativa, SGA, emergencias y cartillas por clase ONU. Mismo formato de consulta que la página de normatividad.</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a>
          <a class="nav-btn primary-btn" href="./normatividad.html">Marco normativo</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Recursos del curso</span>
        <p><strong>${totalDocs}</strong> documentos PDF</p>
        <p>Normativa · SGA · Emergencias · Clases ONU</p>
        <p class="muted">Descarga con cápsulas PDF; GRE Android en cápsula Web.</p>
      </aside>
    </section>

    <section class="grid normativa-grid docs-biblioteca" aria-label="Documentos descargables del curso">
${sections}
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="./index.html">Inicio</a>
        <a class="nav-btn primary-btn" href="./normatividad.html">Normatividad</a>
        <a class="nav-btn primary-btn" href="./galeria-videos.html">Videos</a>
      </div>
      <p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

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

function youtubeStartFromUrl(url) {
  const value = url?.match(/[?&]t=(\d+)(?:s)?/i)?.[1];
  return value ? Number(value) : 0;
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
  const start = youtubeStartFromUrl(url);
  const query = start > 0 ? `?start=${start}` : "";
  return `<figure class="video-embed">
  <div class="video-embed-frame">
    <iframe src="https://www.youtube.com/embed/${id}${query}" title="${safeTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
  <figcaption class="muted">${safeTitle}</figcaption>
</figure>`;
}

function slugifyFileName(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 58) || "recurso-visual";
}

function humanizeImagePath(imagePath) {
  const fileName = path.basename(String(imagePath).replace(/^`|`$/g, ""), path.extname(String(imagePath)));
  return fileName.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function cleanAiImageTitle(title) {
  return String(title)
    .replace(/^GLOSARIO\s+/i, "Concepto técnico: ")
    .replace(/^[»›•·—–:\-\s]+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function imageFigurePlaceholder({ imagePath, title, prompt, extraClass = "card-image-class", intensityLine = "" }) {
  const name = path.basename(imagePath);
  const formatLine = intensityLine
    ? `${intensityLine} · Formato: WebP horizontal 16:9 · sin texto incrustado`
    : "Formato requerido: WebP horizontal 16:9 · sin texto incrustado";
  return `<figure class="card-image card-image-stacked ${extraClass}" data-ai-image-slot>
  <div class="card-image-placeholder" role="img" aria-label="Imagen pendiente: ${escapeHtml(title)}" data-ai-image-name="${escapeHtml(name)}" data-ai-image-path="${escapeHtml(imagePath)}" data-ai-image-prompt="${escapeHtml(prompt)}">
    <span class="ai-placeholder-badge">IMAGEN PENDIENTE · GENERAR CON IA</span>
    <strong class="ai-placeholder-title">${escapeHtml(title)}</strong>
    <span class="ai-placeholder-prompt">${escapeHtml(prompt)}</span>
    <span class="ai-placeholder-format">${escapeHtml(formatLine)}</span>
  </div>
  <figcaption class="card-image-label">Ruta completa dentro del curso: <code>${escapeHtml(imagePath)}</code></figcaption>
</figure>`;
}

function imageFigureFromPath(imagePath, extraClass = "card-image-class") {
  const title = humanizeImagePath(imagePath);
  const normalizedPath = `assets/img/recursos/ia-${slugifyFileName(title)}.webp`;
  return imageFigurePlaceholder({
    imagePath: normalizedPath,
    title,
    prompt: `Ilustración técnica y realista de ${title.toLowerCase()} aplicada al transporte seguro de mercancías peligrosas en Colombia.`,
    extraClass,
  });
}

function existingImageForSlot(modId, lessonId, slot) {
  const dir = path.join(ROOT, "assets", "img", `clase${lessonId}`);
  if (!fs.existsSync(dir)) return null;
  const prefix = `ia-m${String(modId).padStart(2, "0")}-l${String(lessonId).padStart(2, "0")}-${String(slot).padStart(2, "0")}-`;
  const match = fs
    .readdirSync(dir)
    .filter((file) => /^ia-m\d{2}-l\d{2}-\d{2}-.+\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort()
    .find((file) => file.startsWith(prefix));
  return match ? `assets/img/clase${lessonId}/${match}` : null;
}

function existingModuleImage(mod) {
  const dir = path.join(ROOT, "assets", "img", "modulos");
  if (!fs.existsSync(dir)) return null;
  const prefix = `ia-portada-m${String(mod.id).padStart(2, "0")}-`;
  const match = fs
    .readdirSync(dir)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort()
    .find((file) => file.startsWith(prefix));
  return match ? `assets/img/modulos/${match}` : null;
}

function classImagePlaceholder(mod, lesson, card, slot) {
  const subject = cleanAiImageTitle(card.title);
  const existingPath = existingImageForSlot(mod.id, lesson.id, slot);
  const fallbackName = `ia-m${String(mod.id).padStart(2, "0")}-l${String(lesson.id).padStart(2, "0")}-${String(slot).padStart(2, "0")}-${slugifyFileName(subject)}.webp`;
  const imagePath = existingPath || `assets/img/clase${lesson.id}/${fallbackName}`;
  const title = `${lesson.navLabel} · ${subject}`;
  const prompt = `Escena profesional sobre “${subject}” en ${lesson.navLabel}; transporte terrestre colombiano de mercancías peligrosas, vehículo correctamente rotulado, procedimiento seguro y EPP adecuado.`;
  return imageFigurePlaceholder({ imagePath, title, prompt });
}

function moduleImagePlaceholder(mod) {
  const title = `Portada ${mod.navLabel} · ${mod.menuLabel}`;
  const fallbackName = `ia-portada-m${String(mod.id).padStart(2, "0")}-${slugifyFileName(mod.menuLabel)}.webp`;
  const imagePath = existingModuleImage(mod) || `assets/img/modulos/${fallbackName}`;
  const prompt = `Portada editorial profesional para ${mod.navLabel}: ${mod.short}; transporte de mercancías peligrosas en Colombia, señalización ONU y operación segura.`;
  return imageFigurePlaceholder({
    imagePath,
    title,
    prompt,
    extraClass: "card-image-module",
    intensityLine: `Intensidad: ${mod.hoursLabel} · Curso ${COURSE_TOTAL_HOURS} h`,
  });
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
  const re = new RegExp(`assets/img/clase${modId}/imagen-(\\d+)\\.webp`, "g");
  const used = new Set();
  for (const card of cards) {
    let match;
    while ((match = re.exec(card.body)) !== null) {
      used.add(Number(match[1]));
    }
  }
  return used;
}

function prepareCardsWithImages(mod, lesson, rawCards) {
  const cards = rawCards.map((c) => ({ ...c }));
  const hasThematic = cards.some((c) => c.body.includes("card-image-placeholder"));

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
      body: `${classImagePlaceholder(mod, lesson, cards[cardIndex], num)}\n${cards[cardIndex].body}`,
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

function buildModuleNav(activeModuleId, activeLessonId) {
  const moduleDropdowns = MODULE_DEFS.map((mod) => {
    const isActiveModule = String(mod.id) === String(activeModuleId);
    const lessonLinks = mod.lessons
      .map((lesson) => {
        const cls =
          String(lesson.id) === String(activeLessonId)
            ? ' class="active"'
            : "";
        return `<a href="./${lesson.file}" data-module-key="${mod.id}"${cls}>${escapeHtml(lesson.navLabel)}</a>`;
      })
      .join("\n            ");
    const evalActive = activeLessonId === `eval-${mod.id}` ? ' class="active module-eval-link"' : ' class="module-eval-link"';
    return `        <details class="nav-module-dropdown" data-module="${mod.id}"${isActiveModule ? " open" : ""}>
          <summary class="nav-dropdown-toggle${isActiveModule ? " active" : ""}"${isActiveModule ? ' aria-current="true"' : ""}>
            ${escapeHtml(mod.navLabel)} <span class="nav-caret" aria-hidden="true">▾</span>
          </summary>
          <div class="nav-dropdown-panel nav-module-panel">
            <p class="nav-dropdown-heading">${escapeHtml(mod.menuLabel)} · ${mod.lessons.length} lecciones</p>
            <div class="nav-lesson-list">
            ${lessonLinks}
            <a href="./evaluacion-modulo-${mod.id}.html" data-module-key="${mod.id}"${evalActive}>Evaluación gamificada</a>
            </div>
          </div>
        </details>`;
  }).join("\n");

  return `        <a href="./index.html"${activeModuleId === "home" ? ' class="nav-pill nav-pill-home active"' : ' class="nav-pill nav-pill-home"'}>Inicio</a>
${moduleDropdowns}
        <a href="./galeria-videos.html"${activeModuleId === "galeria" ? ' class="nav-pill nav-pill-media active"' : ' class="nav-pill nav-pill-media"'}>Videos</a>
        <a href="./normatividad.html"${activeModuleId === "normatividad" ? ' class="nav-pill nav-pill-normativa active"' : ' class="nav-pill nav-pill-normativa"'}>Normatividad</a>
        <a href="./sga-normativa.html"${activeModuleId === "sga" ? ' class="nav-pill nav-pill-sga active"' : ' class="nav-pill nav-pill-sga"'}>SGA</a>
        <a href="./material-descargable.html"${activeModuleId === "documentos" ? ' class="nav-pill nav-pill-docs active"' : ' class="nav-pill nav-pill-docs"'}>Documentos</a>
        <a href="./evaluacion-final.html"${activeModuleId === "final" ? ' class="nav-pill nav-pill-final active"' : ' class="nav-pill nav-pill-final"'}>Evaluacion</a>`;
}

function buildTopbar(activeModuleId, activeLessonId = null, navLabel = "Navegacion del curso") {
  return `<header class="topbar">
      <div class="topbar-side-art topbar-side-art--left" aria-hidden="true">
        <img src="./assets/IZQUIERDA.WEBP" alt="" decoding="async" loading="lazy">
      </div>
      <div class="topbar-row">
        <a class="brand" href="./index.html">
          <img src="./assets/brand-icon.png" alt="Logo ${BRAND_NAME}">
          <div class="brand-copy">
            <strong>${BRAND_NAME}</strong>
            <small>${escapeHtml(COURSE_INFO.name)}</small>
          </div>
        </a>
        <div class="topbar-headline">
          <p class="topbar-headline-text">Aula Virtual</p>
        </div>
        <button type="button" class="mobile-nav-toggle" aria-expanded="false" aria-controls="course-mobile-nav">
          <span class="mobile-nav-toggle-label">Menu</span>
          <span class="mobile-nav-toggle-bars" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>
      </div>
      <div class="mobile-nav-overlay" hidden></div>
      <nav class="module-nav course-nav" id="course-mobile-nav" aria-label="${escapeHtml(navLabel)}" data-nav-built="true">
        <div class="course-nav-shell">
          <div class="course-nav-links">
${buildModuleNav(activeModuleId, activeLessonId)}
          </div>
          <button type="button" class="nav-mobile-toggle" aria-expanded="false" aria-label="Abrir menu de navegacion">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div class="topbar-side-art topbar-side-art--right" aria-hidden="true">
        <img src="./assets/DERECHA.WEBP" alt="" decoding="async" loading="lazy">
      </div>
    </header>`;
}

function cardsFromLesson(lesson, modId) {
  const mod = moduleById(modId);
  const raw = lesson.cards.map((c) => ({
    title: c.title.replace(/^\d+(\.\d+)*\s+/, "").trim() || c.title,
    body: mdToHtml(c.body),
  }));
  return prepareCardsWithImages(mod, lesson, raw);
}

function lessonNeighbors(lessonId) {
  const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  const prev = idx > 0 ? ALL_LESSONS[idx - 1] : null;
  const next = idx >= 0 && idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
  return { prev, next };
}

function buildLessonPage(lesson, mod, cards) {
  const { prev, next } = lessonNeighbors(lesson.id);
  const prevLink = prev ? [prev.navLabel, `./${prev.file}`] : ["Inicio", "./index.html"];
  const nextLink = lesson.hasActivities
    ? [`Evaluación gamificada ${mod.navLabel}`, `./evaluacion-modulo-${mod.id}.html`]
    : next
      ? [next.navLabel, `./${next.file}`]
      : ["Evaluacion final", "./evaluacion-final.html"];
  const cardsHtml = cards.map((c, i) => cardHtml(c, ACCENTS[i % ACCENTS.length], i)).join("\n\n");
  const activities = lesson.hasActivities
    ? `    <section class="module-eval-launch" aria-label="Evaluación del módulo">
      <span class="eyebrow">Cierre obligatorio · ${escapeHtml(EVAL_MODE_LABELS[MODULE_EVAL_MODES[mod.id]])}</span>
      <h2>Evaluación gamificada del ${escapeHtml(mod.navLabel)}</h2>
      <p>Completaste las lecciones del módulo. Presenta la evaluación, alcanza al menos ${CLASS_PASS_PERCENT}% y desbloquea el siguiente módulo.</p>
      <a class="nav-btn primary-btn slot-lever-btn" href="./evaluacion-modulo-${mod.id}.html">Ingresar a la evaluación</a>
    </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <title>${escapeHtml(lesson.navLabel)} - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="${lesson.moduleId}" data-lesson-id="${lesson.id}">
  <main class="app-shell">
    ${buildTopbar(String(lesson.moduleId), lesson.id)}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">${escapeHtml(mod.navLabel)} · Leccion ${lesson.id}/${ALL_LESSONS.length} · ${escapeHtml(lesson.duration)}</span>
        <h1>${escapeHtml(lesson.title)}</h1>
        <p class="lead">${escapeHtml(mod.title)} — ${escapeHtml(mod.short)}</p>
        <p class="muted">${cards.length} tarjetas de contenido · ${escapeHtml(lesson.navLabel)}</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="${prevLink[1]}">Anterior: ${escapeHtml(prevLink[0])}</a>
          <a class="nav-btn primary-btn" href="${nextLink[1]}">Siguiente: ${escapeHtml(nextLink[0])}</a>
        </div>
      </article>
      <aside class="score-card lesson-route-card">
        <span class="eyebrow">Ruta de aprendizaje</span>
        <p class="lead"><strong>${escapeHtml(mod.navLabel)}</strong></p>
        <p>${mod.lessons.length} lecciones y una evaluación gamificada.</p>
        <p class="muted">${lesson.hasActivities ? "Esta es la última lección. La evaluación está disponible al finalizar." : "Continúa con la siguiente lección para avanzar."}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round(((mod.lessons.findIndex((l) => l.id === lesson.id) + 1) / mod.lessons.length) * 100)}%"></div></div>
      </aside>
    </section>

    <section class="grid">
${cardsHtml}
    </section>

${activities}

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="${prevLink[1]}">Anterior: ${escapeHtml(prevLink[0])}</a>
        <a class="nav-btn primary-btn" href="${nextLink[1]}">Siguiente: ${escapeHtml(nextLink[0])}</a>
      </div>
      <p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildIndex() {
  const cards = MODULE_DEFS.map((m) => {
    const firstLesson = m.lessons[0];
    const lessonList = m.lessons
      .map(
        (l) =>
          `<li><a class="module-lesson-link" href="./${l.file}" data-module-key="${m.id}">${escapeHtml(l.navLabel)}</a></li>`,
      )
      .join("\n            ");
    return `      <article class="card module-theme-${m.id} module-card">
        ${moduleImagePlaceholder(m)}
        <h3>${escapeHtml(m.navLabel)}</h3>
        <p class="module-card-topic">${escapeHtml(m.short)}</p>
        <p class="module-card-desc">${escapeHtml(m.title.replace(/^MODULO \d+\.\s*/, ""))}</p>
        <p class="muted">${m.lessons.length} lecciones · ${escapeHtml(m.hoursLabel)} · ${m.lessons.reduce((s, l) => s + l.cards.length, 0)} tarjetas</p>
        <ul class="module-lesson-index" aria-label="Lecciones del ${escapeHtml(m.navLabel)}">
            ${lessonList}
            <li><a class="module-lesson-link module-eval-link" href="./evaluacion-modulo-${m.id}.html" data-module-key="${m.id}">Evaluación · ${escapeHtml(EVAL_MODE_LABELS[MODULE_EVAL_MODES[m.id]])}</a></li>
        </ul>
        <a class="doc-link" href="./${firstLesson.file}" data-module-key="${m.id}">Comenzar ${escapeHtml(m.navLabel)}</a>
      </article>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <title>${escapeHtml(COURSE_INFO.name)} - ${BRAND_NAME}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="home">
  <main class="app-shell">
    ${buildTopbar("home", null, "Navegacion principal")}

    <section class="hero">
      <article class="hero-card">
        <span class="eyebrow">Capacitacion en transporte de MP</span>
        <h1>${escapeHtml(COURSE_INFO.name)}</h1>
        <p class="lead">${escapeHtml(COURSE_INFO.hours)} | ${MODULE_DEFS.length} modulos | ${ALL_LESSONS.length} lecciones | ${COURSE_INFO.cards}+ tarjetas</p>
        <p class="lead">Modalidad: ${escapeHtml(COURSE_INFO.modality)} | Certificacion: ${escapeHtml(COURSE_INFO.certification)}</p>
        <p class="lead">Dirigido a: ${escapeHtml(COURSE_INFO.audience)}</p>
        <p class="lead">Requisito de ingreso: ${escapeHtml(COURSE_INFO.requirement)}</p>
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./clase1.html">Comenzar leccion 1</a>
          <a class="nav-btn warning-btn" href="./galeria-videos.html">Galeria de videos</a>
          <a class="nav-btn warning-btn" href="./material-descargable.html">Material descargable</a>
          <a class="nav-btn warning-btn" href="./material-imagenes.html">Guía de imágenes IA</a>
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

    <section class="home-docs-banner" aria-label="Acceso a material descargable">
      <article class="card accent-green home-docs-banner-card">
        <div class="home-docs-banner-inner">
          <div class="home-docs-banner-visual" aria-hidden="true">
            <span class="home-docs-file-icon">PDF</span>
          </div>
          <div class="home-docs-banner-copy">
            <span class="eyebrow">Biblioteca normativa</span>
            <h2 class="home-docs-banner-title">Material descargable</h2>
            <p class="muted">Normativa, cartillas SGA, guías por clase ONU, GRE 2024 y aplicación GRE para Android.</p>
            <div class="pill-row">
              <a class="nav-btn primary-btn" href="./material-descargable.html">Ver documentos</a>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="home-info" aria-label="Metodologia y evaluacion">
      <div class="home-info-head">
        <span class="eyebrow">Informacion del curso</span>
        <h2 class="home-info-heading">Metodologia, recursos y criterios de evaluacion</h2>
      </div>
      <div class="grid home-info-grid">
      <article class="card accent-red home-info-card">
        <h3 class="home-info-title">Metodologia</h3>
        <div class="lesson-content"><p>Exposicion, casos practicos, simulacion de escenarios de transporte, evaluacion gamificada por modulo y evaluacion final integradora.</p></div>
      </article>
      <article class="card accent-blue home-info-card">
        <h3 class="home-info-title">Recursos</h3>
        <div class="lesson-content"><p>Manual del participante, cartillas SGA, guias de emergencia, material normativo NTC y plataforma virtual interactiva de ${BRAND_SHORT}.</p></div>
      </article>
      <article class="card accent-yellow home-info-card">
        <h3 class="home-info-title">Evaluacion</h3>
        <div class="lesson-content"><p>Aprobación por módulo: ${CLASS_PASS_PERCENT}%. Las evaluaciones alternan ruleta 3D, dado, cartas y jackpot. La evaluación final integra las cuatro mecánicas en un casino SERVIAL.</p></div>
      </article>
      </div>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="./material-descargable.html">Documentos</a>
        <a class="nav-btn primary-btn" href="./normatividad.html">Normatividad</a>
        <a class="nav-btn primary-btn" href="./galeria-videos.html">Videos</a>
        <a class="nav-btn primary-btn" href="./evaluacion-final.html">Evaluación final</a>
      </div>
      <p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function collectAiImageSlots() {
  const files = ["index.html", ...ALL_LESSONS.map((lesson) => lesson.file)];
  const slots = [];
  const seen = new Set();
  const pattern = /<div class="card-image-placeholder"[^>]*data-ai-image-name="([^"]+)"[^>]*data-ai-image-path="([^"]+)"[^>]*data-ai-image-prompt="([^"]+)"[^>]*>[\s\S]*?<strong class="ai-placeholder-title">([^<]+)<\/strong>/g;
  files.forEach((file) => {
    const filePath = path.join(ROOT, file);
    if (!fs.existsSync(filePath)) return;
    const html = fs.readFileSync(filePath, "utf8");
    let match;
    while ((match = pattern.exec(html)) !== null) {
      if (seen.has(match[1])) continue;
      seen.add(match[1]);
      slots.push({ name: match[1], imagePath: match[2], prompt: match[3], title: match[4], source: file });
    }
  });
  return slots;
}

function buildAiImageCatalog() {
  const slots = collectAiImageSlots();
  const cards = slots.map((slot, index) => `      <article class="card ai-catalog-card">
        <header class="card-header"><span class="card-index">${String(index + 1).padStart(3, "0")}</span><h2>${slot.title}</h2></header>
        <div class="ai-catalog-meta">
          <span class="ai-placeholder-badge">PENDIENTE DE GENERACIÓN</span>
          <p><strong>Nombre:</strong> <code>${slot.name}</code></p>
          <p><strong>Ruta completa:</strong> <code>${slot.imagePath}</code></p>
          <p><strong>Prompt base:</strong> ${slot.prompt}</p>
          <p class="muted"><strong>Ubicación:</strong> ${escapeHtml(slot.source)} · Formato requerido: WebP 16:9</p>
        </div>
      </article>`).join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <title>Guía de imágenes IA - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="ai-catalog">
  <main class="app-shell">
    ${buildTopbar("home", null, "Guía de imágenes para IA")}
    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Producción visual pendiente</span>
        <h1>Guía de imágenes para generar con IA</h1>
        <p class="lead">${slots.length} espacios visuales sin imágenes cargadas. Cada registro incluye nombre único, tema, prompt base y ubicación dentro del curso.</p>
        <div class="pill-row"><a class="nav-btn primary-btn" href="./index.html">Volver al inicio</a></div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Especificación general</span>
        <p><strong>Relación:</strong> 16:9 horizontal</p>
        <p><strong>Formato:</strong> WebP</p>
        <p><strong>Estilo:</strong> realista, técnico y profesional</p>
        <p><strong>Evitar:</strong> texto, marcas de agua y logotipos inventados</p>
      </aside>
    </section>
    <section class="grid ai-catalog-grid">
${cards}
    </section>
    <footer class="footer-nav"><p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p></footer>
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
            <p class="muted">${count} recursos audiovisuales oficiales del Ministerio de Transporte sobre SGA, operación segura, conducción y emergencias químicas.</p>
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
    return `      <article class="card ${accent} card-video-gallery">
        <header class="card-header"><span class="card-index" aria-hidden="true">${index}</span><h2>${escapeHtml(video.title)}</h2></header>
        <div class="lesson-content">
${youtubeEmbed(video.url, video.title)}
          <p class="muted"><strong>Fuente:</strong> ${escapeHtml(video.author)} · <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer">Abrir en YouTube</a></p>
        </div>
      </article>`;
  }).join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <title>Galeria de videos - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="galeria">
  <main class="app-shell">
    ${buildTopbar("galeria")}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Recursos audiovisuales</span>
        <h1>Galeria de videos</h1>
        <p class="lead">Selección oficial del Ministerio de Transporte sobre SGA, cargue y descargue, conducción especializada y atención de emergencias con mercancías peligrosas.</p>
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
      <p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildEvalFinal() {
  return buildGamifiedEvaluationPage();
}

// --- Actividades gamificadas por modulo ---
const QUIZZES = {
  1: [
    { text: "El Decreto 1079 de 2015 regula el transporte terrestre de:", options: ["Solo pasajeros", "Mercancias peligrosas por carretera", "Solo carga general sin riesgo"], correct: 1, explanation: "Marco normativo colombiano." },
    { text: "El manifiesto de carga debe ser portado por:", options: ["Solo el remitente", "El conductor durante todo el recorrido", "Solo la empresa en oficina"], correct: 1, explanation: "Documento a bordo." },
    { text: "La NTC 1692 trata sobre:", options: ["Solo licencias de conduccion", "Transporte de mercancias peligrosas", "Solo SOAT"], correct: 1, explanation: "Norma tecnica clave." },
    { text: "Antes de iniciar el viaje el conductor debe:", options: ["Inspeccionar el vehiculo", "Omitir revision si va tarde", "Transportar personas en compartimento de carga"], correct: 0, explanation: "Inspeccion previa obligatoria." },
    { text: "Prohibicion de transporte mixto incluye:", options: ["Personas, animales o alimentos con MP", "Solo animales", "Solo documentos"], correct: 0, explanation: "Decreto 1079." },
  ],
  2: [
    { text: "El SGA armoniza:", options: ["Solo precios de combustible", "Clasificacion y etiquetado de quimicos", "Solo velocidades en carretera"], correct: 1, explanation: "Sistema Globalmente Armonizado." },
    { text: "El numero ONU tiene:", options: ["2 digitos", "4 digitos", "8 digitos"], correct: 1, explanation: "Identificacion unica ONU." },
    { text: "El panel naranja en vehiculos incluye:", options: ["Solo placa del vehiculo", "Numero Kemler y numero ONU", "Solo nombre del conductor"], correct: 1, explanation: "Rotulado vehicular." },
    { text: "La tarjeta de emergencia cumple NTC:", options: ["4532", "1692 sola", "4435 sola"], correct: 0, explanation: "Documento a bordo." },
    { text: "Segregacion codigo X significa:", options: ["Sin restriccion", "Prohibido transportar juntas", "Separacion minima 3 m"], correct: 1, explanation: "Tablas de compatibilidad." },
  ],
  3: [
    { text: "Clase 1 corresponde a:", options: ["Gases", "Explosivos", "Corrosivos"], correct: 1, explanation: "Clasificacion ONU." },
    { text: "Division 1.1 implica riesgo de:", options: ["Explosion de toda la masa", "Solo olor leve", "Solo corrosion"], correct: 0, explanation: "Mayor riesgo explosivo." },
    { text: "Ejemplo Clase 1:", options: ["Propano", "Dinamita", "Gasolina"], correct: 1, explanation: "UN 0082 dinamita." },
    { text: "Ante incendio con explosivos se debe:", options: ["Evacuar a distancia segura", "Acercarse a apagar con agua siempre", "Ignorar y continuar ruta"], correct: 0, explanation: "Seguridad primero." },
    { text: "Embalaje Clase 1 requiere:", options: ["Homologacion UN segun NTC 4702-1", "Cualquier caja de carton", "Sin etiqueta"], correct: 0, explanation: "Embalaje certificado." },
  ],
  4: [
    { text: "Division 2.1 son gases:", options: ["Inflamables", "No toxicos siempre", "Solidos"], correct: 0, explanation: "Clase 2." },
    { text: "GLP es un gas:", options: ["Licuado", "Solido", "Criogenico siempre"], correct: 0, explanation: "Estado en cilindro/cisterna." },
    { text: "Cloro pertenece a division:", options: ["2.3 toxico", "2.2 inerte", "3 inflamable"], correct: 0, explanation: "Gas toxico UN 1017." },
    { text: "Fuga de gas inflamable requiere:", options: ["Eliminar fuentes de ignicion", "Encender luces del vehiculo", "Fumar para evaluar olor"], correct: 0, explanation: "Riesgo de explosion." },
    { text: "Aire comprimido es division:", options: ["2.2", "2.1", "2.3"], correct: 0, explanation: "No inflamable no toxico." },
  ],
  5: [
    { text: "Clase 3 son:", options: ["Liquidos inflamables", "Solidos inflamables", "Gases"], correct: 0, explanation: "Punto de inflamacion <= 60 C." },
    { text: "Gasolina es ejemplo de:", options: ["Clase 3 UN 1203", "Clase 7", "Clase 9 sola"], correct: 0, explanation: "Liquido inflamable." },
    { text: "Riesgo estatico en liquidos exige:", options: ["Puesta a tierra en trasvase", "Velocidad maxima sin limite", "Transporte sin tapa"], correct: 0, explanation: "Conductividad baja." },
    { text: "En cisternas se requiere espacio para:", options: ["Dilatacion termica", "Pasajeros", "Alimentos"], correct: 0, explanation: "Seguridad termica." },
    { text: "Derrame de hidrocarburo se contiene con:", options: ["Absorbentes y evitar desagues", "Agua a presion siempre", "Mezclar con otros productos"], correct: 0, explanation: "Contencion." },
  ],
  6: [
    { text: "Division 4.3 reacciona con:", options: ["Agua liberando gases inflamables", "Solo aire frio", "Solo luz solar"], correct: 0, explanation: "Metales alcalinos." },
    { text: "Carbón activado es ejemplo de:", options: ["4.2 combustion espontanea", "Clase 1", "Clase 8"], correct: 0, explanation: "Calentamiento espontaneo." },
    { text: "Fosforo rojo es division:", options: ["4.1 solido inflamable", "2.1", "6.2"], correct: 0, explanation: "UN 1338." },
    { text: "Ante derrame 4.3 evite:", options: ["Usar agua sin consultar tarjeta", "EPP y ventilacion", "Alertar bomberos"], correct: 0, explanation: "Reaccion con agua." },
    { text: "Clase 4 incluye:", options: ["Tres divisiones 4.1 4.2 4.3", "Solo liquidos", "Solo gases"], correct: 0, explanation: "Solidos y reactivos." },
  ],
  7: [
    { text: "Nitrato amonico es Clase:", options: ["5.1 comburente", "3 inflamable", "8 corrosivo"], correct: 0, explanation: "Oxidante." },
    { text: "Peroxidos organicos son division:", options: ["5.2", "5.1 sola", "6.2"], correct: 0, explanation: "Estructuras -O-O-." },
    { text: "Plaguicidas suelen ser Clase:", options: ["6.1 toxica", "2.2", "9 sola"], correct: 0, explanation: "Toxicidad aguda." },
    { text: "Muestras diagnosticas patogenas:", options: ["6.2 infecciosa", "Clase 1", "Clase 4"], correct: 0, explanation: "UN 3373." },
    { text: "Comburentes deben segregarse de:", options: ["Inflamables", "Agua potable sola", "Documentos"], correct: 0, explanation: "Incompatibilidad critica." },
  ],
  8: [
    { text: "Materiales radiactivos son Clase:", options: ["7", "8", "9"], correct: 0, explanation: "Radionuclidos." },
    { text: "Acido sulfurico es Clase:", options: ["8 corrosivo", "3", "2.1"], correct: 0, explanation: "UN 1830." },
    { text: "Transporte radiactivo puede requerir:", options: ["Carné de proteccion radiologica", "Solo licencia B1", "Ningun documento extra"], correct: 0, explanation: "Clase 7." },
    { text: "Exposicion a corrosivo en piel:", options: ["Lavado abundante con agua", "Neutralizar sin EPP", "Ignorar si no hay dolor"], correct: 0, explanation: "Primeros auxilios." },
    { text: "Acidos fuertes con cianuros generan:", options: ["Gas cianhídrico toxico", "Solo vapor de agua", "Solo espuma"], correct: 0, explanation: "Incompatibilidad mortal." },
  ],
  9: [
    { text: "Clase 9 incluye:", options: ["Mercancias peligrosas varias", "Solo explosivos", "Solo gases"], correct: 0, explanation: "Asbesto, pilas litio, etc." },
    { text: "Las pilas de litio en transporte son:", options: ["Clase 9", "Clase 1", "Clase 7"], correct: 0, explanation: "Mercancias varias." },
    { text: "El asbesto en transporte se clasifica:", options: ["Clase 9 UN 2212", "Clase 3", "Clase 2.1"], correct: 0, explanation: "MP varias." },
    { text: "Clase 9 puede requerir:", options: ["Etiquetado especifico segun NTC", "Sin documentacion", "Sin rotulado"], correct: 0, explanation: "Normativa ONU." },
    { text: "Mercancias varias incluyen sustancias:", options: ["Peligrosas en transporte pero fuera de otras clases", "Solo alimentos", "Solo documentos"], correct: 0, explanation: "Definicion Clase 9." },
  ],
  10: [
    { text: "Primer paso en emergencia quimica:", options: ["Identificar sustancia y asegurar zona", "Recoger producto sin EPP", "Continuar conduciendo"], correct: 0, explanation: "Atencion inicial." },
    { text: "Un centro autorizado de informacion para emergencias quimicas asesora en:", options: ["Emergencias quimicas", "Solo multas de transito", "Solo SOAT"], correct: 0, explanation: "Apoyo especializado para incidentes quimicos." },
    { text: "El SCI establece:", options: ["Mando y control unificado", "Solo ventas de extintores", "Solo revision mecanica"], correct: 0, explanation: "Sistema Comando de Incidentes." },
    { text: "Ante derrame en carretera debe:", options: ["Acordonar, identificar y notificar", "Ignorar si no hay llamas", "Mezclar productos para diluir"], correct: 0, explanation: "Protocolo de emergencia." },
    { text: "Para certificarse el curso basico requiere:", options: [`${COURSE_TOTAL_HOURS} horas y evaluaciones aprobadas`, "Solo 2 horas", "Solo asistir sin evaluar"], correct: 0, explanation: "Resolucion 15177." },
  ],
};

const ACTIVITIES = {
  1: {
    scenario: {
      text: "Antes de salir con carga peligrosa el conductor nota un extintor vencido y un rotulo UN borroso. Que hace?",
      options: [
        { text: "Sale igual para no retrasar la carga", result: "Incumple requisitos del vehiculo.", points: 0 },
        { text: "Reporta, corrige extintor y rotulado antes de operar", result: "Correcto. Vehiculo en condiciones seguras.", points: 2 },
        { text: "Oculta el rotulo con cinta", result: "Prohibido y peligroso.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena documentos clave a bordo.",
      steps: ["Manifiesto de carga", "Tarjeta de emergencia", "HDS del producto", "Licencia MP y SOAT"],
    },
  },
  2: {
    scenario: {
      text: "Recibe dos bultos: uno Clase 5.1 comburente y otro Clase 3 inflamable. El remitente pide cargarlos juntos sin separacion.",
      options: [
        { text: "Acepta porque van al mismo destino", result: "Incompatibilidad critica.", points: 0 },
        { text: "Rechaza o segrega segun tablas ONU", result: "Correcto. Evita reaccion violenta.", points: 2 },
        { text: "Los cubre con lona y listo", result: "No sustituye segregacion.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona elementos del panel naranja y etiquetado.",
      items: [
        { text: "Numero Kemler arriba", correct: true, explanation: "Identificacion del peligro." },
        { text: "Numero ONU abajo", correct: true, explanation: "Cuatro digitos." },
        { text: "Etiqueta rombo en bultos", correct: true, explanation: "Clase de peligro." },
        { text: "Solo logo de la empresa", correct: false, explanation: "No reemplaza rotulado ONU." },
        { text: "HDS seccion 14 transporte", correct: true, explanation: "Fuente de clasificacion." },
      ],
    },
  },
  3: {
    scenario: {
      text: "Detiene el vehiculo porque escucha un crujido en caja con fuegos artificiales (Clase 1.4). Hay olor a quemado leve.",
      options: [
        { text: "Abrir caja con herramienta metalica", result: "Riesgo de ignicion.", points: 0 },
        { text: "Evacuar, acordonar y llamar bomberos especializados", result: "Correcto. Clase 1.", points: 2 },
        { text: "Rocíar agua dentro de la caja cerrada", result: "Puede empeorar segun producto.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Verdadero o falso — Clase 1.", statements: [
      { text: "Division 1.1 es explosion de toda la masa.", correct: true, explanation: "Mayor riesgo." },
      { text: "Pirotecnia puede ser division 1.4.", correct: true, explanation: "Bajo riesgo relativo." },
      { text: "Explosivos pueden transportarse con alimentos.", correct: false, explanation: "Prohibido transporte mixto." },
      { text: "Embalaje requiere homologacion UN.", correct: true, explanation: "NTC 4702-1." },
    ]},
  },
  4: {
    scenario: {
      text: "Fuga leve de propano (2.1) en valvula de cisterna en area abierta con viento a favor.",
      options: [
        { text: "Encender motor para mover rapido el vehiculo", result: "Fuente de ignicion.", points: 0 },
        { text: "Cerrar valvula si es seguro, evacuar y alertar a favor del viento", result: "Correcto. Gas inflamable.", points: 2 },
        { text: "Reparar con soldadura in situ", result: "Extremadamente peligroso.", points: 0 },
      ],
    },
    game: { type: "matchcolor", prompt: "Asocia division de gas con ejemplo.", pairs: [
      { situation: "Propano UN 1075", color: "2.1" },
      { situation: "Nitrógeno criogenico", color: "2.2" },
      { situation: "Cloro UN 1017", color: "2.3" },
      { situation: "Aire comprimido", color: "2.2" },
    ], colors: ["2.1", "2.2", "2.3"] },
  },
  5: {
    scenario: {
      text: "Durante descargue de gasolina siente olor fuerte y ve charco bajo manguera. Trabajador fuma a 5 metros.",
      options: [
        { text: "Pedir apagar cigarrillo, detener descargue y contener derrame", result: "Correcto. Clase 3.", points: 2 },
        { text: "Acelerar descargue para terminar rapido", result: "Aumenta vapor inflamable.", points: 0 },
        { text: "Lavar con agua al charco hacia desague", result: "Contamina y mantiene riesgo.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Clase 3 — liquidos inflamables.", statements: [
      { text: "Punto de inflamacion <= 60 C clasifica Clase 3.", correct: true, explanation: "Criterio ONU." },
      { text: "Trasvase requiere conexion a tierra.", correct: true, explanation: "Estatica." },
      { text: "Cisterna no necesita espacio de dilatacion.", correct: false, explanation: "Seguridad termica." },
      { text: "Gasolina es UN 1203.", correct: true, explanation: "Ejemplo comun." },
    ]},
  },
  6: {
    scenario: {
      text: "Lluvia ligera cae sobre pallet con sodio metalico (4.3) mal cubierto en patio de descargue.",
      options: [
        { text: "Cubrir con lona seca, aislar y consultar tarjeta antes de usar agua", result: "Correcto. Reactivo al agua.", points: 2 },
        { text: "Rociar abundante agua para apagar humo", result: "Libera hidrogeno inflamable.", points: 0 },
        { text: "Mover con pala de metal sin EPP", result: "Riesgo de reaccion y quemadura.", points: 0 },
      ],
    },
    game: { type: "identify", prompt: "Divisiones Clase 4.", items: [
      { text: "4.1 solidos inflamables", correct: true, explanation: "Fosforo rojo." },
      { text: "4.2 combustion espontanea", correct: true, explanation: "Carbón activado." },
      { text: "4.3 reactivos al agua", correct: true, explanation: "Sodio potasio." },
      { text: "4.4 gases licuados", correct: false, explanation: "Es Clase 2." },
    ]},
  },
  7: {
    scenario: {
      text: "Choque menor perfora bulto de peroxido organico (5.2) con olor a solvente. Temperatura ambiente alta.",
      options: [
        { text: "Acercarse a tapar con trapos", result: "Riesgo de descomposicion violenta.", points: 0 },
        { text: "Evacuar, enfriar desde distancia y alertar bomberos hazmat", result: "Correcto. Peroxido organico.", points: 2 },
        { text: "Mezclar con combustible para diluir", result: "Reaccion peligrosa.", points: 0 },
      ],
    },
    game: { type: "sort", prompt: "Ordena clases 5 y 6 por riesgo principal.", steps: ["5.1 comburente", "5.2 peroxido organico", "6.1 toxica", "6.2 infecciosa"] },
  },
  8: {
    scenario: {
      text: "Derrame de acido sulfurico (8) sobre asfalto. Conductor sin guantes intenta detenerlo con arena.",
      options: [
        { text: "Usar EPP quimico, contener sin mezclar y neutralizar solo si HDS lo indica", result: "Correcto. Corrosivo.", points: 2 },
        { text: "Neutralizar con cianuro de sodio cercano", result: "Genera gas mortal.", points: 0 },
        { text: "Ignorar si no hay llamas", result: "Corroe superficie y ambiente.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Clases 7 y 8.", statements: [
      { text: "Clase 7 requiere control de dosis y blindaje.", correct: true, explanation: "Radioproteccion." },
      { text: "Acido y base fuerte pueden reaccionar violentamente.", correct: true, explanation: "Incompatibilidad." },
      { text: "Corrosivos no dañan metales del vehiculo.", correct: false, explanation: "Ataque quimico." },
      { text: "Cesio-137 es material radiactivo.", correct: true, explanation: "Clase 7." },
    ]},
  },
  9: {
    scenario: {
      text: "Debe transportar contenedor con pilas de litio (Clase 9) junto a solventes Clase 3. El cliente insiste en maximizar espacio sin segregacion.",
      options: [
        { text: "Acepta porque ambos son MP", result: "Riesgo de incendio por incompatibilidad.", points: 0 },
        { text: "Consulta tablas de segregacion y separa segun NTC", result: "Correcto. Clase 9 con inflamables.", points: 2 },
        { text: "Solo cubre con lona", result: "No sustituye segregacion.", points: 0 },
      ],
    },
    game: { type: "truefalse", prompt: "Clase 9 — mercancias varias.", statements: [
      { text: "Incluye sustancias peligrosas no cubiertas por otras clases.", correct: true, explanation: "Definicion ONU." },
      { text: "Pilas de litio pueden ser Clase 9.", correct: true, explanation: "Riesgo termico." },
      { text: "No requiere etiquetado.", correct: false, explanation: "SGA y ONU aplican." },
      { text: "Asbesto es UN 2212.", correct: true, explanation: "Ejemplo comun." },
    ]},
  },
  10: {
    scenario: {
      text: "Accidente en tunel: fuga desconocida, dos personas con dificultad respiratoria. Usted conduce MP.",
      options: [
        { text: "Identificar carga con tarjeta/HDS, acordonar y activar el SCI y los centros autorizados", result: "Correcto. Emergencia integrada.", points: 2 },
        { text: "Arrastrar victimas sin proteccion", result: "Contaminacion cruzada.", points: 0 },
        { text: "Continuar sin reportar para evitar multa", result: "Incumple protocolo y ley.", points: 0 },
      ],
    },
    game: { type: "identify", prompt: "Pasos de emergencia quimica.", items: [
      { text: "Identificar y evaluar", correct: true, explanation: "Paso 1." },
      { text: "Asegurar y alertar", correct: true, explanation: "Paso 2." },
      { text: "Notificar autoridades", correct: true, explanation: "Paso 3." },
      { text: "Ocultar numero ONU", correct: false, explanation: "Informacion vital." },
      { text: "Primeros auxilios segun HDS", correct: true, explanation: "Proteccion victimas." },
    ]},
  },
};

function moduleQuestionBank(moduleId) {
  const mod = moduleById(moduleId);
  const bank = QUIZZES[moduleId].map((question) => ({
    ...question,
    moduleId,
    moduleTitle: mod.short,
    category: question.category || "Conocimiento técnico",
    questionType: "multiple",
    hint: question.hint || buildQuestionHint(mod, question.category || "Conocimiento técnico"),
  }));
  const activity = ACTIVITIES[moduleId];
  const scenarioCorrect = activity.scenario.options.reduce(
    (best, option, index) => (option.points > best.points ? { points: option.points, index } : best),
    { points: -1, index: 0 },
  );
  bank.push({
    text: activity.scenario.text,
    options: activity.scenario.options.map((option) => option.text),
    correct: scenarioCorrect.index,
    explanation: activity.scenario.options[scenarioCorrect.index].result,
    moduleId,
    moduleTitle: mod.short,
    category: "Decisión en contexto",
    questionType: "multiple",
    hint: activity.scenario.hint || buildQuestionHint(mod, "Decisión en contexto"),
  });

  const game = activity.game;
  if (game.type === "truefalse") {
    game.statements.forEach((statement) => {
      bank.push({
        text: statement.text,
        options: ["Verdadero", "Falso"],
        correct: statement.correct ? 0 : 1,
        explanation: statement.explanation,
        moduleId,
        moduleTitle: mod.short,
        category: "Verdadero o falso",
        questionType: "truefalse",
        hint: buildQuestionHint(mod, "Verificación operacional"),
      });
    });
  } else if (EVAL_EXTENDED[moduleId]) {
    EVAL_EXTENDED[moduleId].forEach((question) => {
      bank.push({
        ...question,
        moduleId,
        moduleTitle: mod.short,
        questionType: "multiple",
        hint: question.hint || buildQuestionHint(mod, question.category || "Aplicación"),
      });
    });
  }
  return bank.filter((question) => question.correct >= 0);
}

function safeJsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/-->/g, "--\\u003e");
}

function buildGamifiedEvalControls(isFinal, mod, config) {
  const toolbarTitle = isFinal ? "Evaluación final del curso" : `Evaluación de ${mod.navLabel}`;
  const toolbarHint = isFinal
    ? "Completa 15 retos casino y alcanza al menos 22 puntos para certificarte."
    : `Responde ${config.goal} retos gamificados. Necesitas al menos ${CLASS_PASS_PERCENT}% para aprobar.`;
  const globalHelp = isFinal ? buildFinalEvalGlobalHelp() : buildModuleEvalGlobalHelp(config.goal, config.modeLabel);
  const markerText = isFinal ? "Casino completo · 15 retos" : `${config.modeLabel} · ${mod.navLabel}`;

  return `
    <div class="eval-section-marker eval-section-marker--gamified">
      <span class="eval-section-marker__eyebrow">Zona de evaluación gamificada</span>
      <strong>${escapeHtml(markerText)}</strong>
      <span class="eval-section-marker__hint">Activa la mecánica de juego, responde cada reto y usa los botones <em>Ayuda</em> e <em>Instrucciones</em>.</span>
    </div>
    <section class="evaluation-toolbar" aria-label="Controles de evaluación">
      <div class="evaluation-toolbar__copy">
        <p class="evaluation-toolbar__title">${escapeHtml(toolbarTitle)}</p>
        <p class="evaluation-toolbar__hint">${escapeHtml(toolbarHint)}</p>
        <details class="eval-help eval-help--toolbar" open>
          <summary>Instrucciones de la evaluación</summary>
          <div class="eval-help__body">${globalHelp}</div>
        </details>
      </div>
      <button type="button" class="nav-btn warning-btn eval-restart-btn" data-eval-restart-toolbar>Reiniciar evaluación</button>
    </section>`;
}

function buildGamifiedEvaluationPage(mod = null) {
  const isFinal = !mod;
  const mode = isFinal ? "combined" : MODULE_EVAL_MODES[mod.id];
  const questions = isFinal
    ? MODULE_DEFS.flatMap((module) => moduleQuestionBank(module.id))
    : moduleQuestionBank(mod.id);
  const finalLesson = isFinal ? ALL_LESSONS[ALL_LESSONS.length - 1] : mod.lessons[mod.lessons.length - 1];
  const nextModule = !isFinal && mod.id < MODULE_DEFS.length ? moduleById(mod.id + 1) : null;
  const config = {
    type: isFinal ? "final" : "module",
    moduleId: isFinal ? null : mod.id,
    title: isFinal ? "Evaluación final integral" : `Evaluación ${mod.navLabel}`,
    mode,
    modeLabel: EVAL_MODE_LABELS[mode],
    goal: isFinal ? 15 : Math.min(10, questions.length),
    questions,
    moduleLabels: MODULE_DEFS.map((module) => module.navLabel),
    globalHelp: isFinal ? buildFinalEvalGlobalHelp() : buildModuleEvalGlobalHelp(isFinal ? 15 : Math.min(10, questions.length), EVAL_MODE_LABELS[mode]),
    machineRules: MACHINE_RULES,
    categoryHints: TIPS_BY_CATEGORY,
    passPercent: CLASS_PASS_PERCENT,
    finalPassScore: 22,
    nextHref: isFinal
      ? "./index.html"
      : nextModule
        ? `./${nextModule.lessons[0].file}`
        : "./evaluacion-final.html",
    nextLabel: isFinal
      ? "Volver al inicio"
      : nextModule
        ? `Continuar con ${nextModule.navLabel}`
        : "Presentar evaluación final",
  };
  const activeKey = isFinal ? "final" : String(mod.id);
  const activeLesson = isFinal ? null : `eval-${mod.id}`;
  const pageTitle = isFinal
    ? "Casino final de Mercancías Peligrosas"
    : `${EVAL_MODE_LABELS[mode]} · ${mod.navLabel}`;
  const lead = isFinal
    ? "Integra los diez módulos: gira la ruleta, roba la carta, lanza el dado y activa el jackpot después de cada respuesta."
    : `Responde ${config.goal} retos exclusivos del módulo mediante ${EVAL_MODE_LABELS[mode].toLowerCase()}. Necesitas ${CLASS_PASS_PERCENT}% para aprobar.`;
  const backHref = `./${finalLesson.file}`;
  const backLabel = isFinal ? "Volver a la última lección" : `Volver a ${finalLesson.navLabel}`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${VIEWPORT_META}">
  ${HEAD_META}
  <meta name="argo-class-pass-percent" content="${CLASS_PASS_PERCENT}">
  <title>${escapeHtml(pageTitle)} - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="${isFinal ? "gamified-final" : "gamified-module"}" data-eval-module="${isFinal ? "final" : mod.id}">
  <main class="app-shell">
    ${buildTopbar(activeKey, activeLesson, isFinal ? "Evaluación final" : `Evaluación ${mod.navLabel}`)}

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">${isFinal ? "Cierre y certificación" : `${escapeHtml(mod.navLabel)} · Evaluación obligatoria`}</span>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p class="lead">${escapeHtml(lead)}</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="${backHref}">${escapeHtml(backLabel)}</a>
          <button class="nav-btn warning-btn" type="button" data-eval-restart>Reiniciar evaluación</button>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Marcador SERVIAL</span>
        <div class="game-hud slot-hud">
          <div class="hud-card"><span>${isFinal ? "Puntos" : "Aciertos"}</span><strong data-eval-score>0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-eval-streak>0</strong></div>
          <div class="hud-card"><span>Correctas</span><strong data-eval-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-eval-wrong>0</strong></div>
        </div>
        <p class="muted">Modalidad: <strong data-eval-mode-label>${escapeHtml(EVAL_MODE_LABELS[mode])}</strong></p>
        <div class="progress-track"><div class="progress-fill" data-eval-progress-fill></div></div>
        <p class="muted" data-eval-progress-label>0/${config.goal} retos completados</p>
        <div class="eval-controls">
          <button type="button" class="nav-btn warning-btn eval-restart-btn eval-restart-btn--compact" data-eval-restart-sidebar>Reiniciar evaluación</button>
        </div>
      </aside>
    </section>

    ${isFinal ? buildGamifiedEvalControls(true, null, config) : buildGamifiedEvalControls(false, mod, config)}

    <section class="gamified-eval-shell" id="gamified-evaluation" data-gamified-evaluation>
      <div class="gamified-eval-board">
        <article class="gamified-eval-panel gamified-eval-panel--machine" data-game-stage></article>
        <article class="gamified-eval-panel" data-game-question>
          <p class="eval-waiting">Activa el elemento de juego para comenzar.</p>
        </article>
      </div>
      <article class="gamified-eval-panel">
        <span class="eyebrow">Historial de la sesión</span>
        <div class="eval-history" data-game-history>
          <p class="eval-history-empty muted">Aún no has respondido retos.</p>
        </div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="${backHref}">${escapeHtml(backLabel)}</a>
        <a class="nav-btn primary-btn" href="./index.html">Inicio</a>
      </div>
      <p class="footer-copy">Copyright &copy; 2026 All Rights Reserved ${BRAND_NAME}</p>
    </footer>
  </main>
  <script type="application/json" id="eval-config">${safeJsonForHtml(config)}</script>
  <script src="./argo-bridge.js?v=${CACHE_BUST.js}"></script>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
  <script src="./evaluaciones-gamificadas.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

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
    lines.push(`    game: ${JSON.stringify(d.game, null, 4).replace(/^/gm, "    ").trim()}${d.evalRules ? "," : ""}`);
    if (d.evalRules) {
      lines.push(`    evalRules: ${JSON.stringify(d.evalRules, null, 4).replace(/^/gm, "    ").trim()}`);
    }
    lines.push(`  },`);
  }
  lines.push("};");
  return lines.join("\n");
}

function serializeFinalQuestions(questions) {
  const lines = ["const finalQuestions = ["];
  for (const q of questions) {
    lines.push(
      `  { category: ${jsString(q.category)}, text: ${jsString(q.text)}, options: ${jsString(q.options)}, correct: ${q.correct}, hint: ${jsString(q.hint || "")} },`,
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

  const head = `const COURSE_PROGRESS_VERSION = "mercancias-peligrosas-v2";
const STORAGE_PREFIX = "curso-mercancias-peligrosas";
const CLASS_KEYS = ${jsString(MODULE_DEFS.map((m) => String(m.id)))};
const CLASS_PASS_PERCENT = ${CLASS_PASS_PERCENT};
const FINAL_PASS_SCORE = 22;
const EVAL_BANK_VERSION = "mercancias-gamificadas-v2";
const DEFAULT_EVAL_RULES = {
  quiz: "Selecciona una respuesta por pregunta. Cada acierto suma puntos.",
  scenario: "Analiza el caso y elige la actuación que controla mejor el riesgo.",
  game: "Completa el reto aplicando los procedimientos estudiados en el módulo."
};
const EVAL_GLOBAL_HELP = ${jsString(buildModuleEvalGlobalHelp(10, "el elemento gamificado del módulo"))};
const FINAL_EVAL_GLOBAL_HELP = ${jsString(buildFinalEvalGlobalHelp())};
const FINAL_EVAL_WHEEL_RULES = ${jsString(MACHINE_RULES.combined)};
const FINAL_EVAL_RETO_RULES = "Selecciona una respuesta y revisa la explicación antes de continuar. Usa Ayuda si necesitas orientación.";
const FINAL_QUESTION_HINTS = {};
const FINAL_CATEGORY_HINTS = ${JSON.stringify(TIPS_BY_CATEGORY, null, 2)};
const MODULE_BY_LESSON = ${JSON.stringify(MODULE_BY_LESSON, null, 2)};
const FIRST_LESSON_OF_MODULE = ${JSON.stringify(FIRST_LESSON_OF_MODULE, null, 2)};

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
  engine = engine.replace(/Ciudadano vial certificado/, "Conductor MP certificado");
  engine = engine.replace(/Conductor responsable/, "Operador logístico responsable");
  engine = engine.replace(/Primer respondedor certificado/, "Conductor MP certificado");
  engine = engine.replace(/Auxiliar de emergencias/, "Operador logístico responsable");
  engine = engine.replace(/Primeros Auxilios/, "Transporte de Mercancias Peligrosas");
  fs.writeFileSync(enginePath, engine, "utf8");
}

function main() {
  validateActivities();

  const classData = {};
  const finalQuestions = [];
  const report = { course: COURSE_INFO.name, modules: [], lessons: [] };
  let totalCards = 0;

  for (const mod of MODULE_DEFS) {
    let modCardCount = 0;
    for (const lesson of mod.lessons) {
      const cards = cardsFromLesson(lesson, mod.id);
      modCardCount += cards.length;
      totalCards += cards.length;
      fs.writeFileSync(path.join(ROOT, lesson.file), buildLessonPage(lesson, mod, cards), "utf8");
      report.lessons.push({
        id: lesson.id,
        moduleId: mod.id,
        file: lesson.file,
        cards: cards.length,
        hasActivities: lesson.hasActivities,
      });
    }

    const quiz = QUIZZES[mod.id];
    const category = FINAL_CATEGORIES[mod.id - 1];
    const mode = MODULE_EVAL_MODES[mod.id];
    const modeLabel = EVAL_MODE_LABELS[mode];
    const evalGoal = Math.min(10, moduleQuestionBank(mod.id).length);
    for (const q of quiz) {
      finalQuestions.push({
        category,
        ...q,
        hint: buildQuestionHint(mod, "Conocimiento técnico"),
      });
    }

    classData[mod.id] = {
      title: mod.short,
      quiz,
      scenario: ACTIVITIES[mod.id].scenario,
      game: ACTIVITIES[mod.id].game,
      evalRules: buildModuleEvalRules(mod, evalGoal, modeLabel),
    };
    fs.writeFileSync(
      path.join(ROOT, `evaluacion-modulo-${mod.id}.html`),
      buildGamifiedEvaluationPage(mod),
      "utf8",
    );

    report.modules.push({
      id: mod.id,
      title: mod.title,
      lessons: mod.lessons.length,
      cards: modCardCount,
      evaluationMode: MODULE_EVAL_MODES[mod.id],
      evaluationQuestions: moduleQuestionBank(mod.id).length,
    });
  }

  fs.writeFileSync(path.join(ROOT, "index.html"), buildIndex(), "utf8");
  fs.writeFileSync(path.join(ROOT, "material-imagenes.html"), buildAiImageCatalog(), "utf8");
  fs.writeFileSync(path.join(ROOT, "galeria-videos.html"), buildGaleriaVideos(), "utf8");
  const { catalog: docCatalog, copied: docsCopied } = copyCourseDocuments();
  fs.writeFileSync(path.join(ROOT, "material-descargable.html"), buildMaterialDescargable(docCatalog), "utf8");
  const genNorm = spawnSync(process.execPath, [path.join(ROOT, "scripts", "generate-normatividad-html.mjs")], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (genNorm.status !== 0) {
    throw new Error("generate-normatividad-html.mjs falló");
  }
  spawnSync(process.execPath, [path.join(ROOT, "scripts", "inject-normativa-nav.mjs")], {
    cwd: ROOT,
    stdio: "inherit",
  });
  const genSga = spawnSync(process.execPath, [path.join(ROOT, "scripts", "generate-sga-normativa-html.mjs")], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (genSga.status !== 0) {
    throw new Error("generate-sga-normativa-html.mjs falló");
  }
  spawnSync(process.execPath, [path.join(ROOT, "scripts", "inject-sga-nav.mjs")], {
    cwd: ROOT,
    stdio: "inherit",
  });
  fs.writeFileSync(path.join(ROOT, "evaluacion-final.html"), buildEvalFinal(), "utf8");
  patchCursoApp(classData, finalQuestions);

  fs.mkdirSync(path.join(ROOT, "assets", "img", "modulos"), { recursive: true });
  for (const mod of MODULE_DEFS) {
    fs.mkdirSync(path.join(ROOT, "assets", "img", `clase${mod.id}`), { recursive: true });
  }

  const lessonFiles = new Set(ALL_LESSONS.map((l) => l.file));
  for (let i = 1; i <= 60; i++) {
    const fname = `clase${i}.html`;
    const orphan = path.join(ROOT, fname);
    if (fs.existsSync(orphan) && !lessonFiles.has(fname)) {
      fs.unlinkSync(orphan);
      console.log(`Eliminado: ${fname} (huérfano)`);
    }
  }

  fs.writeFileSync(path.join(ROOT, "scripts", "build-report.json"), JSON.stringify(report, null, 2), "utf8");

  console.log(
    `Curso "${COURSE_INFO.name}" generado: ${MODULE_DEFS.length} modulos, ${ALL_LESSONS.length} lecciones, ${totalCards} tarjetas, ${docsCopied} documentos.`,
  );
  report.modules.forEach((m) => console.log(`  Mod ${m.id}: ${m.lessons} lecciones, ${m.cards} tarjetas`));
}

main();
