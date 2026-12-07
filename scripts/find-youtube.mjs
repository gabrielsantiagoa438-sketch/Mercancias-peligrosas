import fs from "fs";
const j = JSON.parse(
  fs.readFileSync(
    "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json",
    "utf8",
  ),
);
const yt = [];
function scan(html, src) {
  if (!html) return;
  const re =
    /(?:href=["']|src=["'])?(https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)[^"'<\s]+)/gi;
  let m;
  while ((m = re.exec(html))) {
    yt.push({ src, url: m[1] });
  }
}
scan(j.courses[0].post_content, "course intro");
for (const l of j.lessons) scan(l.post_content, l.post_title);
console.log(JSON.stringify(yt, null, 2));
