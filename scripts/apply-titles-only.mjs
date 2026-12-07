/**
 * Actualiza solo h1/h2 en clases con distinto número de tarjetas (preserva imágenes y cuerpos).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const course = JSON.parse(fs.readFileSync(path.join(__dirname, "course-data.json"), "utf8"));

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const MISMATCH = [6, 16, 20, 26, 29, 31, 33, 41];

for (const id of MISMATCH) {
  const lesson = course.modules.flatMap((m) => m.lessons).find((l) => l.id === id);
  const filePath = path.join(ROOT, lesson.file);
  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace(/(<h1>)([\s\S]*?)(<\/h1>)/, `$1${escapeHtml(lesson.title)}$3`);
  const h2re = /<h2>[\s\S]*?<\/h2>/g;
  let i = 0;
  html = html.replace(h2re, () => {
    const card = lesson.cards[i];
    i += 1;
    return card ? `<h2>${escapeHtml(card.title)}</h2>` : "";
  });
  fs.writeFileSync(filePath, html, "utf8");
  console.log(`Títulos actualizados: ${lesson.file} (${Math.min(i, lesson.cards.length)} tarjetas)`);
}
