import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { stripTitleEmoji } from "./fix-title-icons.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function renumberCardIndices(html) {
  let index = 0;
  return html.replace(
    /(<span class="card-index" aria-hidden="true">)(\d+)(<\/span>)/g,
    (_match, open, _num, close) => {
      index += 1;
      return `${open}${String(index).padStart(2, "0")}${close}`;
    },
  );
}

function cleanCardHeaderTitle(title) {
  let t = stripTitleEmoji(title);
  t = t.replace(/^\d+\.\s+/, "");
  t = t.replace(/^\d+️⃣\s*/, "");
  return t.trim();
}

function normalizeCardHeaders(html) {
  return html.replace(
    /(<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>)([\s\S]*?)(<\/h2><\/header>)/g,
    (match, open, title, close) => {
      const cleaned = cleanCardHeaderTitle(title);
      return cleaned === title.trim() ? match : `${open}${cleaned}${close}`;
    },
  );
}

function normalizeLessonContentBlock(content, cardTitle = "") {
  let out = content;
  const titleNorm = stripTitleEmoji(cardTitle).toLowerCase();

  out = out.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (_m, attrs, inner) => {
    const plain = stripTitleEmoji(inner.replace(/<[^>]+>/g, "")).toLowerCase();
    if (titleNorm && plain === titleNorm) return "";
    return `<h3${attrs}>${inner}</h3>`;
  });

  out = out.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (_m, attrs, inner) => {
    const plain = stripTitleEmoji(inner.replace(/<[^>]+>/g, "")).toLowerCase();
    if (titleNorm && plain === titleNorm) return "";
    return `<h3${attrs}>${inner}</h3>`;
  });

  out = out.replace(/(<h3[^>]*>)\s*<\/h3>/gi, "");
  out = out.replace(/\n{3,}/g, "\n");
  return out.trim();
}

function normalizeLessonContents(html) {
  return html.replace(
    /(<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>)([\s\S]*?)(<\/h2><\/header>\s*<div class="lesson-content">)([\s\S]*?)(<\/div>\s*<\/article>)/g,
    (match, hOpen, title, hClose, body, end) => {
      const cleanedTitle = cleanCardHeaderTitle(title);
      const normalizedBody = normalizeLessonContentBlock(body, cleanedTitle);
      const newHeader =
        cleanedTitle === title.trim()
          ? `${hOpen}${title}${hClose}`
          : `${hOpen}${cleanedTitle}${hClose}`;
      if (normalizedBody === body.trim() && newHeader === `${hOpen}${title}${hClose}`) {
        return match;
      }
      return `${newHeader}${normalizedBody}\n        ${end}`;
    },
  );
}

function extractArticle(html, indexNum) {
  const idx = String(indexNum).padStart(2, "0");
  const marker = `<span class="card-index" aria-hidden="true">${idx}</span>`;
  const pos = html.indexOf(marker);
  if (pos === -1) return null;
  const start = html.lastIndexOf("<article class=\"card", pos);
  const end = html.indexOf("</article>", pos);
  if (start === -1 || end === -1) return null;
  return html.slice(start, end + "</article>".length);
}

function extractLessonBody(articleHtml) {
  const m = articleHtml.match(/<div class="lesson-content">([\s\S]*?)<\/div>\s*<\/article>/i);
  return m ? m[1].trim() : "";
}

function mergeClase7(html) {
  const pas03 = extractLessonBody(extractArticle(html, 3) || "");
  const pas04 = extractLessonBody(extractArticle(html, 4) || "");
  const pas05 = extractLessonBody(extractArticle(html, 5) || "");

  if (!pas03 || !pas04 || !pas05) return html;

  const pasMerged = `      <article class="card accent-yellow full">
        <header class="card-header"><span class="card-index" aria-hidden="true">03</span><h2>Protocolo PAS: Proteger, Avisar y Socorrer</h2></header>
        <div class="lesson-content">
          <h3>Proteger</h3>
          ${pas03.replace(/^<p>/, "<p>").replace(/<\/p>\s*$/, "</p>")}
          <h3>Avisar</h3>
          ${pas04.replace(/<figure[\s\S]*?<\/figure>\s*/i, "").trim()}
          <h3>Socorrer</h3>
          ${pas05.trim()}
        </div>
      </article>`;

  html = html.replace(extractArticle(html, 3), "");
  html = html.replace(extractArticle(html, 4), "");
  html = html.replace(extractArticle(html, 5), pasMerged);

  const abcde = [];
  for (let n = 7; n <= 11; n++) {
    const art = extractArticle(html, n);
    if (!art) continue;
    const body = extractLessonBody(art);
    const h2 = art.match(/<h2>([\s\S]*?)<\/h2>/i)?.[1]?.trim() || "";
    const subTitle = cleanCardHeaderTitle(h2);
    abcde.push(`<h3>${subTitle}</h3>\n${body}`);
  }

  if (abcde.length === 5) {
    const abcdeMerged = `      <article class="card accent-yellow full">
        <header class="card-header"><span class="card-index" aria-hidden="true">05</span><h2>Evaluación primaria ABCDE</h2></header>
        <div class="lesson-content">
          ${abcde.join("\n")}
        </div>
      </article>`;

    for (let n = 11; n >= 7; n--) {
      const art = extractArticle(html, n);
      if (art) html = html.replace(art, "");
    }
    const art06 = extractArticle(html, 6);
    if (art06) {
      html = html.replace(art06, `${art06}\n\n${abcdeMerged}`);
    }
  }

  return html;
}

function fixClase6Structure(html) {
  html = html.replace(/<h1>Canalización<\/h1>/gi, "<h3>Canalización</h3>");
  html = html.replace(
    /(<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>Señalización por tipo de evento especial<\/h2><\/header>\s*<div class="lesson-content">)<h3><strong>Señalización por tipo de evento especial<\/strong><\/h3>\s*/i,
    "$1",
  );
  return html;
}

function fixClase8Structure(html) {
  html = html.replace(/\s*<h3><strong>Manejo del conflicto<\/strong><\/h3>\s*(?=\s*<\/div>\s*<\/article>)/gi, "");
  html = html.replace(/\s*<h3><strong>Ejercicio legítimo de la autoridad<\/strong><\/h3>\s*(?=\s*<\/div>\s*<\/article>)/gi, "");
  html = html.replace(
    /<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>Ética profesional<\/h2><\/header>\s*<div class="lesson-content"><h3><strong>Ética Profesional del Auxiliar de Tránsito<\/strong><\/h3>\s*<\/div>/i,
    `<header class="card-header"><span class="card-index" aria-hidden="true">01</span><h2>Ética profesional del auxiliar de tránsito</h2></header>
        <div class="lesson-content"><p>La ética profesional es el conjunto de valores, principios y normas de conducta que orientan el comportamiento del auxiliar de tránsito en el ejercicio de sus funciones, garantizando una actuación transparente, respetuosa y orientada al servicio.</p>
        </div>`,
  );
  html = html.replace(
    /<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>Principios clave<\/h2><\/header>/i,
    `<header class="card-header"><span class="card-index" aria-hidden="true">15</span><h2>Ejercicio legítimo de la autoridad — Principios clave</h2></header>`,
  );
  return html;
}

function cleanLessonHtml(html) {
  if (!html) return "";
  return html
    .replace(/\sdata-start="[^"]*"/g, "")
    .replace(/\sdata-end="[^"]*"/g, "")
    .replace(/\sdata-is-only-node=""/g, "")
    .trim();
}

function normalizeSubsectionHtml(html) {
  let out = cleanLessonHtml(html);
  out = out.replace(/<img\b[^>]*>/gi, "");
  out = out.replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, "");
  out = out.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_m, inner) => {
    const title = cleanCardHeaderTitle(inner.replace(/<[^>]+>/g, " "));
    if (!title) return "";
    return `<h3>${title}</h3>`;
  });
  out = out.replace(/<h3[^>]*>\s*<\/h3>/gi, "");
  out = out.replace(
    /<h3>(Objetivo:|Medidas clave:|Acciones:|Características:|Canalización:)<\/h3>/gi,
    "<p><strong>$1</strong></p>",
  );
  return out.trim();
}

function restoreClase6Card27(html) {
  const jsonPath =
    process.env.MASTERIYO_JSON ||
    "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json";
  if (!fs.existsSync(jsonPath)) return html;

  const j = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const lesson = j.lessons.find(
    (l) =>
      Number(l.post_parent) === 399 &&
      /tipo de evento especial/i.test(l.post_title || ""),
  );
  if (!lesson?.post_content) return html;

  const body = normalizeSubsectionHtml(lesson.post_content);
  const mergedCard = `      <article class="card accent-yellow full">
        <header class="card-header"><span class="card-index" aria-hidden="true">27</span><h2>Señalización por tipo de evento especial</h2></header>
        <div class="lesson-content">
${body}
        </div>
      </article>`;

  const card27 = extractArticle(html, 27);
  if (card27) html = html.replace(card27, mergedCard);

  const card28 = extractArticle(html, 28);
  if (card28 && /Aplicación general/i.test(card28)) {
    html = html.replace(card28, "");
  }

  return html;
}

function removeDuplicateSubtitles(html) {
  return html.replace(
    /(<header class="card-header"><span class="card-index" aria-hidden="true">\d+<\/span><h2>)([\s\S]*?)(<\/h2><\/header>\s*<div class="lesson-content">)\s*<h3>(?:<strong>)?([\s\S]*?)(?:<\/strong>)?<\/h3>\s*/gi,
    (match, hOpen, title, hClose, h3Text) => {
      const t = cleanCardHeaderTitle(title);
      const h3 = cleanCardHeaderTitle(h3Text.replace(/<[^>]+>/g, " "));
      const tNorm = t.replace(/\s*[-–—]\s*resumen$/i, "").trim();
      const h3Norm = h3.replace(/\s*[-–—]\s*resumen$/i, "").trim();
      if (tNorm && h3Norm && tNorm.toLowerCase() === h3Norm.toLowerCase()) {
        return `${hOpen}${title}${hClose}`;
      }
      return match;
    },
  );
}

function fixClase5Structure(html) {
  html = html.replace(/<h3>Señalización y Seguridad en Zonas de Obra<\/h3>/gi, "");
  html = html.replace(/<h3>Señales verticales en vías con obras<\/h3>/gi, "");
  return html;
}

function mergeEmptyCardsInHtml(html) {
  let changed = true;
  while (changed) {
    changed = false;
    const articles = [...html.matchAll(/<article class="card[\s\S]*?<\/article>/g)].map((m) => m[0]);
    for (let i = 0; i < articles.length - 1; i++) {
      const body = extractLessonBody(articles[i]);
      if (body.trim()) continue;

      const next = articles[i + 1];
      const nextBody = extractLessonBody(next);
      if (!nextBody.trim()) continue;

      const title = articles[i].match(/<h2>([\s\S]*?)<\/h2>/i)?.[1]?.trim() || "";
      const subtitle = cleanCardHeaderTitle(next.match(/<h2>([\s\S]*?)<\/h2>/i)?.[1] || "");
      const accent = (articles[i].match(/<article class="(card[^"]*)"/) || [])[1] || "card accent-blue full";
      const bodyWithoutDupH3 = nextBody.replace(
        new RegExp(`^(\\s*<h3[^>]*>\\s*${subtitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*<\\/h3>\\s*)+`, "i"),
        "",
      ).trim();
      const mergedBody = `${subtitle ? `<h3>${subtitle}</h3>\n` : ""}${bodyWithoutDupH3}`;

      const merged = `      <article class="${accent}">
        <header class="card-header"><span class="card-index" aria-hidden="true">00</span><h2>${title}</h2></header>
        <div class="lesson-content">${mergedBody}
        </div>
      </article>`;

      html = html.replace(articles[i], "");
      html = html.replace(next, merged);
      changed = true;
      break;
    }
  }
  return html;
}

function processFile(filePath, classNum) {
  let html = fs.readFileSync(filePath, "utf8");
  const original = html;

  if (classNum === 7) html = mergeClase7(html);
  if (classNum === 6) {
    html = restoreClase6Card27(html);
    html = fixClase6Structure(html);
  }
  if (classNum === 8) html = fixClase8Structure(html);
  if (classNum === 5) html = fixClase5Structure(html);

  html = removeDuplicateSubtitles(html);
  html = normalizeLessonContents(html);
  html = mergeEmptyCardsInHtml(html);
  html = normalizeCardHeaders(html);
  html = renumberCardIndices(html);

  if (html !== original) {
    fs.writeFileSync(filePath, html, "utf8");
    console.log(`Fixed: ${path.basename(filePath)}`);
    return true;
  }
  console.log(`No changes: ${path.basename(filePath)}`);
  return false;
}

for (let i = 1; i <= 8; i++) {
  const file = path.join(ROOT, `clase${i}.html`);
  if (fs.existsSync(file)) processFile(file, i);
}

console.log("Card structure normalization complete.");
