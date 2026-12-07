/**
 * Prepara el ZIP del curso listo para ARGO Aula Virtual (ERP → Curso virtual → Subir paquete).
 *
 * Uso: node scripts/prepare-argo-paquete.mjs
 * Salida: dist/cea-servial-mercancias-peligrosas-argo.zip
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "dist", "argo-paquete");
const ZIP_PATH = path.join(ROOT, "dist", "cea-servial-mercancias-peligrosas-argo.zip");
const BRIDGE_API = "/api/aula-virtual/argo-bridge.js";

const EXCLUDE_DIRS = new Set([
  "node_modules",
  ".vscode",
  ".git",
  "dist",
  "scripts",
  "__MACOSX",
  "mercancias docs",
]);

const EXCLUDE_FILES = new Set([
  "package.json",
  "package-lock.json",
  "argo-bridge.js",
]);

const EXCLUDE_EXT = new Set([".md"]);
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]);

function readCursoMeta() {
  const appPath = path.join(ROOT, "curso-app.js");
  const src = fs.readFileSync(appPath, "utf8");
  const prefix = src.match(/STORAGE_PREFIX\s*=\s*["']([^"']+)["']/)?.[1] || "curso-mercancias-peligrosas";
  const classKeys = src.match(/CLASS_KEYS\s*=\s*\[([^\]]+)\]/)?.[1];
  const classSlots = classKeys ? (classKeys.match(/["'][^"']+["']/g) || []).length : 10;
  const finalMaxPts = src.match(/ARGO_FINAL_MAX_PTS\s*=\s*(\d+)/)?.[1] || "45";
  const usesPercent = /argo-final-nota-mode["']\s*,\s*["']percent["']/i.test(src);
  return {
    storagePrefix: prefix,
    finalNotaMode: usesPercent ? "percent" : null,
    finalMaxPts,
    classSlots: String(classSlots),
  };
}

function upsertMeta(html, name, content) {
  const esc = String(content).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const meta = `<meta name="${name}" content="${esc}">`;
  const re = new RegExp(`<meta[^>]*name=["']${name}["'][^>]*>`, "i");
  if (re.test(html)) return html.replace(re, meta);
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, `$&\n  ${meta}`);
  return `${meta}\n${html}`;
}

function prepareHtml(html, meta) {
  let out = html;
  out = upsertMeta(out, "argo-storage-prefix", meta.storagePrefix);
  out = upsertMeta(out, "argo-class-slots", meta.classSlots);
  if (meta.finalNotaMode === "percent") {
    out = upsertMeta(out, "argo-final-nota-mode", meta.finalNotaMode);
  } else {
    out = upsertMeta(out, "argo-final-max-pts", meta.finalMaxPts);
    out = out.replace(/<meta[^>]*name=["']argo-final-nota-mode["'][^>]*>\s*/i, "");
  }
  out = out.replace(/<script[^>]*argo-bridge\.js[^>]*>\s*<\/script>\s*/gi, "");
  const bridgeTag = `<script src="${BRIDGE_API}"></script>`;
  const cursoAppRe = /<script[^>]+src=["'][^"']*curso-app\.js[^"']*["'][^>]*>\s*<\/script>/i;
  if (cursoAppRe.test(out) && !out.includes(BRIDGE_API)) {
    out = out.replace(cursoAppRe, `${bridgeTag}\n  $&`);
  } else if (!out.includes(BRIDGE_API) && /<\/body>/i.test(out)) {
    out = out.replace(/<\/body>/i, `  ${bridgeTag}\n</body>`);
  }
  return out;
}

function shouldInclude(relPath, isDir) {
  const parts = relPath.split(/[/\\]/);
  if (parts.some((p) => EXCLUDE_DIRS.has(p))) return false;
  if (isDir) return true;
  const base = path.basename(relPath);
  if (EXCLUDE_FILES.has(base)) return false;
  const ext = path.extname(base).toLowerCase();
  if (EXCLUDE_EXT.has(ext)) return false;
  if (IMAGE_EXT.has(ext)) {
    return (
      base === "brand-icon.png" ||
      base === "asistente-servial.png" ||
      /^ia-/i.test(base) ||
      /^IZQUIERDA\.webp$/i.test(base) ||
      /^DERECHA\.webp$/i.test(base)
    );
  }
  return true;
}

function copyTree(src, dest, meta) {
  fs.mkdirSync(dest, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const rel = ent.name;
    const srcPath = path.join(src, rel);
    const destPath = path.join(dest, rel);
    if (!shouldInclude(rel, ent.isDirectory())) continue;
    if (ent.isDirectory()) {
      copyTree(srcPath, destPath, meta);
      continue;
    }
    if (/\.html?$/i.test(ent.name)) {
      const html = fs.readFileSync(srcPath, "utf8");
      fs.writeFileSync(destPath, prepareHtml(html, meta), "utf8");
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function createZip(sourceDir, zipPath) {
  fs.mkdirSync(path.dirname(zipPath), { recursive: true });
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  const ps = spawnSync(
    "powershell",
    [
      "-NoProfile",
      "-Command",
      `Compress-Archive -Path '${sourceDir.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`,
    ],
    { encoding: "utf8" },
  );
  if (ps.status !== 0) {
    throw new Error(ps.stderr || ps.stdout || "Compress-Archive fallo");
  }
  if (!fs.existsSync(zipPath)) {
    throw new Error(`No se creo el ZIP en ${zipPath}: ${ps.stderr || ps.stdout || "sin detalle"}`);
  }
}

function verifyPackage(dir, meta) {
  const required = [
    "index.html",
    "curso-app.js",
    "evaluaciones-gamificadas.js",
    "curso-styles.css",
    "clase1.html",
    "clase9.html",
    "galeria-videos.html",
    "material-descargable.html",
    "normatividad.html",
    "sga-normativa.html",
    "evaluacion-final.html",
    ...Array.from({ length: 10 }, (_, index) => `evaluacion-modulo-${index + 1}.html`),
  ];
  const missing = required.filter((f) => !fs.existsSync(path.join(dir, f)));
  if (missing.length) throw new Error(`Faltan archivos obligatorios: ${missing.join(", ")}`);
  const index = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  if (!index.includes(BRIDGE_API)) throw new Error("index.html sin puente ARGO de produccion");
  if (!index.includes(`name="argo-storage-prefix" content="${meta.storagePrefix}"`)) {
    throw new Error("index.html sin meta argo-storage-prefix");
  }
}

function main() {
  const meta = readCursoMeta();
  console.log("Meta ARGO:", meta);

  if (fs.existsSync(DIST_DIR)) fs.rmSync(DIST_DIR, { recursive: true, force: true });
  copyTree(ROOT, DIST_DIR, meta);
  const staleBridge = path.join(DIST_DIR, "argo-bridge.js");
  if (fs.existsSync(staleBridge)) fs.unlinkSync(staleBridge);
  verifyPackage(DIST_DIR, meta);
  createZip(DIST_DIR, ZIP_PATH);

  const sizeMb = (fs.statSync(ZIP_PATH).size / (1024 * 1024)).toFixed(2);
  console.log("\nPaquete listo para ARGO Aula Virtual:");
  console.log(" ", ZIP_PATH);
  console.log(`  Tamanio: ${sizeMb} MB`);
  console.log("\nSubir en ARGO ERP → Aula virtual → Curso → Paquete HTML (.zip)");
  console.log("  indexHtml: index.html");
  console.log(`  storagePrefix: ${meta.storagePrefix}`);
}

main();
