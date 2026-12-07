import fs from "fs";
const raw = fs.readFileSync(
  "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json",
  "utf8",
);
const idx = raw.indexOf("youtu");
let n = 0;
let pos = 0;
while ((pos = raw.indexOf("youtu", pos)) !== -1 && n < 25) {
  console.log(raw.slice(pos, pos + 120));
  pos += 5;
  n++;
}
