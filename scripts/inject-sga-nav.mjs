/**
 * Inserta enlace SGA en el menú (después de Normatividad).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MARKER = "nav-pill-sga";
const re = /(<a href="\.\/normatividad\.html"[^>]*>Normatividad<\/a>\s*\n\s*)(<a href="\.\/material-descargable\.html")/g;

let updated = 0;
for (const file of fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  if (html.includes(MARKER)) continue;
  if (!re.test(html)) continue;
  re.lastIndex = 0;
  html = html.replace(
    re,
    `$1<a href="./sga-normativa.html" class="nav-pill nav-pill-sga">SGA</a>\n        $2`,
  );
  fs.writeFileSync(full, html, "utf8");
  updated += 1;
  console.log("Nav SGA:", file);
}
console.log(`Listo SGA nav: ${updated} archivo(s).`);
