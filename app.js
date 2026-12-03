// Logic điều khiển Web App ôn tập Giữa kỳ IT4172 (Bài 1 - Bài 9)
(function () {
  "use strict";

  const STORAGE_KEY = "it4172_gk_progress_v1";
  const LETTERS = ["A", "B", "C", "D", "E"];
  const QUESTIONS = window.DSP_QUESTIONS || [];
  const DIAGRAMS = window.DSP_DIAGRAMS || {};
  const GUIDE = window.DSP_STUDY_GUIDE || { lessons: [], traps: [] };

  // State
  let progress = loadProgress();
  let examState = null;
  let timerHandle = null;
  let reviewOnlyWrong = false;
  const practiceDrafts = {};
  const PAGE_SIZE = 30;
  let practiceVisibleCount = PAGE_SIZE;

  function isMulti(q) {
    return q.type === "multi" || Array.isArray(q.answer);
  }

  function isNumeric(q) {
    return q.type === "numeric";
  }

  function isSingle(q) {
    return !isMulti(q) && !isNumeric(q);
  }

  function parseNumericInput(raw) {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
    if (typeof raw !== "string") return null;
    let s = raw.trim().replace(/\s+/g, "");
    if (!s) return null;
    s = s.replace(/,/g, ".");
    if (s.includes("/")) {
      const parts = s.split("/");
      if (parts.length !== 2) return null;
      const num = Number(parts[0]);
      const den = Number(parts[1]);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
      return num / den;
    }
    const v = Number(s);
    return Number.isFinite(v) ? v : null;
  }

  function isAnsweredVal(q, val) {
    if (isNumeric(q)) return parseNumericInput(val) !== null;
    if (isMulti(q)) return Array.isArray(val) && val.length > 0;
    return val !== null && val !== undefined;
  }

  function isExactCorrect(q, sel) {
    if (isNumeric(q)) {
      const v = parseNumericInput(sel);
      if (v === null) return false;
      const tol = q.tolerance !== undefined ? Number(q.tolerance) : 0.01;
      return Math.abs(v - Number(q.answer)) <= tol;
    }
    if (isMulti(q)) {
      if (!Array.isArray(sel) || !Array.isArray(q.answer)) return false;
      return sel.length === q.answer.length && q.answer.every((a) => sel.includes(a));
    }
    return sel === q.answer;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isOptionSelected(q, sel, oIdx) {
    if (isMulti(q)) return Array.isArray(sel) && sel.includes(oIdx);
    return sel === oIdx;
  }

  function isOptionCorrect(q, oIdx) {
    if (isMulti(q)) return Array.isArray(q.answer) && q.answer.includes(oIdx);
    return oIdx === q.answer;
  }

  // Helpers
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answered: parsed.answered || {}, // id -> { selected, correct }
          examsTaken: parsed.examsTaken || 0,
          bestScore: parsed.bestScore ?? null
        };
      }
    } catch (_) {}
    return { answered: {}, examsTaken: 0, bestScore: null };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
        return;
      } catch (_) {}
    }
    // Lightweight offline fallback if CDN KaTeX is unavailable
    el.querySelectorAll("p, span, li, td, h2, h3, div.q-stem, div.explain-box, div.trap-box").forEach((node) => {
      if (node.dataset.mathFallbackDone) return;
      if (node.children.length > 0 && !node.classList.contains("opt-text")) return;
      if (node.innerHTML.includes("$")) {
        node.innerHTML = node.innerHTML.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, d, i) => {
          const s = (d || i || "")
            .replace(/\\omega/g, "ω")
            .replace(/\\pi/g, "π")
            .replace(/\\delta/g, "δ")
            .replace(/\\theta/g, "θ")
            .replace(/\\phi/g, "φ")
            .replace(/\\Phi/g, "Φ")
            .replace(/\\tau/g, "τ")
            .replace(/\\Delta/g, "Δ")
            .replace(/\\infty/g, "∞")
            .replace(/\\sum/g, "∑")
            .replace(/\\int/g, "∫")
            .replace(/\\le/g, "≤")
            .replace(/\\ge/g, "≥")
            .replace(/\\neq/g, "≠")
            .replace(/\\implies/g, "⇒")
            .replace(/\\to/g, "→")
            .replace(/\\cdot/g, "·")
            .replace(/\\times/g, "×")
            .replace(/\\text\{([^}]*)\}/g, "$1")
            .replace(/\\mathrm\{([^}]*)\}/g, "$1")
            .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)")
            .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
            .replace(/\\left|\\right|\\,|\\;|\\ /g, "");
          return `<span class="mono">${s}</span>`;
        });
        node.dataset.mathFallbackDone = "1";
      }
    });
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function cloneAndShuffleQuestion(q) {
    if (isNumeric(q) || !Array.isArray(q.options)) {
      return { ...q };
    }
    const indices = q.options.map((_, i) => i);
    // Keep "Không có đáp án nào đúng" at bottom if present
    const lastSpecial = q.options.findIndex((o) => o.toLowerCase().includes("không có đáp án"));
    let perm;
    if (lastSpecial >= 0) {
      const rest = shuffleArray(indices.filter((i) => i !== lastSpecial));
      rest.push(lastSpecial);
      perm = rest;
    } else {
      perm = shuffleArray(indices);
    }
    const newAnswer = isMulti(q)
      ? q.answer.map((a) => perm.indexOf(a)).sort((a, b) => a - b)
      : perm.indexOf(q.answer);
    return {
      ...q,
      options: perm.map((idx) => q.options[idx]),
      answer: newAnswer
    };
  }

  function renderQuestionDiagram(q) {
    if (q.diagramSpec && typeof window.renderDiagramSpec === "function") {
      return `<div class="diagram-box">${window.renderDiagramSpec(q.diagramSpec)}</div>`;
    }
    if (q.diagramId && DIAGRAMS[q.diagramId]) {
      return `<div class="diagram-box">${DIAGRAMS[q.diagramId]()}</div>`;
    }
    return "";
  }

  function renderLevelTag(q) {
    const numTag = isNumeric(q) ? `<span class="tag tag-numeric">Điền số</span>` : "";
    const multiTag = isMulti(q) ? `<span class="tag tag-multi">Nhiều đáp án</span>` : "";
    const extTag = q.bankTag === "extended_120" ? `<span class="tag tag-ext">Bộ 120 mới</span>` : "";
    const bookTag = q.bankTag === "textbook_70" ? `<span class="tag tag-book">Giáo trình</span>` : "";
    let baseTag = "";
    if (q.graphLevel === "de") baseTag = `<span class="tag tag-easy">Đồ thị · Dễ</span>`;
    else if (q.graphLevel === "vua") baseTag = `<span class="tag tag-medium">Đồ thị · Vừa</span>`;
    else if (q.graphLevel === "kho") baseTag = `<span class="tag tag-hard">Đồ thị · Khó</span>`;
    else baseTag = q.difficulty === "nang_cao"
      ? `<span class="tag tag-hard">Khó &amp; Bẫy</span>`
      : `<span class="tag">Chuẩn đề thi</span>`;
    return `${numTag}${multiTag}${extTag}${bookTag}${baseTag}`;
  }

  const LECTURE_NOTE_RE = /zoh|giữ bậc 0|sqnr|dirichlet|gibbs|cánh bướm|butterfly|đảo bit|bit-reversal|bộ đệm vòng|ring buffer|lọc cực đại|u_r\(n\)|s_\{xx\}|s_xx|giáo trình|bài tập 1\./i;

  function isLectureNoteQuestion(q) {
    return q.bankTag === "textbook_70" || LECTURE_NOTE_RE.test(`${q.question || ""} ${q.source || ""}`);
  }

  function isHardQuestion(q) {
    return q.difficulty === "nang_cao" || q.graphLevel === "kho";
  }

  function isWrongQuestion(q) {
    const rec = progress.answered[q.id];
    return Boolean(rec && !rec.correct);
  }

  function pickStratified(pool, count, policy) {
    if (count <= 0) return [];
    if (pool.length <= count) {
      return shuffleArray(pool);
    }

    const mode = policy === true ? "unseen_first" : policy === false ? "random_all" : (policy || "unseen_first");

    if (mode === "wrong_first") {
      const wrongPool = pool.filter(isWrongQuestion);
      if (wrongPool.length >= count) {
        return pickStratified(wrongPool, count, "random_all");
      }
      const wrongIds = new Set(wrongPool.map((q) => q.id));
      const restPool = pool.filter((q) => !wrongIds.has(q.id));
      const fill = pickStratified(restPool, count - wrongPool.length, "unseen_first");
      return shuffleArray([...wrongPool, ...fill]);
    }

    const byLesson = {};
    let totalAvail = 0;
    for (let l = 1; l <= 9; l++) {
      const items = pool.filter((q) => q.lesson === l);
      if (mode === "unseen_first") {
        const unseen = shuffleArray(items.filter((q) => !progress.answered[q.id]));
        const wrong = shuffleArray(items.filter((q) => isWrongQuestion(q)));
        const right = shuffleArray(items.filter((q) => progress.answered[q.id] && progress.answered[q.id].correct));
        byLesson[l] = [...unseen, ...wrong, ...right];
      } else {
        byLesson[l] = shuffleArray(items);
      }
      totalAvail += items.length;
    }

    const takes = {};
    const remainders = [];
    let assigned = 0;
    for (let l = 1; l <= 9; l++) {
      const avail = byLesson[l].length;
      const exact = totalAvail > 0 ? (count * avail) / totalAvail : 0;
      const floorVal = Math.min(avail, Math.floor(exact));
      takes[l] = floorVal;
      assigned += floorVal;
      remainders.push({ l, rem: exact - floorVal, avail });
    }
    remainders.sort((a, b) => b.rem - a.rem || Math.random() - 0.5);
    while (assigned < count) {
      let progressed = false;
      for (const r of remainders) {
        if (assigned >= count) break;
        if (takes[r.l] < r.avail) {
          takes[r.l] += 1;
          assigned += 1;
          progressed = true;
        }
      }
      if (!progressed) break;
    }

    const picked = [];
    for (let l = 1; l <= 9; l++) {
      picked.push(...byLesson[l].slice(0, takes[l]));
    }
    return shuffleArray(picked);
  }

  function pickBalancedType(pool, targetCount, hardTarget, maxLectureNote, policy) {
    if (targetCount <= 0) return [];
    const chosen = [];
    const chosenIds = new Set();
    const takeUnique = (arr) => {
      for (const q of arr) {
        if (!chosenIds.has(q.id)) {
          chosenIds.add(q.id);
          chosen.push(q);
        }
      }
    };

    if (policy === "wrong_first") {
      const wrongPool = pool.filter(isWrongQuestion);
      const wrongPick = wrongPool.length > targetCount
        ? pickStratified(wrongPool, targetCount, "random_all")
        : shuffleArray(wrongPool);
      takeUnique(wrongPick);
    }

    const fillPolicy = policy === "wrong_first" ? "unseen_first" : policy;
    const remTotal = Math.max(0, targetCount - chosen.length);
    if (remTotal > 0) {
      const alreadyHard = chosen.filter(isHardQuestion).length;
      const alreadyLn = chosen.filter(isLectureNoteQuestion).length;
      const remHard = Math.max(0, Math.min(remTotal, hardTarget - alreadyHard));
      const remEasy = remTotal - remHard;
      const remLnBudget = Math.max(0, maxLectureNote - alreadyLn);

      const remainPool = pool.filter((q) => !chosenIds.has(q.id));
      const coreEasy = remainPool.filter((q) => !isLectureNoteQuestion(q) && !isHardQuestion(q));
      const coreHard = remainPool.filter((q) => !isLectureNoteQuestion(q) && isHardQuestion(q));
      const lnEasy = remainPool.filter((q) => isLectureNoteQuestion(q) && !isHardQuestion(q));
      const lnHard = remainPool.filter((q) => isLectureNoteQuestion(q) && isHardQuestion(q));

      // 1. Fill easy slots: limit Lecture Note up to remLnBudget
      if (remEasy > 0) {
        const lnQuota = Math.min(remLnBudget, lnEasy.length, remEasy);
        if (lnQuota > 0) {
          takeUnique(pickStratified(lnEasy, lnQuota, fillPolicy));
        }
        const needCoreEasy = remEasy - lnQuota;
        if (needCoreEasy > 0) {
          const pickedCE = pickStratified(coreEasy, needCoreEasy, fillPolicy);
          takeUnique(pickedCE);
          const stillNeedEasy = needCoreEasy - pickedCE.length;
          if (stillNeedEasy > 0) {
            takeUnique(pickStratified(lnEasy.filter((q) => !chosenIds.has(q.id)), stillNeedEasy, fillPolicy));
          }
        }
      }

      // 2. Fill hard slots: prefer non-Lecture Note first
      const needHardNow = Math.max(0, Math.min(targetCount - chosen.length, remHard));
      if (needHardNow > 0) {
        const pickedCH = pickStratified(coreHard.filter((q) => !chosenIds.has(q.id)), needHardNow, fillPolicy);
        takeUnique(pickedCH);
        const stillNeedHard = needHardNow - pickedCH.length;
        if (stillNeedHard > 0) {
          takeUnique(pickStratified(lnHard.filter((q) => !chosenIds.has(q.id)), stillNeedHard, fillPolicy));
        }
      }

      // 3. Fallback guarantee to reach exact targetCount if any sub-bucket fell short
      const finalNeed = targetCount - chosen.length;
      if (finalNeed > 0) {
        const leftovers = pool.filter((q) => !chosenIds.has(q.id));
        const nonLnLeft = leftovers.filter((q) => !isLectureNoteQuestion(q));
        const p1 = pickStratified(nonLnLeft, finalNeed, fillPolicy);
        takeUnique(p1);
        if (chosen.length < targetCount) {
          const p2 = pickStratified(pool.filter((q) => !chosenIds.has(q.id)), targetCount - chosen.length, fillPolicy);
          takeUnique(p2);
        }
      }
    }

    return shuffleArray(chosen);
  }

  function buildRealExam(totalCountOrRand, orderMode, pickPolicy, difficultyPreset = "standard_exam") {
    const policy = pickPolicy === true ? "unseen_first" : pickPolicy === false ? "random_all" : (pickPolicy || "unseen_first");
    const count = totalCountOrRand === "rand"
      ? 40 + Math.floor(Math.random() * 11)
      : (Number(totalCountOrRand) || 50);

    if (policy === "only_wrong") {
      const wrongPool = QUESTIONS.filter(isWrongQuestion);
      if (!wrongPool.length) return [];
      const selected = wrongPool.length > count
        ? pickStratified(wrongPool, count, "random_all")
        : shuffleArray(wrongPool);
      const cloned = selected.map(cloneAndShuffleQuestion);
      if (orderMode === "grouped") {
        return [
          ...cloned.filter(isSingle),
          ...cloned.filter(isMulti),
          ...cloned.filter(isNumeric)
        ];
      }
      return shuffleArray(cloned);
    }

    const nNumeric = 1;
    const nMulti = 9;
    const nSingle = Math.max(1, count - nNumeric - nMulti);

    let hardSingle;
    let maxLnSingle;
    let hardMulti;
    let maxLnMulti;
    let hardNum;
    let maxLnNum;

    if (difficultyPreset === "easy_review") {
      hardSingle = Math.round(nSingle * 0.1);
      maxLnSingle = 0;
      hardMulti = 1;
      maxLnMulti = 0;
      hardNum = 0;
      maxLnNum = 0;
    } else if (difficultyPreset === "challenge") {
      hardSingle = Math.round(nSingle * 0.5);
      maxLnSingle = 4;
      hardMulti = 5;
      maxLnMulti = 1;
      hardNum = 1;
      maxLnNum = 1;
    } else {
      // standard_exam (default): ~75% Chuẩn/Vừa, ~25% Nâng cao, ít Lecture Note (<= 2 câu/đề)
      hardSingle = Math.round(nSingle * 0.25);
      maxLnSingle = 2;
      hardMulti = 2;
      maxLnMulti = 0;
      hardNum = 0;
      maxLnNum = 0;
    }

    const singlePool = QUESTIONS.filter(isSingle);
    const multiPool = window.DSP_MULTI_QUESTIONS || QUESTIONS.filter(isMulti);
    const numericPool = window.DSP_NUMERIC_QUESTIONS || QUESTIONS.filter(isNumeric);

    const sItems = pickBalancedType(singlePool, nSingle, hardSingle, maxLnSingle, policy).map(cloneAndShuffleQuestion);
    const mItems = pickBalancedType(multiPool, nMulti, hardMulti, maxLnMulti, policy).map(cloneAndShuffleQuestion);
    const nItems = pickBalancedType(numericPool, nNumeric, hardNum, maxLnNum, policy).map(cloneAndShuffleQuestion);

    const combined = [...sItems, ...mItems, ...nItems];
    return orderMode === "mixed" ? shuffleArray(combined) : combined;
  }

  function buildExamSet(mode) {
    if (mode === "full") {
      return shuffleArray(QUESTIONS).map(cloneAndShuffleQuestion);
    }
    if (mode === "numeric") {
      const numPool = window.DSP_NUMERIC_QUESTIONS || QUESTIONS.filter(isNumeric);
      return pickStratified(numPool, 30, true).map(cloneAndShuffleQuestion);
    }
    if (mode === "multi") {
      const multiPool = window.DSP_MULTI_QUESTIONS || QUESTIONS.filter(isMulti);
      return pickStratified(multiPool, 30, true).map(cloneAndShuffleQuestion);
    }
    if (mode === "ext120") {
      const extPool = window.DSP_EXTENDED_QUESTIONS || QUESTIONS.filter((q) => q.bankTag === "extended_120");
      return shuffleArray(extPool).map(cloneAndShuffleQuestion);
    }
    if (mode === "ext30") {
      const extPool = window.DSP_EXTENDED_QUESTIONS || QUESTIONS.filter((q) => q.bankTag === "extended_120");
      const normQuotas = { 1: 0, 2: 2, 3: 2, 4: 2, 5: 1, 6: 1, 7: 0, 8: 2, 9: 2 };
      const diagQuotas = { 1: 1, 2: 3, 3: 3, 4: 3, 5: 2, 6: 2, 7: 1, 8: 1, 9: 2 };
      const picked = [];
      for (let lesson = 1; lesson <= 9; lesson++) {
        const lPool = extPool.filter((q) => q.lesson === lesson);
        const normPool = shuffleArray(lPool.filter((q) => !q.diagramSpec));
        const diagPool = shuffleArray(lPool.filter((q) => Boolean(q.diagramSpec)));
        picked.push(...normPool.slice(0, normQuotas[lesson]));
        picked.push(...diagPool.slice(0, diagQuotas[lesson]));
      }
      return shuffleArray(picked).map(cloneAndShuffleQuestion);
    }
    if (mode === "graph") {
      const graphPool = window.DSP_GRAPH_QUESTIONS || QUESTIONS.filter((q) => Boolean(q.graphLevel));
      const easy = shuffleArray(graphPool.filter((q) => q.graphLevel === "de")).slice(0, 10);
      const med = shuffleArray(graphPool.filter((q) => q.graphLevel === "vua")).slice(0, 10);
      const hard = shuffleArray(graphPool.filter((q) => q.graphLevel === "kho")).slice(0, 10);
      return shuffleArray([...easy, ...med, ...hard]).map(cloneAndShuffleQuestion);
    }
    if (mode === "hard") {
      const hardPool = QUESTIONS.filter((q) => q.difficulty === "nang_cao" || q.graphLevel === "kho");
      const hardSingle = pickStratified(hardPool.filter(isSingle), 30, "unseen_first");
      const hardMulti = pickStratified(hardPool.filter(isMulti), 9, "unseen_first");
      const hardNum = pickStratified(hardPool.filter(isNumeric), 1, "unseen_first");
      return shuffleArray([...hardSingle, ...hardMulti, ...hardNum]).map(cloneAndShuffleQuestion);
    }
    return buildRealExam(50, "grouped", "unseen_first");
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      if (target === "practice") renderPractice();
      if (target === "guide") renderGuide();
    });
  });

  // Home stats
  function renderHomeStats() {
    const el = document.getElementById("home-stats");
    const doneIds = Object.keys(progress.answered);
    const wrongCount = doneIds.filter((id) => !progress.answered[id].correct).length;
    const correctCount = doneIds.length - wrongCount;
    const unseenCount = Math.max(0, QUESTIONS.length - doneIds.length);
    const bestTxt = progress.bestScore !== null ? `${progress.bestScore.toFixed(1)}/10` : "Chưa có";
    el.innerHTML = `
      <span>Ngân hàng hiện có: <strong>${QUESTIONS.length}</strong> câu (Bài 1–9)</span>
      <span>Đã luyện: <strong>${doneIds.length}/${QUESTIONS.length}</strong> câu (Đúng ${correctCount} · Sai ${wrongCount})</span>
      <span>Số đề thi thử đã nộp: <strong>${progress.examsTaken}</strong></span>
      <span>Điểm cao nhất: <strong>${bestTxt}</strong></span>
    `;

    const statusEl = document.getElementById("real-builder-status");
    if (statusEl) {
      const retryBtn = wrongCount > 0
        ? `<button type="button" id="btn-retry-wrong-exam" class="btn btn-amber" style="padding:6px 12px; font-size:13px;">Làm lại ${wrongCount} câu sai ngay</button>`
        : `<span class="mono" style="color:var(--ok-green);font-weight:600;">Hiện không có câu nào làm sai</span>`;
      statusEl.innerHTML = `
        <span>Chưa làm: <strong class="mono">${unseenCount}</strong> câu · Đang làm sai (đề thi + luyện tập): <strong class="mono" style="color:${wrongCount > 0 ? "var(--err-red)" : "var(--ok-green)"};">${wrongCount}</strong> câu</span>
        ${retryBtn}
      `;
      const retryEl = document.getElementById("btn-retry-wrong-exam");
      if (retryEl) {
        retryEl.addEventListener("click", () => {
          const durationMin = Number(document.getElementById("real-duration").value) || 45;
          const orderMode = document.getElementById("real-order").value || "grouped";
          startExam("real", {
            qCount: Math.max(wrongCount, 40),
            durationMin,
            orderMode,
            pickPolicy: "only_wrong"
          });
        });
      }
    }
  }

  // Exam Runner
  document.querySelectorAll("[data-start-exam]").forEach((btn) => {
    btn.addEventListener("click", () => startExam(btn.dataset.startExam));
  });

  const realStartBtn = document.getElementById("btn-start-real-exam");
  if (realStartBtn) {
    realStartBtn.addEventListener("click", () => {
      const qCountRaw = document.getElementById("real-q-count").value || "50";
      const qCount = qCountRaw === "rand" ? "rand" : (Number(qCountRaw) || 50);
      const durationMin = Number(document.getElementById("real-duration").value) || 45;
      const orderMode = document.getElementById("real-order").value || "grouped";
      const pickPolicy = document.getElementById("real-pick-policy").value || "unseen_first";
      const diffEl = document.getElementById("real-difficulty");
      const difficultyPreset = diffEl ? diffEl.value : "standard_exam";
      startExam("real", { qCount, durationMin, orderMode, pickPolicy, difficultyPreset });
    });
  }

  function startExam(mode, customConfig) {
    const noticeEl = document.getElementById("real-builder-notice");
    if (noticeEl) {
      noticeEl.classList.add("hidden");
      noticeEl.textContent = "";
    }

    let items;
    let totalSeconds;
    let label;

    if (mode === "real" && customConfig) {
      const diffPreset = customConfig.difficultyPreset || "standard_exam";
      items = buildRealExam(customConfig.qCount, customConfig.orderMode, customConfig.pickPolicy, diffPreset);
      if (!items.length) {
        if (noticeEl) {
          noticeEl.textContent = "Bạn chưa có câu nào làm sai để tạo đề ôn lại. Hãy chọn nguồn câu khác (ví dụ: Ưu tiên câu chưa làm trước).";
          noticeEl.classList.remove("hidden");
        }
        return;
      }
      totalSeconds = customConfig.durationMin * 60;
      const nS = items.filter(isSingle).length;
      const nM = items.filter(isMulti).length;
      const nN = items.filter(isNumeric).length;
      const diffLabels = {
        standard_exam: "Chuẩn đề cũ",
        easy_review: "Ôn nền tảng",
        challenge: "Nâng cao"
      };
      const diffTagTxt = diffLabels[diffPreset] || "Chuẩn đề cũ";
      label = customConfig.pickPolicy === "only_wrong"
        ? `Ôn lại ${items.length} câu đã làm sai (${nS} một ĐA · ${nM} nhiều ĐA · ${nN} điền số)`
        : `Đề ${items.length} câu · ${diffTagTxt} (${nS} một ĐA · ${nM} nhiều ĐA · ${nN} điền số · ${customConfig.durationMin} phút)`;
    } else {
      items = buildExamSet(mode);
      const durations = {
        numeric: 45 * 60,
        multi: 45 * 60,
        graph: 40 * 60,
        hard: 45 * 60,
        ext30: 45 * 60,
        ext120: 150 * 60,
        full: 300 * 60
      };
      const labels = {
        numeric: "Đề luyện Điền đáp án số (30 câu)",
        multi: "Đề Nhiều đáp án (30 câu)",
        graph: "Đề chuyên sâu Đồ thị & Sơ đồ (30 câu)",
        hard: "Đề thử thách Khó & Bẫy tổng hợp (40 câu)",
        ext30: "Đề thi Bộ 120 câu mới (30 câu · 4:6)",
        ext120: "Luyện trọn bộ 120 câu mới",
        full: `Trọn bộ Ngân hàng (${QUESTIONS.length} câu)`
      };
      totalSeconds = durations[mode] || 45 * 60;
      label = labels[mode] || "Đề thi thử Giữa kỳ";
    }

    examState = {
      mode,
      label,
      items,
      answers: items.map((q) => (isMulti(q) ? [] : isNumeric(q) ? "" : null)),
      flagged: new Array(items.length).fill(false),
      current: 0,
      secondsLeft: totalSeconds,
      totalSeconds
    };
    reviewOnlyWrong = false;

    document.getElementById("exam-setup").classList.add("hidden");
    document.getElementById("exam-results").classList.add("hidden");
    document.getElementById("exam-active").classList.remove("hidden");
    document.getElementById("exam-mode-label").textContent = examState.label;

    if (timerHandle) clearInterval(timerHandle);
    updateTimerUI();
    timerHandle = setInterval(() => {
      if (!examState) return;
      examState.secondsLeft -= 1;
      updateTimerUI();
      if (examState.secondsLeft <= 0) {
        submitExam();
      }
    }, 1000);

    renderExamQuestion();
    renderExamNav();
  }

  function updateExamProgressOnly(changedIdx) {
    if (!examState) return;
    const answeredCount = examState.answers.filter((a, i) => isAnsweredVal(examState.items[i], a)).length;
    document.getElementById("exam-progress-count").textContent = `${answeredCount}/${examState.items.length} câu đã làm`;
    document.getElementById("exam-progress-fill").style.width = `${(answeredCount / examState.items.length) * 100}%`;
    if (changedIdx !== undefined) {
      const cell = document.querySelector(`#exam-nav-grid [data-jump="${changedIdx}"]`);
      if (cell) {
        cell.classList.toggle("answered", isAnsweredVal(examState.items[changedIdx], examState.answers[changedIdx]));
      }
    }
  }

  function updateTimerUI() {
    if (!examState) return;
    const el = document.getElementById("exam-timer");
    el.textContent = formatMMSS(Math.max(0, examState.secondsLeft));
    el.classList.toggle("urgent", examState.secondsLeft <= 300);
  }

  function renderExamNav() {
    if (!examState) return;
    const grid = document.getElementById("exam-nav-grid");
    const answeredCount = examState.answers.filter((a, i) => isAnsweredVal(examState.items[i], a)).length;
    document.getElementById("exam-progress-count").textContent = `${answeredCount}/${examState.items.length} câu đã làm`;
    document.getElementById("exam-progress-fill").style.width = `${(answeredCount / examState.items.length) * 100}%`;

    grid.innerHTML = examState.items
      .map((_, i) => {
        const cls = [
          "nav-cell",
          isAnsweredVal(examState.items[i], examState.answers[i]) ? "answered" : "",
          i === examState.current ? "current" : "",
          examState.flagged[i] ? "flagged" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-jump="${i}">${i + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        examState.current = Number(btn.dataset.jump);
        renderExamQuestion();
        renderExamNav();
      });
    });
  }

  function renderExamQuestion() {
    if (!examState) return;
    const idx = examState.current;
    const q = examState.items[idx];
    const selected = examState.answers[idx];
    const isFlagged = examState.flagged[idx];
    const multi = isMulti(q);
    const numMode = isNumeric(q);
    const card = document.getElementById("exam-question-card");

    const diagramHtml = renderQuestionDiagram(q);

    const diffTag = renderLevelTag(q);
    const multiBanner = multi
      ? `<div class="multi-hint">Câu hỏi chọn nhiều đáp án (${q.options.length} lựa chọn A–${LETTERS[q.options.length - 1]}). Nhấn để bật/tắt các phương án đúng.</div>`
      : numMode
        ? `<div class="multi-hint">Câu hỏi điền đáp án ngắn dạng số. Nhập số nguyên, thập phân (dùng <code>.</code> hoặc <code>,</code>) hoặc phân số (ví dụ <code>7/2</code>).</div>`
        : "";
    const kbdRange = numMode ? "Enter chuyển câu sau" : `1–${q.options.length} chọn đáp án`;

    const bodyHtml = numMode
      ? `<div class="numeric-input-wrap">
           <div class="numeric-row">
             <input type="text" inputmode="decimal" id="exam-numeric-input" class="numeric-input" placeholder="Nhập đáp án số..." autocomplete="off" />
             ${q.unit ? `<span class="numeric-unit">${q.unit}</span>` : ""}
           </div>
           <div class="numeric-help">Sai số chấp nhận: &plusmn;${q.tolerance ?? 0.01}</div>
         </div>`
      : `<div class="options-list">
           ${q.options
             .map(
               (opt, oIdx) => {
                 const selFlag = isOptionSelected(q, selected, oIdx);
                 const badgeTxt = multi ? (selFlag ? `✓ ${LETTERS[oIdx]}` : LETTERS[oIdx]) : LETTERS[oIdx];
                 return `
           <button type="button" class="opt-btn ${selFlag ? "selected" : ""}" data-choose="${oIdx}">
             <span class="opt-letter ${multi ? "opt-check" : ""}">${badgeTxt}</span>
             <span class="opt-text">${opt}</span>
           </button>`;
               }
             )
             .join("")}
         </div>`;

    card.innerHTML = `
      <div class="q-meta">
        <div class="q-tags">
          <span class="mono" style="font-weight:700;">Câu ${idx + 1}/${examState.items.length}</span>
          <span class="tag tag-lesson">${q.lessonTitle}</span>
          ${diffTag}
        </div>
        <span class="tag">${q.source}</span>
      </div>
      ${multiBanner}
      <div class="q-stem">${q.question}</div>
      ${diagramHtml}
      ${bodyHtml}
      <div class="q-footer">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="btn-flag-q" class="btn btn-amber ${isFlagged ? "active" : ""}">
            ${isFlagged ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}
          </button>
          <span class="kbd-hint">Phím tắt: ${kbdRange} · ←/→ chuyển câu</span>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" id="btn-prev-q" class="btn" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" id="btn-next-q" class="btn btn-primary" ${idx === examState.items.length - 1 ? "disabled" : ""}>Câu sau →</button>
        </div>
      </div>
    `;

    if (numMode) {
      const inp = card.querySelector("#exam-numeric-input");
      inp.value = typeof selected === "string" ? selected : "";
      inp.addEventListener("input", () => {
        examState.answers[idx] = inp.value;
        updateExamProgressOnly(idx);
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && examState.current < examState.items.length - 1) {
          e.preventDefault();
          examState.current += 1;
          renderExamQuestion();
          renderExamNav();
        }
      });
    } else {
      card.querySelectorAll("[data-choose]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.choose);
          if (multi) {
            const cur = Array.isArray(examState.answers[idx]) ? examState.answers[idx].slice() : [];
            const pos = cur.indexOf(chosen);
            if (pos >= 0) cur.splice(pos, 1);
            else cur.push(chosen);
            cur.sort((a, b) => a - b);
            examState.answers[idx] = cur;
          } else {
            examState.answers[idx] = chosen;
          }
          renderExamQuestion();
          renderExamNav();
        });
      });
    }

    card.querySelector("#btn-flag-q").addEventListener("click", () => {
      examState.flagged[idx] = !examState.flagged[idx];
      renderExamQuestion();
      renderExamNav();
    });

    const prevBtn = card.querySelector("#btn-prev-q");
    const nextBtn = card.querySelector("#btn-next-q");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (examState.current > 0) {
          examState.current -= 1;
          renderExamQuestion();
          renderExamNav();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (examState.current < examState.items.length - 1) {
          examState.current += 1;
          renderExamQuestion();
          renderExamNav();
        }
      });
    }

    renderMath(card);
  }

  document.getElementById("btn-quit-exam").addEventListener("click", () => {
    if (timerHandle) clearInterval(timerHandle);
    examState = null;
    document.getElementById("exam-active").classList.add("hidden");
    document.getElementById("exam-setup").classList.remove("hidden");
    renderHomeStats();
  });

  document.getElementById("btn-submit-exam").addEventListener("click", submitExam);

  function submitExam() {
    if (!examState) return;
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = null;

    const total = examState.items.length;
    let correctCount = 0;
    const byLesson = {};
    for (let l = 1; l <= 9; l++) byLesson[l] = { total: 0, correct: 0 };

    examState.items.forEach((q, i) => {
      const sel = examState.answers[i];
      const ok = isExactCorrect(q, sel);
      if (ok) correctCount += 1;
      byLesson[q.lesson].total += 1;
      if (ok) byLesson[q.lesson].correct += 1;
      if (isAnsweredVal(q, sel)) {
        progress.answered[q.id] = { selected: sel, correct: ok };
      }
    });

    const score10 = (correctCount / total) * 10;
    progress.examsTaken += 1;
    if (progress.bestScore === null || score10 > progress.bestScore) {
      progress.bestScore = score10;
    }
    saveProgress();

    const elapsed = examState.totalSeconds - Math.max(0, examState.secondsLeft);
    document.getElementById("exam-active").classList.add("hidden");
    renderExamResults(score10, correctCount, total, elapsed, byLesson);
  }

  function renderExamResults(score10, correctCount, total, elapsedSec, byLesson) {
    const resEl = document.getElementById("exam-results");
    resEl.classList.remove("hidden");

    const weakLessons = Object.entries(byLesson)
      .filter(([, s]) => s.total > 0 && s.correct / s.total < 0.7)
      .map(([l]) => `Bài ${l}`);
    const advice = weakLessons.length
      ? `Nên ôn lại kỹ: <strong>${weakLessons.join(", ")}</strong> (tỷ lệ đúng dưới 70%).`
      : "Tất cả các bài đều đạt từ 70% trở lên — phong độ rất vững!";

    const rowsHtml = Object.entries(byLesson)
      .filter(([, s]) => s.total > 0)
      .map(([l, s]) => {
        const pct = Math.round((s.correct / s.total) * 100);
        const status = pct >= 70
          ? `<span style="color:var(--ok-green);font-weight:600;">Đạt (${pct}%)</span>`
          : `<span style="color:var(--ch2-amber);font-weight:600;">Cần ôn lại (${pct}%)</span>`;
        return `<tr><td>Bài ${l}</td><td class="mono">${s.correct}/${s.total}</td><td>${status}</td></tr>`;
      })
      .join("");

    const byType = {
      single: { label: "Một đáp án", total: 0, correct: 0 },
      multi: { label: "Nhiều đáp án", total: 0, correct: 0 },
      numeric: { label: "Điền đáp án số", total: 0, correct: 0 }
    };
    examState.items.forEach((q, i) => {
      const k = isNumeric(q) ? "numeric" : isMulti(q) ? "multi" : "single";
      byType[k].total += 1;
      if (isExactCorrect(q, examState.answers[i])) byType[k].correct += 1;
    });
    const typeCardsHtml = Object.values(byType)
      .filter((t) => t.total > 0)
      .map((t) => {
        const pct = Math.round((t.correct / t.total) * 100);
        return `
          <div class="type-breakdown-card">
            <div class="type-breakdown-title">${t.label}</div>
            <div class="type-breakdown-score">${t.correct}/${t.total} <span style="font-size:13px;font-weight:500;color:var(--ink-muted);">(${pct}%)</span></div>
          </div>`;
      })
      .join("");

    const filteredItems = examState.items
      .map((q, i) => ({ q, i, sel: examState.answers[i] }))
      .filter(({ q, sel }) => (!reviewOnlyWrong ? true : !isExactCorrect(q, sel)));

    const reviewHtml = filteredItems
      .map(({ q, i, sel }) => {
        const isOk = isExactCorrect(q, sel);
        const answered = isAnsweredVal(q, sel);
        const multi = isMulti(q);
        const numMode = isNumeric(q);
        const diagramHtml = renderQuestionDiagram(q);
        const answerSectionHtml = numMode
          ? `<div class="numeric-answer-reveal ${isOk ? "is-correct" : "is-wrong"}">
               <div><strong>Bạn đã nhập:</strong> ${answered ? `<code>${escapeHtml(String(sel))}</code>${q.unit ? ` ${q.unit}` : ""}` : "<em>Chưa nhập</em>"}</div>
               <div style="margin-top:4px;"><strong>Đáp án chuẩn:</strong> <code style="color:var(--ok-green);font-weight:700;">${q.answerDisplay || q.answer}</code>${q.unit ? ` ${q.unit}` : ""} <span style="color:var(--ink-muted);font-size:12.5px;">(sai số cho phép &plusmn;${q.tolerance ?? 0.01})</span></div>
             </div>`
          : `<div class="options-list">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = "opt-btn";
                  let badge = "";
                  const wasPicked = isOptionSelected(q, sel, oIdx);
                  const shouldPick = isOptionCorrect(q, oIdx);
                  if (shouldPick) {
                    if (!multi || wasPicked) cls += " correct";
                    else {
                      cls += " missed";
                      badge = `<span class="missed-badge">Đáp án đúng (bỏ sót)</span>`;
                    }
                  } else if (wasPicked) {
                    cls += " wrong";
                  }
                  return `<div class="${cls}"><span class="opt-letter">${LETTERS[oIdx]}</span><span class="opt-text">${opt}</span>${badge}</div>`;
                })
                .join("")}
            </div>`;
        return `
          <div class="panel" style="border-left: 4px solid ${isOk ? "var(--ok-green)" : "var(--err-red)"};">
            <div class="q-meta">
              <div class="q-tags">
                <span class="mono" style="font-weight:700;">Câu ${i + 1}</span>
                <span class="tag tag-lesson">${q.lessonTitle}</span>
                ${renderLevelTag(q)}
                <span class="tag" style="color:${isOk ? "var(--ok-green)" : "var(--err-red)"};">
                  ${isOk ? "Đúng" : !answered ? "Chưa làm" : "Sai"}
                </span>
              </div>
              <span class="tag">${q.source}</span>
            </div>
            <div class="q-stem">${q.question}</div>
            ${diagramHtml}
            ${answerSectionHtml}
            <div class="explain-box"><b>Giải thích:</b> ${q.explanation}</div>
            <div class="trap-box"><b>Bẫy đề thi cần nhớ:</b> ${q.trapNote}</div>
          </div>`;
      })
      .join("");

    resEl.innerHTML = `
      <div class="score-banner">
        <div>
          <div style="font-size:13px; color:var(--ink-muted);">${examState.label} · Thời gian làm: <span class="mono">${formatMMSS(elapsedSec)}</span></div>
          <div class="score-big">${score10.toFixed(2)} / 10</div>
          <div style="font-size:14px;">Đúng <strong class="mono">${correctCount}/${total}</strong> câu · ${advice}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="btn-toggle-wrong" class="btn btn-amber ${reviewOnlyWrong ? "active" : ""}">
            ${reviewOnlyWrong ? "Hiện tất cả câu" : "Chỉ xem câu sai / bỏ trống"}
          </button>
          <button type="button" id="btn-retake" class="btn btn-primary">Làm đề mới</button>
        </div>
      </div>

      <h3 style="margin:0 0 8px; font-size:15px;">Phân tích theo dạng câu hỏi</h3>
      <div class="type-breakdown-grid">${typeCardsHtml}</div>

      <h3 style="margin:0 0 8px; font-size:15px;">Phân tích kết quả theo từng bài</h3>
      <table class="breakdown-table">
        <thead><tr><th>Phạm vi</th><th>Số câu đúng</th><th>Đánh giá</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <h3 style="margin:12px 0 6px; font-size:15px;">Chi tiết lời giải từng câu</h3>
      <div class="review-list">${reviewHtml || "<p>Bạn làm đúng 100%, không có câu sai nào!</p>"}</div>
    `;

    resEl.querySelector("#btn-toggle-wrong").addEventListener("click", () => {
      reviewOnlyWrong = !reviewOnlyWrong;
      renderExamResults(score10, correctCount, total, elapsedSec, byLesson);
    });
    resEl.querySelector("#btn-retake").addEventListener("click", () => {
      resEl.classList.add("hidden");
      document.getElementById("exam-setup").classList.remove("hidden");
      examState = null;
      renderHomeStats();
    });

    renderMath(resEl);
  }

  // Keyboard shortcuts during exam
  document.addEventListener("keydown", (e) => {
    const examTabActive = document.getElementById("tab-exam").classList.contains("active");
    const examRunning = !document.getElementById("exam-active").classList.contains("hidden");
    if (!examTabActive || !examRunning || !examState) return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    const key = e.key.toLowerCase();
    const mapChoice = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
    const qCur = examState.items[examState.current];
    if (key in mapChoice && Array.isArray(qCur.options) && mapChoice[key] < qCur.options.length) {
      const choiceIdx = mapChoice[key];
      if (isMulti(qCur)) {
        const cur = Array.isArray(examState.answers[examState.current]) ? examState.answers[examState.current].slice() : [];
        const pos = cur.indexOf(choiceIdx);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(choiceIdx);
        cur.sort((a, b) => a - b);
        examState.answers[examState.current] = cur;
      } else {
        examState.answers[examState.current] = choiceIdx;
      }
      renderExamQuestion();
      renderExamNav();
    } else if (e.key === "ArrowLeft" && examState.current > 0) {
      examState.current -= 1;
      renderExamQuestion();
      renderExamNav();
    } else if (e.key === "ArrowRight" && examState.current < examState.items.length - 1) {
      examState.current += 1;
      renderExamQuestion();
      renderExamNav();
    }
  });

  // Tab 2: Practice mode
  const fLesson = document.getElementById("filter-lesson");
  const fDiff = document.getElementById("filter-diff");
  const fKind = document.getElementById("filter-kind");
  [fLesson, fDiff, fKind].forEach((sel) =>
    sel.addEventListener("change", () => {
      practiceVisibleCount = PAGE_SIZE;
      renderPractice();
    })
  );

  document.getElementById("btn-reset-practice").addEventListener("click", () => {
    progress.answered = {};
    practiceVisibleCount = PAGE_SIZE;
    saveProgress();
    renderPractice();
    renderHomeStats();
  });

  function renderPractice() {
    const lv = fLesson.value;
    const dv = fDiff.value;
    const kv = fKind.value;

    const list = QUESTIONS.filter((q) => {
      if (lv !== "all" && String(q.lesson) !== lv) return false;
      if (dv === "de" || dv === "vua" || dv === "kho") {
        if (q.graphLevel !== dv) return false;
      } else if (dv !== "all" && q.difficulty !== dv) {
        return false;
      }
      if (kv === "diagram" && !(q.diagramId || q.diagramSpec)) return false;
      if (kv === "single_all" && !isSingle(q)) return false;
      if (kv === "multi_choice" && !isMulti(q)) return false;
      if (kv === "numeric_100" && !isNumeric(q)) return false;
      if (kv === "textbook_70" && q.bankTag !== "textbook_70") return false;
      if (kv === "graph_new" && !q.graphLevel) return false;
      if (kv === "extended_120" && q.bankTag !== "extended_120") return false;
      if (kv === "extended_text" && !(q.bankTag === "extended_120" && !q.diagramSpec)) return false;
      if (kv === "extended_diag" && !(q.bankTag === "extended_120" && q.diagramSpec)) return false;
      if (kv === "orig_65" && (q.graphLevel || q.bankTag === "extended_120" || q.bankTag === "textbook_70" || isMulti(q) || isNumeric(q))) return false;
      if (kv === "wrong") {
        const rec = progress.answered[q.id];
        if (!rec || rec.correct) return false;
      }
      return true;
    });

    const visibleList = list.slice(0, practiceVisibleCount);
    document.getElementById("practice-count").textContent =
      list.length > visibleList.length ? `Hiển thị ${visibleList.length}/${list.length} câu` : `${list.length} câu`;
    const container = document.getElementById("practice-list");
    if (!list.length) {
      container.innerHTML = `<div class="panel"><p style="margin:0;color:var(--ink-muted);">Không có câu hỏi nào khớp bộ lọc hiện tại.</p></div>`;
      return;
    }

    const cardsHtml = visibleList
      .map((q) => {
        const rec = progress.answered[q.id];
        const answered = Boolean(rec);
        const multi = isMulti(q);
        const numMode = isNumeric(q);
        const draftSel = practiceDrafts[q.id];
        const diagramHtml = renderQuestionDiagram(q);
        const diffTag = renderLevelTag(q);
        const multiBanner = multi && !answered
          ? `<div class="multi-hint">Chọn nhiều đáp án đúng (tích các lựa chọn rồi bấm <b>Kiểm tra đáp án</b>).</div>`
          : numMode && !answered
            ? `<div class="multi-hint">Nhập giá trị số (dùng <code>.</code>, <code>,</code> hoặc phân số như <code>7/2</code>) rồi bấm <b>Kiểm tra</b>.</div>`
            : "";

        let interactionHtml = "";
        if (numMode) {
          if (answered) {
            interactionHtml = `
              <div class="numeric-answer-reveal ${rec.correct ? "is-correct" : "is-wrong"}">
                <div><strong>Bạn đã nhập:</strong> <code>${escapeHtml(String(rec.selected))}</code>${q.unit ? ` ${q.unit}` : ""} · <strong>${rec.correct ? "Chính xác" : "Chưa đúng"}</strong></div>
                <div style="margin-top:4px;"><strong>Đáp án chuẩn:</strong> <code style="color:var(--ok-green);font-weight:700;">${q.answerDisplay || q.answer}</code>${q.unit ? ` ${q.unit}` : ""} <span style="color:var(--ink-muted);font-size:12.5px;">(sai số &plusmn;${q.tolerance ?? 0.01})</span></div>
              </div>
              <div class="practice-multi-actions">
                <button type="button" class="btn" data-retry-item="${q.id}">Làm lại câu này</button>
              </div>`;
          } else {
            const draftVal = typeof draftSel === "string" ? draftSel : "";
            interactionHtml = `
              <div class="numeric-input-wrap">
                <div class="numeric-row">
                  <input type="text" inputmode="decimal" class="numeric-input" data-num-input="${q.id}" value="${escapeHtml(draftVal)}" placeholder="Nhập đáp án số..." autocomplete="off" />
                  ${q.unit ? `<span class="numeric-unit">${q.unit}</span>` : ""}
                  <button type="button" class="btn btn-primary" data-check-num="${q.id}">Kiểm tra</button>
                </div>
                <div class="numeric-help">Sai số cho phép: &plusmn;${q.tolerance ?? 0.01}</div>
              </div>`;
          }
        } else {
          const draftArr = Array.isArray(draftSel) ? draftSel : [];
          interactionHtml = `
            <div class="options-list">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = "opt-btn";
                  let badge = "";
                  const picked = answered
                    ? isOptionSelected(q, rec.selected, oIdx)
                    : (multi && draftArr.includes(oIdx));
                  if (answered) {
                    const shouldPick = isOptionCorrect(q, oIdx);
                    if (shouldPick) {
                      if (!multi || picked) cls += " correct";
                      else {
                        cls += " missed";
                        badge = `<span class="missed-badge">Đáp án đúng (bỏ sót)</span>`;
                      }
                    } else if (picked) {
                      cls += " wrong";
                    }
                  } else if (picked) {
                    cls += " selected";
                  }
                  const letterTxt = multi && !answered && picked ? `✓ ${LETTERS[oIdx]}` : LETTERS[oIdx];
                  return `
                    <button type="button" class="${cls}" data-practice-opt="${oIdx}" ${answered ? "disabled" : ""}>
                      <span class="opt-letter ${multi ? "opt-check" : ""}">${letterTxt}</span>
                      <span class="opt-text">${opt}</span>
                      ${badge}
                    </button>`;
                })
                .join("")}
            </div>
            ${
              multi && !answered
                ? `<div class="practice-multi-actions">
                     <button type="button" class="btn btn-primary" data-check-multi="${q.id}" ${draftArr.length === 0 ? "disabled" : ""}>Kiểm tra đáp án (${draftArr.length} đã chọn)</button>
                   </div>`
                : ""
            }
            ${
              answered && multi
                ? `<div class="practice-multi-actions"><button type="button" class="btn" data-retry-item="${q.id}">Làm lại câu này</button></div>`
                : ""
            }`;
        }

        return `
          <article class="panel" data-qid="${q.id}">
            <div class="q-meta">
              <div class="q-tags">
                <span class="mono" style="font-weight:700;">${q.id}</span>
                <span class="tag tag-lesson">${q.lessonTitle}</span>
                ${diffTag}
                ${q.diagramId || q.diagramSpec ? `<span class="tag">Có hình vẽ</span>` : ""}
              </div>
              <span class="tag">${q.source}</span>
            </div>
            ${multiBanner}
            <div class="q-stem">${q.question}</div>
            ${diagramHtml}
            ${interactionHtml}
            ${
              answered
                ? `<div class="explain-box"><b>Giải thích:</b> ${q.explanation}</div>
                   <div class="trap-box"><b>Bẫy đề cũ cần tránh:</b> ${q.trapNote}</div>`
                : ""
            }
          </article>`;
      })
      .join("");

    const loadMoreHtml =
      list.length > visibleList.length
        ? `<div class="load-more-wrap">
             <button type="button" id="btn-load-more" class="btn btn-primary">
               Tải thêm ${Math.min(PAGE_SIZE, list.length - visibleList.length)} câu (${visibleList.length}/${list.length})
             </button>
           </div>`
        : "";

    container.innerHTML = cardsHtml + loadMoreHtml;

    const loadMoreBtn = container.querySelector("#btn-load-more");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        practiceVisibleCount += PAGE_SIZE;
        renderPractice();
      });
    }

    container.querySelectorAll("[data-qid]").forEach((card) => {
      const qid = card.dataset.qid;
      const q = QUESTIONS.find((item) => item.id === qid);
      const multi = isMulti(q);

      if (isNumeric(q)) {
        const inp = card.querySelector(`[data-num-input="${qid}"]`);
        const chkBtn = card.querySelector(`[data-check-num="${qid}"]`);
        const submitPracticeNum = () => {
          if (!inp) return;
          const valStr = inp.value.trim();
          if (parseNumericInput(valStr) === null) {
            inp.focus();
            return;
          }
          progress.answered[qid] = { selected: valStr, correct: isExactCorrect(q, valStr) };
          delete practiceDrafts[qid];
          saveProgress();
          renderPractice();
          renderHomeStats();
        };
        if (inp) {
          inp.addEventListener("input", () => {
            practiceDrafts[qid] = inp.value;
          });
          inp.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submitPracticeNum();
            }
          });
        }
        if (chkBtn) chkBtn.addEventListener("click", submitPracticeNum);
      } else {
        card.querySelectorAll("[data-practice-opt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sel = Number(btn.dataset.practiceOpt);
            if (multi) {
              if (progress.answered[qid]) return;
              const cur = Array.isArray(practiceDrafts[qid]) ? practiceDrafts[qid].slice() : [];
              const pos = cur.indexOf(sel);
              if (pos >= 0) cur.splice(pos, 1);
              else cur.push(sel);
              cur.sort((a, b) => a - b);
              practiceDrafts[qid] = cur;
              renderPractice();
            } else {
              progress.answered[qid] = { selected: sel, correct: sel === q.answer };
              saveProgress();
              renderPractice();
              renderHomeStats();
            }
          });
        });
        const checkBtn = card.querySelector(`[data-check-multi="${qid}"]`);
        if (checkBtn) {
          checkBtn.addEventListener("click", () => {
            const cur = (practiceDrafts[qid] || []).slice().sort((a, b) => a - b);
            if (!cur.length) return;
            progress.answered[qid] = { selected: cur, correct: isExactCorrect(q, cur) };
            delete practiceDrafts[qid];
            saveProgress();
            renderPractice();
            renderHomeStats();
          });
        }
      }

      const retryBtn = card.querySelector(`[data-retry-item="${qid}"]`);
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          delete progress.answered[qid];
          delete practiceDrafts[qid];
          saveProgress();
          renderPractice();
          renderHomeStats();
        });
      }
    });

    renderMath(container);
  }

  // Tab 3: Study Guide & Embedded PDF
  let guideRendered = false;
  function renderGuide() {
    if (guideRendered) return;
    guideRendered = true;
    const container = document.getElementById("guide-web-view");

    const lessonsHtml = GUIDE.lessons
      .map(
        (item) => `
        <section class="panel guide-lesson">
          <h3>${item.title}</h3>
          <div class="guide-sub">${item.weight}</div>
          <div class="formula-strip">
            ${item.formulas.map((f) => `<div>$$${f}$$</div>`).join("")}
          </div>
          <ul class="guide-bullets">
            ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="trap-box"><b>Bẫy đề thi cần nhớ:</b> ${item.trap}</div>
        </section>`
      )
      .join("");

    const trapsRows = GUIDE.traps
      .map(
        (r) => `<tr>
          <td class="mono">${r[0]}</td>
          <td><b>${r[1]}</b></td>
          <td style="color:var(--err-red);">${r[2]}</td>
          <td style="color:var(--ok-green);font-weight:500;">${r[3]}</td>
        </tr>`
      )
      .join("");

    container.innerHTML = `
      ${lessonsHtml}
      <section class="panel traps-table-wrap">
        <h3 style="margin:0 0 10px; color:var(--ch2-amber);">Bảng 15 bẫy kinh điển từ đề thi Giữa kỳ &amp; Quá trình IT4172</h3>
        <table class="breakdown-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Dạng câu hỏi</th>
              <th>Bẫy dễ chọn nhầm</th>
              <th>Cách làm chuẩn 100%</th>
            </tr>
          </thead>
          <tbody>${trapsRows}</tbody>
        </table>
      </section>
    `;
    renderMath(container);
  }

  document.getElementById("btn-view-web").addEventListener("click", () => {
    document.getElementById("btn-view-web").classList.add("btn-primary");
    document.getElementById("btn-view-pdf").classList.remove("btn-primary");
    document.getElementById("guide-web-view").classList.remove("hidden");
    document.getElementById("guide-pdf-view").classList.add("hidden");
  });

  document.getElementById("btn-view-pdf").addEventListener("click", () => {
    document.getElementById("btn-view-pdf").classList.add("btn-primary");
    document.getElementById("btn-view-web").classList.remove("btn-primary");
    document.getElementById("guide-web-view").classList.add("hidden");
    document.getElementById("guide-pdf-view").classList.remove("hidden");
  });

  // Boot
  window.addEventListener("DOMContentLoaded", () => {
    renderHomeStats();
    renderMath(document.body);
  });
})();
