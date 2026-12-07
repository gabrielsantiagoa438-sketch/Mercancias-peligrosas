(() => {
  "use strict";

  const root = document.querySelector("[data-gamified-evaluation]");
  const configNode = document.getElementById("eval-config");
  if (!root || !configNode) return;

  const COLORS = ["#ce1126", "#003893", "#fcd116", "#16a34a", "#7c3aed", "#ea580c"];
  const SYMBOLS = ["7", "★", "♦", "✓", "⚠", "MP"];
  const config = JSON.parse(configNode.textContent || "{}");
  const isFinal = config.type === "final";
  const moduleId = String(config.moduleId || "");

  function metaContent(name) {
    const meta = document.querySelector(`meta[name="${name}"]`);
    return meta?.getAttribute("content")?.trim() || null;
  }

  const STORAGE_PREFIX = metaContent("argo-storage-prefix") || "curso-mercancias-peligrosas";
  const CLASS_SLOTS = Number(metaContent("argo-class-slots") || 10);
  const PASS_PERCENT = Number(metaContent("argo-class-pass-percent") || 60);
  const FINAL_PASS_SCORE = Number(metaContent("argo-final-max-pts") || 22) || 22;
  const goal = Number(config.goal) || (isFinal ? 15 : 10);
  const sessionKey = isFinal
    ? `${STORAGE_PREFIX}-final-session`
    : `${STORAGE_PREFIX}-${moduleId}-session`;

  const state = {
    round: 0,
    points: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    bestStreak: 0,
    used: [],
    current: null,
    dieBonus: 0,
    locked: false,
    finished: false,
  };

  const els = {
    stage: root.querySelector("[data-game-stage]"),
    question: root.querySelector("[data-game-question]"),
    history: root.querySelector("[data-game-history]"),
    score: document.querySelector("[data-eval-score]"),
    streak: document.querySelector("[data-eval-streak]"),
    correct: document.querySelector("[data-eval-correct]"),
    wrong: document.querySelector("[data-eval-wrong]"),
    fill: document.querySelector("[data-eval-progress-fill]"),
    label: document.querySelector("[data-eval-progress-label]"),
    mode: document.querySelector("[data-eval-mode-label]"),
    restart: document.querySelector("[data-eval-restart]"),
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindQuizHelpToggle(helpRoot) {
    if (!helpRoot) return;
    const button = helpRoot.querySelector("[data-hint-toggle]");
    const panel = helpRoot.querySelector("[data-hint-panel]");
    if (!button || !panel) return;
    button.addEventListener("click", () => {
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
      button.classList.toggle("is-open", willOpen);
    });
  }

  function getQuestionHint(question) {
    if (question?.hint) return question.hint;
    if (isFinal && question?.category && config.categoryHints?.[question.category]) {
      return config.categoryHints[question.category];
    }
    if (question?.moduleTitle) {
      return `Repasa ${question.moduleTitle} antes de responder.`;
    }
    return "Repasa el contenido del módulo antes de responder.";
  }

  function getMachineRule(mode, combined = false) {
    const rules = config.machineRules || {};
    if (combined) return rules.combined || rules.wheel || "";
    return rules[mode] || rules.wheel || "";
  }

  function injectMachineHelp(summary, bodyText) {
    const machine = els.stage.querySelector(".eval-machine");
    if (!machine || machine.querySelector(".eval-help--activity")) return;
    const details = document.createElement("details");
    details.className = "eval-help eval-help--activity";
    details.open = true;
    details.innerHTML = `
      <summary>${escapeHtml(summary)}</summary>
      <div class="eval-help__body"><p>${escapeHtml(bodyText)}</p></div>`;
    machine.appendChild(details);
  }

  function showRestartConfirmModal() {
    document.querySelector(".result-modal")?.remove();
    const overlay = document.createElement("div");
    overlay.className = "result-modal";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "restart-eval-title");
    overlay.innerHTML = `
      <article class="result-card restart-confirm">
        <div class="result-effect restart-confirm-effect" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <span class="eyebrow">Confirmar reinicio</span>
        <div class="result-icon">↺</div>
        <h2 id="restart-eval-title">¿Reiniciar evaluación?</h2>
        <p class="score-number">${isFinal ? "Casino · 15 retos" : `${config.modeLabel || "Evaluación gamificada"}`}</p>
        <p>${isFinal
          ? "Se reiniciará la evaluación final. Volverás a empezar desde el primer reto del casino."
          : `Se borrará tu intento actual del módulo ${moduleId}. Empezarás de nuevo desde el primer reto.`}</p>
        <p class="muted">${isFinal
          ? "Podrás presentar de nuevo los 15 retos integradores."
          : "Tu mejor puntaje guardado se mantendrá solo si ya aprobaste el módulo."}</p>
        <div class="result-actions">
          <button type="button" class="nav-btn primary-btn slot-lever-btn" data-confirm-restart>Sí, reiniciar</button>
          <button type="button" class="nav-btn warning-btn slot-lever-btn" data-cancel-restart>Cancelar</button>
        </div>
      </article>`;
    document.body.appendChild(overlay);
    overlay.querySelector("[data-confirm-restart]").addEventListener("click", () => {
      overlay.remove();
      resetEvaluation();
    });
    overlay.querySelector("[data-cancel-restart]").addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) overlay.remove();
    });
  }

  function bindRestartControls() {
    [
      els.restart,
      document.querySelector("[data-eval-restart-toolbar]"),
      document.querySelector("[data-eval-restart-sidebar]"),
    ].forEach((button) => {
      if (!button) return;
      button.addEventListener("click", showRestartConfirmModal);
    });
  }

  function read(key, fallback = "") {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (_error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (_error) {
      /* El curso sigue operativo sin persistencia. */
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (_error) {
      /* ignore */
    }
  }

  function moduleApproved(id) {
    const percent = Number(read(`${STORAGE_PREFIX}-${id}`, 0)) || 0;
    return read(`${STORAGE_PREFIX}-${id}-complete`) === "1" && percent >= PASS_PERCENT;
  }

  function validateAccess() {
    if (isFinal) {
      const missing = Array.from({ length: CLASS_SLOTS }, (_, i) => i + 1).filter((id) => !moduleApproved(id));
      if (missing.length) {
        showLock(`Aprueba primero los módulos: ${missing.join(", ")}.`);
        return false;
      }
      return true;
    }
    const previous = Number(moduleId) - 1;
    if (previous > 0 && !moduleApproved(String(previous))) {
      showLock(`Necesitas aprobar el módulo ${previous} (mínimo ${PASS_PERCENT}%) antes de presentar esta evaluación.`);
      return false;
    }
    return true;
  }

  function showLock(message) {
    state.locked = true;
    root.classList.add("eval-is-locked");
    els.stage.innerHTML = `<div class="eval-lock"><span aria-hidden="true">🔒</span><h2>Evaluación bloqueada</h2><p>${message}</p><a class="nav-btn warning-btn" href="./index.html">Volver al inicio</a></div>`;
    els.question.innerHTML = "<p class=\"muted\">La evaluación estará disponible cuando cumplas el requisito.</p>";
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function restore() {
    try {
      const saved = JSON.parse(read(sessionKey, "null"));
      if (!saved || saved.version !== 1 || saved.finished) return;
      ["round", "points", "correct", "wrong", "streak", "bestStreak"].forEach((key) => {
        state[key] = Number(saved[key]) || 0;
      });
      state.used = Array.isArray(saved.used) ? saved.used : [];
    } catch (_error) {
      remove(sessionKey);
    }
  }

  function persist() {
    write(
      sessionKey,
      JSON.stringify({
        version: 1,
        round: state.round,
        points: state.points,
        correct: state.correct,
        wrong: state.wrong,
        streak: state.streak,
        bestStreak: state.bestStreak,
        used: state.used,
        finished: state.finished,
      }),
    );
  }

  function updateHud() {
    if (els.score) els.score.textContent = isFinal ? String(state.points) : `${state.correct}/${state.round || 0}`;
    if (els.streak) {
      els.streak.textContent = String(state.streak);
      els.streak.closest(".hud-card")?.classList.toggle("is-hot", state.streak >= 3);
    }
    if (els.correct) els.correct.textContent = String(state.correct);
    if (els.wrong) els.wrong.textContent = String(state.wrong);
    const percent = Math.min(100, Math.round((state.round / goal) * 100));
    if (els.fill) els.fill.style.width = `${percent}%`;
    if (els.label) els.label.textContent = `${state.round}/${goal} retos completados`;
  }

  function availableQuestions(moduleFilter = null) {
    return config.questions
      .map((question, index) => ({ question, index }))
      .filter(({ index }) => {
        if (state.used.includes(index)) return false;
        return moduleFilter == null || String(config.questions[index]?.moduleId) === String(moduleFilter);
      });
  }

  function pickQuestion(moduleFilter = null) {
    let pool = availableQuestions(moduleFilter);
    if (!pool.length) {
      state.used = moduleFilter == null
        ? []
        : state.used.filter((index) => String(config.questions[index]?.moduleId) !== String(moduleFilter));
      pool = availableQuestions(moduleFilter);
    }
    const picked = pool[Math.floor(Math.random() * pool.length)];
    state.used.push(picked.index);
    state.current = picked.question;
    persist();
    return picked.question;
  }

  function addHistory(question, correct) {
    if (!els.history) return;
    if (els.history.querySelector(".eval-history-empty")) els.history.innerHTML = "";
    const item = document.createElement("div");
    item.className = `eval-history-item ${correct ? "is-correct" : "is-wrong"}`;
    item.innerHTML = `<strong>${correct ? "Correcto" : "Por reforzar"}</strong><span>${question.category || question.moduleTitle || "Reto"}</span>`;
    els.history.prepend(item);
  }

  function inferQuestionType(question) {
    if (question.questionType) return question.questionType;
    const opts = question.options || [];
    if (opts.length === 2 && opts[0] === "Verdadero" && opts[1] === "Falso") return "truefalse";
    return "multiple";
  }

  function getQuestionTypeLabel(type) {
    return type === "truefalse" ? "Verdadero o falso" : "Selección múltiple";
  }

  function renderQuestion(question, { delayedOptions = false } = {}) {
    state.current = question;
    const qType = inferQuestionType(question);
    const options = question.options.map((text, index) => ({ text, index }));
    const shuffled = qType === "truefalse" ? options : shuffle(options);
    const hintText = getQuestionHint(question);
    const helpHead = hintText
      ? `<div class="activity-help-head">
          <button type="button" class="eval-help-btn" data-hint-toggle aria-expanded="false">Ayuda</button>
          <div class="eval-hint-panel" data-hint-panel hidden><p>${escapeHtml(hintText)}</p></div>
        </div>`
      : "";
    const imageBlock = question.image
      ? `<figure class="eval-question-media"><img src="${escapeHtml(question.image)}" alt="${escapeHtml(question.imageAlt || "Referencia del reto")}" loading="lazy" decoding="async"></figure>`
      : "";
    const typeClass = qType === "truefalse" ? " eval-options--binary" : "";
    els.question.innerHTML = `
      <article class="eval-question-card eval-question-card--${qType}">
        <div class="eval-question-head">
          <span class="eval-question-kicker">${escapeHtml(question.moduleTitle || config.title)} · ${escapeHtml(question.category || "Aplicación")}</span>
          <span class="eval-question-type">${escapeHtml(getQuestionTypeLabel(qType))}</span>
          ${helpHead}
        </div>
        <h2>${escapeHtml(question.text)}</h2>
        ${imageBlock}
        <div class="eval-options${typeClass}" ${delayedOptions ? "hidden" : ""}>
          ${shuffled.map((option) => `<button type="button" class="eval-option-btn" data-option-index="${option.index}">${escapeHtml(option.text)}</button>`).join("")}
        </div>
        <div class="eval-feedback" data-eval-feedback aria-live="polite"></div>
      </article>`;
    bindQuizHelpToggle(els.question.querySelector(".activity-help-head"));
    els.question.querySelectorAll("[data-option-index]").forEach((button) => {
      button.addEventListener("click", () => answerQuestion(Number(button.dataset.optionIndex), button));
    });
  }

  function revealOptions() {
    const options = els.question.querySelector(".eval-options");
    if (options) options.hidden = false;
  }

  function answerQuestion(selectedIndex, button) {
    if (!state.current || state.finished) return;
    const buttons = [...els.question.querySelectorAll("[data-option-index]")];
    buttons.forEach((item) => {
      item.disabled = true;
      if (Number(item.dataset.optionIndex) === state.current.correct) item.classList.add("is-correct");
    });
    const correct = selectedIndex === state.current.correct;
    button.classList.add(correct ? "is-correct" : "is-wrong");
    state.round += 1;
    if (correct) {
      state.correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.points += 2 + (isFinal ? state.dieBonus : 0);
    } else {
      state.wrong += 1;
      state.streak = 0;
    }
    const feedback = els.question.querySelector("[data-eval-feedback]");
    feedback.className = `eval-feedback ${correct ? "is-correct" : "is-wrong"}`;
    feedback.innerHTML = `<strong>${correct ? "¡Respuesta correcta!" : "Respuesta incorrecta"}</strong>${state.streak >= 3 && correct ? `<p class="eval-streak-note">Racha de ${state.streak} aciertos seguidos.</p>` : ""}<p>${state.current.explanation || "Revisa el contenido del módulo."}</p>`;
    addHistory(state.current, correct);
    playMiniJackpot(correct);
    persist();
    updateHud();
    window.setTimeout(() => {
      if (state.round >= goal) finishEvaluation();
      else prepareMechanic();
    }, 1500);
  }

  function playMiniJackpot(win) {
    const popup = document.createElement("div");
    popup.className = `eval-mini-jackpot ${win ? "is-win" : "is-near"}`;
    const streakNote = win && state.streak >= 3 ? `<em>Racha ×${state.streak}</em>` : "";
    popup.innerHTML = `<span>${win ? "7" : "★"}</span><span>${win ? "7" : "7"}</span><span>${win ? "7" : "♦"}</span><strong>${win ? "JACKPOT · ACIERTO" : "SIGUE INTENTANDO"}</strong>${streakNote}`;
    document.body.appendChild(popup);
    window.setTimeout(() => popup.remove(), 1200);
  }

  function shadeHex(hex, amount) {
    const raw = hex.replace("#", "");
    const num = parseInt(raw, 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
    const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
  }

  function drawWheel(canvas, labels, rotation = 0, highlightIndex = -1) {
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const center = size / 2;
    const outerR = center - 8;
    const sliceR = outerR - 28;
    const slice = (Math.PI * 2) / labels.length;
    ctx.clearRect(0, 0, size, size);

    const rim = ctx.createLinearGradient(0, 0, size, size);
    rim.addColorStop(0, "#fff6c8");
    rim.addColorStop(0.5, "#d6a92d");
    rim.addColorStop(1, "#8a6914");
    ctx.beginPath();
    ctx.arc(center, center, outerR, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    labels.forEach((label, index) => {
      const start = rotation + index * slice;
      const end = rotation + (index + 1) * slice;
      const mid = start + slice / 2;
      const emphasized = index === highlightIndex;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, sliceR, start, end);
      ctx.closePath();
      const base = COLORS[index % COLORS.length];
      const fill = ctx.createRadialGradient(
        center + Math.cos(mid) * sliceR * 0.35,
        center + Math.sin(mid) * sliceR * 0.35,
        8,
        center,
        center,
        sliceR,
      );
      fill.addColorStop(0, shadeHex(base, emphasized ? 40 : 20));
      fill.addColorStop(1, shadeHex(base, emphasized ? -10 : -25));
      ctx.fillStyle = fill;
      ctx.fill();
      if (emphasized) {
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#fcd116";
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(mid);
      ctx.textAlign = "right";
      ctx.fillStyle = index % COLORS.length === 2 ? "#14213d" : "#fff";
      ctx.font = `700 ${emphasized ? 16 : 14}px Exo, sans-serif`;
      ctx.fillText(label.slice(0, 14), sliceR - 18, 5);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(center, center, 36, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#fcd116";
    ctx.stroke();
    ctx.fillStyle = "#003893";
    ctx.font = "800 13px Exo, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MP", center, center + 1);
  }

  function updatePickBadge(label) {
    const status = els.stage.querySelector("[data-machine-status]");
    if (status && label) {
      status.innerHTML = `Categoría seleccionada: <strong class="eval-pick-badge">${escapeHtml(label)}</strong>`;
    }
  }

  function wheelStage({ combined = false } = {}) {
    const labels = isFinal ? config.moduleLabels : ["Concepto", "Riesgo", "Norma", "Operación", "Emergencia"];
    els.stage.innerHTML = `
      <div class="eval-machine eval-wheel-machine">
        <div class="eval-machine-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <span class="eval-machine-label">${combined ? "Fase 1 · Selección del módulo" : "Ruleta de categorías"}</span>
        <div class="eval-wheel-shell"><canvas data-eval-wheel width="420" height="420"></canvas><span class="eval-wheel-pointer">▼</span></div>
        <button class="nav-btn primary-btn eval-action slot-lever-btn" type="button" data-wheel-spin>Girar ruleta</button>
        <p data-machine-status>Gira para seleccionar el reto.</p>
      </div>`;
    const canvas = els.stage.querySelector("[data-eval-wheel]");
    const button = els.stage.querySelector("[data-wheel-spin]");
    drawWheel(canvas, labels);
    injectMachineHelp(
      combined ? "Instrucciones del casino" : "Instrucciones de la ruleta",
      getMachineRule("wheel", combined),
    );
    button.addEventListener("click", () => {
      button.disabled = true;
      const spinTurns = 4 + Math.floor(Math.random() * 3);
      const slice = 360 / labels.length;
      const targetIndex = isFinal
        ? Math.floor(Math.random() * (config.moduleLabels?.length || CLASS_SLOTS))
        : Math.floor(Math.random() * labels.length);
      const targetRotation = spinTurns * 360 + (360 - targetIndex * slice - slice / 2);
      canvas.style.setProperty("--eval-wheel-rotation", `${targetRotation}deg`);
      canvas.classList.add("is-spinning");
      const selectedModule = isFinal ? targetIndex + 1 : null;
      const selectedLabel = labels[targetIndex];
      window.setTimeout(() => {
        canvas.classList.remove("is-spinning");
        drawWheel(canvas, labels, (targetRotation * Math.PI) / 180, targetIndex);
        updatePickBadge(selectedLabel);
        const question = pickQuestion(selectedModule);
        if (combined) cardStage(question, true);
        else renderQuestion(question);
      }, 1800);
    });
  }

  function diceStage(question = null, combined = false) {
    els.stage.innerHTML = `
      <div class="eval-machine eval-dice-machine">
        <div class="eval-machine-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <span class="eval-machine-label">${combined ? "Fase 3 · Bonificación" : "Dado de retos"}</span>
        <div class="eval-die-wrap"><div class="eval-die" data-eval-die>${[1, 2, 3, 4, 5, 6].map((n) => `<span class="eval-die-face face-${n}">${n}</span>`).join("")}</div></div>
        <button class="nav-btn primary-btn eval-action slot-lever-btn" type="button" data-dice-roll>Lanzar dado</button>
        <p data-machine-status>${combined ? "Obtén 5 o 6 para sumar un punto adicional." : "Lanza para recibir el siguiente reto."}</p>
      </div>`;
    const die = els.stage.querySelector("[data-eval-die]");
    const button = els.stage.querySelector("[data-dice-roll]");
    injectMachineHelp(
      combined ? "Instrucciones del dado" : "Instrucciones del dado",
      getMachineRule("dice", combined),
    );
    button.addEventListener("click", () => {
      button.disabled = true;
      const roll = Math.floor(Math.random() * 6) + 1;
      die.className = `eval-die is-rolling show-${roll}`;
      window.setTimeout(() => {
        die.classList.remove("is-rolling");
        state.dieBonus = combined && roll >= 5 ? 1 : 0;
        if (combined) {
          els.stage.querySelector("[data-machine-status]").textContent =
            state.dieBonus ? `Salió ${roll}: bonificación +1 activada.` : `Salió ${roll}: reto sin bonificación.`;
          revealOptions();
        } else {
          renderQuestion(question || pickQuestion());
        }
      }, 1000);
    });
  }

  function cardStage(question = null, combined = false) {
    const picked = question || pickQuestion();
    els.stage.innerHTML = `
      <div class="eval-machine eval-card-machine">
        <div class="eval-machine-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <span class="eval-machine-label">${combined ? "Fase 2 · Carta del reto" : "Mazo de seguridad"}</span>
        <div class="eval-card-table">
          <button class="eval-deck" type="button" data-card-draw aria-label="Repartir carta">
            <span class="eval-deck-card eval-deck-card--stack" aria-hidden="true"></span>
            <span class="eval-deck-card eval-deck-card--stack" aria-hidden="true"></span>
            <span class="eval-deck-card eval-deck-top">
              <span class="eval-deck-face eval-deck-face--back"><span>CEA</span><strong>SERVIAL</strong><small>MP</small></span>
              <span class="eval-deck-face eval-deck-face--front"><span>RETO</span><strong>${state.round + 1} / ${goal}</strong><small>★</small></span>
            </span>
          </button>
        </div>
        <p data-machine-status>Pulsa el mazo para repartir tu carta.</p>
      </div>`;
    injectMachineHelp(
      combined ? "Instrucciones de la carta" : "Instrucciones del mazo",
      getMachineRule("cards", combined),
    );
    const deck = els.stage.querySelector("[data-card-draw]");
    const status = els.stage.querySelector("[data-machine-status]");
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    deck.addEventListener("click", () => {
      deck.disabled = true;
      deck.classList.add("is-dealing");
      if (status) status.textContent = "Repartiendo carta...";
      window.setTimeout(() => {
        if (status) status.textContent = "¡Carta repartida! Responde el reto.";
        renderQuestion(picked, { delayedOptions: combined });
        if (combined) diceStage(picked, true);
      }, reducedMotion ? 260 : 1350);
    }, { once: true });
  }

  function slotStage() {
    els.stage.classList.remove("is-jackpot");
    els.stage.innerHTML = `
      <div class="eval-machine eval-slot-machine">
        <div class="eval-machine-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <span class="eval-machine-label">Jackpot de categorías</span>
        <div class="eval-slot-window">${[0, 1, 2].map((i) => `<span data-reel="${i}">7</span>`).join("")}</div>
        <button class="nav-btn primary-btn eval-action slot-lever-btn" type="button" data-slot-spin>Tirar palanca</button>
        <p data-machine-status>Consigue tres símbolos iguales para abrir el reto.</p>
      </div>`;
    const button = els.stage.querySelector("[data-slot-spin]");
    const reels = [...els.stage.querySelectorAll("[data-reel]")];
    injectMachineHelp("Instrucciones del jackpot", getMachineRule("slot"));
    button.addEventListener("click", () => {
      button.disabled = true;
      button.classList.add("lever-pulled");
      reels.forEach((reel, index) => {
        reel.classList.add("is-spinning");
        let ticks = 0;
        const timer = window.setInterval(() => {
          reel.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          ticks += 1;
          if (ticks > 8 + index * 3) {
            window.clearInterval(timer);
            reel.textContent = "7";
            reel.classList.remove("is-spinning");
            if (index === reels.length - 1) {
              els.stage.classList.add("is-jackpot");
              window.setTimeout(() => renderQuestion(pickQuestion()), 500);
            }
          }
        }, 75);
      });
      window.setTimeout(() => button.classList.remove("lever-pulled"), 450);
    });
  }

  function prepareMechanic() {
    state.current = null;
    state.dieBonus = 0;
    els.stage?.classList.remove("is-jackpot");
    els.question.innerHTML = `<p class="eval-waiting">Activa el elemento de juego para recibir el reto <strong>${state.round + 1}</strong> de <strong>${goal}</strong>.</p>`;
    const mode = config.mode || (isFinal ? "combined" : "wheel");
    if (els.mode) els.mode.textContent = config.modeLabel || mode;
    if (mode === "wheel") wheelStage();
    else if (mode === "dice") diceStage();
    else if (mode === "cards") cardStage();
    else if (mode === "slot") slotStage();
    else if (mode === "combined") wheelStage({ combined: true });
    else slotStage();
  }

  function finishEvaluation() {
    state.finished = true;
    const percent = state.round ? Math.round((state.correct / goal) * 100) : 0;
    const passed = isFinal ? state.points >= FINAL_PASS_SCORE : percent >= PASS_PERCENT;
    if (isFinal) {
      write(`${STORAGE_PREFIX}-final`, state.points);
      if (passed) write(`${STORAGE_PREFIX}-final-complete`, "1");
    } else {
      const previous = Number(read(`${STORAGE_PREFIX}-${moduleId}`, 0)) || 0;
      write(`${STORAGE_PREFIX}-${moduleId}`, Math.max(previous, percent));
      if (passed) write(`${STORAGE_PREFIX}-${moduleId}-complete`, "1");
    }
    persist();
    if (typeof applyProgressGates === "function") applyProgressGates();
    if (typeof updateHomeDashboard === "function") updateHomeDashboard();
    if (typeof syncProgressToArgo === "function") syncProgressToArgo();
    const nextHref = config.nextHref || "./index.html";
    const nextLabel = config.nextLabel || "Volver al inicio";
    const confetti = passed
      ? `<div class="eval-result-effect" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>`
      : "";
    root.innerHTML = `
      <section class="eval-result ${passed ? "is-passed" : "is-failed"}">
        ${confetti}
        <span class="eval-result-eyebrow">${passed ? "JACKPOT · EVALUACIÓN APROBADA" : "RESULTADO · DEBES REFORZAR"}</span>
        <div class="eval-result-reels"><span>${passed ? "7" : "★"}</span><span>${passed ? "7" : "7"}</span><span>${passed ? "7" : "♦"}</span></div>
        <h1>${passed ? "¡Excelente trabajo!" : "Aún puedes mejorar"}</h1>
        <p class="eval-result-score">${isFinal ? `${state.points} puntos` : `${percent}%`}</p>
        <p>${passed ? "Demostraste el dominio requerido para continuar." : `Necesitas ${isFinal ? `${FINAL_PASS_SCORE} puntos` : `${PASS_PERCENT}%`} para aprobar.`}</p>
        ${state.bestStreak >= 3 ? `<p class="eval-streak-note">Mejor racha: ${state.bestStreak} aciertos seguidos.</p>` : ""}
        <div class="pill-row">
          ${passed ? `<a class="nav-btn primary-btn slot-lever-btn" href="${nextHref}">${escapeHtml(nextLabel)}</a>` : ""}
          <button class="nav-btn warning-btn slot-lever-btn" type="button" data-result-retry>Reintentar evaluación</button>
          <a class="nav-btn warning-btn" href="./index.html">Inicio</a>
        </div>
      </section>`;
    root.querySelector("[data-result-retry]")?.addEventListener("click", resetEvaluation);
  }

  function resetEvaluation() {
    remove(sessionKey);
    if (isFinal) {
      remove(`${STORAGE_PREFIX}-final`);
      remove(`${STORAGE_PREFIX}-final-complete`);
    }
    window.location.reload();
  }

  if (!validateAccess()) return;
  bindRestartControls();
  restore();
  updateHud();
  prepareMechanic();
})();
