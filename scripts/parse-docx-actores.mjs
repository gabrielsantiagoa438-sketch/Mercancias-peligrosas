/**
 * Extrae texto e imágenes del docx "Guía del estudiante" en orden.
 * Uso: node scripts/parse-docx-actores.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOCX =
  process.env.DOCX_PATH ||
  "C:/Users/walte/Downloads/1.2 CURSO PARA ACTORES  Guia del estudiante.docx";
const EXTRACT_DIR = path.join(ROOT, "_docx_extract", "unpacked");

function decodeXml(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function getRelMap() {
  const relsPath = path.join(EXTRACT_DIR, "word", "_rels", "document.xml.rels");
  const relsXml = fs.readFileSync(relsPath, "utf8");
  const map = {};
  for (const m of relsXml.matchAll(
    /<Relationship[^>]+Id="([^"]+)"[^>]+Target="([^"]+)"/g,
  )) {
    map[m[1]] = m[2].replace(/^\.\.\//, "");
  }
  return map;
}

function parseDocument() {
  const xml = fs.readFileSync(path.join(EXTRACT_DIR, "word", "document.xml"), "utf8");
  const relMap = getRelMap();
  const blocks = [];

  const pRegex = /<w:p[\s>][\s\S]*?<\/w:p>/g;
  let pm;
  while ((pm = pRegex.exec(xml))) {
    const p = pm[0];
    const pStyle = (p.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || "";
    const texts = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)]
      .map((x) => decodeXml(x[1]))
      .join("");
    const isList = /<w:numPr>/.test(p);
    const ilvl = Number((p.match(/<w:ilvl w:val="(\d+)"/) || [])[1] || 0);
    const images = [];
    for (const im of p.matchAll(/r:embed="(rId\d+)"/g)) {
      const target = relMap[im[1]];
      if (target && target.includes("media/")) {
        images.push(path.basename(target));
      }
    }
    if (texts.trim() || images.length) {
      blocks.push({ type: "p", pStyle, text: texts.trim(), isList, ilvl, images });
    }
  }

  // tables
  const tRegex = /<w:tbl[\s>][\s\S]*?<\/w:tbl>/g;
  let tm;
  while ((tm = tRegex.exec(xml))) {
    const tbl = tm[0];
    const rows = [];
    for (const row of tbl.matchAll(/<w:tr[\s>][\s\S]*?<\/w:tr>/g)) {
      const cells = [];
      for (const cell of row[0].matchAll(/<w:tc[\s>][\s\S]*?<\/w:tc>/g)) {
        const cellText = [...cell[0].matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)]
          .map((x) => decodeXml(x[1]))
          .join(" ")
          .trim();
        cells.push(cellText);
      }
      if (cells.some(Boolean)) rows.push(cells);
    }
    if (rows.length) blocks.push({ type: "table", rows });
  }

  return blocks;
}

async function main() {
  if (!fs.existsSync(path.join(EXTRACT_DIR, "word", "document.xml"))) {
    const out = path.join(ROOT, "_docx_extract");
    fs.mkdirSync(out, { recursive: true });
    const zipPath = path.join(out, "source.zip");
    fs.copyFileSync(DOCX, zipPath);
    const { execSync } = await import("child_process");
    execSync(
      `powershell -NoProfile -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${path.join(out, "unpacked")}' -Force"`,
      { stdio: "inherit" },
    );
  }

  const blocks = parseDocument();
  const outJson = path.join(ROOT, "scripts", "docx-actores-raw.json");
  fs.writeFileSync(outJson, JSON.stringify(blocks, null, 2), "utf8");

  const textOnly = blocks.filter((b) => b.type === "p" && b.text);
  console.log(`Blocks: ${blocks.length}, paragraphs with text: ${textOnly.length}`);
  console.log("\n--- First 100 paragraphs ---\n");
  textOnly.slice(0, 100).forEach((b, i) => {
    const img = b.images?.length ? ` [IMG:${b.images.join(",")}]` : "";
    console.log(`${String(i + 1).padStart(3)} | ${b.pStyle.slice(0, 15).padEnd(15)} | ${b.text.slice(0, 100)}${img}`);
  });

  const moduleHints = textOnly.filter(
    (b) =>
      /^(MÓDULO|MODULO|UNIDAD|CAPÍTULO|CAPITULO)\s*\d/i.test(b.text) ||
      /^Módulo\s*\d/i.test(b.text) ||
      b.pStyle.toLowerCase().includes("heading"),
  );
  console.log("\n--- Possible module/heading markers ---\n");
  moduleHints.slice(0, 60).forEach((b, i) => {
    console.log(`${i + 1}. [${b.pStyle}] ${b.text.slice(0, 120)}`);
  });

  console.log(`\nWritten: ${outJson}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
