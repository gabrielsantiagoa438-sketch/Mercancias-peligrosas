/**
 * Inserta enlace Normatividad en el menú de todas las páginas HTML del curso (raíz).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MARKER = "nav-pill-normativa";
const re = /(<a href="\.\/galeria-videos\.html"[^>]*>Videos<\/a>\s*\n\s*)(<a href="\.\/material-descargable\.html")/g;

let updated = 0;
for (const file of fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  if (html.includes(MARKER)) continue;
  if (!re.test(html)) continue;
  html = html.replace(
    re,
    `$1<a href="./normatividad.html" class="nav-pill nav-pill-normativa">Normatividad</a>\n        $2`,
  );
  fs.writeFileSync(full, html, "utf8");
  updated += 1;
  console.log("Nav actualizado:", file);
}
console.log(`Listo: ${updated} archivo(s).`);
