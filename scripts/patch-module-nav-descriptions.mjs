/**
 * Reemplaza "Mod. N" por la descripción (short) en los menús de módulo del escritorio.
 * Uso: node scripts/patch-module-nav-descriptions.mjs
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
  if (!html.includes("nav-module-dropdown")) return false;
  let changed = false;

  for (const mod of course.modules) {
    const label = mod.navLabel;
    const desc = mod.short;
    const summaryRe = new RegExp(
      `(<details class="nav-module-dropdown" data-module="${mod.id}"[^>]*>\\s*<summary class="nav-dropdown-toggle[^"]*")([^>]*)>(\\s*)${escapeRegex(label)}\\s*`,
      "g",
    );
    const next = html.replace(summaryRe, (full, open, attrs, space) => {
      changed = true;
      let nextAttrs = attrs;
      if (!/\btitle=/.test(nextAttrs)) {
        nextAttrs += ` title="${label.replace(/"/g, "&quot;")}"`;
      }
      return `${open}${nextAttrs}>${space}<span class="nav-module-menu-label">${desc}</span> `;
    });
    html = next;

    const alreadyWrapped = new RegExp(
      `data-module="${mod.id}"[\\s\\S]*?<span class="nav-module-menu-label">${escapeRegex(desc)}</span>`,
    );
    if (alreadyWrapped.test(html)) changed = true;
  }

  if (changed) fs.writeFileSync(filePath, html, "utf8");
  return changed;
}

let count = 0;
for (const name of fs.readdirSync(ROOT)) {
  if (!name.endsWith(".html")) continue;
  if (patchFile(path.join(ROOT, name))) count += 1;
}

console.log(`Nav actualizado en ${count} archivo(s).`);
