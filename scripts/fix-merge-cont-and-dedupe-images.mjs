/**
 * Une cards "(cont.)", elimina imagenes duplicadas (hash) y deja max 1 imagen por card.
 *
 * Uso: node scripts/fix-merge-cont-and-dedupe-images.mjs [clase1.html ...]
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MAX_IMAGES_PER_CARD = 1;

function baseTitle(title) {
  return title.replace(/\s*\(cont\.\)\s*$/i, "").trim();
}

function parseCards(html) {
  const gridStart = html.indexOf('<section class="grid">');
  const gridEnd = html.indexOf("</section>", gridStart);
  const grid = html.slice(gridStart, gridEnd);
  const cards = [];
  const re =
    /<article class="card ([^"]+)">\s*<header class="card-header"><span class="card-index"[^>]*>\d+<\/span><h2>([\s\S]*?)<\/h2><\/header>\s*<div class="lesson-content">([\s\S]*?)<\/div>\s*<\/article>/g;
  let m;
  while ((m = re.exec(grid))) {
    cards.push({
      classes: m[1],
      title: m[2].trim(),
      body: m[3].trim(),
    });
  }
  return { html, gridStart, gridEnd, cards };
}

function mergeCards(cards) {
  const merged = [];
  for (const card of cards) {
    const base = baseTitle(card.title);
    const prev = merged[merged.length - 1];
    if (prev && baseTitle(prev.title) === base) {
      prev.body = `${prev.body}\n${card.body}`;
    } else {
      merged.push({ ...card, title: base });
    }
  }
  return merged;
}

function buildCanonicalMap(classId) {
  const dir = path.join(ROOT, "assets", "img", `clase${classId}`);
  if (!fs.existsSync(dir)) return new Map();
  const byHash = new Map();
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (!fs.statSync(full).isFile()) continue;
    const hash = crypto.createHash("md5").update(fs.readFileSync(full)).digest("hex");
    if (!byHash.has(hash)) byHash.set(hash, file);
  }
  const canonical = new Map();
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (!fs.statSync(full).isFile()) continue;
    const hash = crypto.createHash("md5").update(fs.readFileSync(full)).digest("hex");
    canonical.set(file, byHash.get(hash));
  }
  return canonical;
}

function normalizeImageSrc(src, classId, canonical) {
  const file = path.basename(src);
  const can = canonical.get(file);
  if (!can) return src;
  return `./assets/img/clase${classId}/${can}`;
}

function stripFigures(html) {
  return html.replace(/<figure class="card-image[\s\S]*?<\/figure>\s*/gi, "");
}

function pickBestFigure(html, classId, canonical, seenGlobal) {
  const figures = [...html.matchAll(/<figure class="card-image[\s\S]*?<\/figure>/gi)].map((m) => m[0]);
  for (const figure of figures) {
    const srcMatch = figure.match(/src="([^"]+)"/i);
    if (!srcMatch) continue;
    const normalized = normalizeImageSrc(srcMatch[1], classId, canonical);
    if (seenGlobal.has(normalized)) continue;
    seenGlobal.add(normalized);
    const out =
      normalized === srcMatch[1] ? figure : figure.replace(srcMatch[1], normalized);
    return out;
  }
  return "";
}

function normalizeCardImages(body, classId, canonical, seenGlobal) {
  const textOnly = stripFigures(body).trim();
  const figure = pickBestFigure(body, classId, canonical, seenGlobal);
  if (!figure) return textOnly;

  let offset = 0;
  let prefix = "";
  const h3 = textOnly.match(/^<h3[\s\S]*?<\/h3>\s*/i);
  if (h3) {
    prefix = h3[0];
    offset = h3[0].length;
  }
  const rest = textOnly.slice(offset);
  const firstP = rest.match(/^<p>[\s\S]*?<\/p>\s*/);
  if (firstP) {
    return `${prefix}${firstP[0]}${figure}\n${rest.slice(firstP[0].length).trim()}`.trim();
  }
  return `${prefix}${figure}\n${rest}`.trim();
}

function cardHasMedia(body) {
  return /<img\s/i.test(body);
}

function renderCard(card, index, accents) {
  const accent = accents[index % accents.length];
  const hasMedia = cardHasMedia(card.body);
  const layout = hasMedia ? `${accent} full has-media` : `${accent} full`;
  const idx = String(index + 1).padStart(2, "0");
  return `      <article class="card ${layout}">
        <header class="card-header"><span class="card-index" aria-hidden="true">${idx}</span><h2>${card.title}</h2></header>
        <div class="lesson-content">${card.body}
        </div>
      </article>`;
}

function processFile(fileName) {
  const filePath = path.join(ROOT, fileName);
  const classId = (fileName.match(/clase(\d+)/) || [])[1];
  if (!classId) return;

  const { html, gridStart, gridEnd, cards } = parseCards(fs.readFileSync(filePath, "utf8"));
  if (!cards.length) {
    console.log(`No cards: ${fileName}`);
    return;
  }

  const beforeCards = cards.length;
  const beforeImgs = (html.match(/assets\/img\/clase/g) || []).length;

  const canonical = buildCanonicalMap(classId);
  const seenGlobal = new Set();
  const merged = mergeCards(cards).map((c) => ({
    ...c,
    body: normalizeCardImages(c.body, classId, canonical, seenGlobal),
  }));

  const accents = ["accent-blue", "accent-green", "accent-yellow", "accent-red"];
  const cardsHtml = merged.map((c, i) => renderCard(c, i, accents)).join("\n\n");
  const newHtml =
    html.slice(0, gridStart) +
    `<section class="grid">\n${cardsHtml}\n    ` +
    html.slice(gridEnd);

  fs.writeFileSync(filePath, newHtml, "utf8");
  const afterImgs = (newHtml.match(/assets\/img\/clase/g) || []).length;
  console.log(
    `${fileName}: ${beforeCards} -> ${merged.length} cards, ${beforeImgs} -> ${afterImgs} imagenes (max ${MAX_IMAGES_PER_CARD}/card)`,
  );
}

const targets =
  process.argv.length > 2
    ? process.argv.slice(2)
    : fs.readdirSync(ROOT).filter((f) => /^clase\d+\.html$/.test(f));

for (const f of targets) processFile(f);
