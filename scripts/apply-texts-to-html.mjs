/**
 * Aplica textos de course-data.json a los HTML existentes SIN tocar bloques de imagen.
 * Uso: node scripts/apply-texts-to-html.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const COURSE_JSON = path.join(__dirname, "course-data.json");

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineMd(text) {
  return escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function mdToHtml(md) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const parts = [];
  let listTag = null;

  const closeList = () => {
    if (listTag) {
      parts.push(`</${listTag}>`);
      listTag = null;
    }
  };

  for (let i = 0; i < lines.length; ) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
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

    closeList();
    if (trimmed.startsWith("**") && trimmed.endsWith("**") && !trimmed.slice(2, -2).includes("**")) {
      parts.push(`<p><strong>${escapeHtml(trimmed.slice(2, -2))}</strong></p>`);
    } else {
      parts.push(`<p>${inlineMd(trimmed)}</p>`);
    }
    i += 1;
  }
  closeList();
  return parts.join("\n");
}

function extractFigures(contentHtml) {
  const figures = [];
  const re = /<figure class="card-image[\s\S]*?<\/figure>\n?/g;
  let match;
  while ((match = re.exec(contentHtml)) !== null) {
    figures.push(match[0]);
  }
  return figures;
}

function applyLessonHtml(htmlPath, lesson) {
  let html = fs.readFileSync(htmlPath, "utf8");
  const original = html;

  html = html.replace(/(<h1>)([\s\S]*?)(<\/h1>)/, `$1${escapeHtml(lesson.title)}$3`);

  const articleRe = /<article class="card[^"]*"[\s\S]*?<\/article>/g;
  const articles = [...html.matchAll(articleRe)].map((m) => m[0]);
  if (articles.length !== lesson.cards.length) {
    return {
      file: path.basename(htmlPath),
      status: "card-count-mismatch",
      html: articles.length,
      json: lesson.cards.length,
    };
  }

  let articleIndex = 0;
  html = html.replace(articleRe, () => {
    const card = lesson.cards[articleIndex];
    const oldArticle = articles[articleIndex];
    articleIndex += 1;

    const contentMatch = oldArticle.match(
      /<div class="lesson-content">([\s\S]*)<\/div>\s*(?=<\/article>)/
    );
    const oldContent = contentMatch ? contentMatch[1] : "";
    const figures = extractFigures(oldContent);
    const newBodyHtml = mdToHtml(card.body);
    const newContent = figures.length ? `${figures.join("")}${newBodyHtml}` : newBodyHtml;

    return oldArticle
      .replace(/<h2>[\s\S]*?<\/h2>/, `<h2>${escapeHtml(card.title)}</h2>`)
      .replace(
        /<div class="lesson-content">[\s\S]*<\/div>\s*(?=<\/article>)/,
        `<div class="lesson-content">${newContent}\n        </div>`
      );
  });

  if (html !== original) {
    fs.writeFileSync(htmlPath, html, "utf8");
  }
  return { file: path.basename(htmlPath), status: "updated", cards: lesson.cards.length };
}

const course = JSON.parse(fs.readFileSync(COURSE_JSON, "utf8"));
const lessons = course.modules.flatMap((m) => m.lessons);
const results = [];

for (const lesson of lessons) {
  const htmlPath = path.join(ROOT, lesson.file);
  if (!fs.existsSync(htmlPath)) {
    results.push({ file: lesson.file, status: "missing" });
    continue;
  }
  results.push(applyLessonHtml(htmlPath, lesson));
}

const updated = results.filter((r) => r.status === "updated").length;
const mismatches = results.filter((r) => r.status === "card-count-mismatch");
console.log(`Textos aplicados en ${updated} clases HTML (imágenes preservadas).`);
if (mismatches.length) {
  console.log("Advertencia — conteo de tarjetas distinto (no se modificaron):");
  mismatches.forEach((m) => console.log(`  ${m.file}: HTML=${m.html} JSON=${m.json}`));
}
