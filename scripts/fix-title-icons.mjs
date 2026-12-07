import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export function stripTitleEmoji(text) {
  let s = (text || "").normalize("NFC");
  s = s.replace(/\d\uFE0F?\u20E3\s*/gu, "");
  s = s.replace(/^\uFE0F+\s*/u, "");
  s = s.replace(/^️\s*/u, "");
  const lead =
    /^[\s\uFE0E\uFE0F\u200D]*(?:[\u{1F300}-\u{1FAFF}]|[\u{2600}-\u{27BF}]|\u2139)\s*/u;
  while (lead.test(s)) {
    s = s.replace(lead, "");
  }
  s = s.replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2139]+$/gu, "");
  return s.replace(/\s+/g, " ").trim();
}

function cleanHeadingsInHtml(html) {
  return html.replace(
    /(<h[1-4][^>]*>)([\s\S]*?)(<\/h[1-4]>)/gi,
    (match, open, inner, close) => {
      const needsClean =
        /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2139\uFE0F\u20E3️]/u.test(inner) ||
        /^\s*\uFE0F/u.test(inner.replace(/<[^>]+>/g, ""));
      if (!needsClean) return match;

      const cleanedInner = inner.replace(/([^<]+)/g, (textPart) => {
        if (!textPart.trim()) return textPart;
        return stripTitleEmoji(textPart);
      });
      if (cleanedInner === inner) return match;
      return `${open}${cleanedInner}${close}`;
    },
  );
}

let changed = 0;
for (let i = 1; i <= 8; i++) {
  const file = path.join(ROOT, `clase${i}.html`);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, "utf8");
  const after = cleanHeadingsInHtml(before);
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    changed += 1;
    console.log(`Fixed: clase${i}.html`);
  }
}

console.log(changed ? `Done: ${changed} archivos actualizados.` : "No changes needed.");
