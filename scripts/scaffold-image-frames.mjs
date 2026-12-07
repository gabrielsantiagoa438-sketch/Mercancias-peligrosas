/**
 * Escanea HTML del curso, genera manifiesto de imagenes y opcionalmente
 * inserta marcos (.card-image-placeholder) faltantes en las clases.
 *
 * Uso:
 *   node scripts/scaffold-image-frames.mjs           # manifiesto + carpetas
 *   node scripts/scaffold-image-frames.mjs --inject  # inserta marcos faltantes
 *   node scripts/scaffold-image-frames.mjs --html    # regenera material-imagenes.html
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CLASS_IMAGES_MIN = 3;
const CLASS_IMAGES_MAX = 7;
function readClassCountFromApp() {
  const app = fs.readFileSync(path.join(ROOT, "curso-app.js"), "utf8");
  const match = app.match(/const CLASS_KEYS = (\[[^\]]+\])/);
  if (!match) return 9;
  try {
    return JSON.parse(match[1].replace(/'/g, '"')).length;
  } catch {
    return 9;
  }
}

const CLASS_COUNT = readClassCountFromApp();
const HTML_FILES = [
  "index.html",
  "galeria-videos.html",
  ...Array.from({ length: CLASS_COUNT }, (_, i) => `clase${i + 1}.html`),
];

const INJECT = process.argv.includes("--inject");
const GEN_HTML = process.argv.includes("--html") || process.argv.length === 2;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function classImagePlaceholder(modId, slot, extraClass = "card-image-class") {
  const imagePath = `assets/img/clase${modId}/imagen-${slot}.webp`;
  return `<figure class="card-image card-image-stacked ${extraClass}">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function computeGenericImageCount(totalCards, thematicCount = 0) {
  if (totalCards <= 0) return 0;
  const scaled = Math.round(totalCards / 4);
  const target = Math.min(CLASS_IMAGES_MAX, Math.max(CLASS_IMAGES_MIN, scaled));
  if (!thematicCount) return target;
  const reduction = Math.min(target - CLASS_IMAGES_MIN, Math.floor(thematicCount * 0.6));
  return Math.max(CLASS_IMAGES_MIN, target - reduction);
}

function pickInterleavedImageSlots(totalCards, imageCount) {
  if (totalCards <= 0 || imageCount <= 0) return [];
  const count = Math.min(imageCount, totalCards);
  const minGap = count >= 6 ? 3 : count >= 4 ? 2 : 1;
  const slots = [];
  for (let i = 0; i < count; i++) {
    let index = Math.round(((i + 1) * (totalCards - 1)) / (count + 1));
    while (slots.some((slot) => Math.abs(slot - index) < minGap) && index < totalCards - 1) index += 1;
    while (slots.some((slot) => Math.abs(slot - index) < minGap) && index > 0) index -= 1;
    slots.push(index);
  }
  return [...new Set(slots)].sort((a, b) => a - b);
}

function fileExists(relativePath) {
  const full = path.join(ROOT, relativePath.replace(/\//g, path.sep));
  if (fs.existsSync(full)) return true;
  const base = relativePath.replace(/\.(jpe?g|png|webp)$/i, "");
  return [".webp", ".webp", ".png", ".webp"].some((ext) => fs.existsSync(full.replace(/\.[^.]+$/, "") + ext) || fs.existsSync(base + ext));
}

function extractImageRefs(html, sourceFile) {
  const refs = [];
  const re = /aria-label="(assets\/img\/[^"]+)"|card-image-label">(assets\/img\/[^<]+)</g;
  let match;
  while ((match = re.exec(html))) {
    const rel = (match[1] || match[2]).trim();
    if (refs.some((r) => r.path === rel)) continue;

    let cardTitle = "";
    let cardIndex = "";
    const before = html.slice(0, match.index);
    const cardStart = before.lastIndexOf("<article class=\"card");
    if (cardStart >= 0) {
      const cardChunk = html.slice(cardStart, match.index + 200);
      cardIndex = cardChunk.match(/card-index"[^>]*>(\d+)/)?.[1] || "";
      cardTitle = cardChunk.match(/<h2>([^<]+)/)?.[1] || "";
    }

    refs.push({
      path: rel,
      sourceFile,
      cardIndex,
      cardTitle: cardTitle.trim(),
      exists: fileExists(rel),
      type: rel.includes("/modulos/") ? "modulo" : rel.includes("senales-") ? "senal" : "generica",
    });
  }
  return refs;
}

function parseGridCards(html) {
  const gridMatch = html.match(/<section class="grid">([\s\S]*?)<\/section>/);
  if (!gridMatch) return [];

  const cards = [];
  const re = /<article class="card[^"]*"[^>]*>([\s\S]*?)<\/article>/g;
  let match;
  while ((match = re.exec(gridMatch[1]))) {
    const block = match[0];
    const title = block.match(/<h2>([^<]+)/)?.[1]?.trim() || "";
    const index = block.match(/card-index"[^>]*>(\d+)/)?.[1] || "";
    const hasImage = block.includes("card-image-placeholder");
    const hasSign = block.includes("card-image-sign");
    const startsWithVideo = /<div class="lesson-content">\s*<figure class="video-embed"/.test(block);
    cards.push({ block, title, index, hasImage, hasSign, startsWithVideo });
  }
  return cards;
}

function injectMissingFrames(classNum, html) {
  const cards = parseGridCards(html);
  if (!cards.length) return { html, added: 0 };

  const thematicCount = cards.filter((c) => c.hasSign || /senales-/.test(c.block)).length;
  const existingGeneric = new Set(
    [...html.matchAll(new RegExp(`assets/img/clase${classNum}/imagen-(\\d+)`, "g"))].map((m) => Number(m[1])),
  ).size;
  const target = computeGenericImageCount(cards.length, thematicCount);
  const need = Math.max(0, target - existingGeneric);
  if (need === 0) return { html, added: 0 };

  const eligible = cards
    .map((card, i) => ({ ...card, i }))
    .filter((c) => !c.hasImage && !c.block.includes("card-image-sign"));

  const occupiedSlots = new Set();
  cards.forEach((c, i) => {
    if (c.hasImage) occupiedSlots.add(i);
  });

  const newSlotIndices = pickInterleavedImageSlots(eligible.length, need)
    .map((slot) => eligible[slot]?.i)
    .filter((i) => i !== undefined && !occupiedSlots.has(i));

  if (!newSlotIndices.length) return { html, added: 0 };

  let nextNum = existingGeneric;
  let updated = html;
  let added = 0;

  for (const cardIndex of newSlotIndices.slice(0, need)) {
    nextNum += 1;
    const card = cards[cardIndex];
    const placeholder = classImagePlaceholder(classNum, nextNum);
    const oldBlock = card.block;

    let newBlock;
    if (card.startsWithVideo) {
      newBlock = oldBlock.replace(
        /(<div class="lesson-content">[\s\S]*?<\/figure>\s*<figcaption[^>]*>[\s\S]*?<\/figure>)/,
        `$1\n${placeholder}`,
      );
      if (newBlock === oldBlock) {
        newBlock = oldBlock.replace(
          /(<div class="lesson-content">[\s\S]*?<\/figure>)/,
          `$1\n${placeholder}`,
        );
      }
    } else {
      newBlock = oldBlock.replace(
        /<div class="lesson-content">/,
        `<div class="lesson-content">${placeholder}\n`,
      );
    }

    if (!newBlock.includes("has-media") && newBlock.includes("card-image-placeholder")) {
      newBlock = newBlock.replace(/class="card ([^"]*)"/, 'class="card $1 has-media"');
    }

    if (newBlock !== oldBlock) {
      updated = updated.replace(oldBlock, newBlock);
      cards[cardIndex].block = newBlock;
      cards[cardIndex].hasImage = true;
      added += 1;
    }
  }

  return { html: updated, added };
}

function ensureDirs(paths) {
  for (const rel of paths) {
    const dir = path.dirname(path.join(ROOT, rel.replace(/\//g, path.sep)));
    fs.mkdirSync(dir, { recursive: true });
  }
}

function buildManifest(allRefs) {
  const byModule = {};
  for (const ref of allRefs) {
    const key = ref.sourceFile;
    if (!byModule[key]) byModule[key] = [];
    byModule[key].push(ref);
  }
  return {
    generatedAt: new Date().toISOString(),
    total: allRefs.length,
    present: allRefs.filter((r) => r.exists).length,
    missing: allRefs.filter((r) => !r.exists).length,
    slots: allRefs,
    byModule,
  };
}

function generateCatalogHtml(manifest) {
  const groups = Object.entries(manifest.byModule).sort(([a], [b]) => a.localeCompare(b));

  const sections = groups
    .map(([file, slots]) => {
      const items = slots
        .map((slot) => {
          const status = slot.exists
            ? '<span class="pill pill-ok">Archivo listo</span>'
            : '<span class="pill pill-pending">Pendiente</span>';
          const meta = [slot.cardIndex && `Card ${slot.cardIndex}`, slot.cardTitle].filter(Boolean).join(" — ");
          const extraClass = slot.type === "senal" ? "card-image-sign" : slot.type === "modulo" ? "card-image-module" : "card-image-class";
          return `<article class="catalog-slot card accent-blue">
          <div class="catalog-slot-head">
            ${status}
            <strong>${escapeHtml(slot.path.split("/").pop())}</strong>
          </div>
          ${meta ? `<p class="muted catalog-meta">${escapeHtml(meta)}</p>` : ""}
          <figure class="card-image card-image-stacked ${extraClass}">
            <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(slot.path)}"></div>
            <figcaption class="card-image-label">${escapeHtml(slot.path)}</figcaption>
          </figure>
          <p class="catalog-path"><code>${escapeHtml(slot.path)}</code></p>
        </article>`;
        })
        .join("\n");

      return `<section class="catalog-module">
        <header class="catalog-module-head">
          <h2>${escapeHtml(file)}</h2>
          <p class="muted">${slots.filter((s) => s.exists).length}/${slots.length} imagenes cargadas</p>
        </header>
        <div class="catalog-grid">${items}</div>
      </section>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catalogo de imagenes - Auxiliar de Transito</title>
  <link rel="stylesheet" href="./curso-styles.css?v=aux22">
  <style>
    .catalog-summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin: 0 0 24px; }
    .catalog-summary .hud-card { text-align: center; }
    .catalog-module { margin-bottom: 36px; }
    .catalog-module-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 16px; }
    .catalog-module-head h2 { margin: 0; font-size: 1.25rem; }
    .catalog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 16px; }
    .catalog-slot { padding: 16px; }
    .catalog-slot-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
    .catalog-meta { margin: 0 0 10px; font-size: 0.92rem; }
    .catalog-path { margin: 10px 0 0; font-size: 0.8rem; word-break: break-all; }
    .pill { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
    .pill-ok { background: rgba(22, 163, 74, 0.12); color: #15803d; }
    .pill-pending { background: rgba(234, 88, 12, 0.12); color: #c2410c; }
    body[data-page-type="catalog"] .grid .card { grid-column: 1 / -1; }
  </style>
</head>
<body data-page-type="catalog">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion">
        <a href="./index.html">Inicio</a>
        <a href="./material-imagenes.html" class="active">Catalogo imagenes</a>
        <a href="./evaluacion-final.html">Evaluacion</a>
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Material de apoyo</span>
        <h1>Catalogo de recursos visuales</h1>
        <p class="lead">Marcos de referencia para todas las imagenes del curso. Cada recuadro muestra la ruta del archivo; al colocar la foto en <code>assets/img/</code>, el marco se reemplaza automaticamente al abrir la clase.</p>
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./index.html">Volver al inicio</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Resumen</span>
        <div class="catalog-summary">
          <div class="hud-card"><span>Total slots</span><strong>${manifest.total}</strong></div>
          <div class="hud-card"><span>Listas</span><strong>${manifest.present}</strong></div>
          <div class="hud-card"><span>Pendientes</span><strong>${manifest.missing}</strong></div>
        </div>
        <p class="muted">Generado: ${manifest.generatedAt.slice(0, 10)}</p>
      </aside>
    </section>

    ${sections}
  </main>
  <script src="./curso-app.js?v=aux9"></script>
</body>
</html>`;
}

function main() {
  const allRefs = [];

  for (const file of HTML_FILES) {
    const filePath = path.join(ROOT, file);
    if (!fs.existsSync(filePath)) continue;
    const html = fs.readFileSync(filePath, "utf8");
    allRefs.push(...extractImageRefs(html, file));
  }

  ensureDirs(allRefs.map((r) => r.path));

  if (INJECT) {
    let totalAdded = 0;
    for (let n = 1; n <= CLASS_COUNT; n++) {
      const filePath = path.join(ROOT, `clase${n}.html`);
      if (!fs.existsSync(filePath)) continue;
      const html = fs.readFileSync(filePath, "utf8");
      const { html: updated, added } = injectMissingFrames(n, html);
      if (added > 0) {
        fs.writeFileSync(filePath, updated, "utf8");
        console.log(`clase${n}.html: +${added} marco(s) de imagen`);
        totalAdded += added;
      }
    }
    if (totalAdded === 0) console.log("No se insertaron marcos nuevos (ya completos o sin cards elegibles).");
  }

  const manifest = buildManifest(allRefs);
  const manifestPath = path.join(__dirname, "image-manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
  console.log(`Manifiesto: ${manifest.present}/${manifest.total} imagenes presentes (${manifest.missing} pendientes)`);
  console.log(`Escrito: scripts/image-manifest.json`);

  if (manifest.missing > 0) {
    console.log("\nPendientes:");
    manifest.slots
      .filter((s) => !s.exists)
      .forEach((s) => console.log(`  - ${s.path} (${s.sourceFile}${s.cardTitle ? ` / ${s.cardTitle}` : ""})`));
  }

  if (GEN_HTML) {
    const catalogPath = path.join(ROOT, "material-imagenes.html");
    fs.writeFileSync(catalogPath, generateCatalogHtml(manifest), "utf8");
    console.log(`Escrito: material-imagenes.html`);
  }
}

main();
