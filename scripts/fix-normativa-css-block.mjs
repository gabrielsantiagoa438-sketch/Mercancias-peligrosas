import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const cssPath = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), "curso-styles.css");
let css = fs.readFileSync(cssPath, "utf8");

const start = css.indexOf('body[data-page-type="normativa"] .normativa-grid');
const end = css.indexOf(".nav-pill-final", start);
if (start < 0 || end < 0) throw new Error("Rango normativa no encontrado");

const before = css.slice(0, start);
const after = css.slice(end);
let block = css.slice(start, end);

const chunks = block.split(/\n\}\n/);
const fixedChunks = chunks.map((chunk) => {
  const lines = chunk.split("\n").filter((l) => l.trim().length);
  if (!lines.length) return chunk;
  const selectors = [];
  let i = 0;
  while (i < lines.length && /^body\[data-page-type=/.test(lines[i])) {
    selectors.push(lines[i].replace(/\s*\{\s*$/, "").replace(/,\s*$/, ""));
    i += 1;
  }
  const decl = lines.slice(i).join("\n");
  if (!selectors.length) return chunk;
  return `${selectors.join(",\n")} {\n${decl}`;
});

block = `${fixedChunks.join("\n}\n")}\n`;
css = before + block + after;
fs.writeFileSync(cssPath, css, "utf8");
console.log("Bloque normativa/documentos CSS reparado.");
