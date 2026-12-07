/** Copia imagenes de las carpetas fuente al proyecto del curso. */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_BASE = "C:/ESCRITORIO/Desktop/sitios/cotransvial.com.co/CURSOS/mercancias peligrosas";

const MAP = [
  ["clase 1/NORMATIVIDAD.jpeg", "assets/img/clase1/normatividad.jpeg"],
  ["clase 1/MERCANCIAS.jpeg", "assets/img/clase1/mercancias.jpeg"],
  ["clase 1/EXPLOSIVOS.jpeg", "assets/img/clase3/explosivos.jpeg"],
  ["CLASE2/CLASIFICACION.jpeg", "assets/img/clase2/clasificacion.jpeg"],
  ["CLASE2/DEFINICION.jpeg", "assets/img/clase2/definicion.jpeg"],
  ["CLASE2/CLASE 2.png", "assets/img/clase4/gas-clase2.png"],
  ["clase 3/inflamable.jpeg", "assets/img/clase5/inflamable.jpeg"],
  ["clase 3/cisterna.jpeg", "assets/img/clase5/cisterna.jpeg"],
  ["clase 4/solidos inflamables.png", "assets/img/clase6/solidos-inflamables.png"],
  ["clase 5/comburente.jpeg", "assets/img/clase7/comburente.jpeg"],
  ["clase 6/toxico.png", "assets/img/clase7/toxico.png"],
  ["clase 7/radioactiva.jpeg", "assets/img/clase8/radioactiva.jpeg"],
  ["clase 8/corrosivo.png", "assets/img/clase8/corrosivo.png"],
  ["clase 7/emergencia.jpeg", "assets/img/clase9/emergencia.jpeg"],
  ["aspectos generales/mercancias.png", "assets/img/modulos/modulo-1-general.jpg"],
  ["clase 1/CLASIFICACION.png", "assets/img/modulos/modulo-2-sga.jpg"],
  ["clase 1/EXPLOSIVOS.jpeg", "assets/img/modulos/modulo-3-explosivos.jpg"],
  ["CLASE2/CLASE 2.png", "assets/img/modulos/modulo-4-gases.jpg"],
  ["clase 3/inflamable.jpeg", "assets/img/modulos/modulo-5-liquidos.jpg"],
  ["clase 4/solidos inflamables.png", "assets/img/modulos/modulo-6-solidos.jpg"],
  ["clase 6/toxico2.png", "assets/img/modulos/modulo-7-toxicos.jpg"],
  ["clase 8/corrosivo.png", "assets/img/modulos/modulo-8-corrosivos.jpg"],
  ["guia de emergencias_8.png", "assets/img/modulos/modulo-9-emergencias.jpg"],
];

let copied = 0;
for (const [rel, dest] of MAP) {
  const src = path.join(SRC_BASE, rel);
  const out = path.join(ROOT, dest);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, out);
    copied++;
    console.log("OK", dest);
  } else {
    console.warn("MISSING", src);
  }
}
console.log(`Copiadas ${copied}/${MAP.length} imagenes.`);
