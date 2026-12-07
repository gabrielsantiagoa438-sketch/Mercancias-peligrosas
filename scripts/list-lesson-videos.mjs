import fs from "fs";
const j = JSON.parse(
  fs.readFileSync(
    "c:/Users/walte/Downloads/masteriyo-courses-export-1-2026-06-14-16-27-42.json",
    "utf8",
  ),
);
function youtubeId(url) {
  if (!url) return null;
  const m =
    url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) ||
    url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
}
for (const l of j.lessons) {
  const url = l.postmeta?._video_source_url?.[0];
  if (url) {
    const section = j.sections.find((s) => Number(s.ID) === Number(l.post_parent));
    console.log({
      module: section?.post_title?.slice(0, 50),
      lesson: l.post_title?.slice(0, 60),
      url,
      id: youtubeId(url),
    });
  }
}
// also links in content
for (const l of j.lessons) {
  const c = l.post_content || "";
  const re = /https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)[^"<\s]*/g;
  let m;
  while ((m = re.exec(c))) {
    console.log("content-link", l.post_title?.slice(0, 40), m[0]);
  }
}
