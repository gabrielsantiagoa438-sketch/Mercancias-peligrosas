/**
 * Genera sga-normativa.html (marco SGA Colombia) con el mismo lenguaje visual que normatividad.html.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = path.join(ROOT, "material-descargable.html");
const outPath = path.join(ROOT, "sga-normativa.html");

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

const CURSO_SGA_PDFS = [
  { href: "./assets/documentos/06-10-2022-cartilla-sga.pdf", label: "Cartilla SGA" },
  { href: "./assets/documentos/cartilla-sga-2.pdf", label: "Cartilla SGA complemento" },
  { href: "./assets/documentos/aspectos-generales.pdf", label: "Aspectos generales MP" },
  { href: "./assets/documentos/cartilla-salud-y-seguridad.pdf", label: "Cartilla salud y seguridad" },
];

const content = `
    <section class="hero">
      <article class="hero-card lesson-content normativa-hero">
        <span class="eyebrow">SGA · Colombia</span>
        <h1>Sistema Globalmente Armonizado</h1>
        <p class="lead">Guía normativa para capacitación y gestión del riesgo químico. Corte de consulta: 10 de noviembre de 2026.</p>
        <div class="pill-row">
          <a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a>
          <a class="nav-btn primary-btn" href="./normatividad.html">Transporte MP</a>
          <a class="nav-btn primary-btn" href="./material-descargable.html">Biblioteca PDF</a>
        </div>
      </article>
      <aside class="score-card">
        <span class="eyebrow">Consulta rápida</span>
        <p><strong>Decreto 1496</strong> — adopción SGA ONU</p>
        <p><strong>Resolución 0773</strong> — lugar de trabajo</p>
        <p><strong>Decreto 1079</strong> — transporte por carretera</p>
        <p class="muted">Web y PDF en cápsulas separadas.</p>
      </aside>
    </section>

    <section class="grid normativa-grid" aria-label="Marco normativo SGA Colombia">

      <article class="card accent-blue full normativa-card">
        <h2>1. Árbol normativo</h2>
        <p class="normativa-lead">Relación entre el SGA en el trabajo, el SG-SST y el régimen de transporte de mercancías peligrosas.</p>
        <div class="normativa-tree-grid">
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">①</span> Fundamento y adopción</h3>
            <ol class="normativa-tree">
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Ley 55 de 1993</p>
                <p class="normativa-tree-desc">Aprueba el Convenio 170 de la OIT.</p>
              </li>
              <li class="normativa-tree-node normativa-tree-node--hub">
                <p class="normativa-tree-title">Decreto 1496 de 2018</p>
                <p class="normativa-tree-desc">Adopción nacional del SGA ONU — sexta edición revisada (2015).</p>
                <ul class="normativa-tree normativa-tree--nested" aria-label="Desarrollo del SGA">
                  <li><span class="normativa-tree-chip">Res. 0773 de 2021</span> Etiquetas, FDS y obligaciones en el trabajo</li>
                  <li><span class="normativa-tree-chip">Decreto 1079 · § 2.2.1.7.8</span> Transporte por carretera (remite art. 13 del 1496)</li>
                </ul>
              </li>
            </ol>
          </div>
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">②</span> Gestión laboral complementaria</h3>
            <ul class="normativa-tree">
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Decreto 1072 de 2015</p>
                <p class="normativa-tree-desc">Sistema de gestión de seguridad y salud en el trabajo (SG-SST).</p>
              </li>
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Resolución 0312 de 2019</p>
                <p class="normativa-tree-desc">Estándares mínimos del SG-SST según tamaño y clase de riesgo.</p>
              </li>
            </ul>
          </div>
          <div class="normativa-tree-branch">
            <h3 class="normativa-tree-root"><span class="normativa-tree-icon" aria-hidden="true">③</span> Gestión ambiental complementaria</h3>
            <ul class="normativa-tree">
              <li class="normativa-tree-node">
                <p class="normativa-tree-title">Decreto 1630 de 2021</p>
                <p class="normativa-tree-desc">Adiciona el Decreto 1076 de 2015 para sustancias químicas peligrosas de uso industrial.</p>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <article class="card accent-green full normativa-card">
        <h2>2. Normas principales</h2>
        <div class="lesson-content normativa-stack">
          ${normEntry(
            "Ley 55 de 1993 · Seguridad en el uso de productos químicos",
            [
              "Aprueba el Convenio 170 y la Recomendación 177 de la OIT. El convenio aborda la clasificación, identificación, etiquetado, fichas de seguridad y deberes de proveedores y empleadores. También reconoce el derecho del personal a recibir información sobre los productos que utiliza y sus peligros.",
            ],
            [capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=37687", "Gestor normativo · texto oficial")],
          )}
          ${normEntry(
            "Decreto 1496 de 2018 · Adopción del SGA",
            [
              "El artículo 1 adopta la sexta edición revisada (2015) del SGA de Naciones Unidas. El artículo 2 delimita su aplicación a las actividades relacionadas con productos químicos que enumera el decreto. El parágrafo 2 exceptúa productos farmacéuticos, aditivos alimentarios, cosméticos y residuos de plaguicidas en alimentos. Para plaguicidas químicos de uso agrícola y productos dirigidos al consumidor, deben revisarse las reglas sectoriales de los artículos 11 y 12, respectivamente. El artículo 13 remite al régimen específico de transporte por carretera e incorpora lo aplicable del SGA.",
            ],
            [capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=87910", "Gestor normativo · Decreto 1496")],
          )}
          ${normEntry(
            "Resolución 0773 de 2021 · Aplicación en los lugares de trabajo",
            [
              "Desarrolla las acciones que deben cumplir empleadores y contratantes cuando se manipulan productos químicos en el trabajo. Comprende sustancias puras, soluciones diluidas y mezclas, con las exclusiones de su artículo 2. Regula las etiquetas, las fichas de datos de seguridad (FDS), los envases y las responsabilidades de empleadores, trabajadores y ARL.",
              "Su artículo 24 fijó transiciones de 24 meses para sustancias puras y soluciones diluidas y de 36 meses para mezclas, contados desde la expedición. Ambos plazos ya transcurrieron. El Ministerio del Trabajo ejerce inspección, vigilancia y control a través de sus direcciones territoriales.",
            ],
            [
              capsWeb("https://normograma.supersalud.gov.co/compilacion/docs/resolucion_mtra_0773_2021.htm", "Texto oficial · Supersalud"),
              capsPdf("https://quimicos.minambiente.gov.co/wp-content/uploads/2022/12/Res-0773de-2021.pdf", "PDF oficial MinAmbiente"),
            ],
          )}
          ${normEntry(
            "Libro Púrpura de la ONU · Referencia técnica adoptada",
            [
              "Establece criterios de clasificación para peligros físicos, para la salud y para el ambiente. Sus anexos orientan la elaboración de etiquetas y FDS. Para aplicar el marco colombiano, identifique la edición adoptada por el decreto.",
            ],
            [
              capsWeb("https://unece.org/ghs-rev6-2015", "Índice oficial ONU · Rev. 6"),
              capsPdf(
                "https://unece.org/fileadmin/DAM/trans/danger/publi/ghs/ghs_rev06/Spanish/ST-SG-AC10-30-Rev6sp.pdf",
                "PDF Libro Púrpura · español",
              ),
            ],
          )}
        </div>
      </article>

      <article class="card accent-yellow full normativa-card">
        <h2>3. Normas complementarias</h2>
        <div class="lesson-content normativa-stack">
          ${normEntry(
            "Decreto 1072 de 2015 · Gestión de seguridad y salud en el trabajo",
            [
              "El capítulo 6 del título 4, parte 2, libro 2 regula el SG-SST. El SGA aporta información para identificar peligros y evaluar riesgos (art. 2.2.4.6.15), definir controles (art. 2.2.4.6.24) y preparar la respuesta a emergencias (art. 2.2.4.6.25). La evaluación considera la exposición y las condiciones de la tarea.",
            ],
            [
              capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=72173", "Texto consolidado · gestor"),
              capsPdf("https://www.unidadvictimas.gov.co/wp-content/uploads/Documentos/decretos/DECRETO_1072_2015.pdf", "PDF institucional"),
            ],
          )}
          ${normEntry(
            "Resolución 0312 de 2019 · Estándares mínimos del SG-SST",
            [
              "Establece los estándares aplicables según el tamaño y la clase de riesgo de la empresa. Complementa la gestión del riesgo químico con criterios de verificación sobre capacitación, identificación de peligros, controles y emergencias, según el conjunto de estándares que corresponda.",
            ],
            [
              capsPdf(
                "https://www.mintrabajo.gov.co/documents/20147/59995826/Resolucion%2B0312-2019-%2BEstandares%2Bminimos%2Bdel%2BSistema%2Bde%2Bla%2BSeguridad%2By%2BSalud.pdf",
                "PDF oficial MinTrabajo",
              ),
            ],
          )}
          ${normEntry(
            "Decreto 1630 de 2021 · Sustancias químicas de uso industrial",
            [
              "Adiciona el Título 7B a la Parte 2 del Libro 2 del Decreto 1076 de 2015. Aplica a sustancias químicas de uso industrial clasificadas como peligrosas según el SGA, con exclusiones propias. Regula mecanismos como el inventario nacional y la gestión del riesgo. Para determinar si procede un reporte, revise el alcance, el rol y las condiciones del régimen ambiental.",
            ],
            [
              capsWeb("https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=173879", "Texto oficial · gestor"),
              capsPdf("https://www.minambiente.gov.co/wp-content/uploads/2021/12/Decreto-1630-de-2021.pdf", "PDF oficial MinAmbiente"),
            ],
          )}
          ${normEntry(
            "Decreto 1079 de 2015 · Transporte terrestre por carretera",
            [
              "La sección 2.2.1.7.8 establece los requisitos de transporte de mercancías peligrosas. El <strong>pictograma SGA</strong> comunica peligros del producto químico. El <strong>rótulo de transporte</strong> indica una clase o división de peligro y el <strong>número ONU o UN</strong>, de cuatro cifras, identifica la entrada de transporte. La <strong>tarjeta de emergencia</strong> es un documento específico de la operación de transporte.",
              "En bodegas, patios y empresas transportadoras pueden concurrir ambos regímenes. El parágrafo del artículo 21 de la Resolución 0773 exige capacitación laboral para interpretar la comunicación de peligros de los productos transportados, sin perjuicio del régimen de carretera.",
            ],
            [
              capsWeb("https://cancilleria.gov.co/normograma/compilacion/docs/decreto_1079_2015.htm", "Texto consolidado"),
              capsPdf(
                "https://www.dimar.mil.co/sites/default/files/normatividad/Decreto_1079_de_2015_Sector_Transporte.pdf",
                "PDF institucional DIMAR",
              ),
            ],
          )}
        </div>
      </article>

      <article class="card accent-red full normativa-card">
        <h2>4. Cómo leer una etiqueta y una FDS</h2>
        <div class="normativa-callout">
          <h3>Etiqueta SGA · Identificación rápida</h3>
          <p>Verifique el identificador del producto, los datos del proveedor, los pictogramas y la palabra de advertencia cuando correspondan, las indicaciones de peligro y los consejos de prudencia. Los códigos <strong>H</strong> identifican indicaciones de peligro y los <strong>P</strong>, consejos de prudencia. La combinación de elementos depende de la clasificación real del producto. Revise los recipientes secundarios y los trasvases conforme a las reglas de etiquetado aplicables.</p>
        </div>
        <div class="normativa-callout">
          <h3>Ficha de datos de seguridad · Consulta de 16 secciones</h3>
          <p>La FDS detalla las condiciones para manipulación y respuesta. Para capacitación, ubique la sección 2 (peligros), 4 (primeros auxilios), 5 (incendio), 6 (vertido accidental), 7 (manipulación y almacenamiento), 8 (control de exposición y protección personal) y 14 (transporte). Verifique que corresponda al producto y esté en español, accesible al personal y actualizada conforme a la Resolución 0773.</p>
        </div>
        <h3 class="normativa-inline-heading">Cartillas PDF del curso</h3>
        ${capsRow(CURSO_SGA_PDFS.map((f) => capsPdf(f.href, f.label)))}
      </article>

      <article class="card accent-green full normativa-card">
        <h2>5. Lista de verificación para una empresa</h2>
        <div class="normativa-table-wrap">
          <table class="normativa-table normativa-table--actors">
            <thead>
              <tr>
                <th scope="col">Tema</th>
                <th scope="col">Qué verificar</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Inventario</th><td>Identificar productos, áreas de uso y tareas con exposición; relacionar con etiquetas y FDS.</td></tr>
              <tr><th scope="row">Recepción y trasvase</th><td>Etiquetas legibles y FDS disponibles; recipientes secundarios e ilegibles.</td></tr>
              <tr><th scope="row">Clasificación propia</th><td>Responsabilidades si fabrica, importa, mezcla o diluye; soporte técnico de clasificación.</td></tr>
              <tr><th scope="row">Capacitación</th><td>Mínimo anual (numeral 21.7); documentar contenidos, asistencia y evaluación.</td></tr>
              <tr><th scope="row">Revisión documental</th><td>Revisar cada cinco años etiquetas y FDS; actualizar ante cambios del artículo 18.</td></tr>
              <tr><th scope="row">Control de exposición y emergencias</th><td>Medidas al SG-SST; acceso a FDS y procedimientos; apoyo de la ARL.</td></tr>
              <tr><th scope="row">Despacho por carretera</th><td>Clasificación de transporte, rotulado, ONU, documentación y régimen del Decreto 1079.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="normativa-callout normativa-callout--check">
          <h3>Ejemplo para capacitación</h3>
          <p>Con un desengrasante usado en el taller, compruebe primero que la etiqueta coincide con la FDS del proveedor. Consulte sus peligros y controles antes de usarlo o trasvasarlo. Si también se despacha por carretera, revise la sección 14 de la ficha y confirme la clasificación y obligaciones de transporte aplicables a esa presentación.</p>
        </div>
      </article>
    </section>
`;

function setNavActive(html) {
  const sgaPill = `<a href="./sga-normativa.html" class="nav-pill nav-pill-sga active">SGA</a>`;
  const patterns = [
    [
      /<a href="\.\/normatividad\.html" class="nav-pill nav-pill-normativa">Normatividad<\/a>\s*\n\s*<a href="\.\/sga-normativa\.html" class="nav-pill nav-pill-sga">SGA<\/a>\s*\n\s*<a href="\.\/material-descargable\.html" class="nav-pill nav-pill-docs active">Documentos<\/a>/,
      `<a href="./normatividad.html" class="nav-pill nav-pill-normativa">Normatividad</a>\n        ${sgaPill}\n        <a href="./material-descargable.html" class="nav-pill nav-pill-docs">Documentos</a>`,
    ],
    [
      /<a href="\.\/normatividad\.html" class="nav-pill nav-pill-normativa">Normatividad<\/a>\s*\n\s*<a href="\.\/material-descargable\.html" class="nav-pill nav-pill-docs[^"]*">Documentos<\/a>/,
      `<a href="./normatividad.html" class="nav-pill nav-pill-normativa">Normatividad</a>\n        ${sgaPill}\n        <a href="./material-descargable.html" class="nav-pill nav-pill-docs">Documentos</a>`,
    ],
  ];
  for (const [re, repl] of patterns) {
    if (re.test(html)) return html.replace(re, repl);
  }
  return html;
}

let html = fs.readFileSync(templatePath, "utf8");
html = html.replace(/<title>[\s\S]*?<\/title>/, "<title>Marco SGA - Transporte de Mercancías Peligrosas</title>");
html = html.replace('data-page-type="documentos"', 'data-page-type="normativa"');
html = html.replace('aria-label="Material descargable"', 'aria-label="Marco normativo SGA"');
html = setNavActive(html);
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
  throw new Error("No se pudo generar el cuerpo de sga-normativa.html");
}

fs.writeFileSync(outPath, html, "utf8");
console.log("Generado:", outPath);
