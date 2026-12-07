import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import vm from "vm";
import { JSDOM } from "jsdom";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings.push(msg);
}

function stripAutoBoot(code) {
  return code
    .replace(/document\.addEventListener\("DOMContentLoaded", bootApp\);\s*/g, "")
    .replace(/if \(document\.readyState !== "loading"\) \{\s*bootApp\(\);\s*\}\s*/g, "");
}

function loadCourseContext() {
  const code = stripAutoBoot(fs.readFileSync(path.join(ROOT, "curso-app.js"), "utf8"));
  const sandbox = {
    localStorage: {
      store: {},
      getItem(k) {
        return this.store[k] ?? null;
      },
      setItem(k, v) {
        this.store[k] = String(v);
      },
      removeItem(k) {
        delete this.store[k];
      },
    },
    console,
    setTimeout,
    clearTimeout,
    matchMedia: () => ({ matches: false, addListener() {} }),
    document: { querySelector() { return null; }, createElement() { return { style: {}, classList: { add() {}, remove() {} }, appendChild() {}, setAttribute() {}, textContent: "" }; } },
    window: null,
  };
  sandbox.window = sandbox;
  vm.runInContext(
    code +
      `
;this.CLASS_KEYS = CLASS_KEYS;
this.classData = classData;
this.finalQuestions = finalQuestions;
this.COURSE_PROGRESS_VERSION = COURSE_PROGRESS_VERSION;
this.STORAGE_PREFIX = STORAGE_PREFIX;
`,
    vm.createContext(sandbox),
  );
  return sandbox;
}

function getCourseMeta() {
  const win = loadCourseContext();
  return {
    classKeys: win.CLASS_KEYS,
    storagePrefix: win.STORAGE_PREFIX,
    version: win.COURSE_PROGRESS_VERSION,
  };
}

function checkFiles(meta) {
  const required = ["index.html", "evaluacion-final.html"];
  for (const key of meta.classKeys) required.push(`clase${key}.html`);
  for (const f of required) {
    if (!fs.existsSync(path.join(ROOT, f))) fail(`Falta archivo: ${f}`);
  }
}

function checkHtml(name) {
  const html = fs.readFileSync(path.join(ROOT, name), "utf8");
  if (!html.includes("curso-app.js")) fail(`${name}: sin script curso-app.js`);
  if (!html.includes("curso-styles.css")) fail(`${name}: sin stylesheet`);
  if (name.startsWith("clase")) {
    if (!html.includes("data-quiz")) fail(`${name}: sin data-quiz`);
    if (!html.includes("data-scenario")) fail(`${name}: sin data-scenario`);
    if (!html.includes("data-special-game")) fail(`${name}: sin data-special-game`);
    const m = name.match(/clase(\d)/);
    const expected = m[1];
    if (!html.includes(`data-page-type="${expected}"`)) fail(`${name}: data-page-type incorrecto`);
  }
  if (name === "index.html" && !html.includes('data-page-type="home"')) fail("index: data-page-type home");
  if (name === "evaluacion-final.html") {
    if (!html.includes('data-page-type="final"')) fail("eval: data-page-type final");
    if (!html.includes("wheelCanvas")) fail("eval: sin canvas ruleta");
  }
}

function checkClassData(win, meta) {
  const { CLASS_KEYS, classData, finalQuestions, COURSE_PROGRESS_VERSION, STORAGE_PREFIX } = win;
  if (STORAGE_PREFIX !== meta.storagePrefix) fail("STORAGE_PREFIX incorrecto");
  if (COURSE_PROGRESS_VERSION !== meta.version) fail("COURSE_PROGRESS_VERSION incorrecto");
  if (CLASS_KEYS.length !== meta.classKeys.length) {
    fail(`CLASS_KEYS debe tener ${meta.classKeys.length}, tiene ${CLASS_KEYS.length}`);
  }

  for (const key of CLASS_KEYS) {
    const data = classData[key];
    if (!data) fail(`classData[${key}] ausente`);
    else {
      if (!data.quiz?.length) fail(`Modulo ${key}: quiz vacio`);
      if (!data.scenario?.options?.length) fail(`Modulo ${key}: scenario invalido`);
      if (!data.game?.type) fail(`Modulo ${key}: game sin type`);
      for (const q of data.quiz) {
        if (q.correct < 0 || q.correct >= q.options.length) fail(`Modulo ${key}: correct index invalido en "${q.text.slice(0, 40)}"`);
        if (q.options.length < 2) fail(`Modulo ${key}: pregunta con pocas opciones`);
      }
    }
  }

  if (finalQuestions.length < meta.classKeys.length * 3) {
    warn(`Solo ${finalQuestions.length} preguntas finales`);
  }
  const cats = new Set(finalQuestions.map((q) => q.category));
  if (cats.size < meta.classKeys.length) {
    warn(`Solo ${cats.size} categorias en evaluacion final`);
  }
}

async function smokeTestPage(htmlFile, pageType, meta) {
  const html = fs.readFileSync(path.join(ROOT, htmlFile), "utf8");
  const dom = new JSDOM(html, {
    runScripts: "outside-only",
    url: "http://localhost/",
    pretendToBeVisual: true,
  });
  const { window } = dom;
  if (!window.matchMedia) {
    window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
  }
  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  const mockCtx = {
    clearRect() {},
    beginPath() {},
    moveTo() {},
    arc() {},
    closePath() {},
    fill() {},
    stroke() {},
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 1,
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    fillText() {},
    measureText: () => ({ width: 10 }),
  };
  window.HTMLCanvasElement.prototype.getContext = function getContext() {
    return mockCtx;
  };
  const script = stripAutoBoot(fs.readFileSync(path.join(ROOT, "curso-app.js"), "utf8"));
  window.eval(script);
  if (typeof window.bootApp !== "function") {
    fail(`${htmlFile}: bootApp no definido`);
    return;
  }
  try {
    window.localStorage.setItem(`${meta.storagePrefix}-version`, meta.version);
    if (/^\d$/.test(pageType)) {
      const target = Number(pageType);
      meta.classKeys.forEach((key, index) => {
        if (index < target - 1) {
          window.localStorage.setItem(`${meta.storagePrefix}-${key}`, "60");
        }
      });
    }
    if (pageType === "final") {
      meta.classKeys.forEach((key) => {
        window.localStorage.setItem(`${meta.storagePrefix}-${key}`, "60");
      });
    }
    window.bootApp();
  } catch (e) {
    fail(`${htmlFile}: bootApp error: ${e.message}`);
  }
  if (pageType === "home") {
    const approved = window.document.querySelector("[data-home-approved]");
    const n = meta.classKeys.length;
    if (!approved?.textContent.includes(`/${n}`)) fail(`index: progreso no muestra /${n}`);
  }
  if (pageType === "final") {
    const canvas = window.document.getElementById("wheelCanvas");
    if (!canvas) fail("eval: canvas no encontrado tras boot");
  }
  if (/^\d$/.test(pageType)) {
    const quiz = window.document.querySelector("[data-quiz]");
    if (!quiz?.innerHTML.trim()) fail(`clase${pageType}: quiz no renderizado`);
  }
}

async function main() {
  const meta = getCourseMeta();
  checkFiles(meta);
  const htmlFiles = [
    "index.html",
    "galeria-videos.html",
    "evaluacion-final.html",
    ...meta.classKeys.map((k) => `clase${k}.html`),
  ];
  htmlFiles.forEach(checkHtml);

  const ctx = loadCourseContext();
  checkClassData(ctx, meta);

  await smokeTestPage("index.html", "home", meta);
  await smokeTestPage("galeria-videos.html", "galeria", meta);
  await smokeTestPage("clase1.html", "1", meta);
  const mid = meta.classKeys[Math.floor(meta.classKeys.length / 2)] || "1";
  await smokeTestPage(`clase${mid}.html`, mid, meta);
  await smokeTestPage("evaluacion-final.html", "final", meta);

  if (warnings.length) {
    console.log("Advertencias:");
    warnings.forEach((w) => console.log("  -", w));
  }
  if (errors.length) {
    console.error("ERRORES:");
    errors.forEach((e) => console.error("  -", e));
    process.exit(1);
  }
  console.log(`Verificacion OK: ${meta.classKeys.length} modulos, curso-app.js valido, bootApp funciona en paginas muestra.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
