/**
 * Genera normatividad.html a partir del encabezado de material-descargable + contenido normativo.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = path.join(ROOT, "material-descargable.html");
const outPath = path.join(ROOT, "normatividad.html");

function capsWeb(href, label) {
  return `<a class="normativa-capsule normativa-capsule--web" href="${href}" target="_blank" rel="noopener noreferrer"><span class="normativa-capsule-tag" aria-hidden="true">Web</span><span class="normativa-capsule-label">${label}</span></a>`;
}

function capsPdf(href, label) {
  return `<a class="normativa-capsule normativa-capsule--pdf" href="${href}" target="_blank" rel="noopener noreferrer"><span class="normativa-capsule-tag" aria-hidden="true">PDF</span><span class="normativa-capsule-label">${label}</span></a>`;
}

function capsRow(capsules) {
  if (!capsules.length) return "";
  return `<div class="normativa-source-capsules" role="group" aria-label="Fuentes oficiales">\n${capsules.join("\n")}\n</div>`;
}

function normEntry(title, paragraphs, capsules) {
  const body = paragraphs.map((p) => `<p>${p}</p>`).join("\n");
  return `
          <div class="normativa-entry">
            <h3>${title}</h3>
            ${body}
            ${capsRow(capsules)}
          </div>`;
}

const NTC_DIR = path.join(ROOT, "assets", "documentos", "normas-tecnicas");

function parseNtcId(fileName) {
  const stem = fileName.replace(/\.pdf$/i, "").replace(/\s*\(\d+\)\s*$/i, "");
  const match = stem.match(/^NTC[- ]?(\d+(?:-\d+)?)/i);
  return match ? match[1] : stem;
}

function ntcDescription(id) {
  if (id.startsWith("4702-")) {
    const part = id.split("-")[1];
    const parts = {
      "1": "Envases y embalajes · clase 1 (explosivos).",
      "2": "Envases y embalajes · clase 2 (gases).",
      "3": "Envases y embalajes · clase 3 (líquidos inflamables).",
      "4": "Envases y embalajes · clase 4 (sólidos inflamables).",
      "5": "Envases y embalajes · clase 5 (oxidantes y peróxidos).",
      "6": "Envases y embalajes · clase 6 (tóxicas e infecciosas).",
      "7": "Envases y embalajes · clase 7 (material radiactivo).",
      "8": "Envases y embalajes · clase 8 (corrosivas).",
      "9": "Envases y embalajes · clase 9 (mercancías peligrosas varias).",
    };
    return parts[part] || `Envases y embalajes · parte ${part}.`;
  }
  const descriptions = {
    "1692": "Clasificación, etiquetado y rotulado; comunicación de riesgo de transporte.",
    "4435": "Preparación de hojas de seguridad para materiales.",
    "4532": "Elaboración de la tarjeta de emergencia de transporte.",
    "3853": "Equipo, accesorios, manejo y transporte de GLP.",
    "2801": "Transporte de líquidos inflamables (referencia clase 3).",
    "2880": "Transporte de gases inflamables (división 2.1).",
    "3966": "Transporte de mercancías peligrosas clase 1 (explosivos).",
    "3967": "Transporte de mercancías peligrosas clase 4.",
    "3968": "Transporte de mercancías peligrosas clase 5.",
    "3969": "Transporte de mercancías peligrosas clase 6.",
    "3970": "Transporte de mercancías peligrosas clase 7.",
    "3971": "Transporte de mercancías peligrosas clase 8.",
    "3972": "Transporte de mercancías peligrosas clase 9.",
  };
  return descriptions[id] || "Norma técnica colombiana aplicable al transporte de mercancías peligrosas.";
}

function ntcSortValue(fileName) {
  const id = parseNtcId(fileName);
  const [mainStr, subStr] = id.split("-");
  const main = parseInt(mainStr, 10);
  const sub = subStr ? parseInt(subStr, 10) : 0;
  if (main === 1692) return 10;
  if (main === 4435) return 20;
  if (main === 4532) return 30;
  if (main === 4702) return 100 + sub;
  if (main === 3966) return 200;
  if (main === 2880) return 210;
  if (main === 2801) return 220;
  if (main >= 3967 && main <= 3972) return 230 + (main - 3967);
  if (main === 3853) return 300;
  return 9000 + main;
}

function buildNtcTableBody() {
  if (!fs.existsSync(NTC_DIR)) {
    console.warn("No se encontró:", NTC_DIR);
    return "";
  }
  const files = fs.readdirSync(NTC_DIR).filter((f) => /\.pdf$/i.test(f));
  files.sort((a, b) => ntcSortValue(a) - ntcSortValue(b));
  return files
    .map((file) => {
      const id = parseNtcId(file);
      const label = `NTC ${id}`;
      const href = `./assets/documentos/normas-tecnicas/${encodeURIComponent(file)}`;
      return `<tr>
                <th scope="row">${label}</th>
                <td>${ntcDescription(id)}</td>
                <td class="normativa-table-pdf">${capsPdf(href, "Abrir PDF")}</td>
              </tr>`;
    })
    .join("\n              ");
}

const ntcPdfFiles = fs.existsSync(NTC_DIR)
  ? fs.readdirSync(NTC_DIR).filter((f) => /\.pdf$/i.test(f))
  : [];
const ntcTableBody = buildNtcTableBody();

const content = `
    <section class="hero">
      <article class="hero-card lesson-content normativa-hero">
        <span class="eyebrow">Marco legal · Colombia</span>
        <h1>Transporte terrestre de mercancías peligrosas</h1>
        <p class="lead">Guía normativa para capacitación, despacho e inspección de operaciones por carretera. Corte de consulta: 10 de noviembre de 2026.</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a>
          <a class="nav-btn primary-btn" href="./material-descargable.html">Biblioteca PDF del curso</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Consulta rápida</span>
        <p><strong>Decreto 1079</strong> — sección 2.2.1.7.8</p>
        <p><strong>Resolución 1223</strong> — curso 60 h</p>
        <p><strong>NTC</strong> — rotulado y envases</p>
        <p class="muted">Web y PDF en cápsulas separadas debajo de cada norma.</p>
      </aside>
    </section>

    <section class="grid normativa-grid" aria-label="Marco normativo mercancías peligrosas">

      <article class="card accent-blue full normativa-card">
        <h2>1. Árbol normativo</h2>
        <p class="normativa-lead">Relación jerárquica de las principales ramas legales que aplican al transporte por carretera de mercancías peligrosas.</p>
        <div class="normativa-tree-grid">
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">①</span> Leyes del sector transporte</h3>
            <ol class="normativa-tree">
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Ley 105 de 1993 y Ley 336 de 1996</p>
                <p class="normativa-tree-desc">Bases del transporte y prioridad de la seguridad.</p>
              </li>
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Ley 769 de 2002</p>
                <p class="normativa-tree-desc">Condiciones generales de tránsito y circulación.</p>
              </li>
              <li class="normativa-tree-node normativa-tree-node--hub">
                <p class="normativa-tree-title">Decreto 1079 de 2015 · sección 2.2.1.7.8</p>
                <p class="normativa-tree-desc">Régimen específico por carretera (núcleo operativo).</p>
                <ul class="normativa-tree normativa-tree--nested" aria-label="Complementos del Decreto 1079">
                  <li><span class="normativa-tree-chip">Decreto 1609 de 2002</span> Antecedente compilado</li>
                  <li><span class="normativa-tree-chip">NTC 1692, 4435, 4532</span> Clasificación y documentación</li>
                  <li><span class="normativa-tree-chip">NTC 4702 · por clase</span> Envases y embalajes</li>
                  <li><span class="normativa-tree-chip">NTC 3853</span> GLP y equipo</li>
                  <li><span class="normativa-tree-chip">Resolución 1223 de 2014</span> Curso obligatorio
                    <span class="normativa-tree-meta">+ Res. 2328 y 5747 (2016) · Res. 20243040051775 (2024)</span>
                  </li>
                </ul>
              </li>
            </ol>
          </div>
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">②</span> Seguridad química en el trabajo</h3>
            <ol class="normativa-chain" aria-label="Cadena normativa SGA">
              <li>Ley 55 de 1993</li>
              <li aria-hidden="true" class="normativa-chain-arrow">→</li>
              <li>Decreto 1496 de 2018</li>
              <li aria-hidden="true" class="normativa-chain-arrow">→</li>
              <li>Resolución 0773 de 2021</li>
            </ol>
            <p class="normativa-tree-desc">Información de peligros, SGA y obligaciones del empleador vinculadas al manejo químico.</p>
          </div>
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">③</span> Residuos y contingencias</h3>
            <ul class="normativa-tree">
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Ley 1252 de 2008</p>
                <p class="normativa-tree-desc">Residuos y desechos peligrosos.</p>
              </li>
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Decreto 1076 de 2015</p>
                <p class="normativa-tree-desc">Gestión de residuos peligrosos (generador, transportador, receptor).</p>
              </li>
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Decreto 1868 de 2021</p>
                <p class="normativa-tree-desc">Plan Nacional de Contingencia.</p>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <article class="card accent-green full normativa-card">
        <h2>2. Leyes y reglamento principal</h2>
        <div class="lesson-content normativa-stack">
          ${normEntry(
            "Ley 105 de 1993 · Bases del sector",
            [
              "Los artículos 2 y 3 fijan la seguridad como prioridad y habilitan la regulación de las condiciones técnicas y de seguridad del servicio. El artículo 9 identifica sujetos del régimen sancionatorio del transporte.",
            ],
            [capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=296", "Gestor normativo · texto oficial")],
          )}
          ${normEntry(
            "Ley 336 de 1996 · Estatuto Nacional de Transporte",
            [
              "El artículo 2 establece la seguridad como prioridad esencial. El estatuto da el marco para la prestación, habilitación, control y sanciones del servicio de transporte. En operaciones de servicio público de carga, léase junto con el régimen de habilitación y operación del Decreto 1079.",
            ],
            [capsWeb("https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=346", "Gestor normativo · texto oficial")],
          )}
          ${normEntry(
            "Ley 769 de 2002 · Código Nacional de Tránsito",
            [
              "Rige las condiciones generales de circulación. Para esta operación interesan, entre otros, los requisitos del vehículo y conductor, la revisión técnico-mecánica cuando corresponda, el SOAT y las restricciones de tránsito aplicables al itinerario.",
            ],
            [
              capsWeb("https://www.secretariasenado.gov.co/senado/basedoc/ley_0769_2002.html", "Texto actualizado · Senado"),
              capsPdf(
                "https://web.mintransporte.gov.co/jspui/bitstream/001/395/1/LEY%20769%20DE%202002.pdf",
                "Repositorio MinTransporte",
              ),
            ],
          )}
          ${normEntry(
            "Decreto 1079 de 2015 · Norma central de consulta",
            [
              "La sección 2.2.1.7.8 regula el manejo y transporte terrestre automotor de mercancías peligrosas por carretera. Abarca a remitente o dueño de la mercancía, destinatario, transportador, conductor y propietario o tenedor del vehículo. Los artículos 2.2.1.7.8.1 y siguientes cubren alcance, condiciones de la carga y del vehículo, obligaciones por actor y control.",
            ],
            [
              capsWeb("https://cancilleria.gov.co/normograma/compilacion/docs/decreto_1079_2015.htm", "Texto consolidado"),
              capsPdf(
                "https://www.dimar.mil.co/sites/default/files/normatividad/Decreto_1079_de_2015_Sector_Transporte.pdf",
                "PDF institucional DIMAR",
              ),
              capsWeb(
                "https://mintransporte.gov.co/documentos/593/decreto-1079-de-2015-unico-reglamentario-del-sector-transporte/",
                "Actualizaciones MinTransporte",
              ),
            ],
          )}
          ${normEntry(
            "Decreto 1609 de 2002 · Antecedente",
            [
              "Introdujo las reglas específicas de manejo y transporte por carretera. Úsese para identificar el origen de los artículos y de sus anexos. Para una inspección o un procedimiento actual, cítese el artículo compilado del Decreto 1079 y revísense sus modificaciones.",
            ],
            [
              capsPdf(
                "https://web.mintransporte.gov.co/jspui/bitstream/001/314/1/DECRETO%201609%20DE%202002.pdf",
                "PDF histórico MinTransporte",
              ),
            ],
          )}
        </div>
      </article>

      <article class="card accent-yellow full normativa-card">
        <h2>3. Curso obligatorio del conductor</h2>
        <div class="lesson-content normativa-stack">
          ${normEntry(
            "Resolución 1223 de 2014 · Norma base",
            [
              "Establece el curso básico, las entidades que pueden impartirlo y las condiciones de certificación. Debe leerse con sus modificaciones.",
            ],
            [capsWeb("https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=87206", "Texto con anotaciones de vigencia")],
          )}
          ${normEntry(
            "Resoluciones 2328 y 5747 de 2016 · Modificaciones",
            [
              "La 2328 modificó el parágrafo 1 del artículo 3 y los artículos 6 y 10. La 5747 volvió a modificar el parágrafo 1 del artículo 3 y el artículo 6. Para el contenido actual de los artículos 5, 6 y 10, aplíquese la reforma de 2024.",
            ],
            [
              capsWeb("https://normograma.sena.edu.co/compilacion/docs/resolucion_mintransporte_2328_2016.htm", "Resolución 2328 · SENA"),
              capsWeb("https://web.mintransporte.gov.co/jspui/handle/001/7900", "Resolución 5747 · repositorio"),
            ],
          )}
          ${normEntry(
            "Resolución 20243040051775 de 2024 · Requisitos de formación",
            [
              "Actualiza los contenidos, la duración y el reporte. El curso inicial tiene una duración mínima de <strong>60 horas</strong> y vigencia de <strong>dos años</strong>. El curso de actualización es de <strong>20 horas</strong>. Después de la primera actualización, esta debe acreditarse anualmente. Si pasan seis meses desde el vencimiento sin actualizar, debe repetirse el curso inicial. Ese plazo no autoriza a transportar con el certificado vencido.",
              "La entidad formadora debe cargar el certificado en SISCONMP dentro de las 24 horas hábiles siguientes a la finalización. La resolución remite a la Resolución 15177 de 2022 de Educación, o su sucesora, para la proporción aplicable cuando se ofrece bajo metodología a distancia con estrategia virtual.",
            ],
            [
              capsPdf(
                "https://www.ins.gov.co/Normatividad/Resoluciones/RESOLUCI%C3%93N%20EXTERNA%2020243040051775%20DE%202024.pdf",
                "PDF oficial de la reforma",
              ),
              capsWeb("https://web.mintransporte.gov.co/sisconmp2/consultascapacitaciones/", "Consultar SISCONMP"),
            ],
          )}
        </div>
        <div class="normativa-table-wrap">
          <table class="normativa-table">
            <caption class="normativa-table-caption">Resumen de horas y vigencia (Resolución 2024)</caption>
            <thead>
              <tr>
                <th scope="col">Tipo de curso</th>
                <th scope="col">Duración mínima</th>
                <th scope="col">Vigencia / nota</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Inicial</td>
                <td>60 horas</td>
                <td>2 años</td>
              </tr>
              <tr>
                <td>Actualización</td>
                <td>20 horas</td>
                <td>Anual tras la primera actualización</td>
              </tr>
              <tr>
                <td>Reinicio</td>
                <td>Curso inicial completo</td>
                <td>Si pasan 6 meses vencido sin actualizar</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="card accent-red full normativa-card">
        <h2>4. Normas técnicas y señalización</h2>
        <p class="normativa-lead"><strong>${ntcPdfFiles.length}</strong> normas técnicas en PDF de la biblioteca del curso. Cada fila abre el documento local; el índice de MinTransporte sirve para contrastar ediciones oficiales.</p>
        <div class="normativa-table-wrap">
          <table class="normativa-table normativa-table--ntc">
            <thead>
              <tr>
                <th scope="col">Norma</th>
                <th scope="col">Objeto en transporte</th>
                <th scope="col">Documento</th>
              </tr>
            </thead>
            <tbody>
              ${ntcTableBody}
            </tbody>
          </table>
        </div>
        ${capsRow([
          capsWeb("https://mintransporte.gov.co/publicaciones/2530/normas-anexos/", "Índice MinTransporte · anexos NTC"),
        ])}
        <p class="normativa-note">Los PDF de esta tabla están en <strong>assets/documentos/normas-tecnicas</strong>. El índice ministerial corresponde a los anexos históricos del Decreto 1609; verifique la edición aplicable antes de citar en procedimientos.</p>
        <div class="normativa-callout">
          <h3>Rombo de peligro y número ONU</h3>
          <p>El rombo indica la clase o división del riesgo. El número ONU o UN de cuatro cifras identifica la sustancia, mezcla u objeto de transporte. Para GLP, verifique la identificación concreta con la documentación del producto. Un pictograma SGA del lugar de trabajo y un rótulo de transporte cumplen funciones distintas.</p>
        </div>
      </article>

      <article class="card accent-blue full normativa-card">
        <h2>5. Normas complementarias</h2>
        <div class="lesson-content normativa-stack">
          ${normEntry(
            "Ley 55 de 1993 · Seguridad en el uso de químicos",
            [
              "Aprueba el Convenio 170 de la OIT. Da fundamento a la información de peligros, capacitación y prevención en el trabajo con productos químicos, incluidas las actividades de la cadena de transporte cuando corresponda.",
            ],
            [capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=37687", "Gestor normativo · texto oficial")],
          )}
          ${normEntry(
            "Decreto 1496 de 2018 y Resolución 0773 de 2021 · SGA",
            [
              "El decreto adopta el Sistema Globalmente Armonizado y su artículo 13 remite al régimen de carretera del Decreto 1079 para el transporte terrestre automotor de productos químicos. La resolución define acciones de los empleadores para aplicar el SGA en los lugares de trabajo, en particular etiquetado, fichas de datos de seguridad e información al personal.",
            ],
            [
              capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=87910", "Decreto 1496 · gestor normativo"),
              capsPdf("https://www.fondoriesgoslaborales.gov.co/wp-content/uploads/2022/08/Resolucion-0773.pdf", "Resolución 0773 · PDF"),
            ],
          )}
          ${normEntry(
            "Ley 1252 de 2008 y Decreto 1076 de 2015 · Residuos peligrosos",
            [
              "La ley fija reglas sobre residuos y desechos peligrosos. El Decreto 1076 regula su gestión en el Título 6 de la Parte 2 del Libro 2, con obligaciones para el generador, transportador y receptor. Cuando la carga sea residuo peligroso, este marco ambiental se aplica junto con las obligaciones de transporte por carretera.",
            ],
            [
              capsWeb("https://www.minambiente.gov.co/documento-normativa/ley-1252-de-2008/", "Ley 1252 · MinAmbiente"),
              capsWeb("https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=78153", "Decreto 1076 · gestor normativo"),
            ],
          )}
          ${normEntry(
            "Decreto 1868 de 2021 · Contingencias",
            [
              "Adopta el Plan Nacional de Contingencia frente a pérdidas de contención de hidrocarburos y otras sustancias peligrosas. Es el marco nacional para articular la respuesta y debe considerarse junto con los planes y obligaciones aplicables a cada actor y operación.",
            ],
            [
              capsWeb("https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=175306", "Texto oficial · gestor"),
              capsPdf(
                "https://portal.gestiondelriesgo.gov.co/Documents/PNC/PNC-frente-a-perdidas-de-contencion-de-hidrocarburos-y-otras-sustancias-peligrosas-2021.pdf",
                "PDF decreto y plan PNC",
              ),
            ],
          )}
        </div>
      </article>

      <article class="card accent-green full normativa-card">
        <h2>6. Verificación operativa por actor</h2>
        <div class="normativa-table-wrap">
          <table class="normativa-table normativa-table--actors">
            <thead>
              <tr>
                <th scope="col">Actor</th>
                <th scope="col">Artículo</th>
                <th scope="col">Verificación clave</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Remitente o dueño de la mercancía</th>
                <td>2.2.1.7.8.2.1</td>
                <td>Identificación, presentación, etiquetado, tarjeta de emergencia y obligaciones de despacho y cargue.</td>
              </tr>
              <tr>
                <th scope="row">Destinatario</th>
                <td>2.2.1.7.8.2.2</td>
                <td>Descargue seguro, personal capacitado y respuesta a incidentes.</td>
              </tr>
              <tr>
                <th scope="row">Empresa transportadora</th>
                <td>2.2.1.7.8.2.3</td>
                <td>Vehículo, dotación, documentación, conductor competente y contingencia.</td>
              </tr>
              <tr>
                <th scope="row">Conductor</th>
                <td>2.2.1.7.8.2.4</td>
                <td>Inspección previa, rótulos y placa ONU, tarjeta de emergencia, certificación vigente.</td>
              </tr>
              <tr>
                <th scope="row">Propietario o tenedor del vehículo</th>
                <td>2.2.1.7.8.2.5</td>
                <td>Vehículo, unidad de transporte y equipos en condiciones según la carga.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="normativa-callout normativa-callout--check">
          <h3>Antes de despachar</h3>
          <ul class="normativa-checklist">
            <li>Identificación de la carga, número ONU y rótulos</li>
            <li>Compatibilidad y tarjeta de emergencia</li>
            <li>Inspección preoperacional del vehículo</li>
            <li>Certificado del conductor y documentos de tránsito / transporte</li>
            <li>Restricciones del itinerario y requisitos especiales (GLP, explosivos, radiactivos, etc.)</li>
          </ul>
        </div>
        <div class="normativa-callout">
          <h3>Uso de las fuentes</h3>
          <p>Los PDF históricos son copias de consulta. Para citar una disposición en un acto, informe o procedimiento, contraste el artículo consolidado con sus reformas y el Diario Oficial. Cuando el repositorio ofrece un botón de descarga en vez de un PDF directo, use la ficha institucional en cápsula <strong>Web</strong>.</p>
        </div>
      </article>
    </section>
`;

let html = fs.readFileSync(templatePath, "utf8");
html = html.replace(
  /<title>[\s\S]*?<\/title>/,
  "<title>Marco normativo - Transporte de Mercancías Peligrosas</title>",
);
html = html.replace('data-page-type="documentos"', 'data-page-type="normativa"');
html = html.replace(
  'aria-label="Material descargable"',
  'aria-label="Marco normativo"',
);
const normativaActiveNav = `<a href="./normatividad.html" class="nav-pill nav-pill-normativa active">Normatividad</a>
        <a href="./sga-normativa.html" class="nav-pill nav-pill-sga">SGA</a>
        <a href="./material-descargable.html" class="nav-pill nav-pill-docs">Documentos</a>`;
html = html.replace(
  /<a href="\.\/normatividad\.html" class="nav-pill nav-pill-normativa">Normatividad<\/a>\s*\n\s*(?:<a href="\.\/sga-normativa\.html" class="nav-pill nav-pill-sga">SGA<\/a>\s*\n\s*)?<a href="\.\/material-descargable\.html" class="nav-pill nav-pill-docs active">Documentos<\/a>/,
  normativaActiveNav,
);
if (!html.includes("nav-pill-normativa active")) {
  html = html.replace(
    /<a href="\.\/material-descargable\.html" class="nav-pill nav-pill-docs active">Documentos<\/a>/,
    normativaActiveNav,
  );
}
html = html.replace(
  /(\s*<\/header>\s*)\n[\s\S]*?(\s*<footer class="footer-nav">)/,
  `$1\n${content.trim()}\n$2`,
);
html = html.replace(
  /<header class="topbar">\s*\n\s*<div class="topbar-row">/,
  `<header class="topbar">
      <div class="topbar-side-art topbar-side-art--left" aria-hidden="true">
        <img src="./assets/IZQUIERDA.WEBP" alt="" decoding="async" loading="lazy">
      </div>
      <div class="topbar-row">`,
);
html = html.replace(
  /(\s*<\/nav>\s*\n\s*)<\/header>/,
  `$1      <div class="topbar-side-art topbar-side-art--right" aria-hidden="true">
        <img src="./assets/DERECHA.WEBP" alt="" decoding="async" loading="lazy">
      </div>
    </header>`,
);

if (!html.includes("normativa-grid")) {
  throw new Error("No se pudo reemplazar el cuerpo de normatividad.html");
}

fs.writeFileSync(outPath, html, "utf8");
console.log("Generado:", outPath);
