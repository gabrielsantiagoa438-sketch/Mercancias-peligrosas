/**
 * Verifica integridad del banco de respuestas en curso-app.js
 * Ejecutar: node scripts/verify-answer-bank.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const appPath = path.join(ROOT, "curso-app.js");
const source = fs.readFileSync(appPath, "utf8");

const start = source.indexOf("const classData = {");
const finalStart = source.indexOf("const finalQuestions = [");
const scoreStart = source.indexOf("let currentScore");
if (start < 0 || finalStart < 0) {
  console.error("No se encontro classData");
  process.exit(1);
}
const classBlock = source.slice(start, finalStart).trim().replace(/;+$/, "");
const classData = Function(`"use strict"; return (${classBlock.slice("const classData = ".length)})`)();
const finalQuestions = scoreStart > finalStart
  ? Function(`"use strict"; return (${source.slice(finalStart, scoreStart).trim().replace(/;+$/, "").slice("const finalQuestions = ".length)})`)()
  : [];

const wheelMatch = source.match(/const categories = \[([^\]]+)\]/);
const wheelCategories = wheelMatch
  ? (wheelMatch[1].match(/"([^"]+)"/g) || []).map((item) => item.slice(1, -1))
  : [];

let errors = 0;
let warnings = 0;

function err(msg) {
  console.error("ERROR:", msg);
  errors += 1;
}

function warn(msg) {
  console.warn("AVISO:", msg);
  warnings += 1;
}

function ok(msg) {
  console.log("OK:", msg);
}

const expectedTypes = {
  1: "sort",
  2: "identify",
  3: "truefalse",
  4: "matchcolor",
  5: "sort",
  6: "identify",
  7: "matchcolor",
  8: "truefalse",
  9: "identify",
};

for (const [classId, data] of Object.entries(classData)) {
  const label = `Modulo ${classId}`;

  if (!data.evalRules) warn(`${label}: sin evalRules`);
  if (!data.quiz?.length) err(`${label}: quiz vacio`);

  data.quiz?.forEach((q, i) => {
    if (q.correct < 0 || q.correct >= q.options.length) {
      err(`${label} quiz ${i + 1}: indice correct fuera de rango (${q.correct})`);
    }
    if (!q.explanation) warn(`${label} quiz ${i + 1}: sin explanation`);
    if (!q.hint) warn(`${label} quiz ${i + 1}: sin hint`);
  });

  const scenario = data.scenario;
  if (scenario) {
    const winners = scenario.options.filter((o) => o.points > 0);
    if (winners.length !== 1) {
      err(`${label} escenario: debe haber exactamente 1 opcion con puntos > 0 (hay ${winners.length})`);
    }
    if (!scenario.hint) warn(`${label} escenario: sin hint`);
  }

  const game = data.game;
  if (!game) {
    warn(`${label}: sin juego`);
    continue;
  }

  if (expectedTypes[classId] && game.type !== expectedTypes[classId]) {
    err(`${label}: tipo de reto "${game.type}" (esperado ${expectedTypes[classId]})`);
  }
  if (!game.hint && !game.reference) warn(`${label} reto: sin hint/reference`);

  if (game.type === "identify") {
    const needed = game.items.filter((item) => item.correct).length;
    const wrong = game.items.filter((item) => !item.correct).length;
    if (needed < 1) err(`${label} identify: ningun item correct:true`);
    else ok(`${label} identify: ${needed} correctas, ${wrong} distractores`);
    if (wrong < 1) warn(`${label} identify: sin distractores`);
  }

  if (game.type === "sort") {
    if (!game.steps?.length) err(`${label} sort: steps vacio`);
    else ok(`${label} sort: ${game.steps.length} pasos`);
    if (!game.reference) warn(`${label} sort: sin referencia al contenido HTML`);
  }

  if (game.type === "truefalse") {
    game.statements?.forEach((s, i) => {
      if (typeof s.correct !== "boolean") err(`${label} truefalse ${i + 1}: correct debe ser boolean`);
    });
    ok(`${label} truefalse: ${game.statements?.length || 0} enunciados`);
  }

  if (game.type === "matchcolor") {
    const letters = new Set();
    game.pairs?.forEach((pair, i) => {
      if (!game.colors.includes(pair.color)) {
        err(`${label} matchcolor par ${i + 1}: valor "${pair.color}" no esta en colors`);
      }
      if (letters.has(pair.color)) {
        err(`${label} matchcolor: valor duplicado "${pair.color}"`);
      }
      letters.add(pair.color);
    });
    ok(`${label} matchcolor: ${game.pairs?.length || 0} pares`);
  }
}

if (!wheelCategories.length) {
  err("No se encontraron categorias de la ruleta en initFinalEvaluation");
} else {
  ok(`Dados: ${wheelCategories.length} categorias`);
}

finalQuestions.forEach((q, i) => {
  if (q.correct < 0 || q.correct >= q.options.length) {
    err(`Final pregunta ${i + 1}: indice correct fuera de rango`);
  }
  if (wheelCategories.length && !wheelCategories.includes(q.category)) {
    err(`Final pregunta ${i + 1}: categoria "${q.category}" no coincide con la ruleta`);
  }
});

wheelCategories.forEach((cat) => {
  const count = finalQuestions.filter((q) => q.category === cat).length;
  if (!count) err(`Ruleta: categoria "${cat}" sin preguntas`);
  else ok(`Final ${cat}: ${count} preguntas`);
});

console.log(`\nResumen: ${errors} errores, ${warnings} avisos`);
process.exit(errors ? 1 : 0);
