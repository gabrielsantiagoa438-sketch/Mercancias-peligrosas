/**
 * Construye el curso "Actores Viales No Motorizados" desde el docx fuente.
 * Contenido desarrollado + marcos de imagen. 5 módulos (intro fusionada en módulo 1).
 *
 * Uso: node scripts/build-actores-viales-from-docx.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";
import { EXPANDED_MODULE_CARDS } from "./actores-viales-expanded-content.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOCX =
  process.env.DOCX_PATH ||
  "C:/Users/walte/Downloads/1.2 CURSO PARA ACTORES  Guia del estudiante.docx";
const EXTRACT_DIR = path.join(ROOT, "_docx_extract", "unpacked");
const CACHE_BUST = { css: "actores5", js: "actores5" };
const IMAGES_PER_CLASS = 4;
const IMAGES_PER_CLASS_BY_MODULE = { 1: 5, 3: 4, 4: 5, 5: 6 };
const ACCENTS = ["accent-blue", "accent-green", "accent-yellow", "accent-red"];

const WORD_MODULE_MARKERS = [
  "MÓDULO 1.",
  "MÓDULO 2.",
  "MÓDULO 3.",
  "MÓDULO 4.",
  "MÓDULO 5.",
  "MÓDULO 6.",
];

const MODULE_DEFS = [
  {
    id: 1,
    navLabel: "Módulo 1",
    short: "Fundamentos",
    slug: "fundamentos",
    title: "MÓDULO 1. FUNDAMENTOS DE SEGURIDAD VIAL Y MOVILIDAD ACTIVA",
    duration: "4 Horas",
    description:
      "Presentación del curso, objetivos, competencias, Sistema Seguro, movilidad activa y cultura ciudadana.",
    imageFile: "modulo-1-fundamentos.jpg",
  },
  {
    id: 2,
    navLabel: "Módulo 2",
    short: "Marco normativo",
    slug: "marco-normativo",
    title: "MÓDULO 2. MARCO NORMATIVO PARA ACTORES VIALES NO MOTORIZADOS",
    duration: "2 Horas",
    description:
      "Ley 769, Ley Julián Esteban, Ley Pro-Bici, derechos, deberes e infracciones.",
    imageFile: "modulo-marco-normativo.jpg",
  },
  {
    id: 3,
    navLabel: "Módulo 3",
    short: "Peatón seguro",
    slug: "peon-seguro",
    title: "MÓDULO 3. PEATÓN SEGURO",
    duration: "4 Horas",
    description: "Derechos, deberes, cruces seguros y autoprotección del peatón.",
    imageFile: "modulo-peaton.jpg",
  },
  {
    id: 4,
    navLabel: "Módulo 4",
    short: "Ciclista seguro",
    slug: "ciclista-seguro",
    title: "MÓDULO 4. CICLISTA SEGURO",
    duration: "4 Horas",
    description: "Normas, elementos de protección y buenas prácticas del ciclista y triciclos.",
    imageFile: "modulo-ciclista.jpg",
  },
  {
    id: 5,
    navLabel: "Módulo 5",
    short: "Infraestructura y prevención",
    slug: "infra-prevencion",
    title: "MÓDULO 5. INFRAESTRUCTURA, SEÑALIZACIÓN Y PREVENCIÓN",
    duration: "4 Horas",
    description:
      "Infraestructura vial, señalización, factores de riesgo y prevención de siniestros.",
    imageFile: "modulo-infra-prevencion.jpg",
  },
];

function moduleById(id) {
  return MODULE_DEFS.find((m) => m.id === id);
}

const FINAL_CATEGORIES = MODULE_DEFS.map((m) => m.short);

function ensureDocxExtracted() {
  const docXml = path.join(EXTRACT_DIR, "word", "document.xml");
  if (fs.existsSync(docXml)) return;
  const out = path.join(ROOT, "_docx_extract");
  fs.mkdirSync(out, { recursive: true });
  const zipPath = path.join(out, "source.zip");
  fs.copyFileSync(DOCX, zipPath);
  execSync(
    `powershell -NoProfile -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${EXTRACT_DIR}' -Force"`,
    { stdio: "inherit" },
  );
}

function decodeXml(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function isGarbageText(t) {
  if (!t) return true;
  if (/^<w:/.test(t) || /w:val=/.test(t)) return true;
  if (/^[\s\u200b]+$/.test(t)) return true;
  return false;
}

function getRelMap() {
  const relsPath = path.join(EXTRACT_DIR, "word", "_rels", "document.xml.rels");
  const relsXml = fs.readFileSync(relsPath, "utf8");
  const map = {};
  for (const m of relsXml.matchAll(/<Relationship[^>]+Id="([^"]+)"[^>]+Target="([^"]+)"/g)) {
    map[m[1]] = m[2].replace(/^\.\.\//, "");
  }
  return map;
}

function paragraphText(pXml) {
  return [...pXml.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)]
    .map((x) => decodeXml(x[1]))
    .join("")
    .trim();
}

function paragraphImages(pXml, relMap) {
  const images = [];
  for (const im of pXml.matchAll(/r:embed="(rId\d+)"/g)) {
    const target = relMap[im[1]];
    if (target?.includes("media/")) images.push(path.basename(target));
  }
  return images;
}

function parseTable(tblXml) {
  const rows = [];
  for (const row of tblXml.matchAll(/<w:tr[\s>][\s\S]*?<\/w:tr>/g)) {
    const cells = [];
    for (const cell of row[0].matchAll(/<w:tc[\s>][\s\S]*?<\/w:tc>/g)) {
      const cellText = paragraphText(cell[0]);
      if (!isGarbageText(cellText)) cells.push(cellText);
    }
    if (cells.length) rows.push(cells);
  }
  return rows;
}

function tableToHtml(rows) {
  if (!rows.length) return "";
  const hasHeader = rows.length > 1 && rows[0].every((c) => c.length < 80);
  let html = '<div class="table-wrap"><table>';
  rows.forEach((row, ri) => {
    const tag = hasHeader && ri === 0 ? "th" : "td";
    const wrap = hasHeader && ri === 0 ? "thead" : ri === 1 && hasHeader ? "tbody" : "";
    if (wrap === "thead") html += "<thead>";
    if (wrap === "tbody") html += "<tbody>";
    html += "<tr>";
    for (const cell of row) {
      html += `<${tag}>${escapeHtml(cell)}</${tag}>`;
    }
    html += "</tr>";
    if (hasHeader && ri === 0) html += "</thead><tbody>";
  });
  if (hasHeader) html += "</tbody>";
  html += "</table></div>";
  return html;
}

function parseDocumentInOrder() {
  const xml = fs.readFileSync(path.join(EXTRACT_DIR, "word", "document.xml"), "utf8");
  const relMap = getRelMap();
  const body = (xml.match(/<w:body>([\s\S]*)<\/w:body>/) || [])[1] || xml;
  const blocks = [];
  const re = /<w:(p|tbl)[\s>][\s\S]*?<\/w:\1>/g;
  let m;
  while ((m = re.exec(body))) {
    const chunk = m[0];
    const kind = m[1];
    if (kind === "p") {
      const pStyle = (chunk.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || "";
      const text = paragraphText(chunk);
      const images = paragraphImages(chunk, relMap);
      const isList = /<w:numPr>/.test(chunk);
      const ilvl = Number((chunk.match(/<w:ilvl w:val="(\d+)"/) || [])[1] || 0);
      if (isGarbageText(text) && !images.length) continue;
      blocks.push({ type: "p", pStyle, text, images, isList, ilvl });
    } else {
      const rows = parseTable(chunk);
      if (rows.length) blocks.push({ type: "table", rows });
    }
  }
  return blocks;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isModuleHeading(text) {
  return /^MÓDULO\s+\d+\./i.test(text);
}

function isCardHeading(block) {
  if (!block.text) return false;
  const s = (block.pStyle || "").toLowerCase();
  if (s.includes("ttulo1") || s.includes("ttulo2") || s.includes("heading")) return true;
  if (/^\d+(\.\d+)*\s+[A-ZÁÉÍÓÚÑ]/.test(block.text)) return true;
  return false;
}

function blocksToHtmlParts(blocks) {
  const parts = [];
  let listOpen = null;
  let listLevel = 0;

  const closeList = () => {
    if (listOpen) {
      parts.push(listOpen === "ol" ? "</ol>" : "</ul>");
      listOpen = null;
      listLevel = 0;
    }
  };

  for (const b of blocks) {
    if (b.type === "table") {
      closeList();
      parts.push(tableToHtml(b.rows));
      continue;
    }
    if (!b.text || isGarbageText(b.text)) continue;

    if (b.isList) {
      const tag = b.ilvl > 0 ? "ul" : "ol";
      if (listOpen !== tag) {
        closeList();
        listOpen = tag;
        parts.push(`<${tag}>`);
      }
      parts.push(`<li><p>${escapeHtml(b.text)}</p></li>`);
    } else {
      closeList();
      if (isCardHeading(b)) {
        parts.push(`<h3>${escapeHtml(b.text)}</h3>`);
      } else {
        parts.push(`<p>${escapeHtml(b.text)}</p>`);
      }
    }
  }
  closeList();
  return parts;
}

function isTailHeading(text) {
  return /^(METODOLOGÍA|METODOLOGIA|RECURSOS DE FORMACIÓN|RECURSOS DE FORMACION|CRITERIOS DE EVALUACIÓN|CRITERIOS DE EVALUACION)/i.test(
    text || "",
  );
}

function splitIntoModules(blocks) {
  const intro = [];
  const wordModules = WORD_MODULE_MARKERS.map((marker) => ({
    marker,
    title: "",
    blocks: [],
  }));
  let tail = [];
  let current = intro;

  for (const b of blocks) {
    if (b.type === "p" && isModuleHeading(b.text)) {
      const mod = wordModules.find((m) => b.text.startsWith(m.marker));
      if (mod) {
        mod.title = b.text;
        current = mod.blocks;
        continue;
      }
    }
    if (b.type === "p" && isTailHeading(b.text)) {
      current = tail;
      tail.push(b);
      continue;
    }
    current.push(b);
  }

  return { intro, wordModules, tail };
}

function blockWeight(b) {
  if (b.type === "table") return 220;
  return b.text?.length || 0;
}

function splitModuleIntoCards(blocks, modId) {
  const cards = [];
  let current = { title: modId === 0 ? "Presentación del curso" : "Contenido del módulo", blocks: [] };

  for (const b of blocks) {
    if (b.type === "p" && isCardHeading(b) && current.blocks.length > 0) {
      cards.push(current);
      current = { title: b.text, blocks: [b] };
    } else if (b.type === "p" && isCardHeading(b) && current.blocks.length === 0) {
      current.title = b.text;
      current.blocks.push(b);
    } else {
      current.blocks.push(b);
    }
  }
  if (current.blocks.length) cards.push(current);

  const result = [];
  for (const card of cards) {
    const weight = blockWeight({
      type: "p",
      text: card.blocks.map((x) => x.text || "").join(" "),
      images: card.blocks.flatMap((x) => x.images || []),
    });
    if (weight <= 2400) {
      result.push(card);
      continue;
    }
    let chunk = { title: card.title, blocks: [] };
    let chunkLen = 0;
    for (const b of card.blocks) {
      const add = blockWeight(b);
      if (chunk.blocks.length && chunkLen + add > 1800) {
        result.push(chunk);
        chunk = { title: card.title, blocks: [] };
        chunkLen = 0;
      }
      chunk.blocks.push(b);
      chunkLen += add;
    }
    if (chunk.blocks.length) result.push(chunk);
  }

  return result;
}

function cleanCardTitle(title) {
  return (title || "").replace(/^\d+(\.\d+)*\s+/, "").trim() || title;
}

function cardBodyFromParts(parts) {
  return parts.filter((p) => typeof p === "string").join("\n");
}

function prepareModuleCards(blocks, modId, defaultTitle) {
  if (!blocks.length) return [];
  return splitModuleIntoCards(blocks, modId)
    .map((card) => ({
      title: cleanCardTitle(card.title || defaultTitle),
      body: cardBodyFromParts(blocksToHtmlParts(card.blocks)),
    }))
    .filter((c) => c.body.trim());
}

function expandSyllabusModule(blocks, modDef) {
  const contenidos = [];
  let resultado = "";
  let duracion = modDef.duration;
  const extraBlocks = [];

  for (const b of blocks) {
    if (b.type !== "p") {
      extraBlocks.push(b);
      continue;
    }
    if (!b.text || isGarbageText(b.text)) continue;
    if (/^Duración:/i.test(b.text) || /^Duracion:/i.test(b.text)) {
      duracion = b.text.replace(/^Duración:\s*/i, "").replace(/^Duracion:\s*/i, "") || duracion;
      continue;
    }
    if (/^Contenidos$/i.test(b.text)) continue;
    if (/^Resultado de aprendizaje/i.test(b.text)) continue;
    if (isModuleHeading(b.text)) continue;
    if (b.isList) {
      contenidos.push(b.text);
      continue;
    }
    if (contenidos.length === 0 && !isCardHeading(b)) {
      extraBlocks.push(b);
      continue;
    }
    if (contenidos.length > 0 && !b.isList && b.text.length > 40) {
      resultado = b.text;
    }
  }

  const cards = [];

  for (const item of contenidos) {
    const title = item.replace(/\.$/, "").trim();
    cards.push({
      title: title.charAt(0).toUpperCase() + title.slice(1),
      body: `<p>${escapeHtml(item)}</p><p>Este tema integra normativa, comportamiento seguro y buenas prácticas para actores viales no motorizados.</p>`,
    });
  }

  if (resultado) {
    cards.push({
      title: "Resultado de aprendizaje",
      body: `<p>${escapeHtml(resultado)}</p>`,
    });
  }

  return cards.filter((c) => c.body.trim());
}

function extractThematicCards(sourceBlocks, keywords, sectionLabel) {
  const matching = [];
  for (const b of sourceBlocks) {
    if (b.type !== "p" || !b.text || isGarbageText(b.text)) continue;
    if (isModuleHeading(b.text)) continue;
    const lower = b.text.toLowerCase();
    if (keywords.some((k) => lower.includes(k.toLowerCase()))) {
      matching.push(b);
    }
  }
  if (!matching.length) return [];

  const grouped = splitModuleIntoCards(matching, 0);
  if (!grouped.length) {
    return [
      {
        title: sectionLabel,
        body: cardBodyFromParts(blocksToHtmlParts(matching)),
      },
    ];
  }

  return grouped
    .map((c) => ({
      title: cleanCardTitle(c.title || sectionLabel),
      body: cardBodyFromParts(blocksToHtmlParts(c.blocks)),
    }))
    .filter((c) => c.body.trim())
    .filter((c) => !isGenericIntroCard(c.title));
}

function isGenericIntroCard(title) {
  const t = (title || "").trim();
  if (/^presentación del curso/i.test(t)) return true;
  if (/^introducción al módulo(\s+\d+)?$/i.test(t)) return true;
  if (/^contenido del módulo$/i.test(t)) return true;
  return false;
}

function isEffectivelyEmptyBody(body, title) {
  const plain = (body || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain) return true;
  const titleNorm = cleanCardTitle(title || "").toLowerCase();
  return plain.toLowerCase() === titleNorm;
}

function stripLeadingMatchingH3(body, subtitle) {
  if (!subtitle || !body) return body;
  const esc = subtitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return body.replace(new RegExp(`^(\\s*<h3[^>]*>\\s*${esc}\\s*<\\/h3>\\s*)+`, "i"), "").trim();
}

function mergeHeadingOnlyCards(cards) {
  const result = [];
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    if (isEffectivelyEmptyBody(card.body, card.title) && i + 1 < cards.length) {
      const next = cards[i + 1];
      const subtitle = cleanCardTitle(next.title);
      const nextBody = stripLeadingMatchingH3(next.body, subtitle);
      const subheading = subtitle ? `<h3>${escapeHtml(subtitle)}</h3>\n` : "";
      result.push({
        title: card.title,
        body: `${subheading}${nextBody}`.trim(),
      });
      i += 1;
    } else {
      result.push(card);
    }
  }
  return result;
}

function filterModuleCards(cards) {
  return cards.filter((c) => !isGenericIntroCard(c.title));
}

function dedupeCards(cards) {
  const seen = new Set();
  return cards.filter((c) => {
    const key = c.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildCardsByModule(parsed) {
  const wm = parsed.wordModules;
  const normative = wm[1]?.blocks || [];
  const fundamentals = wm[0]?.blocks || [];

  const cardsByModule = {
    1: dedupeCards(
      prepareModuleCards([...parsed.intro, ...fundamentals], 1, "Módulo 1"),
    ),
    2: dedupeCards(prepareModuleCards(normative, 2, "Marco normativo")),
    3: dedupeCards(EXPANDED_MODULE_CARDS[3] || []),
    4: dedupeCards(EXPANDED_MODULE_CARDS[4] || []),
    5: dedupeCards(EXPANDED_MODULE_CARDS[5] || []),
  };

  for (const mod of MODULE_DEFS) {
    cardsByModule[mod.id] = mergeHeadingOnlyCards(
      filterModuleCards(cardsByModule[mod.id] || []),
    );
  }

  return { cardsByModule, tailBlocks: parsed.tail };
}

const COURSE_INFO = {
  name: "Actores Viales No Motorizados",
  hours: 18,
  type: "Curso de Capacitación",
  area: "Seguridad Vial",
  modality: "Presencial, Virtual o Mixta",
  certification: "Certificado de Asistencia",
  audience:
    "Peatones, ciclistas, motociclistas, conductores de triciclos, estudiantes, empresas y comunidad en general",
  requirement: "Ninguno",
};

function tailToIndexExtra(tailBlocks) {
  const sections = {
    methodology: { title: "Metodología", blocks: [] },
    resources: { title: "Recursos de formación", blocks: [] },
    evaluation: { title: "Criterios de evaluación", blocks: [] },
  };
  let current = "methodology";

  for (const b of tailBlocks) {
    if (b.type === "p" && /^METODOLOG/i.test(b.text)) current = "methodology";
    else if (b.type === "p" && /^RECURSOS/i.test(b.text)) current = "resources";
    else if (b.type === "p" && /^CRITERIOS/i.test(b.text)) current = "evaluation";
    sections[current].blocks.push(b);
  }

  const render = (blocks, fallback) => {
    const html = blocksToHtmlParts(blocks)
      .filter((p) => typeof p === "string")
      .join("\n");
    return html.trim() ? `<div class="lesson-content">${html}</div>` : fallback;
  };

  return {
    methodology: {
      title: sections.methodology.title,
      body: render(
        sections.methodology.blocks,
        `<p>El curso se desarrollará mediante exposición, talleres, análisis de casos, videos educativos, actividades participativas y evaluación diagnóstica y final.</p>`,
      ),
    },
    resources: {
      title: sections.resources.title,
      body: render(
        sections.resources.blocks,
        `<p>Material didáctico, presentaciones, manual del participante y guías de trabajo.</p>`,
      ),
    },
    evaluation: {
      title: sections.evaluation.title,
      body: render(
        sections.evaluation.blocks,
        `<div class="table-wrap"><table>
<thead><tr><th>Criterio</th><th>Porcentaje</th></tr></thead>
<tbody>
<tr><td>Participación</td><td>20%</td></tr>
<tr><td>Talleres</td><td>30%</td></tr>
<tr><td>Evaluación teórica</td><td>40%</td></tr>
<tr><td>Actitud y compromiso</td><td>10%</td></tr>
</tbody>
</table></div>`,
      ),
    },
  };
}

// --- Imagenes (marcos placeholder) ---

function imagesPerClass(modId) {
  return IMAGES_PER_CLASS_BY_MODULE[modId] ?? IMAGES_PER_CLASS;
}

function classImagePlaceholder(modId, slot, extraClass = "card-image-class") {
  const imagePath = `assets/img/clase${modId}/imagen-${slot}.jpg`;
  return `<figure class="card-image card-image-stacked ${extraClass}">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
}

function moduleImagePlaceholder(imageFile) {
  const imagePath = `assets/img/modulos/${imageFile}`;
  return `<figure class="card-image card-image-module">
  <div class="card-image-placeholder" role="img" aria-label="${escapeHtml(imagePath)}"></div>
  <figcaption class="card-image-label">${escapeHtml(imagePath)}</figcaption>
</figure>`;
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

function prepareCardsWithImages(modId, rawCards) {
  const maxImages = imagesPerClass(modId);
  const cards = rawCards.map((c) => ({
    title: c.title,
    body: c.body,
    skipImage: !!c.skipImage,
    imageSlot: c.imageSlot ? Number(c.imageSlot) : null,
  }));

  const usedNumbers = new Set();
  const result = cards.map((card) => ({ ...card }));

  result.forEach((card, index) => {
    if (card.imageSlot >= 1 && card.imageSlot <= maxImages) {
      usedNumbers.add(card.imageSlot);
      result[index] = {
        ...card,
        body: `${classImagePlaceholder(modId, card.imageSlot)}\n${card.body}`,
      };
    }
  });

  const remaining = maxImages - usedNumbers.size;
  if (remaining <= 0) return result;

  const eligibleIndices = result
    .map((c, index) => ({
      index,
      skip: c.skipImage || c.imageSlot || c.body.includes("card-image-placeholder"),
    }))
    .filter((e) => !e.skip)
    .map((e) => e.index);

  const slots = pickInterleavedImageSlots(
    eligibleIndices.length,
    Math.min(remaining, eligibleIndices.length),
  );
  const freeNumbers = [...Array(maxImages + 1).keys()]
    .slice(1)
    .filter((n) => !usedNumbers.has(n));

  slots.forEach((slotIdx, i) => {
    const cardIndex = eligibleIndices[slotIdx];
    const imageNumber = freeNumbers[i];
    if (cardIndex === undefined || imageNumber === undefined) return;
    result[cardIndex] = {
      ...result[cardIndex],
      body: `${classImagePlaceholder(modId, imageNumber)}\n${result[cardIndex].body}`,
    };
  });

  return result;
}

// --- HTML builders (from build-normas-transito pattern) ---

function cardHtml(card, accent, idx) {
  const hasMedia = card.body.includes("card-image-placeholder");
  const layout = ["full", ...(hasMedia ? ["has-media"] : [])].join(" ");
  const cardIndex = String(idx + 1).padStart(2, "0");
  return `      <article class="card ${accent} ${layout}">
        <header class="card-header"><span class="card-index" aria-hidden="true">${cardIndex}</span><h2>${escapeHtml(card.title)}</h2></header>
        <div class="lesson-content">${card.body}
        </div>
      </article>`;
}

function buildNav(active, moduleCount) {
  const links = [
    ["Inicio", "./index.html", "home"],
    ...MODULE_DEFS.slice(0, moduleCount).map((m) => [m.navLabel, `./clase${m.id}.html`, String(m.id)]),
    ["Evaluacion", "./evaluacion-final.html", "final"],
  ];
  return links
    .map(([label, href, key]) => {
      const cls = active === key ? ' class="active"' : "";
      return `<a href="${href}"${cls}>${label}</a>`;
    })
    .join("\n        ");
}

function buildClassPage(mod, cards) {
  const prevMod = mod.id > 1 ? moduleById(mod.id - 1) : null;
  const nextMod = mod.id < MODULE_DEFS.length ? moduleById(mod.id + 1) : null;
  const prev =
    mod.id === 1 ? ["Inicio", "./index.html"] : [prevMod.navLabel, `./clase${mod.id - 1}.html`];
  const next =
    mod.id === MODULE_DEFS.length
      ? ["Evaluacion final", "./evaluacion-final.html"]
      : [nextMod.navLabel, `./clase${mod.id + 1}.html`];
  const cardsHtml = cards.map((c, i) => cardHtml(c, ACCENTS[i % ACCENTS.length], i)).join("\n\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(mod.navLabel)} - ${escapeHtml(mod.title)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="${mod.id}">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion del curso">
        ${buildNav(String(mod.id), MODULE_DEFS.length)}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">${escapeHtml(mod.navLabel)} · ${escapeHtml(mod.duration)}</span>
        <h1>${escapeHtml(mod.title)}</h1>
        <p class="lead">${escapeHtml(mod.description)}</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="${prev[1]}">Anterior: ${prev[0]}</a>
          <a class="nav-btn primary-btn" href="${next[1]}">Siguiente: ${next[0]}</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Estado de juego</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntaje</span><strong data-hud-score>0/0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-hud-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-hud-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-hud-wrong>0</strong></div>
        </div>
        <div class="progress-track"><div class="progress-fill" data-hud-progress-fill></div></div>
        <p class="muted" data-hud-progress-label>0% completado</p>
      </aside>
    </section>

    <section class="grid">
${cardsHtml}
    </section>

    <section class="activities">
      <article class="activity-card">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#10067;</span><h2>Quiz del modulo</h2></header>
        <div data-quiz></div>
      </article>
      <article class="activity-card">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#128657;</span><h2>Escenario</h2></header>
        <div data-scenario></div>
      </article>
      <article class="activity-card wide">
        <header class="activity-header"><span class="activity-icon" aria-hidden="true">&#127919;</span><h2>Reto del modulo</h2></header>
        <div data-special-game></div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="${prev[1]}">Anterior: ${prev[0]}</a>
        <a class="nav-btn primary-btn" href="${next[1]}">Siguiente: ${next[0]}</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | ${escapeHtml(COURSE_INFO.name)}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildIndex(indexExtra) {
  const cards = MODULE_DEFS.map(
    (m, i) => `      <article class="card ${ACCENTS[i % ACCENTS.length]} module-card">
        ${moduleImagePlaceholder(m.imageFile)}
        <h3>${escapeHtml(m.navLabel)}</h3>
        <p class="module-card-topic">${escapeHtml(m.short)}</p>
        <p class="module-card-desc">${escapeHtml(m.description)}</p>
        <p class="muted">${escapeHtml(m.duration)}</p>
        <a class="doc-link" href="./clase${m.id}.html">Abrir sección</a>
      </article>`,
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(COURSE_INFO.name)} - Finstruvial</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="home">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion principal">
        ${buildNav("home", MODULE_DEFS.length)}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card">
        <span class="eyebrow">Aula virtual gamificada</span>
        <h1>${escapeHtml(COURSE_INFO.name)}</h1>
        <p class="lead">${COURSE_INFO.hours} horas | 5 módulos | ${escapeHtml(COURSE_INFO.type)} | ${escapeHtml(COURSE_INFO.area)}</p>
        <p class="lead">Modalidad: ${escapeHtml(COURSE_INFO.modality)} | Certificación: ${escapeHtml(COURSE_INFO.certification)}</p>
        <p class="lead">Dirigido a: ${escapeHtml(COURSE_INFO.audience)}</p>
        <p class="lead">Requisito de ingreso: ${escapeHtml(COURSE_INFO.requirement)}</p>
        <div class="pill-row">
          <a class="nav-btn primary-btn" href="./clase1.html">Comenzar módulo 1</a>
          <a class="nav-btn success-btn" href="./evaluacion-final.html">Evaluacion final</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Progreso general</span>
        <p class="lead"><strong data-home-approved>0/${MODULE_DEFS.length}</strong> modulos aprobados</p>
        <p class="lead">Promedio actual: <strong data-home-average>0%</strong></p>
        <p class="lead">Nivel: <strong data-home-badge>En entrenamiento</strong></p>
        <div class="progress-track"><div class="progress-fill" data-home-progress-fill></div></div>
        <p class="muted" data-home-progress-label>0% de modulos aprobados</p>
        <button class="nav-btn warning-btn" type="button" data-reset-scores style="margin-top:12px;">Reiniciar puntajes</button>
      </aside>
    </section>

    <section class="grid">
${cards}
    </section>

    <section class="home-info" aria-label="Metodología, recursos y evaluación">
      <div class="home-info-head">
        <span class="eyebrow">Información del curso</span>
        <h2 class="home-info-heading">Metodología, recursos y criterios de evaluación</h2>
      </div>
      <div class="grid home-info-grid">
      <article class="card accent-blue home-info-card">
        <h3 class="home-info-title">${escapeHtml(indexExtra.methodology.title)}</h3>
        <div class="lesson-content">${indexExtra.methodology.body}
        </div>
      </article>
      <article class="card accent-green home-info-card">
        <h3 class="home-info-title">${escapeHtml(indexExtra.resources.title)}</h3>
        <div class="lesson-content">${indexExtra.resources.body}
        </div>
      </article>
      <article class="card accent-yellow home-info-card">
        <h3 class="home-info-title">${escapeHtml(indexExtra.evaluation.title)}</h3>
        <div class="lesson-content">${indexExtra.evaluation.body}
        </div>
      </article>
      </div>
    </section>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

function buildEvalFinal() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Evaluacion final - ${escapeHtml(COURSE_INFO.name)}</title>
  <link rel="stylesheet" href="./curso-styles.css?v=${CACHE_BUST.css}">
</head>
<body data-page-type="final">
  <main class="app-shell">
    <header class="topbar">
      <a class="brand" href="./index.html">
        <img src="./assets/brand-icon.png" alt="Logo Finstruvial">
        <span>FINSTRUVIAL</span>
      </a>
      <nav class="module-nav" aria-label="Navegacion">
        ${buildNav("final", MODULE_DEFS.length)}
      </nav>
    </header>

    <section class="hero">
      <article class="hero-card lesson-content">
        <span class="eyebrow">Evaluacion final</span>
        <h1>Ruleta de retos</h1>
        <p class="lead">Gira la ruleta y responde retos de todos los modulos. Necesitas acumular puntos para aprobar.</p>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Tu desempeno</span>
        <div class="game-hud">
          <div class="hud-card"><span>Puntaje</span><strong data-final-score>0</strong></div>
          <div class="hud-card"><span>Racha</span><strong data-final-streak>0</strong></div>
          <div class="hud-card"><span>Aciertos</span><strong data-final-correct>0</strong></div>
          <div class="hud-card"><span>Errores</span><strong data-final-wrong>0</strong></div>
        </div>
        <p class="lead">Nivel: <strong data-final-level>Aprendiz</strong></p>
        <div class="progress-track"><div class="progress-fill" data-final-progress-fill></div></div>
        <p class="muted" data-final-progress-label>0/15 retos</p>
        <p class="muted" data-final-tip>Completa retos para subir de nivel.</p>
      </aside>
    </section>

    <section class="grid">
      <article class="card accent-blue full wheel-panel">
        <header class="card-header"><span class="card-index" aria-hidden="true">01</span><h2>Ruleta de categorias</h2></header>
        <div class="lesson-content wheel-wrap">
          <canvas id="wheelCanvas" width="320" height="320" aria-label="Ruleta de evaluacion"></canvas>
          <button class="nav-btn primary-btn" type="button" data-spin>Girar ruleta</button>
        </div>
      </article>
      <article class="card accent-green full final-panel">
        <header class="card-header"><span class="card-index" aria-hidden="true">02</span><h2>Reto actual</h2></header>
        <div data-final-question></div>
      </article>
      <article class="card accent-yellow full">
        <header class="card-header"><span class="card-index" aria-hidden="true">03</span><h2>Historial</h2></header>
        <div data-history></div>
      </article>
    </section>

    <footer class="footer-nav">
      <div class="footer-links">
        <a class="nav-btn warning-btn" href="./clase${MODULE_DEFS.length}.html">Volver al ultimo modulo</a>
        <a class="nav-btn primary-btn" href="./index.html">Inicio</a>
      </div>
      <p class="footer-copy">AULA VIRTUAL Finstruvial | ${escapeHtml(COURSE_INFO.name)}</p>
    </footer>
  </main>
  <script src="./curso-app.js?v=${CACHE_BUST.js}"></script>
</body>
</html>`;
}

// Activities & quizzes
const ACTIVITIES = {
  1: {
    scenario: {
      text: "Inicias el Módulo 1 del curso. En una zona escolar varios peatones cruzan fuera del paso. Que accion priorizas?",
      options: [
        { text: "Acelerar para despejar la zona", result: "Aumenta el riesgo en zona vulnerable.", points: 0 },
        { text: "Reducir velocidad, ceder el paso y orientar el cruce seguro", result: "Correcto. Proteccion de actores vulnerables.", points: 2 },
        { text: "Tocar bocina de forma continua", result: "Genera estres sin resolver el riesgo.", points: 0 },
      ],
    },
    game: {
      type: "truefalse",
      prompt: "Verdadero o falso sobre fundamentos de seguridad vial.",
      statements: [
        { text: "El curso esta dirigido a peatones, ciclistas y comunidad en general.", correct: true, explanation: "Publico objetivo del programa." },
        { text: "El Sistema Seguro busca que ninguna muerte en la via sea aceptable.", correct: true, explanation: "Enfoque ANSV." },
        { text: "La responsabilidad vial es solo del conductor.", correct: false, explanation: "Es compartida." },
        { text: "Peatones y ciclistas son actores vulnerables.", correct: true, explanation: "Alta exposicion al riesgo." },
      ],
    },
  },
  2: {
    scenario: {
      text: "Un ciclista circula por la calzada sin casco en zona urbana. Que norma y principio aplican?",
      options: [
        { text: "No hay norma para ciclistas en ciudad", result: "Ley 769 regula deberes del ciclista.", points: 0 },
        { text: "Recordar deberes del CNT y proteccion de actores vulnerables", result: "Correcto. Marco normativo no motorizado.", points: 2 },
        { text: "Solo aplica si hay agente de transito presente", result: "La norma aplica siempre.", points: 0 },
      ],
    },
    game: {
      type: "sort",
      prompt: "Ordena jerarquia normativa basica del transito.",
      steps: [
        "Ley 769 de 2002 — Codigo Nacional de Transito",
        "Ley 2251 de 2022 — Ley Julian Esteban",
        "Decreto 1079 de 2015 — Sector transporte",
        "Resoluciones y manuales de senalizacion",
      ],
    },
  },
  3: {
    scenario: {
      text: "Debes cruzar una avenida con semaforo en rojo para peatones pero hay un hueco sin vehiculos.",
      options: [
        { text: "Cruzar rapido porque no vienen carros", result: "Incumple deber del peatón y aumenta riesgo.", points: 0 },
        { text: "Esperar senal favorable y usar paso peatonal", result: "Correcto. Peaton seguro.", points: 2 },
        { text: "Cruzar mirando el celular", result: "Distraccion peligrosa.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona deberes del peatón.",
      items: [
        { text: "Usar cruces peatonales", correct: true, explanation: "Ley 769." },
        { text: "Cruzar por cualquier punto sin mirar", correct: false, explanation: "Conducta insegura." },
        { text: "Respetar semaforos peatonales", correct: true, explanation: "Senalizacion." },
        { text: "Circular por la calzada cuando hay anden", correct: false, explanation: "Debe usar anden." },
        { text: "Mantener atencion al entorno", correct: true, explanation: "Autocuidado." },
      ],
    },
  },
  4: {
    scenario: {
      text: "Vas en bicicleta de noche sin luces ni elementos reflectivos.",
      options: [
        { text: "Continuar si conoces la ruta", result: "Baja visibilidad aumenta riesgo.", points: 0 },
        { text: "Usar luces, reflectivos y casco; circular por infraestructura ciclista", result: "Correcto. Ciclista seguro.", points: 2 },
        { text: "Circular en sentido contrario para ver mejor los carros", result: "Aumenta probabilidad de choque frontal.", points: 0 },
      ],
    },
    game: {
      type: "matchcolor",
      prompt: "Asocia elemento con funcion del ciclista seguro.",
      pairs: [
        { situation: "Casco certificado", color: "Proteccion" },
        { situation: "Luces delantera y trasera", color: "Visibilidad" },
        { situation: "Ciclorruta o calzada derecha", color: "Infraestructura" },
        { situation: "Senales con la mano", color: "Comunicacion" },
      ],
      colors: ["Proteccion", "Visibilidad", "Infraestructura", "Comunicacion"],
    },
  },
  5: {
    scenario: {
      text: "En obra vial desaparecio la señalizacion peatonal temporal. Que haces?",
      options: [
        { text: "Cruzar igual porque ya conoces el lugar", result: "Falta de señalizacion aumenta riesgo.", points: 0 },
        { text: "Buscar ruta alterna segura o esperar condiciones claras", result: "Correcto. Infraestructura y señalizacion.", points: 2 },
        { text: "Correr entre vehiculos", result: "Conducta de alto riesgo.", points: 0 },
      ],
    },
    game: {
      type: "identify",
      prompt: "Selecciona elementos de infraestructura para actores no motorizados.",
      items: [
        { text: "Andenes", correct: true, explanation: "Espacio peatonal." },
        { text: "Ciclorrutas", correct: true, explanation: "Movilidad ciclista." },
        { text: "Pasos peatonales", correct: true, explanation: "Cruces seguros." },
        { text: "Solo autopistas", correct: false, explanation: "No es infraestructura vulnerable." },
        { text: "Rampas de accesibilidad", correct: true, explanation: "Movilidad reducida." },
      ],
    },
  },
};

const QUIZZES = {
  1: [
    { text: "El curso Actores Viales No Motorizados esta dirigido principalmente a:", options: ["Solo conductores profesionales", "Peatones, ciclistas y comunidad en general", "Solo agentes de transito"], correct: 1, explanation: "Publico objetivo del curso." },
    { text: "El Sistema Seguro parte de la premisa de que:", options: ["Algunas muertes en la via son aceptables", "Ninguna muerte en las vias es aceptable", "Solo importa la infraestructura"], correct: 1, explanation: "Enfoque Sistema Seguro." },
    { text: "La movilidad activa incluye principalmente:", options: ["Solo automoviles", "Peatones y ciclistas", "Solo transporte masivo"], correct: 1, explanation: "Actores no motorizados." },
    { text: "La Ley Julian Esteban fortalece la proteccion de:", options: ["Solo conductores", "Actores viales vulnerables", "Solo vehiculos de carga"], correct: 1, explanation: "Ley 2251 de 2022." },
    { text: "La responsabilidad compartida implica:", options: ["Solo el Estado responde", "Todos los actores asumen compromisos", "Solo el peatón responde"], correct: 1, explanation: "Sistema Seguro." },
  ],
  2: [
    { text: "El Codigo Nacional de Transito es la Ley:", options: ["769 de 2002", "1503 de 2011", "361 de 1997"], correct: 0, explanation: "Marco normativo base." },
    { text: "Los actores no motorizados incluyen:", options: ["Peatones y ciclistas", "Solo buses", "Solo taxis"], correct: 0, explanation: "Usuarios vulnerables." },
    { text: "Los deberes del actor vial buscan:", options: ["Convivencia y seguridad", "Eximir responsabilidad", "Circular sin normas"], correct: 0, explanation: "CNT." },
    { text: "La Ley Julian Esteban corresponde a:", options: ["2251 de 2022", "769 de 2002", "1079 de 2015"], correct: 0, explanation: "Reforma reciente." },
    { text: "Incumplir normas de transito puede generar:", options: ["Sanciones administrativas", "Exención de responsabilidad", "Ninguna consecuencia"], correct: 0, explanation: "Infracciones y sanciones." },
  ],
  3: [
    { text: "El peatón debe cruzar preferiblemente por:", options: ["Cualquier punto", "Pasos peatonales y cruces", "La mitad de la calzada"], correct: 1, explanation: "Deber del peatón." },
    { text: "Antes de cruzar el peatón debe:", options: ["Mirar ambos sentidos", "Cerrar los ojos", "Correr sin mirar"], correct: 0, explanation: "Autocuidado." },
    { text: "En semáforo peatonal en rojo:", options: ["Se debe esperar", "Se puede cruzar si hay prisa", "Solo mirar el celular"], correct: 0, explanation: "Señalizacion." },
    { text: "El peatón vulnerable requiere:", options: ["Mayor proteccion en la via", "Menos normas", "Circular por calzada"], correct: 0, explanation: "Sistema Seguro." },
    { text: "Usar el celular al cruzar:", options: ["Es factor de distraccion", "Mejora la seguridad", "Es obligatorio"], correct: 0, explanation: "Factor de riesgo." },
  ],
  4: [
    { text: "Elemento obligatorio recomendado para ciclista:", options: ["Casco", "Audifonos", "Parlante"], correct: 0, explanation: "Proteccion personal." },
    { text: "De noche el ciclista debe usar:", options: ["Luces y reflectivos", "Solo ropa oscura", "Nada especial"], correct: 0, explanation: "Visibilidad." },
    { text: "El ciclista debe circular:", options: ["Por la derecha o ciclorruta", "En sentido contrario", "Por el centro siempre"], correct: 0, explanation: "Norma basica." },
    { text: "Señalizar giros con la mano:", options: ["Ayuda a prevenir siniestros", "Es opcional sin valor", "Esta prohibido"], correct: 0, explanation: "Comunicacion vial." },
    { text: "Respetar semaforos y señales:", options: ["Es deber del ciclista", "No aplica a bicicletas", "Solo en carretera"], correct: 0, explanation: "CNT." },
  ],
  5: [
    { text: "Las ciclorrutas estan diseñadas para:", options: ["Ciclistas", "Solo peatones", "Solo motos"], correct: 0, explanation: "Infraestructura ciclista." },
    { text: "Los andenes son para:", options: ["Peatones", "Vehiculos", "Estacionamiento"], correct: 0, explanation: "Espacio peatonal." },
    { text: "Señales reglamentarias son de cumplimiento:", options: ["Obligatorio", "Opcional", "Solo informativo"], correct: 0, explanation: "Senalizacion." },
    { text: "El exceso de velocidad:", options: ["Aumenta gravedad del impacto", "Siempre mejora seguridad", "No afecta peatones"], correct: 0, explanation: "Factor de riesgo." },
    { text: "La prevencion del riesgo busca:", options: ["Identificar y controlar factores de riesgo", "Eliminar toda norma", "Aumentar velocidad"], correct: 0, explanation: "Autocuidado." },
  ],
};

function jsString(v) {
  return JSON.stringify(v);
}

function serializeClassData(classData) {
  const lines = ["const classData = {"];
  for (const [id, d] of Object.entries(classData)) {
    lines.push(`  ${id}: {`);
    lines.push(`    title: ${jsString(d.title)},`);
    lines.push(`    quiz: ${JSON.stringify(d.quiz, null, 4).replace(/^/gm, "    ").trim()},`);
    lines.push(`    scenario: ${JSON.stringify(d.scenario, null, 4).replace(/^/gm, "    ").trim()},`);
    lines.push(`    game: ${JSON.stringify(d.game, null, 4).replace(/^/gm, "    ").trim()}`);
    lines.push(`  },`);
  }
  lines.push("};");
  return lines.join("\n");
}

function serializeFinalQuestions(questions) {
  const lines = ["const finalQuestions = ["];
  for (const q of questions) {
    lines.push(
      `  { category: ${jsString(q.category)}, text: ${jsString(q.text)}, options: ${jsString(q.options)}, correct: ${q.correct} },`,
    );
  }
  lines.push("];");
  return lines.join("\n");
}

function patchCursoApp(classData, finalQuestions) {
  const enginePath = path.join(ROOT, "curso-app.js");
  let engine = fs.readFileSync(enginePath, "utf8");
  const tailStart = engine.indexOf("\nlet currentScore = 0;");
  const tail = tailStart >= 0 ? engine.slice(tailStart) : "";

  const head = `const COURSE_PROGRESS_VERSION = "actores-viales-v5";
const STORAGE_PREFIX = "curso-actores-viales";
const CLASS_KEYS = ${jsString(MODULE_DEFS.map((m) => String(m.id)))};

${serializeClassData(classData)}

${serializeFinalQuestions(finalQuestions)}
`;

  fs.writeFileSync(enginePath, head + tail, "utf8");

  // patch initFinalEvaluation categories if present
  engine = fs.readFileSync(enginePath, "utf8");
  const catBlock = `const categories = ${jsString(FINAL_CATEGORIES)};`;
  if (/const categories = \[/.test(engine)) {
    engine = engine.replace(/const categories = \[[\s\S]*?\];/, catBlock);
  }
  const colors = FINAL_CATEGORIES.map(() => `"#1d4ed8"`).join(", ");
  if (/const colors = \[/.test(engine)) {
    engine = engine.replace(/const colors = \[[\s\S]*?\];/, `const colors = [${colors}];`);
  }
  fs.writeFileSync(enginePath, engine, "utf8");
}

function main() {
  ensureDocxExtracted();
  const blocks = parseDocumentInOrder();
  const parsed = splitIntoModules(blocks);
  const { cardsByModule, tailBlocks } = buildCardsByModule(parsed);

  const indexExtra = tailToIndexExtra(tailBlocks);
  const classData = {};
  const finalQuestions = [];
  const report = { course: COURSE_INFO.name, modules: [] };

  for (const mod of MODULE_DEFS) {
    const cards = prepareCardsWithImages(mod.id, cardsByModule[mod.id] || []);
    const quiz = QUIZZES[mod.id];
    const category = FINAL_CATEGORIES[mod.id - 1];
    for (const q of quiz) finalQuestions.push({ category, ...q });

    classData[mod.id] = {
      title: mod.short,
      quiz,
      scenario: ACTIVITIES[mod.id].scenario,
      game: ACTIVITIES[mod.id].game,
    };

    const fullMod = {
      ...mod,
      title: mod.title,
    };

    fs.writeFileSync(
      path.join(ROOT, `clase${mod.id}.html`),
      buildClassPage(fullMod, cards),
      "utf8",
    );

    report.modules.push({
      id: mod.id,
      title: fullMod.title,
      cards: cards.length,
      quiz: quiz.length,
      images: (cards.map((c) => c.body).join("").match(/card-image-placeholder/g) || []).length,
    });
  }

  fs.writeFileSync(path.join(ROOT, "index.html"), buildIndex(indexExtra), "utf8");
  fs.writeFileSync(path.join(ROOT, "evaluacion-final.html"), buildEvalFinal(), "utf8");

  patchCursoApp(classData, finalQuestions);

  const clase6Path = path.join(ROOT, "clase6.html");
  if (fs.existsSync(clase6Path)) {
    fs.unlinkSync(clase6Path);
    console.log("Eliminado: clase6.html (curso ahora tiene 5 modulos)");
  }

  fs.writeFileSync(
    path.join(ROOT, "scripts", "build-report.json"),
    JSON.stringify(report, null, 2),
    "utf8",
  );

  const exportMd = {
    course: COURSE_INFO,
    modules: MODULE_DEFS.map((m) => ({
      ...m,
      title: m.title,
      cards: (cardsByModule[m.id] || []).map((c) => ({
        title: c.title,
        bodyText: c.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      })),
    })),
  };
  fs.writeFileSync(
    path.join(ROOT, "CONTENIDO_CURSO_ACTORES_VIALES.md"),
    `# ${COURSE_INFO.name}\n\nCurso generado desde Guía del estudiante (docx). Introducción + 5 módulos temáticos. Contenido ampliado en módulos 3–5 del programa. Marcos de imagen en assets/img/.\n\n` +
      exportMd.modules
        .map(
          (m) =>
            `## ${m.title || "Modulo " + m.id}\n\n` +
            m.cards.map((c, i) => `### Card ${i + 1}: ${c.title}\n\n${c.bodyText}\n`).join("\n"),
        )
        .join("\n"),
    "utf8",
  );

  console.log("Curso generado:", COURSE_INFO.name);
  console.log(JSON.stringify(report, null, 2));
}

main();
