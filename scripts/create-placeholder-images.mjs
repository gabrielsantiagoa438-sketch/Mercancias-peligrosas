import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MANIFEST = path.join(__dirname, "image-manifest.json");
const SOURCE_IMAGE = path.join(ROOT, "portada.jpg");

function ensurePlaceholderFiles() {
  if (!fs.existsSync(MANIFEST)) {
    console.error("Falta scripts/image-manifest.json. Ejecuta scaffold-image-frames.mjs primero.");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const source = fs.existsSync(SOURCE_IMAGE) ? SOURCE_IMAGE : null;

  if (!source) {
    console.warn("Aviso: no se encontro portada.jpg; se crearan archivos vacios minimos.");
  }

  let created = 0;
  let skipped = 0;

  for (const slot of manifest.slots || []) {
    const rel = slot.path.replace(/\//g, path.sep);
    const abs = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });

    if (fs.existsSync(abs)) {
      skipped += 1;
      continue;
    }

    if (source) {
      fs.copyFileSync(source, abs);
    } else {
      fs.writeFileSync(abs, MINIMAL_JPEG);
    }
    created += 1;
    console.log("Creado:", slot.path);
  }

  console.log(`Placeholders listos: ${created} creados, ${skipped} ya existian.`);
}

const MINIMAL_JPEG = Buffer.from(
  "/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k=",
  "base64",
);

ensurePlaceholderFiles();
