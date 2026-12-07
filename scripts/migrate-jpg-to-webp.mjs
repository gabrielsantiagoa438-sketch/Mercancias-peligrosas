/**
 * Actualiza referencias .jpg/.jpeg → .webp en HTML, JSON y scripts del curso MP.
 * No modifica archivos en dist/ (regenerar con prepare-argo-paquete).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const HTML_ROOT = [
  "index.html",
  "material-imagenes.html",
  "galeria-videos.html",
  ...Array.from({ length: 47 }, (_, i) => `clase${i + 1}.html`),
];

const OTHER_FILES = [
  "scripts/course-data.json",
  "scripts/image-manifest.json",
  "scripts/build-mercancias-peligrosas.mjs",
  "scripts/generate-contenido-expandido.py",
  "scripts/scaffold-image-frames.mjs",
];

function migrateText(text) {
  let out = text;
  out = out.replace(/\.jpeg(?=["'<>.\s])/gi, ".webp");
  out = out.replace(/\.jpg(?=["'<>.\s])/gi, ".webp");
  out = out.replace(/JPG horizontal/gi, "WebP horizontal");
  out = out.replace(/JPG 16:9/gi, "WebP 16:9");
  out = out.replace(/Formato requerido: JPG\b/gi, "Formato requerido: WebP");
  out = out.replace(/<strong>Formato:<\/strong> JPG/gi, "<strong>Formato:</strong> WebP");
  out = out.replace(/Formato: JPG\b/gi, "Formato: WebP");
  return out;
}

let changed = 0;
for (const rel of [...HTML_ROOT, ...OTHER_FILES]) {
  const filePath = path.join(ROOT, rel);
  if (!fs.existsSync(filePath)) continue;
  const before = fs.readFileSync(filePath, "utf8");
  const after = migrateText(before);
  if (after !== before) {
    fs.writeFileSync(filePath, after, "utf8");
    changed += 1;
    console.log("Actualizado:", rel);
  }
}
console.log(`\nArchivos modificados: ${changed}`);
