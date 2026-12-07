/**
 * Restaura "Mod. N" en los menús de módulo (revierte patch-module-nav-descriptions).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const course = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "course-data.json"), "utf8"));

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function patchFile(filePath) {
  let html = fs.readFileSync(filePath, "utf8");
  if (!html.includes("nav-module-menu-label")) return false;
  let changed = false;

  for (const mod of course.modules) {
    const label = mod.navLabel;
    const desc = mod.short;
    const re = new RegExp(
      `(<details class="nav-module-dropdown" data-module="${mod.id}"[^>]*>\\s*<summary class="nav-dropdown-toggle)([^>]*)(>\\s*)<span class="nav-module-menu-label">${escapeRegex(desc)}</span>\\s*`,
      "g",
    );
    html = html.replace(re, (full, open, attrs, gt) => {
      changed = true;
      const attrsClean = attrs.replace(/\s*title="[^"]*"/, "");
      return `${open}${attrsClean}${gt}${label} `;
    });
  }

  if (changed) fs.writeFileSync(filePath, html, "utf8");
  return changed;
}

let count = 0;
for (const name of fs.readdirSync(ROOT)) {
  if (!name.endsWith(".html")) continue;
  if (patchFile(path.join(ROOT, name))) count += 1;
}

console.log(`Nav restaurado en ${count} archivo(s).`);
