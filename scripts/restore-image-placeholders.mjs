/**
 * Restaura bloques de imagen desde dist/argo-paquete (rutas que ya tienen JPG generados).
 * Uso: node scripts/restore-image-placeholders.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BACKUP_DIR = path.join(ROOT, "dist", "argo-paquete");

const FIGURE_RE = /<figure class="card-image[\s\S]*?<\/figure>/g;

function extractFigures(html) {
  return [...html.matchAll(FIGURE_RE)].map((match) => match[0]);
}

function restoreFile(relativePath) {
  const targetPath = path.join(ROOT, relativePath);
  const backupPath = path.join(BACKUP_DIR, relativePath);
  if (!fs.existsSync(targetPath) || !fs.existsSync(backupPath)) {
    return { file: relativePath, status: "skip" };
  }

  const current = fs.readFileSync(targetPath, "utf8");
  const backup = fs.readFileSync(backupPath, "utf8");
  const backupFigures = extractFigures(backup);
  if (!backupFigures.length) {
    return { file: relativePath, status: "no-backup-figures" };
  }

  let index = 0;
  const restored = current.replace(FIGURE_RE, () => {
    const figure = backupFigures[Math.min(index, backupFigures.length - 1)];
    index += 1;
    return figure;
  });

  if (restored === current) {
    return { file: relativePath, status: "unchanged" };
  }

  fs.writeFileSync(targetPath, restored, "utf8");
  return { file: relativePath, status: "restored", figures: index };
}

const files = ["index.html", ...Array.from({ length: 47 }, (_, i) => `clase${i + 1}.html`)];
const results = files.map(restoreFile);
const restored = results.filter((item) => item.status === "restored");
console.log(`Restaurados ${restored.length} archivos HTML con placeholders originales de imagen.`);
restored.slice(0, 5).forEach((item) => console.log(`  ${item.file}: ${item.figures} figuras`));
if (restored.length > 5) console.log(`  ... y ${restored.length - 5} más`);
