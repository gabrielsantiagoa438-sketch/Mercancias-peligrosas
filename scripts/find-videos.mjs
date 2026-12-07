import fs from "fs";
const j = JSON.parse(
  fs.readFileSync(
    "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json",
    "utf8",
  ),
);
for (const l of j.lessons) {
  const c = l.post_content || "";
  if (/video|youtu|iframe|embed|vimeo/i.test(c) || /video/i.test(l.post_title)) {
    console.log("---", l.post_title, "---");
    console.log(c.slice(0, 800));
    console.log("");
  }
}
