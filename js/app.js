/**
 * 喬喬的初音日文音樂學園 v2 — 多鄰國風格「單一路線・專注闖關」互動主程式
 */
import { BASIC_KANA, DAKUTEN_KANA, YOON_KANA, KANA_ROWS } from "./data_kana.js?v=20261219e";
import { VOCAB_LIST, GRAMMAR_UNITS, PRACTICE_SONGS, CLASSIC_SONG_DECODERS, ACHIEVEMENTS, TITLES_BY_LEVEL } from "./data_curriculum.js?v=20261219e";
import { PATH_UNITS, getAllLessonsFlat, buildLessonSteps } from "./data_path.js?v=20261219e";
import { speakJapanese, stopJapaneseAudio, playNoteSound, getVoiceStatus, unlockAudioSystem, preloadLessonAudio, isLineInAppBrowser } from "./audio.js?v=20261219e";

const STORAGE_V2 = "qiaoqiao_miku_jp_v2";
const STORAGE_V1 = "qiaoqiao_miku_jp_v1";

const kanaMap = Object.fromEntries(BASIC_KANA.map((k) => [k.h, k]));
const vocabById = Object.fromEntries(VOCAB_LIST.map((v) => [v.id, v]));

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function defaultState() {
  return {
    exp: 0,
    notes: 0,
    streak: 0,
    lastActiveDate: "",
    todayDate: todayStr(),
    todayLessons: 0,
    theme: "miku",
    slowMode: false,
    unlockAll: false,
    completedLessons: {},
    kanaMastered: {},
    vocabMastered: {},
    grammarSolved: {},
    writeCount: 0,
    bestCombo: 0,
    fullCombos: 0,
    lyricClicks: 0
  };
}

function loadState() {
  const base = defaultState();
  try {
    const rawV2 = localStorage.getItem(STORAGE_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      const merged = { ...base, ...parsed };
      if (merged.todayDate !== todayStr()) {
        merged.todayDate = todayStr();
        merged.todayLessons = 0;
      }
      return merged;
    }
    // 無縫繼承 v1 舊版進度
    const rawV1 = localStorage.getItem(STORAGE_V1);
    if (rawV1) {
      const old = JSON.parse(rawV1);
      return {
        ...base,
        exp: old.exp || 0,
        notes: old.notes || 0,
        streak: old.streak || 0,
        lastActiveDate: old.lastActiveDate || "",
        kanaMastered: old.kanaMastered || {},
        vocabMastered: old.vocabMastered || {},
        grammarSolved: old.grammarSolved || {},
        writeCount: old.writeCount || 0,
        bestCombo: old.bestCombo || 0,
        fullCombos: old.fullCombos || 0,
        lyricClicks: old.lyricClicks || 0
      };
    }
  } catch {
    // ignore storage errors
  }
  return base;
}

let state = loadState();
let currentView = "path";
let kanaScriptTab = "hira";
let session = null;
let toastTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_V2, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function getSpeakRate(forceSlow = false) {
  if (forceSlow) return 0.64;
  return state.slowMode ? 0.68 : 0.92;
}

function sayJp(text, forceSlow = false) {
  if (!text) return;
  unlockAudioSystem();
  speakJapanese(text, {
    rate: getSpeakRate(forceSlow),
    pitch: 1.08,
    onBlocked: () => showToast("🔊 請點一下喇叭按鈕並確認手機「媒體音量」已開啟喔！")
  });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2600);
}

function getLevelInfo() {
  const lv = Math.max(1, Math.floor(state.exp / 90) + 1);
  let title = TITLES_BY_LEVEL[0].title;
  for (const t of TITLES_BY_LEVEL) {
    if (lv >= t.minLv) title = t.title;
  }
  return { lv, title };
}

function getNextLesson() {
  const all = getAllLessonsFlat();
  return all.find((l) => !state.completedLessons[l.id]) || all[all.length - 1];
}

function isLessonUnlocked(lessonId) {
  if (state.unlockAll) return true;
  if (state.completedLessons[lessonId]) return true;
  const all = getAllLessonsFlat();
  const idx = all.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  return Boolean(state.completedLessons[all[idx - 1].id]);
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme || "miku");
}

function syncChromeUI() {
  applyTheme();
  const allLessons = getAllLessonsFlat();
  const clearedCount = allLessons.filter((l) => state.completedLessons[l.id]).length;
  const totalCount = allLessons.length;
  const { lv, title } = getLevelInfo();

  const ids = [
    ["m-streak", state.streak],
    ["m-notes", state.notes],
    ["m-exp", state.exp],
    ["d-streak", state.streak],
    ["d-notes", state.notes],
    ["d-exp", state.exp]
  ];
  for (const [id, val] of ids) {
    const node = document.getElementById(id);
    if (node) node.textContent = String(val);
  }

  for (const btnId of ["m-speed-btn", "d-speed-btn"]) {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.textContent = state.slowMode ? "🐢 慢速" : "🔊 正常";
      btn.classList.toggle("is-slow", state.slowMode);
    }
  }

  const goalTarget = 2;
  const todayDone = Math.min(state.todayLessons || 0, 99);
  const goalPct = Math.min(100, Math.round((todayDone / goalTarget) * 100));
  const goalLabel = document.getElementById("daily-goal-label");
  const goalFill = document.getElementById("daily-goal-fill");
  const goalHint = document.getElementById("daily-goal-hint");
  if (goalLabel) goalLabel.textContent = `${todayDone} / ${goalTarget} 關`;
  if (goalFill) goalFill.style.width = `${goalPct}%`;
  if (goalHint) {
    goalHint.textContent =
      todayDone >= goalTarget
        ? "🎉 今日節奏目標達成！想再多唱一關也完全沒問題！"
        : todayDone >= 1
          ? "🔥 今天已點燃連勝火焰！再過 1 關就拿滿今日滿分！"
          : "只要完成 1 關（約 3 分鐘），就能延續連勝火焰 🔥！";
  }

  const totalLabel = document.getElementById("total-lessons-label");
  const totalFill = document.getElementById("total-lessons-fill");
  if (totalLabel) totalLabel.textContent = `${clearedCount} / ${totalCount} 關`;
  if (totalFill) totalFill.style.width = `${Math.round((clearedCount / totalCount) * 100)}%`;

  const lvEl = document.getElementById("rail-level-text");
  const titleEl = document.getElementById("rail-title-text");
  if (lvEl) lvEl.textContent = `Lv.${lv}`;
  if (titleEl) titleEl.textContent = title;

  const nextL = getNextLesson();
  const quickBtn = document.getElementById("quick-continue-btn");
  if (quickBtn && nextL) {
    const nextIdx = allLessons.findIndex((l) => l.id === nextL.id) + 1;
    quickBtn.textContent = clearedCount === 0 ? "▶ 開始第 1 關！" : `▶ 繼續第 ${nextIdx} 關！`;
    quickBtn.title = shortLessonName(nextL.title);
    quickBtn.onclick = () => startLesson(nextL.id);
  }

  const coachEl = document.getElementById("coach-message");
  if (coachEl) {
    if (clearedCount === 0) {
      coachEl.textContent = "嗨喬喬！不用選菜單，直接點亮發光的第 1 顆音符按鈕，我們從「あ い う え お」出發 🎵";
    } else if (clearedCount < 13) {
      coachEl.textContent = `太棒了已經過了 ${clearedCount} 關！每天順著路線點一關，50 音很快就會變成反射動作 💚`;
    } else if (clearedCount < 25) {
      coachEl.textContent = "你已經進入初音歌詞與世界計畫單字區囉！開始聽聽看遊戲裡熟悉的單字吧 🎮";
    } else {
      coachEl.textContent = "超強！你已經站上副歌聽譯舞台了，聽懂初音歌詞的夢想就在眼前 🌟";
    }
  }

  const voiceText = document.getElementById("voice-status-text");
  if (voiceText) {
    const vs = getVoiceStatus();
    voiceText.textContent = vs.ok ? vs.name : "音效模式";
  }
}

function shortLessonName(fullTitle) {
  return String(fullTitle || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   View Switching
   ========================================================================== */
function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll(".view-pane").forEach((el) => {
    el.classList.toggle("is-active", el.id === `view-${viewName}`);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === viewName);
  });
  if (viewName === "path") renderPath();
  if (viewName === "kana") renderKanaTab();
  if (viewName === "profile") renderProfile();
}

/* ==========================================================================
   View 1: Winding Single-Direction Duolingo Learning Path
   ========================================================================== */
const NODE_OFFSETS = [0, -64, -88, -28, 56];
const UNIT_COMPANIONS = [
  { type: "mascot", caption: "每天 3 分鐘！", side: "right" },
  { type: "emoji", icon: "🌸", caption: "平假名加速中", side: "left" },
  { type: "emoji", icon: "👑", caption: "50 音制霸關", side: "right" },
  { type: "emoji", icon: "🎮", caption: "世界計畫單字", side: "left" },
  { type: "emoji", icon: "💖", caption: "初音高頻歌詞", side: "right" },
  { type: "mascot", caption: "唱出第一首歌！", side: "left" },
  { type: "emoji", icon: "🔑", caption: "歌詞口語密碼", side: "right" },
  { type: "emoji", icon: "🎤", caption: "畢業盲聽舞台", side: "left" }
];

function renderPath() {
  const allLessons = getAllLessonsFlat();
  const nextL = getNextLesson();
  const clearedCount = allLessons.filter((l) => state.completedLessons[l.id]).length;

  // 頂部精簡一句導引條（手機版也能一鍵開始）
  const strip = document.getElementById("path-hero-strip");
  if (strip && nextL) {
    strip.innerHTML = `
      <div class="hero-strip-left">
        <img src="./assets/mascot.jpg" alt="初音小老師" class="hero-strip-avatar" />
        <div>
          <div class="hero-strip-title">${clearedCount === 0 ? "歡迎來到初音日文學園！" : `已完成 ${clearedCount} / ${allLessons.length} 關`}</div>
          <div class="hero-strip-sub">下一步：${escapeHtml(shortLessonName(nextL.title))}</div>
        </div>
      </div>
      <button type="button" class="btn-3d btn-primary btn-sm" id="hero-go-btn">▶ 開始</button>
    `;
    document.getElementById("hero-go-btn")?.addEventListener("click", () => startLesson(nextL.id));
  }

  const container = document.getElementById("path-units-container");
  if (!container) return;

  container.innerHTML = PATH_UNITS.map((unit, uIdx) => {
    const comp = UNIT_COMPANIONS[uIdx] || UNIT_COMPANIONS[0];
    const compHtml = `
      <div class="path-side-companion ${comp.side === "left" ? "is-left" : ""}" aria-hidden="true">
        ${
          comp.type === "mascot"
            ? `<img src="./assets/mascot.jpg" alt="" class="companion-mascot-img" />`
            : `<div class="companion-sticker">${comp.icon}</div>`
        }
        <span class="companion-caption">${escapeHtml(comp.caption)}</span>
      </div>
    `;

    const nodesHtml = unit.lessons
      .map((lesson, idx) => {
        const done = Boolean(state.completedLessons[lesson.id]);
        const isCurrent = nextL && nextL.id === lesson.id && !done;
        const unlocked = isLessonUnlocked(lesson.id);
        const offset = NODE_OFFSETS[idx % NODE_OFFSETS.length];
        const stateCls = done ? "is-done" : isCurrent ? "is-current" : unlocked ? "is-unlocked" : "is-locked";
        const shortLabel = shortLessonName(lesson.title);

        return `
          <div class="path-node-wrap ${stateCls}" data-lesson-id="${lesson.id}" style="--offset-x: ${offset}px; --unit-color: ${unit.color}; --unit-dark: ${unit.colorDark};">
            ${isCurrent ? `<div class="start-callout">開始！</div>` : ""}
            <div class="node-ring">
              <button type="button" class="node-btn" data-open-lesson="${lesson.id}" aria-label="${escapeHtml(lesson.title)}">
                <span class="node-icon">${lesson.icon}</span>
                ${done ? `<span class="node-star-badge" aria-label="已通關">⭐</span>` : ""}
              </button>
            </div>
            <div class="node-label">${escapeHtml(shortLabel)}</div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="unit-section" style="--unit-color: ${unit.color}; --unit-dark: ${unit.colorDark};">
        <div class="unit-banner">
          <div class="unit-banner-info">
            <div class="unit-pills">
              <span class="unit-num-pill">UNIT ${unit.num}</span>
              <span class="unit-year-pill">${escapeHtml(unit.yearTag)}</span>
            </div>
            <h2 class="unit-title">${escapeHtml(unit.title)}</h2>
            <p class="unit-sub">${escapeHtml(unit.subtitle)}</p>
          </div>
          <button type="button" class="unit-guide-btn" data-guide-unit="${unit.id}">📖 重點</button>
        </div>
        <div class="unit-nodes-stage">
          ${compHtml}
          ${nodesHtml}
        </div>
      </section>
    `;
  }).join("");

  // 綁定關卡按鈕
  container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openLesson;
      if (!isLessonUnlocked(id)) {
        playNoteSound("miss");
        showToast("🔒 先完成上一關就能解鎖這關喔！（或在「我的檔案」開啟自由探索）");
        return;
      }
      playNoteSound("pop");
      startLesson(id);
    });
  });

  // 綁定單元重點小抄
  container.querySelectorAll("[data-guide-unit]").forEach((btn) => {
    btn.addEventListener("click", () => openUnitGuide(btn.dataset.guideUnit));
  });
}

function openUnitGuide(unitId) {
  const unit = PATH_UNITS.find((u) => u.id === unitId);
  if (!unit) return;
  const modal = document.getElementById("guide-modal");
  const titleEl = document.getElementById("guide-title");
  const bodyEl = document.getElementById("guide-body");
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = `📖 Unit ${unit.num}｜重點小抄`;

  let extraHtml = "";
  const firstLesson = unit.lessons[0];
  if (firstLesson.type === "kana_hira" || firstLesson.type === "kana_kata") {
    const isKata = firstLesson.type === "kana_kata";
    const sampleChars = unit.lessons
      .flatMap((l) => (l.chars ? l.chars.slice(0, 5) : []))
      .filter((v, i, arr) => arr.indexOf(v) === i)
      .slice(0, 15);
    extraHtml = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${sampleChars
          .map((ch) => {
            const k = kanaMap[ch];
            if (!k) return "";
            return `<button type="button" class="kw-pill" data-speak="${k.h}" style="font-size:15px;padding:6px 12px;">🔊 ${isKata ? k.k : k.h} (${k.r})</button>`;
          })
          .join("")}
      </div>
    `;
  } else if (unit.lessons.some((l) => l.type === "vocab")) {
    const vids = unit.lessons.flatMap((l) => l.ids || []).slice(0, 12);
    extraHtml = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${vids
          .map((id) => {
            const v = vocabById[id];
            if (!v) return "";
            return `<button type="button" class="kw-pill" data-speak="${v.kana}">🔊 ${escapeHtml(v.jp)}＝${escapeHtml(v.zh.replace(/（[^）]*）/g, ""))}</button>`;
          })
          .join("")}
      </div>
    `;
  } else if (unit.lessons.some((l) => l.type === "grammar")) {
    const gIds = unit.lessons.filter((l) => l.type === "grammar").map((l) => l.unitId);
    extraHtml = gIds
      .map((gid) => {
        const gu = GRAMMAR_UNITS.find((x) => x.id === gid);
        if (!gu) return "";
        return gu.cheatsheet
          .map((c) => `<div class="guide-lesson-item"><span>✨ ${escapeHtml(c.chip)}</span><span style="font-weight:600;color:var(--text-muted);font-size:13px;">${escapeHtml(c.desc)}</span></div>`)
          .join("");
      })
      .join("");
  }

  bodyEl.innerHTML = `
    <p style="margin:0;font-weight:700;color:var(--text-muted);">${escapeHtml(unit.subtitle)}</p>
    ${extraHtml}
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
      ${unit.lessons
        .map((l) => {
          const done = Boolean(state.completedLessons[l.id]);
          const unlocked = isLessonUnlocked(l.id);
          return `
            <div class="guide-lesson-item">
              <span>${l.icon} ${escapeHtml(l.title)}</span>
              <button type="button" class="btn-3d ${unlocked ? "btn-primary" : "btn-ghost"} btn-sm" data-jump-lesson="${l.id}">
                ${done ? "⭐ 重玩" : unlocked ? "開始" : "🔒 未解鎖"}
              </button>
            </div>
          `;
        })
        .join("")}
    </div>
  `;

  bodyEl.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", () => sayJp(btn.dataset.speak));
  });
  bodyEl.querySelectorAll("[data-jump-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lid = btn.dataset.jumpLesson;
      if (!isLessonUnlocked(lid)) {
        showToast("🔒 先完成上一關就能解鎖喔！");
        return;
      }
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      startLesson(lid);
    });
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

/* ==========================================================================
   View 2: 50音發音字表 (Duolingo Characters Tab)
   ========================================================================== */
function renderKanaTab() {
  const board = document.getElementById("kana-board");
  if (!board) return;

  if (kanaScriptTab === "hira" || kanaScriptTab === "kata") {
    const isKata = kanaScriptTab === "kata";
    board.innerHTML = KANA_ROWS.map((row) => {
      const chars = BASIC_KANA.filter((k) => k.row === row.id);
      return `
        <div class="kana-row-card">
          <div class="kana-row-head">
            <span class="kana-row-name">${escapeHtml(row.label)}</span>
            <span class="kana-row-tip">${escapeHtml(row.tip)}</span>
          </div>
          <div class="kana-grid-5">
            ${chars
              .map((k) => {
                const mastered = Boolean(state.kanaMastered[k.h]);
                return `
                  <button type="button" class="kana-tile ${mastered ? "is-mastered" : ""}" data-kana="${k.h}">
                    ${mastered ? `<span class="kana-dot">⭐</span>` : ""}
                    <span class="kana-char">${isKata ? k.k : k.h}</span>
                    <span class="kana-romaji">${k.r}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }).join("");

    board.querySelectorAll("[data-kana]").forEach((tile) => {
      tile.addEventListener("click", () => {
        const ch = tile.dataset.kana;
        sayJp(ch);
        openKanaDrawer(ch, kanaScriptTab === "kata");
      });
    });
  } else {
    // 濁音・半濁音・拗音
    const dakuHtml = DAKUTEN_KANA.map(
      (grp) => `
        <div class="kana-row-card">
          <div class="kana-row-head"><span class="kana-row-name">${escapeHtml(grp.group)}</span></div>
          <div class="kana-grid-5">
            ${grp.items
              .map(
                (it) => `
                  <button type="button" class="kana-tile" data-say="${it.h}">
                    <span class="kana-char">${it.h}</span>
                    <span class="kana-romaji">${it.r} (${it.k})</span>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `
    ).join("");

    const yoonHtml = `
      <div class="kana-row-card">
        <div class="kana-row-head">
          <span class="kana-row-name">拗音（小 ゃ・ゅ・ょ 合體音）</span>
          <span class="kana-row-tip">點擊即可聽標準日文發音！</span>
        </div>
        <div class="kana-grid-5">
          ${YOON_KANA.map(
            (y) => `
              <button type="button" class="kana-tile" data-say="${y.h}">
                <span class="kana-char" style="font-size:22px;">${y.h}</span>
                <span class="kana-romaji">${y.r}</span>
              </button>
            `
          ).join("")}
        </div>
      </div>
    `;
    board.innerHTML = dakuHtml + yoonHtml;
    board.querySelectorAll("[data-say]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playNoteSound("pop");
        sayJp(btn.dataset.say);
      });
    });
  }
}

function openKanaDrawer(hChar, isKata) {
  const k = kanaMap[hChar];
  if (!k) return;
  const drawer = document.getElementById("kana-drawer");
  const titleEl = document.getElementById("kana-drawer-title");
  const bodyEl = document.getElementById("kana-drawer-body");
  if (!drawer || !titleEl || !bodyEl) return;

  const displayChar = isKata ? k.k : k.h;
  const pairLabel = isKata ? `對應平假名：${k.h}` : `對應片假名：${k.k}`;
  const exWord = isKata ? k.kWord : k.word;
  const exZh = isKata ? k.kWordZh : k.wordZh;

  titleEl.textContent = `${displayChar} [${k.r}]｜發音與手寫練習`;
  bodyEl.innerHTML = `
    <div class="intro-card" style="padding:18px;">
      <div class="intro-main" style="font-size:64px;">${displayChar}</div>
      <div class="intro-sub">[${k.r}] ・ ${pairLabel}</div>
      <div class="audio-btn-group">
        <button type="button" class="btn-3d btn-sky btn-sm" id="kd-play">🔊 聽發音</button>
        <button type="button" class="btn-3d btn-ghost btn-sm" id="kd-slow">🐢 慢速聽</button>
        <button type="button" class="btn-3d btn-ghost btn-sm" id="kd-word">🎵 ${escapeHtml(exWord)}（${escapeHtml(exZh)}）</button>
      </div>
      <div class="intro-tip">💡 記憶口訣：${escapeHtml(k.mnemonic)}</div>
    </div>

    <div class="trace-wrap">
      <div style="font-weight:900;font-size:15px;">✍️ 跟著淡綠色字範描寫看看：</div>
      <div class="trace-canvas-box">
        <canvas id="kd-canvas" width="240" height="240"></canvas>
      </div>
      <div class="trace-tools">
        <button type="button" class="btn-3d btn-ghost btn-sm" id="kd-clear">🧽 重寫</button>
        <button type="button" class="btn-3d btn-primary btn-sm" id="kd-done">⭐ 我學會了！</button>
      </div>
    </div>
  `;

  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");

  const canvas = document.getElementById("kd-canvas");
  const tracer = attachTraceCanvas(canvas, displayChar, () => {});

  document.getElementById("kd-play")?.addEventListener("click", () => sayJp(k.h));
  document.getElementById("kd-slow")?.addEventListener("click", () => sayJp(k.h, true));
  document.getElementById("kd-word")?.addEventListener("click", () => sayJp(exWord));
  document.getElementById("kd-clear")?.addEventListener("click", () => tracer.clear());
  document.getElementById("kd-done")?.addEventListener("click", () => {
    state.kanaMastered[k.h] = true;
    state.writeCount = (state.writeCount || 0) + 1;
    state.notes += 2;
    state.exp += 5;
    saveState();
    syncChromeUI();
    renderKanaTab();
    playNoteSound("perfect", 3);
    showToast(`⭐ 已收藏「${displayChar} (${k.r})」＋2 音符！`);
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  });
}

/* ==========================================================================
   View 3: 我的檔案 (Profile, Badges, Themes, Classic Song Keywords, Backup)
   ========================================================================== */
function renderProfile() {
  const host = document.getElementById("profile-container");
  if (!host) return;
  const allLessons = getAllLessonsFlat();
  const clearedCount = allLessons.filter((l) => state.completedLessons[l.id]).length;
  const kanaCount = Object.keys(state.kanaMastered).length;
  const vocabCount = Object.keys(state.vocabMastered).length;
  const { lv, title } = getLevelInfo();

  host.innerHTML = `
    <div class="profile-stack">
      <div class="profile-hero">
        <img src="./assets/mascot.jpg" alt="喬喬的學習夥伴" class="profile-avatar" />
        <div style="flex:1;min-width:200px;">
          <div style="font-size:22px;font-weight:900;">喬喬的初音日文檔案</div>
          <div style="font-weight:800;color:var(--brand-dark);margin-top:2px;">Lv.${lv} ・ ${escapeHtml(title)}</div>
          <div style="font-size:13px;color:var(--text-muted);font-weight:700;margin-top:4px;">目標：3 年聽懂初音未來的每一首日文歌！</div>
        </div>
      </div>

      <div class="profile-stats-grid">
        <div class="p-stat-box"><div class="p-stat-num">${clearedCount}/${allLessons.length}</div><div class="p-stat-label">完成關卡</div></div>
        <div class="p-stat-box"><div class="p-stat-num">${state.streak}</div><div class="p-stat-label">連勝天數 🔥</div></div>
        <div class="p-stat-box"><div class="p-stat-num">${kanaCount}/46</div><div class="p-stat-label">學會 50 音</div></div>
        <div class="p-stat-box"><div class="p-stat-num">${vocabCount}</div><div class="p-stat-label">歌詞單字</div></div>
      </div>

      <div class="profile-card">
        <h2>🎨 選擇舞台配色主題</h2>
        <div class="theme-row">
          <button type="button" class="theme-chip ${state.theme === "miku" ? "is-active" : ""}" data-set-theme="miku">💚 初音蔥綠</button>
          <button type="button" class="theme-chip ${state.theme === "sakura" ? "is-active" : ""}" data-set-theme="sakura">🌸 櫻花初音</button>
          <button type="button" class="theme-chip ${state.theme === "night" ? "is-active" : ""}" data-set-theme="night">🌌 未來星夜</button>
        </div>
      </div>

      <div class="profile-card">
        <h2>🏆 學習成就徽章</h2>
        <div class="badge-grid">
          ${ACHIEVEMENTS.map((a) => {
            const ok = a.check(state);
            return `
              <div class="badge-item ${ok ? "is-unlocked" : ""}">
                <div class="badge-icon">${a.icon}</div>
                <div class="badge-name">${escapeHtml(a.title)}</div>
                <div class="badge-desc">${escapeHtml(a.desc)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="profile-card">
        <h2>🎧 初音經典名曲關鍵字彩蛋（點一下聽發音）</h2>
        <div class="decoder-list">
          ${CLASSIC_SONG_DECODERS.map(
            (s) => `
              <div class="decoder-card">
                <div class="decoder-head">
                  <span>🎵 ${escapeHtml(s.titleJp)}</span>
                  <button type="button" class="kw-pill" data-say-kw="${escapeHtml(s.kana)}">🔊 聽曲名</button>
                </div>
                <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-top:2px;">${escapeHtml(s.zh)}</div>
                <div class="decoder-kw-row">
                  ${s.keywords
                    .map(
                      (kw) => `<button type="button" class="kw-pill" data-say-kw="${escapeHtml(kw.jp)}">${escapeHtml(kw.jp)}＝${escapeHtml(kw.zh)}</button>`
                    )
                    .join("")}
                </div>
              </div>
            `
          ).join("")}
        </div>
      </div>

      <div class="profile-card">
        <h2>⚙️ 學習設定與家長進度備份</h2>
        <div class="toggle-row">
          <div>
            <div style="font-weight:900;font-size:15px;">🔊 測試手機日文發音與音效</div>
            <div style="font-size:12.5px;color:var(--text-muted);font-weight:600;">若手機沒聲音，請確認側邊「媒體音量」已調高後點右邊試聽</div>
          </div>
          <button type="button" class="btn-3d btn-sky btn-sm" id="test-audio-btn">🔊 試聽聲音</button>
        </div>
        <div class="toggle-row">
          <div>
            <div style="font-weight:900;font-size:15px;">💬 複製 LINE 專用外部開啟連結</div>
            <div style="font-size:12.5px;color:var(--text-muted);font-weight:600;">傳到 LINE 點擊會直接以 Chrome / Safari 開啟，聲音 100% 正常！</div>
          </div>
          <button type="button" class="btn-3d btn-ghost btn-sm" id="copy-line-link-btn">📋 複製連結</button>
        </div>
        <div class="toggle-row">
          <div>
            <div style="font-weight:900;font-size:15px;">🔓 自由跳關探索模式</div>
            <div style="font-size:12.5px;color:var(--text-muted);font-weight:600;">開啟後可直接點選全部 32 關試玩；關閉則恢復多鄰國單向循序解鎖</div>
          </div>
          <button type="button" class="switch-btn ${state.unlockAll ? "is-on" : ""}" id="toggle-unlock-all" aria-label="切換自由跳關模式"></button>
        </div>
        <div class="backup-actions">
          <button type="button" class="btn-3d btn-ghost btn-sm" id="export-json-btn">📥 匯出進度備份</button>
          <label class="btn-3d btn-ghost btn-sm" style="cursor:pointer;">
            📤 匯入進度
            <input type="file" id="import-json-input" accept="application/json" style="display:none;" />
          </label>
          <button type="button" class="btn-3d btn-ghost btn-sm" id="reset-progress-btn" style="color:var(--err-text);">🔄 重置進度</button>
        </div>
      </div>
    </div>
  `;

  host.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.setTheme;
      saveState();
      syncChromeUI();
      renderProfile();
      playNoteSound("pop");
    });
  });

  host.querySelectorAll("[data-say-kw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lyricClicks = (state.lyricClicks || 0) + 1;
      saveState();
      sayJp(btn.dataset.sayKw);
    });
  });

  document.getElementById("test-audio-btn")?.addEventListener("click", () => {
    unlockAudioSystem();
    playNoteSound("perfect", 3);
    sayJp("こんにちは！きょうもいっしょにがんばろうね！");
    showToast("🔊 正在播放初音日語語音，請確認手機媒體音量喔！");
  });

  document.getElementById("copy-line-link-btn")?.addEventListener("click", () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?openExternalBrowser=1`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => showToast("📋 已複製 LINE 專用外部開啟連結！")).catch(() => showToast(shareUrl));
    } else {
      showToast(shareUrl);
    }
  });

  document.getElementById("toggle-unlock-all")?.addEventListener("click", () => {
    state.unlockAll = !state.unlockAll;
    saveState();
    renderProfile();
    showToast(state.unlockAll ? "🔓 已開啟自由探索，全部 32 關都能點選！" : "🗺️ 已切回多鄰國單一路線循序解鎖！");
  });

  document.getElementById("export-json-btn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qiaoqiao-miku-jp-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("📥 學習進度已下載保存！");
  });

  document.getElementById("import-json-input")?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        state = { ...defaultState(), ...parsed };
        saveState();
        syncChromeUI();
        renderProfile();
        showToast("📤 進度匯入成功！");
      } catch {
        showToast("⚠️ 檔案格式不正確，無法匯入");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
    if (!window.confirm("確定要清空喬喬的所有學習進度重新開始嗎？建議先按「匯出進度備份」喔！")) return;
    state = defaultState();
    saveState();
    syncChromeUI();
    renderProfile();
    showToast("🔄 已重置為全新起點！");
  });
}

/* ==========================================================================
   Fullscreen Focused Lesson Player (Duolingo Signature Flow)
   ========================================================================== */
function startLesson(lessonId, jumpStepIdx = 0, silentDemo = false) {
  const lesson = getAllLessonsFlat().find((l) => l.id === lessonId);
  if (!lesson) return;

  const steps = buildLessonSteps(lesson);
  preloadLessonAudio(steps);
  const clampedIdx = Math.max(0, Math.min(jumpStepIdx, steps.length - 1));

  session = {
    lesson,
    steps,
    index: clampedIdx,
    totalInitial: steps.length,
    hearts: 5,
    correctCount: 0,
    attempts: 0,
    combo: 0,
    maxCombo: 0,
    phase: "answering",
    feedback: null,
    selectedId: null,
    matchState: null,
    bankPicked: [],
    traceDone: false,
    silentDemo
  };

  const modal = document.getElementById("lesson-modal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  renderLessonStep();
}

function closeLessonModal(scrollToNext = false) {
  session = null;
  const modal = document.getElementById("lesson-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  stopJapaneseAudio();
  syncChromeUI();
  renderPath();

  if (scrollToNext) {
    setTimeout(() => {
      const curNode = document.querySelector(".path-node-wrap.is-current");
      curNode?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
  }
}

function updateLessonTopbar() {
  if (!session) return;
  const pct =
    session.phase === "complete"
      ? 100
      : Math.max(6, Math.round((session.index / session.steps.length) * 100));
  const fill = document.getElementById("lesson-progress-fill");
  if (fill) fill.style.width = `${pct}%`;

  const heartsEl = document.getElementById("lesson-hearts");
  if (heartsEl) {
    heartsEl.innerHTML = `❤️ <b>${session.hearts}</b>`;
  }
}

const BUDDY_IMAGES = {
  idle: "./assets/mascot.jpg",
  happy: "./assets/mascot_happy.jpg",
  cheer: "./assets/mascot_cheer.jpg"
};

const BUDDY_TAP_LINES = [
  "加油喬喬！我就在旁邊陪你數拍子喔 🎵",
  "慢慢聽、不著急，你每天都在變強喔 💚",
  "初音未來在舞台上等你聽懂每一首歌 ✨",
  "再聽一次發音吧！耳朵很快就會記住囉 🎧"
];

function preloadBuddyImages() {
  Object.values(BUDDY_IMAGES).forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function updateBuddy(mood = "idle", message = "") {
  const panel = document.getElementById("lesson-buddy-panel");
  const img = document.getElementById("buddy-avatar-img");
  const speech = document.getElementById("buddy-speech");
  const comboTag = document.getElementById("buddy-combo-tag");
  const workspace = document.getElementById("lesson-workspace");
  if (!panel || !img || !speech) return;

  if (workspace) {
    workspace.classList.toggle("is-complete", Boolean(session && session.phase === "complete"));
  }

  panel.classList.remove("mood-idle", "mood-happy", "mood-cheer");
  panel.classList.add(`mood-${mood}`);
  img.src = BUDDY_IMAGES[mood] || BUDDY_IMAGES.idle;

  if (message) {
    speech.textContent = message;
  }

  if (comboTag) {
    const c = session ? session.combo : 0;
    if (c >= 2 && session?.phase !== "complete") {
      comboTag.hidden = false;
      comboTag.textContent = `🔥 ${c} COMBO!`;
    } else {
      comboTag.hidden = true;
    }
  }
}

function getStepBuddyPrompt(step) {
  if (step._isRetry) return "剛才這題我們再練一次！這次一定秒過 💪";
  switch (step.kind) {
    case "intro":
      return "先按藍色喇叭多聽兩次，跟著我一起唸出來喔 🎵";
    case "listen_pick":
      return "豎起耳朵聽發音～太快的話可以按旁邊的「🐢 慢速」喔！";
    case "choice":
      return "看清楚題目，選出你覺得最像的那一張卡片吧 ✨";
    case "match_pairs":
      return "配對消消樂時間！先點左邊、再點右邊把它們消光光 🎶";
    case "word_bank":
      return "聽完歌詞後，把下面的日文積木照順序排上去吧 🧩";
    case "trace":
      return "跟著淡綠色的字範慢慢描寫一次，寫完手就會記住囉 ✍️";
    default:
      return "我在旁邊陪你練習，照自己的節奏慢慢來喔 💚";
  }
}

function renderLessonStep() {
  if (!session) return;
  updateLessonTopbar();

  if (session.index >= session.steps.length) {
    renderLessonComplete();
    return;
  }

  const step = session.steps[session.index];
  session.phase = "answering";
  session.feedback = null;
  session.selectedId = null;
  session.bankPicked = [];
  session.traceDone = false;
  session.matchState = null;

  updateBuddy(step._isRetry ? "cheer" : "idle", getStepBuddyPrompt(step));

  const stage = document.getElementById("lesson-stage");
  if (!stage) return;

  const retryPill = step._isRetry ? `<span class="step-retry-pill">🔄 溫習再挑戰</span>` : "";

  if (step.kind === "intro") {
    const mainLen = String(step.main || "").length;
    const mainCls = mainLen <= 2 ? "" : mainLen <= 8 ? "is-word" : "is-long";
    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <div class="intro-card">
        <div class="intro-main ${mainCls}">${escapeHtml(step.main)}</div>
        <div class="intro-sub">${escapeHtml(step.sub)}</div>
        ${
          step.speak
            ? `<div class="audio-btn-group">
                 <button type="button" class="btn-3d btn-sky" id="step-play-btn">🔊 聽發音</button>
                 <button type="button" class="btn-3d btn-ghost" id="step-slow-btn">🐢 慢速</button>
               </div>`
            : ""
        }
        <div class="intro-tip">💡 ${escapeHtml(step.tip)}</div>
        ${
          step.example
            ? `<button type="button" class="intro-example-btn" id="step-ex-btn">${step.exampleSpeak ? "🎵 " : "📌 "}${escapeHtml(step.example)}</button>`
            : ""
        }
      </div>
    `;
    document.getElementById("step-play-btn")?.addEventListener("click", () => sayJp(step.speak));
    document.getElementById("step-slow-btn")?.addEventListener("click", () => sayJp(step.speak, true));
    if (step.exampleSpeak) {
      document.getElementById("step-ex-btn")?.addEventListener("click", () => sayJp(step.exampleSpeak));
    }
    if (step.speak && !session.silentDemo) {
      sayJp(step.speak);
    }
    renderLessonFooter();
    return;
  }

  if (step.kind === "listen_pick") {
    const isShortOpt = step.options.every((o) => String(o.label).length <= 3);
    const isCompact2x2 = step.options.every((o) => String(o.label).length <= 7);
    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <h2 class="step-prompt">${escapeHtml(step.prompt)}</h2>
      <div class="audio-btn-group" style="margin: 2px 0 4px;">
        <button type="button" class="big-speaker-btn" id="step-play-btn" aria-label="播放日文發音">🔊</button>
        <button type="button" class="slow-turtle-btn" id="step-slow-btn" aria-label="慢速播放">🐢 慢速</button>
      </div>
      <div class="options-grid ${isCompact2x2 ? "is-grid-2x2" : ""}">
        ${step.options
          .map(
            (opt, idx) => `
              <button type="button" class="option-card" data-opt-id="${escapeHtml(opt.id)}" data-opt-speak="${escapeHtml(opt.speak || "")}">
                <span class="option-key">${idx + 1}</span>
                <span class="option-label ${isShortOpt ? "" : "is-text"}">${escapeHtml(opt.label)}</span>
                ${opt.sub ? `<span class="option-sub">${escapeHtml(opt.sub)}</span>` : ""}
              </button>
            `
          )
          .join("")}
      </div>
    `;
    bindChoiceStage(step);
    if (step.speak && !session.silentDemo) {
      sayJp(step.speak);
    }
    renderLessonFooter();
    return;
  }

  if (step.kind === "choice") {
    const isLongHero = String(step.heroText || "").length > 4;
    const isShortOpt = step.options.every((o) => String(o.label).length <= 4);
    const isCompact2x2 = step.options.every((o) => String(o.label).length <= 7);
    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <h2 class="step-prompt">${escapeHtml(step.prompt)}</h2>
      <div class="prompt-hero-card">
        <div class="prompt-hero-text ${isLongHero ? "is-sentence" : ""}">${escapeHtml(step.heroText)}</div>
        ${step.speak ? `<button type="button" class="btn-3d btn-sky btn-sm" id="step-play-btn">🔊</button>` : ""}
      </div>
      <div class="options-grid ${isCompact2x2 ? "is-grid-2x2" : ""}">
        ${step.options
          .map(
            (opt, idx) => `
              <button type="button" class="option-card" data-opt-id="${escapeHtml(opt.id)}" data-opt-speak="${escapeHtml(opt.speak || "")}">
                <span class="option-key">${idx + 1}</span>
                <span class="option-label ${isShortOpt ? "" : "is-text"}">${escapeHtml(opt.label)}</span>
                ${opt.sub ? `<span class="option-sub">${escapeHtml(opt.sub)}</span>` : ""}
              </button>
            `
          )
          .join("")}
      </div>
    `;
    bindChoiceStage(step);
    if (step.speak && !session.silentDemo) {
      sayJp(step.speak);
    }
    renderLessonFooter();
    return;
  }

  if (step.kind === "match_pairs") {
    const leftList = [...step.pairs];
    const rightList = [...step.pairs].sort(() => Math.random() - 0.5);
    session.matchState = {
      leftList,
      rightList,
      selectedLeft: null,
      selectedRight: null,
      matchedIds: new Set()
    };

    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <h2 class="step-prompt">${escapeHtml(step.prompt)}</h2>
      <div class="match-grid">
        <div class="match-col" id="match-left-col">
          ${leftList
            .map(
              (p) => `<button type="button" class="match-tile" data-side="left" data-pair-id="${escapeHtml(p.id)}" data-speak="${escapeHtml(p.speak || "")}">${escapeHtml(p.left)}</button>`
            )
            .join("")}
        </div>
        <div class="match-col" id="match-right-col">
          ${rightList
            .map(
              (p) => `<button type="button" class="match-tile" data-side="right" data-pair-id="${escapeHtml(p.id)}">${escapeHtml(p.right)}</button>`
            )
            .join("")}
        </div>
      </div>
    `;

    stage.querySelectorAll(".match-tile").forEach((tile) => {
      tile.addEventListener("click", () => handleMatchTap(tile, step));
    });
    renderLessonFooter();
    return;
  }

  if (step.kind === "word_bank") {
    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <h2 class="step-prompt">${escapeHtml(step.prompt)}</h2>
      <div class="audio-btn-group" style="justify-content:flex-start;">
        <button type="button" class="btn-3d btn-sky btn-sm" id="step-play-btn">🔊 聽這句歌詞</button>
        <button type="button" class="btn-3d btn-ghost btn-sm" id="step-slow-btn">🐢 慢速聽</button>
      </div>
      <div class="wordbank-answer-tray" id="wb-tray">
        <span class="tray-placeholder">點選下方的日文積木，照順序排到這裡 👇</span>
      </div>
      <div class="wordbank-pool" id="wb-pool"></div>
    `;
    document.getElementById("step-play-btn")?.addEventListener("click", () => sayJp(step.speak));
    document.getElementById("step-slow-btn")?.addEventListener("click", () => sayJp(step.speak, true));
    renderWordBankChips(step);
    if (step.speak && !session.silentDemo) {
      sayJp(step.speak);
    }
    renderLessonFooter();
    return;
  }

  if (step.kind === "trace") {
    stage.innerHTML = `
      <div class="step-badge-row"><span class="step-badge">${escapeHtml(step.badge)}</span>${retryPill}</div>
      <h2 class="step-prompt">${escapeHtml(step.prompt)}</h2>
      <div class="trace-wrap">
        <div class="trace-canvas-box">
          <canvas id="lesson-trace-canvas" width="240" height="240"></canvas>
        </div>
        <div class="trace-tools">
          <button type="button" class="btn-3d btn-sky btn-sm" id="step-play-btn">🔊 聽發音</button>
          <button type="button" class="btn-3d btn-ghost btn-sm" id="step-clear-trace">🧽 重寫</button>
        </div>
        <div class="intro-tip" style="max-width:440px;">💡 ${escapeHtml(step.tip)}</div>
      </div>
    `;
    const canvas = document.getElementById("lesson-trace-canvas");
    const tracer = attachTraceCanvas(canvas, step.char, () => {
      if (!session.traceDone) {
        session.traceDone = true;
        renderLessonFooter();
      }
    });
    document.getElementById("step-play-btn")?.addEventListener("click", () => sayJp(step.speak));
    document.getElementById("step-clear-trace")?.addEventListener("click", () => {
      tracer.clear();
      session.traceDone = false;
      renderLessonFooter();
    });
    if (step.speak && !session.silentDemo) {
      sayJp(step.speak);
    }
    renderLessonFooter();
  }
}

function bindChoiceStage(step) {
  document.getElementById("step-play-btn")?.addEventListener("click", () => sayJp(step.speak));
  document.getElementById("step-slow-btn")?.addEventListener("click", () => sayJp(step.speak, true));
  document.querySelectorAll("#lesson-stage .option-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!session || session.phase !== "answering") return;
      session.selectedId = card.dataset.optId;
      playNoteSound("pop");
      if (card.dataset.optSpeak) sayJp(card.dataset.optSpeak);
      document.querySelectorAll("#lesson-stage .option-card").forEach((c) => {
        c.classList.toggle("is-selected", c === card);
      });
      renderLessonFooter();
    });
  });
}

function handleMatchTap(tile, step) {
  if (!session || session.phase !== "answering" || !session.matchState) return;
  const ms = session.matchState;
  const side = tile.dataset.side;
  const pid = tile.dataset.pairId;
  if (ms.matchedIds.has(pid)) return;

  if (side === "left" && tile.dataset.speak) sayJp(tile.dataset.speak);
  playNoteSound("pop");

  if (side === "left") {
    ms.selectedLeft = pid;
  } else {
    ms.selectedRight = pid;
  }

  // 更新選取外觀
  document.querySelectorAll("#match-left-col .match-tile").forEach((el) => {
    el.classList.toggle("is-selected", el.dataset.pairId === ms.selectedLeft && !ms.matchedIds.has(el.dataset.pairId));
  });
  document.querySelectorAll("#match-right-col .match-tile").forEach((el) => {
    el.classList.toggle("is-selected", el.dataset.pairId === ms.selectedRight && !ms.matchedIds.has(el.dataset.pairId));
  });

  // 兩邊都有選時檢查配對
  if (ms.selectedLeft && ms.selectedRight) {
    const lId = ms.selectedLeft;
    const rId = ms.selectedRight;
    ms.selectedLeft = null;
    ms.selectedRight = null;

    if (lId === rId) {
      ms.matchedIds.add(lId);
      session.combo += 1;
      session.maxCombo = Math.max(session.maxCombo, session.combo);
      playNoteSound("perfect", session.combo);
      document.querySelectorAll(`.match-tile[data-pair-id="${CSS.escape(lId)}"]`).forEach((el) => {
        el.classList.remove("is-selected");
        el.classList.add("is-matched");
      });

      if (ms.matchedIds.size === step.pairs.length) {
        session.attempts += 1;
        session.correctCount += 1;
        session.phase = "feedback";
        session.feedback = {
          ok: true,
          title: "🎉 4 組配對全部消光光！",
          sub: "節奏超順手，記憶力又升級啦！"
        };
        updateBuddy("happy", "哇塞！4 組全部秒消光光，喬喬超厲害 ✨🎶");
        renderLessonFooter();
      } else {
        updateBuddy("happy", `太順手了！已經消掉 ${ms.matchedIds.size} 組，繼續把剩下的消完 🎵`);
        renderLessonFooter();
      }
    } else {
      session.combo = 0;
      playNoteSound("miss");
      updateBuddy("cheer", "這兩個不是一對喔～再試一次，我幫你加油 💪");
      const lEl = document.querySelector(`#match-left-col .match-tile[data-pair-id="${CSS.escape(lId)}"]`);
      const rEl = document.querySelector(`#match-right-col .match-tile[data-pair-id="${CSS.escape(rId)}"]`);
      [lEl, rEl].forEach((el) => {
        if (!el) return;
        el.classList.remove("is-selected");
        el.classList.add("is-shake");
        setTimeout(() => el.classList.remove("is-shake"), 360);
      });
    }
  }
}

function renderWordBankChips(step) {
  const tray = document.getElementById("wb-tray");
  const pool = document.getElementById("wb-pool");
  if (!tray || !pool || !session) return;

  if (session.bankPicked.length === 0) {
    tray.innerHTML = `<span class="tray-placeholder">點選下方的日文積木，照順序排到這裡 👇</span>`;
  } else {
    tray.innerHTML = session.bankPicked
      .map(
        (bankIdx, pos) =>
          `<button type="button" class="bank-chip in-tray" data-remove-pos="${pos}">${escapeHtml(step.bank[bankIdx])}</button>`
      )
      .join("");
  }

  const pickedSet = new Set(session.bankPicked);
  pool.innerHTML = step.bank
    .map(
      (tok, idx) =>
        `<button type="button" class="bank-chip ${pickedSet.has(idx) ? "is-used" : ""}" data-pick-idx="${idx}">${escapeHtml(tok)}</button>`
    )
    .join("");

  tray.querySelectorAll("[data-remove-pos]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (session.phase !== "answering") return;
      const pos = Number(btn.dataset.removePos);
      session.bankPicked.splice(pos, 1);
      playNoteSound("pop");
      renderWordBankChips(step);
      renderLessonFooter();
    });
  });

  pool.querySelectorAll("[data-pick-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (session.phase !== "answering") return;
      const idx = Number(btn.dataset.pickIdx);
      if (session.bankPicked.includes(idx)) return;
      session.bankPicked.push(idx);
      playNoteSound("pop");
      sayJp(step.bank[idx]);
      renderWordBankChips(step);
      renderLessonFooter();
    });
  });
}

function renderLessonFooter() {
  if (!session) return;
  const footer = document.getElementById("lesson-footer");
  const inner = document.getElementById("lesson-footer-inner");
  if (!footer || !inner) return;

  footer.classList.remove("is-correct", "is-wrong");

  if (session.phase === "complete") {
    inner.innerHTML = `
      <div class="footer-hint">🌟 進度已自動存檔！</div>
      <button type="button" class="btn-3d btn-primary" id="lesson-finish-btn">回到路線，解鎖下一關 →</button>
    `;
    document.getElementById("lesson-finish-btn")?.addEventListener("click", () => closeLessonModal(true));
    return;
  }

  const step = session.steps[session.index];

  if (session.phase === "feedback" && session.feedback) {
    const ok = session.feedback.ok;
    footer.classList.add(ok ? "is-correct" : "is-wrong");
    inner.innerHTML = `
      <div class="feedback-block">
        <div class="feedback-icon">${ok ? "✅" : "💡"}</div>
        <div>
          <div class="feedback-title">${escapeHtml(session.feedback.title)}</div>
          <div class="feedback-sub">${escapeHtml(session.feedback.sub)}</div>
        </div>
      </div>
      <button type="button" class="btn-3d ${ok ? "btn-ok" : "btn-err"}" id="lesson-next-btn">
        ${ok ? "繼續 →" : "我知道了，繼續 →"}
      </button>
    `;
    document.getElementById("lesson-next-btn")?.addEventListener("click", advanceStep);
    return;
  }

  // Answering phase
  if (step.kind === "intro") {
    inner.innerHTML = `
      <div class="footer-hint">🔊 多聽幾次發音再繼續也沒關係！</div>
      <button type="button" class="btn-3d btn-primary" id="lesson-intro-next">我記住了，繼續 →</button>
    `;
    document.getElementById("lesson-intro-next")?.addEventListener("click", () => {
      recordMastery(step);
      playNoteSound("pop");
      advanceStep();
    });
    return;
  }

  if (step.kind === "match_pairs") {
    const donePairs = session.matchState ? session.matchState.matchedIds.size : 0;
    const totalPairs = step.pairs.length;
    inner.innerHTML = `
      <div class="footer-hint">✨ 已消除 ${donePairs} / ${totalPairs} 組配對</div>
      <button type="button" class="btn-3d btn-ghost" disabled>配對完成自動過關</button>
    `;
    return;
  }

  if (step.kind === "trace") {
    inner.innerHTML = `
      <div class="footer-hint">✍️ 用滑鼠或手指在框裡描寫一次即可過關</div>
      <button type="button" class="btn-3d btn-primary" id="lesson-trace-submit" ${session.traceDone ? "" : "disabled"}>我寫好了！</button>
    `;
    document.getElementById("lesson-trace-submit")?.addEventListener("click", () => {
      state.writeCount = (state.writeCount || 0) + 1;
      recordMastery(step);
      session.attempts += 1;
      session.correctCount += 1;
      session.combo += 1;
      session.maxCombo = Math.max(session.maxCombo, session.combo);
      playNoteSound("perfect", session.combo);
      session.phase = "feedback";
      session.feedback = {
        ok: true,
        title: "✍️ 寫得好工整！手寫記憶力 UP!",
        sub: `記住「${step.char}」的樣子囉！`
      };
      updateBuddy("happy", `寫得超漂亮的！「${step.char}」已經印在腦海裡囉 ✨`);
      renderLessonFooter();
    });
    return;
  }

  // listen_pick / choice / word_bank
  const ready =
    step.kind === "word_bank" ? session.bankPicked.length > 0 : session.selectedId !== null;
  const hintHtml =
    step.kind === "word_bank"
      ? `🧩 點上方已排積木可放回，按 <kbd>Enter</kbd> 檢查答案`
      : `⌨️ 可按 <kbd>1</kbd>～<kbd>4</kbd> 選卡、<kbd>Enter</kbd> 送出`;
  inner.innerHTML = `
    <div class="footer-hint">${hintHtml}</div>
    <button type="button" class="btn-3d btn-primary" id="lesson-check-btn" ${ready ? "" : "disabled"}>檢查答案</button>
  `;
  document.getElementById("lesson-check-btn")?.addEventListener("click", checkCurrentAnswer);
}

function recordMastery(step) {
  if (step.masterKana) state.kanaMastered[step.masterKana] = true;
  if (step.masterVocab) state.vocabMastered[step.masterVocab] = true;
  if (step.solveGrammar) state.grammarSolved[step.solveGrammar] = true;
}

function checkCurrentAnswer() {
  if (!session || session.phase !== "answering") return;
  const step = session.steps[session.index];

  let isCorrect = false;
  if (step.kind === "listen_pick" || step.kind === "choice") {
    if (session.selectedId === null) return;
    isCorrect = session.selectedId === step.answerId;
    document.querySelectorAll("#lesson-stage .option-card").forEach((c) => {
      c.disabled = true;
      if (c.dataset.optId === step.answerId) c.classList.add("is-correct");
      else if (c.dataset.optId === session.selectedId && !isCorrect) c.classList.add("is-wrong");
    });
  } else if (step.kind === "word_bank") {
    if (session.bankPicked.length === 0) return;
    const pickedTokens = session.bankPicked.map((i) => step.bank[i]);
    isCorrect = pickedTokens.join("") === step.answerTokens.join("");
  }

  session.attempts += 1;
  session.phase = "feedback";

  if (isCorrect) {
    session.correctCount += 1;
    session.combo += 1;
    session.maxCombo = Math.max(session.maxCombo, session.combo);
    recordMastery(step);
    playNoteSound("perfect", session.combo);
    if (step.answerSpeak) sayJp(step.answerSpeak);
    const praises = ["🎉 太棒了！PERFECT!", "✨ 超級準！節奏滿分！", "💚 秒答成功！初音為你拍手！"];
    const buddyCheers = [
      "耶～答對啦！喬喬的耳朵越來越厲害囉 💚✨",
      "PERFECT！這個節奏感簡直滿分 🎵⭐",
      "太強了！初音在舞台上為你大力拍手 👏🌸"
    ];
    session.feedback = {
      ok: true,
      title: praises[session.combo % praises.length],
      sub: step.explain || `正解：${step.answerDisplay}`
    };
    updateBuddy("happy", buddyCheers[session.combo % buddyCheers.length]);
  } else {
    session.combo = 0;
    session.hearts = Math.max(1, session.hearts - 1);
    playNoteSound("miss");
    const speakTarget = step.answerSpeak || step.speak;
    if (speakTarget) sayJp(speakTarget, true);

    // 多鄰國溫柔複習機制：錯題自動排到本關最後再練一次，保證 100% 學會過關！
    if (!step._isRetry) {
      session.steps.push({ ...step, _isRetry: true });
    }

    session.feedback = {
      ok: false,
      title: `正解是：${step.answerDisplay}`,
      sub: `${step.explain || "沒關係，多聽一次馬上就記住！"}（待會會再出來幫你複習喔 💪）`
    };
    updateBuddy("cheer", "沒關係喔！我幫你把這題留到最後再練一次，一定沒問題 💪💖");
  }

  updateLessonTopbar();
  renderLessonFooter();
}

function advanceStep() {
  if (!session) return;
  session.index += 1;
  renderLessonStep();
}

function renderLessonComplete() {
  if (!session) return;
  session.phase = "complete";
  updateLessonTopbar();

  const alreadyCleared = Boolean(state.completedLessons[session.lesson.id]);
  const accuracy = session.attempts > 0 ? Math.round((session.correctCount / session.attempts) * 100) : 100;
  const earnedExp = alreadyCleared ? 15 : 30;
  const earnedNotes = alreadyCleared ? 8 : 15;

  // 更新每日連勝與紀錄
  const today = todayStr();
  if (state.lastActiveDate !== today) {
    state.streak = state.lastActiveDate === yesterdayStr() ? state.streak + 1 : Math.max(1, state.streak || 1);
    state.lastActiveDate = today;
  }
  if (state.todayDate !== today) {
    state.todayDate = today;
    state.todayLessons = 0;
  }
  state.todayLessons += 1;
  state.exp += earnedExp;
  state.notes += earnedNotes;
  state.bestCombo = Math.max(state.bestCombo || 0, session.maxCombo || 0);
  if (accuracy === 100) state.fullCombos = (state.fullCombos || 0) + 1;

  state.completedLessons[session.lesson.id] = {
    clearedAt: today,
    accuracy,
    stars: accuracy >= 90 ? 3 : accuracy >= 75 ? 2 : 1
  };
  saveState();
  syncChromeUI();
  playNoteSound("fullcombo");

  const stage = document.getElementById("lesson-stage");
  updateBuddy("happy", "恭喜過關！！");
  if (stage) {
    stage.innerHTML = `
      <div class="celebration-view">
        <div class="celebration-avatar-wrap">
          <img src="./assets/mascot_happy.jpg" alt="初音小幫手歡呼慶祝" class="celebration-avatar" />
        </div>
        <h2 class="celebration-title">🎉 關卡完成！FULL CLEAR!</h2>
        <div style="font-size:16px;font-weight:800;color:var(--text-muted);">
          ${escapeHtml(shortLessonName(session.lesson.title))} — 喬喬超棒的！
        </div>
        <div class="celebration-stats">
          <div class="cel-card c-gold">
            <div class="cel-label">獲得經驗值</div>
            <div class="cel-val">⚡ +${earnedExp}</div>
          </div>
          <div class="cel-card c-teal">
            <div class="cel-label">本關準確率</div>
            <div class="cel-val">🎯 ${accuracy}%</div>
          </div>
          <div class="cel-card c-pink">
            <div class="cel-label">音符獎勵</div>
            <div class="cel-val">🎵 +${earnedNotes}</div>
          </div>
        </div>
        <div style="font-size:14.5px;font-weight:800;color:var(--brand-dark);">
          🔥 連續學習第 ${state.streak} 天！今天已完成 ${state.todayLessons} 關！
        </div>
      </div>
    `;
  }

  renderLessonFooter();
}

/* ==========================================================================
   Guided Tracing Canvas Helper (Mouse + Touch + Apple Pencil)
   ========================================================================== */
function attachTraceCanvas(canvas, charText, onStroke) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  let drawing = false;

  function drawGuide() {
    ctx.clearRect(0, 0, W, H);
    // 十字虛線輔助格
    ctx.save();
    ctx.strokeStyle = "rgba(20, 184, 166, 0.25)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 12);
    ctx.lineTo(W / 2, H - 12);
    ctx.moveTo(12, H / 2);
    ctx.lineTo(W - 12, H / 2);
    ctx.stroke();
    ctx.restore();

    // 淡綠色大字範
    ctx.save();
    ctx.fillStyle = "rgba(20, 184, 166, 0.20)";
    ctx.font = `800 156px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(charText, W / 2, H / 2 + 8);
    ctx.restore();
  }

  function getPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * W,
      y: ((ev.clientY - rect.top) / rect.height) * H
    };
  }

  canvas.addEventListener("pointerdown", (ev) => {
    canvas.setPointerCapture(ev.pointerId);
    drawing = true;
    const p = getPos(ev);
    ctx.strokeStyle = "#0d9488";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    onStroke();
  });

  canvas.addEventListener("pointermove", (ev) => {
    if (!drawing) return;
    const p = getPos(ev);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  const endDraw = () => {
    drawing = false;
  };
  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);

  drawGuide();
  return { clear: drawGuide };
}

/* ==========================================================================
   Global Event Bindings & Bootstrap
   ========================================================================== */
function bindGlobalEvents() {
  // 3-tab nav
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playNoteSound("pop");
      switchView(btn.dataset.view);
    });
  });

  // Speed toggle (mobile + desktop) — plays confirmation chime + Japanese voice test!
  for (const id of ["m-speed-btn", "d-speed-btn"]) {
    document.getElementById(id)?.addEventListener("click", () => {
      state.slowMode = !state.slowMode;
      saveState();
      syncChromeUI();
      playNoteSound("pop");
      sayJp("あ", state.slowMode);
      showToast(state.slowMode ? "🐢 已切換慢速朗讀（更清楚聽每個音節！）" : "🔊 已切換正常朗讀語速");
    });
  }

  // Kana script switch
  document.querySelectorAll(".script-switch .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      kanaScriptTab = btn.dataset.script;
      document.querySelectorAll(".script-switch .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      playNoteSound("pop");
      renderKanaTab();
    });
  });

  // Lesson exit
  document.getElementById("lesson-close-btn")?.addEventListener("click", () => {
    closeLessonModal(false);
  });

  // Tap Miku Practice Buddy to cheer & replay audio
  let buddyTapCount = 0;
  document.getElementById("buddy-avatar-btn")?.addEventListener("click", () => {
    const btn = document.getElementById("buddy-avatar-btn");
    if (btn) {
      btn.classList.remove("is-wiggle");
      void btn.offsetWidth;
      btn.classList.add("is-wiggle");
    }
    playNoteSound("pop");
    const step = session?.steps?.[session.index];
    if (step?.speak) sayJp(step.speak);
    const line = BUDDY_TAP_LINES[buddyTapCount % BUDDY_TAP_LINES.length];
    buddyTapCount += 1;
    updateBuddy(session?.phase === "feedback" && session?.feedback && !session.feedback.ok ? "cheer" : "happy", line);
  });

  // Sheet overlays close
  for (const [overlayId, closeId] of [
    ["guide-modal", "guide-close"],
    ["kana-drawer", "kana-drawer-close"]
  ]) {
    const overlay = document.getElementById(overlayId);
    document.getElementById(closeId)?.addEventListener("click", () => {
      overlay?.classList.remove("is-open");
      overlay?.setAttribute("aria-hidden", "true");
    });
    overlay?.addEventListener("click", (ev) => {
      if (ev.target === overlay) {
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
      }
    });
  }

  // Keyboard shortcuts inside Lesson Player
  window.addEventListener("keydown", (ev) => {
    if (!session) return;
    const step = session.steps[session.index];

    if (ev.key === "Escape") {
      closeLessonModal(false);
      return;
    }

    if ((ev.key === "r" || ev.key === "R") && step?.speak) {
      sayJp(step.speak);
      return;
    }

    if (session.phase === "answering" && (step?.kind === "listen_pick" || step?.kind === "choice")) {
      const n = Number(ev.key);
      if (n >= 1 && n <= 4) {
        const cards = document.querySelectorAll("#lesson-stage .option-card");
        cards[n - 1]?.click();
        return;
      }
    }

    if (ev.key === "Enter") {
      ev.preventDefault();
      if (session.phase === "complete") {
        closeLessonModal(true);
      } else if (session.phase === "feedback") {
        advanceStep();
      } else if (step?.kind === "intro") {
        document.getElementById("lesson-intro-next")?.click();
      } else if (step?.kind === "trace" && session.traceDone) {
        document.getElementById("lesson-trace-submit")?.click();
      } else {
        checkCurrentAnswer();
      }
    }
  });
}

function setupLineBrowserBanner() {
  const params = new URLSearchParams(window.location.search);
  const inLine = isLineInAppBrowser() || params.get("demoLine") === "1";
  const banner = document.getElementById("line-open-banner");
  if (!inLine || !banner) return;

  const isAndroid = /Android/i.test(navigator.userAgent || "");
  const btn = document.getElementById("line-open-ext-btn");
  const sub = document.getElementById("line-banner-sub");
  const cleanUrl = `${window.location.origin}${window.location.pathname}`;

  if (btn) {
    if (isAndroid) {
      const noScheme = cleanUrl.replace(/^https?:\/\//i, "");
      btn.href = `intent://${noScheme}#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end`;
      btn.textContent = "🌐 用 Chrome / 預設瀏覽器開啟";
    } else {
      btn.href = `${cleanUrl}?openExternalBrowser=1`;
      btn.textContent = "🌐 外部瀏覽器開啟";
      if (sub) sub.textContent = "若未跳轉，請點 LINE 右下角「↗ / ⋮」→「以預設瀏覽器開啟」";
    }
  }

  document.getElementById("line-banner-close")?.addEventListener("click", () => {
    banner.hidden = true;
  });

  banner.hidden = false;
}

function init() {
  setupLineBrowserBanner();
  preloadBuddyImages();
  bindGlobalEvents();
  syncChromeUI();
  renderPath();
  window.__mikuDebug = () => ({ state, session });

  // 支援 URL 預覽／自動化測試參數 (?tab=kana / ?demoLesson=u1_l1&demoStep=2)
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  if (tab === "kana" || tab === "profile") {
    switchView(tab);
  }
  const demoLesson = params.get("demoLesson");
  if (demoLesson) {
    const stepIdx = Number(params.get("demoStep") || "0");
    startLesson(demoLesson, stepIdx, true);
  }
}

init();
