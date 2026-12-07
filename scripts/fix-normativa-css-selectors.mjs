import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cssPath = path.join(ROOT, "curso-styles.css");
let css = fs.readFileSync(cssPath, "utf8");

const marker = 'body[data-page-type="normativa"],';
const start = css.indexOf(marker);
const end = css.indexOf(".nav-pill-final", start);
if (start < 0 || end < 0) {
  throw new Error("No se encontró el bloque normativa en curso-styles.css");
}

const before = css.slice(0, start);
let block = css.slice(start, end);
const lines = block.split(/\r?\n/);
const out = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.trim() === 'body[data-page-type="normativa"],') {
    const next = lines[i + 1];
    const m = next?.match(/^body\[data-page-type="documentos"\] (.+)$/);
    if (m) {
      const sel = m[1].replace(/,\s*$/, "");
      out.push(`body[data-page-type="normativa"] ${sel},`);
      const docLine = next.trim().endsWith(",") ? next : `${next},`;
      out.push(docLine);
      i += 1;
      continue;
    }
  }
  out.push(line);
}

block = out.join("\n");
css = before + block + css.slice(end);
fs.writeFileSync(cssPath, css, "utf8");
console.log("Selectores normativa/documentos corregidos.");
