/**
 * 喬喬的初音日文音樂學園 — 核心互動學習引擎
 * 完整支援：localStorage 永久進度、每日打卡、50 音描紅手寫板、4 軌節奏聽音挑戰、
 * SRS 單字閃卡、文法樂高積木、逐詞歌詞拆解＆盲聽練耳、成就系統與 JSON 備份。
 */
import { KANA_ROWS, BASIC_KANA, DAKUTEN_KANA, YOON_KANA } from "./data_kana.js";
import {
  ROADMAP_STAGES,
  VOCAB_CATEGORIES,
  VOCAB_LIST,
  GRAMMAR_UNITS,
  PRACTICE_SONGS,
  CLASSIC_SONG_DECODERS,
  ACHIEVEMENTS,
  TITLES_BY_LEVEL
} from "./data_curriculum.js";
import { speakJapanese, getVoiceStatus, playNoteSound } from "./audio.js";

const STORAGE_KEY = "qiaoqiao_miku_jp_v1";

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function defaultState() {
  const today = todayStr();
  return {
    exp: 0,
    notes: 0,
    streak: 1,
    lastStudyDate: today,
    theme: "teal",
    speedMode: "normal", // "normal" (0.92) | "slow" (0.68)
    kanaMastered: {},    // { "あ": true }
    vocabMastered: {},   // { "m01": true }
    grammarSolved: {},   // { "u1_0": true }
    weakPool: [],        // [{ type: "kana"|"vocab", key, jp, kana, r, zh }]
    unlockedAch: {},
    writeCount: 0,
    bestCombo: 0,
    fullCombos: 0,
    lyricClicks: 0,
    daily: {
      date: today,
      kanaDone: 0,
      arcadeDone: 0,
      vocabOrLyricDone: 0,
      claimed: {}
    }
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState(), ...parsed };
    const today = todayStr();
    if (!merged.daily || merged.daily.date !== today) {
      // 檢查連續打卡天數
      if (merged.lastStudyDate && merged.lastStudyDate !== today) {
        const diffDays = Math.round((new Date(today) - new Date(merged.lastStudyDate)) / 86400000);
        merged.streak = diffDays === 1 ? (merged.streak || 1) + 1 : 1;
      }
      merged.lastStudyDate = today;
      merged.daily = { date: today, kanaDone: 0, arcadeDone: 0, vocabOrLyricDone: 0, claimed: {} };
    }
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function getLevelInfo(exp) {
  let lv = 1;
  let remain = exp;
  let need = 100;
  while (remain >= need && lv < 60) {
    remain -= need;
    lv += 1;
    need = 100 + (lv - 1) * 25;
  }
  return { lv, cur: remain, need, pct: Math.min(100, Math.round((remain / need) * 100)) };
}

function getTitleForLevel(lv) {
  let out = TITLES_BY_LEVEL[0].title;
  for (const t of TITLES_BY_LEVEL) {
    if (lv >= t.minLv) out = t.title;
  }
  return out;
}

function getSpeakRate(forceSlow = false) {
  if (forceSlow) return 0.65;
  return state.speedMode === "slow" ? 0.68 : 0.92;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function setMascotSpeech(text) {
  const el = document.getElementById("mascot-speech");
  if (el) el.textContent = `「${text}」`;
}

function addRewards(expGain, notesGain = 0, reason = "") {
  const prevLv = getLevelInfo(state.exp).lv;
  state.exp += expGain;
  state.notes += notesGain;
  const nextLv = getLevelInfo(state.exp).lv;
  checkAchievements();
  saveState();
  renderHUD();
  if (nextLv > prevLv) {
    playNoteSound("levelup");
    showToast(`🎉 升級啦！Lv.${nextLv} ${getTitleForLevel(nextLv)}！`);
    setMascotSpeech(`太棒了喬喬！升到 Lv.${nextLv} 了！離聽懂初音唱歌又更進一步囉♪`);
  } else if (reason) {
    showToast(`${reason} (+${expGain} EXP${notesGain ? ` / +${notesGain} 🎵` : ""})`);
  }
}

function bumpDaily(field, amount = 1) {
  state.daily[field] = (state.daily[field] || 0) + amount;
  const targets = [
    { key: "q_kana", field: "kanaDone", goal: 5, exp: 40, notes: 10, label: "今日 50 音任務完成！" },
    { key: "q_arc", field: "arcadeDone", goal: 1, exp: 50, notes: 15, label: "今日節奏聽音任務完成！" },
    { key: "q_voc", field: "vocabOrLyricDone", goal: 5, exp: 45, notes: 10, label: "今日單字／歌詞任務完成！" }
  ];
  for (const t of targets) {
    if (state.daily[t.field] >= t.goal && !state.daily.claimed[t.key]) {
      state.daily.claimed[t.key] = true;
      addRewards(t.exp, t.notes, `🌟 ${t.label}`);
    }
  }
  saveState();
  renderDailyQuests();
}

function checkAchievements() {
  let newlyUnlocked = 0;
  for (const a of ACHIEVEMENTS) {
    if (!state.unlockedAch[a.id] && a.check(state)) {
      state.unlockedAch[a.id] = Date.now();
      newlyUnlocked += 1;
      showToast(`🏆 解鎖成就：${a.icon} ${a.title}！`);
    }
  }
  if (newlyUnlocked > 0) renderAchievements();
}

function addWeakItem(item) {
  if (!item || !item.key) return;
  if (!state.weakPool.some((w) => w.key === item.key)) {
    state.weakPool.unshift(item);
    state.weakPool = state.weakPool.slice(0, 30);
    saveState();
    renderWeakBox();
  }
}

function removeWeakItem(key) {
  const before = state.weakPool.length;
  state.weakPool = state.weakPool.filter((w) => w.key !== key);
  if (state.weakPool.length !== before) {
    saveState();
    renderWeakBox();
  }
}

/* ==========================================================================
   HUD & 主題／分頁切換
   ========================================================================== */
function computeGoalProgress() {
  const kRatio = Math.min(1, Object.keys(state.kanaMastered).length / 46);
  const vRatio = Math.min(1, Object.keys(state.vocabMastered).length / VOCAB_LIST.length);
  const totalG = GRAMMAR_UNITS.reduce((acc, u) => acc + u.quizzes.length, 0);
  const gRatio = Math.min(1, Object.keys(state.grammarSolved).length / totalG);
  const lRatio = Math.min(1, (state.lyricClicks || 0) / 30);
  return Math.round((kRatio * 0.35 + vRatio * 0.30 + gRatio * 0.25 + lRatio * 0.10) * 100);
}

function renderHUD() {
  const info = getLevelInfo(state.exp);
  document.getElementById("hud-lv").textContent = `Lv.${info.lv}`;
  document.getElementById("hud-title").textContent = getTitleForLevel(info.lv);
  document.getElementById("hud-streak").textContent = String(state.streak || 1);
  document.getElementById("hud-notes").textContent = String(state.notes || 0);
  document.getElementById("hud-goal-pct").textContent = `${computeGoalProgress()}%`;
  document.getElementById("hud-exp-text").textContent = `${info.cur} / ${info.need} EXP`;
  document.getElementById("hud-exp-fill").style.width = `${info.pct}%`;

  const themeLabels = { teal: "蔥綠", sakura: "櫻花粉", night: "星夜" };
  document.documentElement.setAttribute("data-theme", state.theme || "teal");
  document.getElementById("btn-theme").textContent = `🎨 主題：${themeLabels[state.theme] || "蔥綠"}`;
  document.getElementById("btn-speed").textContent =
    state.speedMode === "slow" ? "🐢 語速：慢速 (0.7x)" : "🔊 語速：正常";
}

function switchTab(tabName) {
  document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${tabName}`));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   TAB 1: 今日任務 & 3年星圖 & 弱點箱
   ========================================================================== */
function renderDailyQuests() {
  document.getElementById("daily-date-tag").textContent = state.daily.date;
  const list = [
    { title: "🔤 練習或點讀 5 個 50 音", cur: Math.min(5, state.daily.kanaDone || 0), goal: 5, reward: "+40 EXP / 10🎵", tab: "kana" },
    { title: "🎹 完成 1 局節奏聽音挑戰", cur: Math.min(1, state.daily.arcadeDone || 0), goal: 1, reward: "+50 EXP / 15🎵", tab: "arcade" },
    { title: "📚 學習 5 個歌詞單字或歌詞點擊", cur: Math.min(5, state.daily.vocabOrLyricDone || 0), goal: 5, reward: "+45 EXP / 10🎵", tab: "vocab" }
  ];
  const host = document.getElementById("daily-quests-list");
  host.innerHTML = list
    .map((q) => {
      const done = q.cur >= q.goal;
      const pct = Math.round((q.cur / q.goal) * 100);
      return `
        <div class="quest-row ${done ? "done" : ""}">
          <div class="quest-left">
            <div class="quest-title">${done ? "✅ " : ""}${q.title}（${q.cur}/${q.goal}）</div>
            <div class="quest-bar"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
          </div>
          <div style="text-align:right;">
            <div class="quest-reward">${done ? "已領獎 🎉" : q.reward}</div>
            ${!done ? `<button class="btn ghost xs" style="margin-top:4px;" data-goto="${q.tab}">去完成 →</button>` : ""}
          </div>
        </div>`;
    })
    .join("");
  host.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.goto));
  });
}

function renderWeakBox() {
  const cnt = state.weakPool.length;
  document.getElementById("weak-count").textContent = String(cnt);
  const btn = document.getElementById("btn-drill-weak");
  const desc = document.getElementById("weak-desc");
  if (cnt > 0) {
    const preview = state.weakPool.slice(0, 6).map((w) => w.jp).join("、");
    desc.textContent = `待加強項目：${preview}${cnt > 6 ? "…" : ""}。點下方按鈕馬上開始特訓！`;
    btn.classList.remove("hidden");
  } else {
    desc.textContent = "目前沒有錯題！在節奏遊戲答錯的假名或單字會自動收錄在這裡喔。";
    btn.classList.add("hidden");
  }
}

function renderRoadmap() {
  const host = document.getElementById("roadmap-container");
  host.innerHTML = ROADMAP_STAGES.map(
    (s) => `
      <div class="stage-card">
        <div class="stage-top">
          <span class="stage-phase">${s.phase}</span>
          <span class="stage-year">${s.year}</span>
        </div>
        <h3>${s.title}</h3>
        <div class="stage-target">🎯 ${s.target}</div>
        <ul class="stage-list">
          ${s.milestones.map((m) => `<li>${m}</li>`).join("")}
        </ul>
        <button class="btn primary sm" data-goto="${s.actionTab}">${s.actionLabel} →</button>
      </div>`
  ).join("");
  host.querySelectorAll("[data-goto]").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.goto));
  });
}

/* ==========================================================================
   TAB 2: 50 音互動道館（含手寫描紅 Canvas）
   ========================================================================== */
let kanaMode = "hira"; // hira | kata | dakuten | yoon
let kanaRowFilter = "all";
let selectedKana = BASIC_KANA[0];

function renderKanaSection() {
  const rowFilterHost = document.getElementById("kana-row-filter");
  const tipEl = document.getElementById("kana-row-tip");
  const grid = document.getElementById("kana-grid");

  if (kanaMode === "hira" || kanaMode === "kata") {
    rowFilterHost.classList.remove("hidden");
    rowFilterHost.innerHTML = [
      { id: "all", label: "全部 46 音" },
      ...KANA_ROWS
    ]
      .map(
        (r) =>
          `<button class="seg-btn ${kanaRowFilter === r.id ? "active" : ""}" data-krow="${r.id}">${r.label}</button>`
      )
      .join("");
    rowFilterHost.querySelectorAll("[data-krow]").forEach((b) => {
      b.addEventListener("click", () => {
        kanaRowFilter = b.dataset.krow;
        renderKanaSection();
      });
    });

    const activeRowMeta = KANA_ROWS.find((r) => r.id === kanaRowFilter);
    tipEl.textContent = activeRowMeta
      ? `💡 ${activeRowMeta.label}：${activeRowMeta.tip}`
      : `💡 點任意假名就會立刻發音，並在右邊打開「聯想記憶口訣＋描紅手寫板」！（已掌握 ${Object.keys(state.kanaMastered).length}/46 音）`;

    const items = kanaRowFilter === "all" ? BASIC_KANA : BASIC_KANA.filter((k) => k.row === kanaRowFilter);
    grid.style.gridTemplateColumns = "repeat(5, 1fr)";
    grid.innerHTML = items
      .map((item) => {
        const mainChar = kanaMode === "hira" ? item.h : item.k;
        const pairChar = kanaMode === "hira" ? item.k : item.h;
        const mastered = Boolean(state.kanaMastered[item.h]);
        const isSel = selectedKana && selectedKana.h === item.h;
        return `
          <button class="kana-tile ${mastered ? "mastered" : ""} ${isSel ? "selected" : ""}" data-h="${item.h}">
            ${mastered ? `<span class="k-star">⭐</span>` : ""}
            <span class="k-pair">${pairChar}</span>
            <span class="k-char">${mainChar}</span>
            <span class="k-rom">${item.r}</span>
          </button>`;
      })
      .join("");

    grid.querySelectorAll(".kana-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = BASIC_KANA.find((k) => k.h === btn.dataset.h);
        if (!found) return;
        selectedKana = found;
        speakJapanese(found.h, { rate: getSpeakRate() });
        bumpDaily("kanaDone", 1);
        renderKanaSection();
      });
    });
    renderKanaDetail(selectedKana);
  } else if (kanaMode === "dakuten") {
    rowFilterHost.classList.add("hidden");
    tipEl.textContent = "💡 濁音就是在「か/さ/た/は行」右上加兩點「゛」，半濁音就是在「は行」右上加圓圈「゜」！點字聽發音：";
    grid.style.gridTemplateColumns = "1fr";
    grid.innerHTML = DAKUTEN_KANA.map(
      (grp) => `
        <div style="margin-bottom: 10px;">
          <div style="font-size:13px;font-weight:900;color:var(--primary-dark);margin-bottom:6px;">${grp.group}</div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;">
            ${grp.items
              .map(
                (it) => `
              <button class="kana-tile" data-speak="${it.h}" data-word="${it.word}" data-zh="${it.wordZh}" data-r="${it.r}" data-k="${it.k}">
                <span class="k-pair">${it.k}</span>
                <span class="k-char">${it.h}</span>
                <span class="k-rom">${it.r}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>`
    ).join("");
    grid.querySelectorAll(".kana-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = btn.dataset.speak;
        speakJapanese(h, { rate: getSpeakRate() });
        bumpDaily("kanaDone", 1);
        renderKanaDetail({
          h,
          k: btn.dataset.k,
          r: btn.dataset.r,
          mnemonic: "記住右上角的「゛」或「゜」符號，就能讓清音變身成有力量的濁音／半濁音！",
          word: btn.dataset.word,
          wordZh: btn.dataset.zh,
          kWord: btn.dataset.word,
          kWordZh: btn.dataset.zh
        });
      });
    });
  } else {
    rowFilterHost.classList.add("hidden");
    tipEl.textContent = "💡 拗音＝前面的字＋縮小的「ゃ/ゅ/ょ」合起來唸成「1 拍」！例如 きょく（曲）、いっしょに（一起）！";
    grid.style.gridTemplateColumns = "repeat(3, 1fr)";
    grid.innerHTML = YOON_KANA.map(
      (it) => `
        <button class="kana-tile" data-speak="${it.h}" data-word="${it.word}" data-zh="${it.wordZh}" data-r="${it.r}" data-k="${it.k}">
          <span class="k-pair">${it.k}</span>
          <span class="k-char" style="font-size:23px;">${it.h}</span>
          <span class="k-rom">${it.r}</span>
        </button>`
    ).join("");
    grid.querySelectorAll(".kana-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = btn.dataset.speak;
        speakJapanese(h, { rate: getSpeakRate() });
        bumpDaily("kanaDone", 1);
        renderKanaDetail({
          h,
          k: btn.dataset.k,
          r: btn.dataset.r,
          mnemonic: "大字＋小字快速連成 1 拍唸出來，像唱歌一樣順口！",
          word: btn.dataset.word,
          wordZh: btn.dataset.zh,
          kWord: btn.dataset.word,
          kWordZh: btn.dataset.zh
        });
      });
    });
  }
}

function renderKanaDetail(item) {
  const host = document.getElementById("kana-detail-card");
  if (!item) return;
  const guideChar = kanaMode === "kata" ? item.k : item.h;
  const isBasic = BASIC_KANA.some((k) => k.h === item.h);
  const mastered = Boolean(state.kanaMastered[item.h]);

  host.innerHTML = `
    <div class="kd-hero">
      <div class="kd-big-wrap">
        <span class="kd-big">${guideChar}</span>
        <span class="kd-sub">${kanaMode === "kata" ? item.h : item.k}</span>
        <span class="kd-rom">[${item.r}]</span>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn ghost sm" id="kd-slow">🐢 慢唸</button>
        <button class="btn primary sm" id="kd-play">🔊 發音</button>
      </div>
    </div>

    <div class="kd-box">
      <b>💡 超好記口訣：</b>${item.mnemonic}
      <button class="kd-word-btn" id="kd-word-1">
        <span>🎵 歌詞例詞：<b>${item.word}</b>（${item.wordZh}）</span><span>🔊</span>
      </button>
      ${
        item.kWord && item.kWord !== item.word
          ? `<button class="kd-word-btn" id="kd-word-2">
              <span>🎮 遊戲例詞：<b>${item.kWord}</b>（${item.kWordZh}）</span><span>🔊</span>
             </button>`
          : ""
      }
    </div>

    <div style="text-align:center;font-size:13px;font-weight:900;color:var(--primary-dark);">
      ✍️ 跟著淡綠色字範描寫練習（滑鼠／平板手指都行！）
    </div>
    <div class="canvas-wrap">
      <div class="canvas-guide">${guideChar}</div>
      <canvas id="kana-canvas" width="220" height="220"></canvas>
    </div>
    <div class="canvas-actions">
      <button class="btn ghost sm" id="btn-clear-canvas">🧽 重寫</button>
      <button class="btn accent sm" id="btn-finish-write">✨ 寫完打卡 (+10 EXP)</button>
      ${
        isBasic
          ? `<button class="btn ${mastered ? "ghost" : "success"} sm" id="btn-toggle-master">
              ${mastered ? "⭐ 已掌握" : "✅ 我學會了 (+15 EXP)"}
             </button>`
          : ""
      }
    </div>
  `;

  document.getElementById("kd-play").addEventListener("click", () => speakJapanese(item.h, { rate: 0.9 }));
  document.getElementById("kd-slow").addEventListener("click", () => speakJapanese(item.h, { rate: 0.62 }));
  document.getElementById("kd-word-1").addEventListener("click", () => speakJapanese(item.word, { rate: getSpeakRate() }));
  document.getElementById("kd-word-2")?.addEventListener("click", () => speakJapanese(item.kWord, { rate: getSpeakRate() }));

  // 初始化描紅手寫板 Canvas
  const canvas = document.getElementById("kana-canvas");
  const ctx = canvas.getContext("2d");
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#0F766E";
  let drawing = false;
  let hasInk = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };
  const start = (e) => {
    e.preventDefault();
    drawing = true;
    hasInk = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  const end = () => {
    drawing = false;
  };
  canvas.addEventListener("pointerdown", start);
  canvas.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);

  document.getElementById("btn-clear-canvas").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasInk = false;
  });

  document.getElementById("btn-finish-write").addEventListener("click", () => {
    if (!hasInk) {
      showToast("✏️ 先在格子裡描寫一次再打卡喔！");
      return;
    }
    state.writeCount = (state.writeCount || 0) + 1;
    playNoteSound("perfect", state.writeCount);
    speakJapanese(item.h, { rate: getSpeakRate() });
    addRewards(10, 3, `✍️ 描寫「${guideChar}」完成！`);
    bumpDaily("kanaDone", 1);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasInk = false;
  });

  document.getElementById("btn-toggle-master")?.addEventListener("click", () => {
    if (state.kanaMastered[item.h]) {
      delete state.kanaMastered[item.h];
      saveState();
      renderHUD();
      renderKanaSection();
    } else {
      state.kanaMastered[item.h] = true;
      playNoteSound("perfect", 6);
      addRewards(15, 5, `⭐ 已掌握「${item.h} / ${item.k} (${item.r})」！`);
      bumpDaily("kanaDone", 1);
      renderKanaSection();
    }
  });
}

/* ==========================================================================
   TAB 3: 4 軌節奏聽音挑戰 (MIKU Arcade)
   ========================================================================== */
let arcadeMode = "hira_easy";
let arcadeState = {
  running: false,
  questions: [],
  idx: 0,
  combo: 0,
  maxCombo: 0,
  score: 0,
  correct: 0,
  locked: false
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildArcadePool(mode) {
  if (mode === "weak") {
    if (state.weakPool.length >= 4) return state.weakPool;
    return [...state.weakPool, ...BASIC_KANA.slice(0, 15).map((k) => ({ type: "kana", key: `h_${k.h}`, jp: k.h, kana: k.h, r: k.r, zh: `${k.word} (${k.wordZh})` }))];
  }
  if (mode === "hira_easy") {
    return BASIC_KANA.slice(0, 25).map((k) => ({ type: "kana", key: `h_${k.h}`, jp: k.h, kana: k.h, r: k.r, zh: k.r }));
  }
  if (mode === "hira_all") {
    return BASIC_KANA.map((k) => ({ type: "kana", key: `h_${k.h}`, jp: k.h, kana: k.h, r: k.r, zh: k.r }));
  }
  if (mode === "kata_all") {
    return BASIC_KANA.map((k) => ({ type: "kana", key: `k_${k.k}`, jp: k.k, kana: k.h, r: k.r, zh: k.r }));
  }
  if (mode === "vocab_listen" || mode === "vocab_blind") {
    return VOCAB_LIST.map((v) => ({ type: "vocab", key: `v_${v.id}`, jp: v.jp, kana: v.kana, r: v.r, zh: v.zh }));
  }
  return BASIC_KANA.slice(0, 20).map((k) => ({ type: "kana", key: `h_${k.h}`, jp: k.h, kana: k.h, r: k.r, zh: k.r }));
}

function startArcadeGame() {
  const pool = buildArcadePool(arcadeMode);
  const picked = shuffle(pool).slice(0, 10);
  const questions = picked.map((ans) => {
    const distractors = shuffle(pool.filter((p) => p.key !== ans.key)).slice(0, 3);
    const options = shuffle([ans, ...distractors]);
    return { ans, options };
  });

  arcadeState = {
    running: true,
    questions,
    idx: 0,
    combo: 0,
    maxCombo: 0,
    score: 0,
    correct: 0,
    locked: false
  };
  document.getElementById("arcade-result").classList.add("hidden");
  renderArcadeQuestion();
}

function renderArcadeQuestion() {
  const q = arcadeState.questions[arcadeState.idx];
  if (!q) {
    finishArcadeGame();
    return;
  }
  arcadeState.locked = false;
  document.getElementById("arc-qnum").textContent = String(arcadeState.idx + 1);
  document.getElementById("arc-combo").textContent = String(arcadeState.combo);
  document.getElementById("arc-score").textContent = String(arcadeState.score);

  const judgeEl = document.getElementById("arc-judge");
  judgeEl.className = "judge-banner";
  judgeEl.textContent = "🎧 仔細聽發音，按下對應音軌！";

  const isBlind = arcadeMode === "vocab_blind";
  document.getElementById("arc-cue").textContent = isBlind
    ? "【盲聽挑戰】只聽日語聲音，選出正確的中文意思！"
    : q.ans.type === "vocab"
    ? `提示中文：『${q.ans.zh}』— 找出對應的日文單字！`
    : "聽發音找出對應的假名！（可用鍵盤 D / F / J / K）";

  document.getElementById("arc-audio-btns").innerHTML = `
    <button class="btn primary sm" id="arc-replay">🔊 再聽一次</button>
    <button class="btn ghost sm" id="arc-replay-slow">🐢 慢速聽</button>
  `;
  document.getElementById("arc-replay").addEventListener("click", () => speakJapanese(q.ans.kana || q.ans.jp, { rate: 0.9 }));
  document.getElementById("arc-replay-slow").addEventListener("click", () => speakJapanese(q.ans.kana || q.ans.jp, { rate: 0.62 }));

  const laneBtns = document.querySelectorAll("#arcade-lanes .lane-btn");
  q.options.forEach((opt, i) => {
    const btn = laneBtns[i];
    btn.disabled = false;
    btn.classList.remove("hit-ok", "hit-wrong");
    const valEl = btn.querySelector(".lane-val");
    const subEl = btn.querySelector(".lane-sub");
    if (isBlind) {
      valEl.textContent = opt.zh;
      valEl.style.fontSize = "17px";
      subEl.textContent = "";
    } else {
      valEl.textContent = opt.jp;
      valEl.style.fontSize = opt.jp.length >= 4 ? "19px" : "28px";
      subEl.textContent = opt.type === "vocab" ? opt.kana : "";
    }
  });

  // 自動唸出題目
  setTimeout(() => speakJapanese(q.ans.kana || q.ans.jp, { rate: getSpeakRate() }), 140);
}

function handleArcadePick(laneIdx) {
  if (!arcadeState.running || arcadeState.locked) return;
  const q = arcadeState.questions[arcadeState.idx];
  const chosen = q.options[laneIdx];
  if (!chosen) return;
  arcadeState.locked = true;

  const laneBtns = document.querySelectorAll("#arcade-lanes .lane-btn");
  const judgeEl = document.getElementById("arc-judge");

  if (chosen.key === q.ans.key) {
    arcadeState.combo += 1;
    arcadeState.maxCombo = Math.max(arcadeState.maxCombo, arcadeState.combo);
    arcadeState.correct += 1;
    arcadeState.score += 100 + arcadeState.combo * 15;
    laneBtns[laneIdx].classList.add("hit-ok");
    judgeEl.className = "judge-banner perfect";
    judgeEl.textContent = `✨ PERFECT! ${arcadeState.combo >= 3 ? `${arcadeState.combo} COMBO!` : ""} (${q.ans.jp} = ${q.ans.r})`;
    playNoteSound("perfect", arcadeState.combo);
    removeWeakItem(q.ans.key);
  } else {
    arcadeState.combo = 0;
    laneBtns[laneIdx].classList.add("hit-wrong");
    const rightIdx = q.options.findIndex((o) => o.key === q.ans.key);
    if (rightIdx >= 0) laneBtns[rightIdx].classList.add("hit-ok");
    judgeEl.className = "judge-banner miss";
    judgeEl.textContent = `💫 MISS！正解是「${q.ans.jp}（${q.ans.r} / ${q.ans.zh}）」已加入弱點本`;
    playNoteSound("miss");
    addWeakItem(q.ans);
  }

  document.getElementById("arc-combo").textContent = String(arcadeState.combo);
  document.getElementById("arc-score").textContent = String(arcadeState.score);

  setTimeout(() => {
    arcadeState.idx += 1;
    renderArcadeQuestion();
  }, 1150);
}

function finishArcadeGame() {
  arcadeState.running = false;
  document.querySelectorAll("#arcade-lanes .lane-btn").forEach((b) => (b.disabled = true));
  const isFC = arcadeState.correct === arcadeState.questions.length;
  state.bestCombo = Math.max(state.bestCombo || 0, arcadeState.maxCombo);
  if (isFC) state.fullCombos = (state.fullCombos || 0) + 1;

  const expGain = arcadeState.correct * 8 + (isFC ? 40 : 0);
  const notesGain = arcadeState.correct * 2 + (isFC ? 15 : 0);
  playNoteSound(isFC ? "fullcombo" : "perfect", 10);
  addRewards(expGain, notesGain, isFC ? "🏆 FULL COMBO 全連擊！" : `🎹 演奏結束 ${arcadeState.correct}/10`);
  bumpDaily("arcadeDone", 1);

  const resBox = document.getElementById("arcade-result");
  resBox.classList.remove("hidden");
  resBox.innerHTML = `
    <div style="font-size:24px;font-weight:900;color:${isFC ? "#FDE047" : "#5EEAD4"};margin-bottom:6px;">
      ${isFC ? "🌟 FULL COMBO!! 太神啦喬喬！ 🌟" : "🎵 LIVE 演出完成！"}
    </div>
    <div style="font-size:15px;margin-bottom:12px;">
      答對 <b>${arcadeState.correct} / ${arcadeState.questions.length}</b> 題 ｜ 最高連擊 <b>${arcadeState.maxCombo} COMBO</b> ｜ 總分 <b>${arcadeState.score}</b> ｜ 獲得 <b>+${expGain} EXP・+${notesGain} 🎵</b>
    </div>
    <button class="btn accent" id="btn-arc-again">🔁 再來一首！</button>
  `;
  document.getElementById("btn-arc-again").addEventListener("click", startArcadeGame);
  document.getElementById("arc-audio-btns").innerHTML = `<button class="btn primary big-start" id="btn-arc-start">▶️ 再玩一局（10 題）</button>`;
  document.getElementById("btn-arc-start").addEventListener("click", startArcadeGame);
}

/* ==========================================================================
   TAB 4: 歌詞單字閃卡 (SRS)
   ========================================================================== */
let vocabCat = "all";
let vocabIdx = 0;

function getFilteredVocab() {
  return vocabCat === "all" ? VOCAB_LIST : VOCAB_LIST.filter((v) => v.cat === vocabCat);
}

function renderVocabSection() {
  const masteredCnt = Object.keys(state.vocabMastered).length;
  document.getElementById("vocab-master-count").textContent = `已掌握 ${masteredCnt} / ${VOCAB_LIST.length} 詞`;

  const pills = document.getElementById("vocab-cat-pills");
  pills.innerHTML = VOCAB_CATEGORIES.map(
    (c) => `<button class="seg-btn ${vocabCat === c.id ? "active" : ""}" data-vcat="${c.id}">${c.label}</button>`
  ).join("");
  pills.querySelectorAll("[data-vcat]").forEach((b) => {
    b.addEventListener("click", () => {
      vocabCat = b.dataset.vcat;
      vocabIdx = 0;
      renderVocabSection();
    });
  });

  const list = getFilteredVocab();
  if (vocabIdx >= list.length) vocabIdx = 0;
  if (vocabIdx < 0) vocabIdx = list.length - 1;
  const item = list[vocabIdx];
  const isDone = Boolean(state.vocabMastered[item.id]);

  const catObj = VOCAB_CATEGORIES.find((c) => c.id === item.cat);
  document.getElementById("fc-badge").textContent = `${catObj ? catObj.label : ""} ・ ${vocabIdx + 1}/${list.length} ${isDone ? "⭐已掌握" : ""}`;
  document.getElementById("fc-jp").textContent = item.jp;
  document.getElementById("fc-kana").textContent = item.kana;
  document.getElementById("fc-romaji").textContent = item.r;
  document.getElementById("fc-zh").textContent = item.zh;
  document.getElementById("fc-ex-jp").textContent = item.ex;
  document.getElementById("fc-ex-zh").textContent = item.exZh;
  document.getElementById("fc-back").classList.add("hidden");
  document.getElementById("fc-hint").classList.remove("hidden");

  // 全部單字速查表
  const grid = document.getElementById("vocab-mini-grid");
  grid.innerHTML = list
    .map(
      (v, i) => `
      <button class="vm-item ${state.vocabMastered[v.id] ? "done" : ""}" data-vidx="${i}">
        <div class="vm-jp">${state.vocabMastered[v.id] ? "⭐ " : ""}${v.jp} <span style="font-size:11px;color:var(--primary-dark);">(${v.kana})</span></div>
        <div class="vm-zh">${v.zh}</div>
      </button>`
    )
    .join("");
  grid.querySelectorAll(".vm-item").forEach((b) => {
    b.addEventListener("click", () => {
      vocabIdx = Number(b.dataset.vidx);
      const picked = list[vocabIdx];
      speakJapanese(picked.kana, { rate: getSpeakRate() });
      renderVocabSection();
    });
  });
}

/* ==========================================================================
   TAB 5: 文法樂高積木
   ========================================================================== */
let activeGrammarUnitId = GRAMMAR_UNITS[0].id;

function renderGrammarSection() {
  const totalQ = GRAMMAR_UNITS.reduce((a, u) => a + u.quizzes.length, 0);
  document.getElementById("grammar-solved-count").textContent = `已通關 ${Object.keys(state.grammarSolved).length} / ${totalQ} 題`;

  const tabs = document.getElementById("grammar-unit-tabs");
  tabs.innerHTML = GRAMMAR_UNITS.map(
    (u) => `<button class="seg-btn ${activeGrammarUnitId === u.id ? "active" : ""}" data-gu="${u.id}">${u.stage}</button>`
  ).join("");
  tabs.querySelectorAll("[data-gu]").forEach((b) => {
    b.addEventListener("click", () => {
      activeGrammarUnitId = b.dataset.gu;
      renderGrammarSection();
    });
  });

  const unit = GRAMMAR_UNITS.find((u) => u.id === activeGrammarUnitId) || GRAMMAR_UNITS[0];
  const view = document.getElementById("grammar-unit-view");
  view.innerHTML = `
    <h3 style="font-size:17px;font-weight:900;margin-bottom:6px;">${unit.title}</h3>
    <p class="sub-note">${unit.intro}</p>
    <div class="cheat-grid">
      ${unit.cheatsheet
        .map(
          (c) => `
        <div class="cheat-chip-card">
          <div class="cheat-head">🧱 ${c.chip}</div>
          <div class="cheat-desc">${c.desc}</div>
        </div>`
        )
        .join("")}
    </div>
    <div class="g-quiz-list">
      ${unit.quizzes
        .map((q, qi) => {
          const qid = `${unit.id}_${qi}`;
          const solved = Boolean(state.grammarSolved[qid]);
          return `
            <div class="g-quiz-card ${solved ? "solved" : ""}" id="gq-${qid}">
              <div class="gq-prompt">${solved ? "✅ " : ""}Q${qi + 1}. ${q.prompt}</div>
              <div class="gq-sentence">
                ${q.before}<span class="gq-blank" id="blank-${qid}">${solved ? q.answer : "？"}</span>${q.after}
                <button class="btn ghost xs" style="margin-left:8px;" data-gspeak="${q.fullJp}">🔊 聽整句</button>
              </div>
              <div class="gq-opts">
                ${q.options
                  .map((opt) => `<button class="btn ghost sm gq-opt-btn" data-qid="${qid}" data-qi="${qi}" data-opt="${opt}">${opt}</button>`)
                  .join("")}
              </div>
              <div class="gq-feedback ${solved ? "ok" : "hidden"}" id="fb-${qid}">
                ${solved ? `✅ <b>${q.fullJp}</b>（${q.fullZh}）— ${q.explain}` : ""}
              </div>
            </div>`;
        })
        .join("")}
    </div>
  `;

  view.querySelectorAll("[data-gspeak]").forEach((b) => {
    b.addEventListener("click", () => speakJapanese(b.dataset.gspeak, { rate: getSpeakRate() }));
  });

  view.querySelectorAll(".gq-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qi = Number(btn.dataset.qi);
      const qid = btn.dataset.qid;
      const opt = btn.dataset.opt;
      const q = unit.quizzes[qi];
      const fb = document.getElementById(`fb-${qid}`);
      const blank = document.getElementById(`blank-${qid}`);

      if (opt === q.answer) {
        blank.textContent = q.answer;
        fb.className = "gq-feedback ok";
        fb.innerHTML = `✅ 答對了！<b>${q.fullJp}</b>（${q.fullZh}）— ${q.explain}`;
        playNoteSound("perfect", 5);
        speakJapanese(q.fullJp, { rate: getSpeakRate() });
        if (!state.grammarSolved[qid]) {
          state.grammarSolved[qid] = true;
          addRewards(25, 8, "🧱 文法積木過關！");
          document.getElementById(`gq-${qid}`).classList.add("solved");
          document.getElementById("grammar-solved-count").textContent = `已通關 ${Object.keys(state.grammarSolved).length} / ${totalQ} 題`;
        }
      } else {
        fb.className = "gq-feedback no";
        fb.innerHTML = `💡 再想一下喔！提示：看上面彩色積木卡找找看哪一個最適合！`;
        playNoteSound("miss");
      }
    });
  });
}

/* ==========================================================================
   TAB 6: 歌詞拆解＆跟讀舞台 + 經典名曲解碼卡
   ========================================================================== */
let activeSongId = PRACTICE_SONGS[0].id;
let lyricAssist = "full"; // full | noromaji | blind

function renderLyricsSection() {
  const songTabs = document.getElementById("song-select-tabs");
  songTabs.innerHTML = PRACTICE_SONGS.map((s) => {
    const cleanName = s.title.replace(/（[^）]*）/g, "").replace(/\s+/g, "");
    return `<button class="seg-btn ${activeSongId === s.id ? "active" : ""}" data-sid="${s.id}">${s.level.split("｜")[0]}・${cleanName}</button>`;
  }).join("");
  songTabs.querySelectorAll("[data-sid]").forEach((b) => {
    b.addEventListener("click", () => {
      activeSongId = b.dataset.sid;
      renderLyricsSection();
    });
  });

  const song = PRACTICE_SONGS.find((s) => s.id === activeSongId) || PRACTICE_SONGS[0];
  const stage = document.getElementById("song-stage");

  stage.innerHTML = `
    <div class="song-header">
      <div>
        <div style="font-size:12px;font-weight:900;color:var(--accent);">${song.level}</div>
        <h3 style="font-size:18px;font-weight:900;">🎵 ${song.title}</h3>
        <div style="font-size:12.5px;color:var(--text-muted);">${song.bpmHint}</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn ghost sm" id="btn-play-song-slow">🐢 慢速連播 (0.68x)</button>
        <button class="btn primary sm" id="btn-play-song-all">▶️ 全曲原速連播</button>
      </div>
    </div>

    <div class="lyric-lines">
      ${song.lines
        .map(
          (line, li) => `
        <div class="lyric-line-card">
          <div class="lyric-tokens">
            ${line.tokens
              .map(
                (tk, ti) => `
              <button class="token-btn" data-li="${li}" data-ti="${ti}">
                ${lyricAssist !== "blind" && tk.kana !== tk.jp ? `<span class="tk-kana">${tk.kana}</span>` : ""}
                <span class="tk-jp ${lyricAssist === "blind" ? "blind-mask" : ""}">${tk.jp}</span>
                ${lyricAssist === "full" ? `<span class="tk-rom">${tk.r}</span>` : ""}
              </button>`
              )
              .join("")}
          </div>
          <div class="lyric-zh-row">
            <span class="${lyricAssist === "blind" ? "blind-mask" : ""}" title="${lyricAssist === "blind" ? "點我偷看中文" : ""}" data-reveal>💬 ${line.zh}</span>
            <div style="display:flex;gap:6px;">
              <button class="btn ghost xs" data-lplay="${line.jp}" data-slow="1">🐢 慢讀</button>
              <button class="btn primary xs" data-lplay="${line.jp}" data-slow="0">🔊 唸這句</button>
            </div>
          </div>
        </div>`
        )
        .join("")}
    </div>
  `;

  // 盲聽點擊偷看
  stage.querySelectorAll("[data-reveal], .blind-mask").forEach((el) => {
    el.addEventListener("click", () => el.classList.toggle("revealed"));
  });

  // 逐詞點擊解析
  stage.querySelectorAll(".token-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      stage.querySelectorAll(".token-btn").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      const li = Number(btn.dataset.li);
      const ti = Number(btn.dataset.ti);
      const tk = song.lines[li].tokens[ti];
      speakJapanese(tk.kana || tk.jp, { rate: getSpeakRate() });
      state.lyricClicks = (state.lyricClicks || 0) + 1;
      bumpDaily("vocabOrLyricDone", 1);
      checkAchievements();
      saveState();
      renderHUD();

      document.getElementById("word-inspector").innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="tag-pill" style="margin-right:6px;">${tk.role}</span>
            <b style="font-size:20px;color:var(--primary-dark);">${tk.jp}</b>
            <span style="color:var(--text-muted);font-weight:800;">（${tk.kana} / ${tk.r}）</span>
            ＝ <b style="font-size:17px;color:var(--accent);">${tk.zh}</b>
          </div>
          <button class="btn primary xs" id="wi-replay">🔊 重唸這個詞</button>
        </div>`;
      document.getElementById("wi-replay").addEventListener("click", () => speakJapanese(tk.kana || tk.jp, { rate: 0.72 }));
    });
  });

  // 單句發音
  stage.querySelectorAll("[data-lplay]").forEach((b) => {
    b.addEventListener("click", () => {
      const slow = b.dataset.slow === "1";
      speakJapanese(b.dataset.lplay, { rate: slow ? 0.65 : 0.92 });
    });
  });

  // 全曲依序連播
  const playSequence = (rate) => {
    let i = 0;
    const next = () => {
      if (i >= song.lines.length) return;
      const line = song.lines[i++];
      speakJapanese(line.jp, { rate, onEnd: () => setTimeout(next, 320) });
    };
    next();
  };
  document.getElementById("btn-play-song-slow").addEventListener("click", () => playSequence(0.68));
  document.getElementById("btn-play-song-all").addEventListener("click", () => playSequence(0.92));

  // 經典名曲解碼卡
  const cGrid = document.getElementById("classic-songs-grid");
  cGrid.innerHTML = CLASSIC_SONG_DECODERS.map(
    (c) => `
      <div class="classic-card">
        <div class="cc-title">🎵 ${c.titleJp}</div>
        <div class="cc-sub">${c.zh} ・ ${c.difficulty}</div>
        <div class="cc-kws">
          ${c.keywords
            .map((kw) => `<button class="cc-kw-btn" data-cspeak="${kw.jp}">🔊 ${kw.jp}＝${kw.zh}</button>`)
            .join("")}
        </div>
        <div class="cc-tip">💡 ${c.tip}</div>
      </div>`
  ).join("");
  cGrid.querySelectorAll("[data-cspeak]").forEach((b) => {
    b.addEventListener("click", () => speakJapanese(b.dataset.cspeak, { rate: getSpeakRate() }));
  });
}

/* ==========================================================================
   TAB 7: 成就徽章＆進度備份
   ========================================================================== */
function renderAchievements() {
  const unlockedCount = ACHIEVEMENTS.filter((a) => state.unlockedAch[a.id]).length;
  document.getElementById("ach-count").textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} 已解鎖`;
  document.getElementById("ach-grid").innerHTML = ACHIEVEMENTS.map((a) => {
    const ok = Boolean(state.unlockedAch[a.id]);
    return `
      <div class="ach-item ${ok ? "unlocked" : ""}">
        <div class="ach-icon">${a.icon}</div>
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${ok ? "✅ 已解鎖！" : a.desc}</div>
      </div>`;
  }).join("");
}

/* ==========================================================================
   事件綁定與初始化
   ========================================================================== */
function bindGlobalEvents() {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // 主題切換
  const themes = ["teal", "sakura", "night"];
  document.getElementById("btn-theme").addEventListener("click", () => {
    const idx = (themes.indexOf(state.theme) + 1) % themes.length;
    state.theme = themes[idx];
    saveState();
    renderHUD();
  });

  // 語速切換
  document.getElementById("btn-speed").addEventListener("click", () => {
    state.speedMode = state.speedMode === "slow" ? "normal" : "slow";
    saveState();
    renderHUD();
    showToast(state.speedMode === "slow" ? "🐢 已切換慢速清晰發音！" : "🔊 已切換正常發音！");
  });

  // Home 快捷按鈕
  document.getElementById("btn-test-jp").addEventListener("click", () => {
    speakJapanese("こんにちは！きょうも いっしょに にほんごを たのしく べんきょう しようね！", { rate: getSpeakRate() });
    setMascotSpeech("こんにちは！今日も一緒に日本語を楽しく勉強しようね♪（你好！今天也一起開心學日文吧♪）");
  });
  document.getElementById("btn-go-arcade").addEventListener("click", () => switchTab("arcade"));
  document.getElementById("btn-drill-weak").addEventListener("click", () => {
    arcadeMode = "weak";
    document.querySelectorAll("#arcade-modes .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.amode === "weak"));
    switchTab("arcade");
    startArcadeGame();
  });

  // 50 音模式切換
  document.querySelectorAll("#kana-mode-tabs .seg-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#kana-mode-tabs .seg-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      kanaMode = b.dataset.kmode;
      renderKanaSection();
    });
  });

  // 節奏遊戲綁定
  document.querySelectorAll("#arcade-modes .seg-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#arcade-modes .seg-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      arcadeMode = b.dataset.amode;
    });
  });
  document.getElementById("btn-arc-start").addEventListener("click", startArcadeGame);
  document.querySelectorAll("#arcade-lanes .lane-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleArcadePick(Number(btn.dataset.lane)));
  });
  window.addEventListener("keydown", (e) => {
    if (!arcadeState.running) return;
    const keyMap = { d: 0, f: 1, j: 2, k: 3 };
    const lane = keyMap[e.key.toLowerCase()];
    if (lane !== undefined) handleArcadePick(lane);
  });

  // 單字閃卡綁定
  document.getElementById("vocab-flashcard").addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    document.getElementById("fc-back").classList.toggle("hidden");
    document.getElementById("fc-hint").classList.toggle("hidden");
  });
  document.getElementById("fc-speak-slow").addEventListener("click", () => {
    const it = getFilteredVocab()[vocabIdx];
    speakJapanese(it.kana, { rate: 0.62 });
  });
  document.getElementById("fc-speak-norm").addEventListener("click", () => {
    const it = getFilteredVocab()[vocabIdx];
    speakJapanese(it.kana, { rate: 0.92 });
  });
  document.getElementById("fc-speak-ex").addEventListener("click", () => {
    const it = getFilteredVocab()[vocabIdx];
    speakJapanese(it.ex, { rate: getSpeakRate() });
  });
  document.getElementById("fc-prev").addEventListener("click", () => {
    vocabIdx -= 1;
    renderVocabSection();
  });
  document.getElementById("fc-next").addEventListener("click", () => {
    vocabIdx += 1;
    renderVocabSection();
  });
  document.getElementById("fc-again").addEventListener("click", () => {
    const it = getFilteredVocab()[vocabIdx];
    addWeakItem({ type: "vocab", key: `v_${it.id}`, jp: it.jp, kana: it.kana, r: it.r, zh: it.zh });
    showToast(`🔁 已將「${it.jp}」加入弱點本，等會兒再考考你！`);
    vocabIdx += 1;
    renderVocabSection();
  });
  document.getElementById("fc-know").addEventListener("click", () => {
    const it = getFilteredVocab()[vocabIdx];
    const isNew = !state.vocabMastered[it.id];
    state.vocabMastered[it.id] = true;
    removeWeakItem(`v_${it.id}`);
    playNoteSound("perfect", 4);
    if (isNew) addRewards(15, 5, `⭐ 記住「${it.jp}＝${it.zh}」！`);
    bumpDaily("vocabOrLyricDone", 1);
    vocabIdx += 1;
    renderVocabSection();
  });

  // 歌詞輔助模式切換
  document.querySelectorAll("#lyric-assist-tabs .seg-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#lyric-assist-tabs .seg-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      lyricAssist = b.dataset.assist;
      renderLyricsSection();
    });
  });

  // 進度備份與還原
  document.getElementById("btn-export-save").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `qiaoqiao_miku_jp_backup_${todayStr()}.json`;
    a.click();
    showToast("💾 已下載進度備份檔！");
  });
  document.getElementById("input-import-save").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const imported = JSON.parse(txt);
      if (typeof imported.exp !== "number") throw new Error("格式不正確");
      state = { ...defaultState(), ...imported };
      saveState();
      renderAll();
      showToast("✅ 已成功還原學習進度！");
    } catch {
      showToast("❌ 備份檔格式無效");
    }
  });
  document.getElementById("btn-reset-save").addEventListener("click", () => {
    if (!confirm("確定要清空所有學習進度、星數與成就重新開始嗎？")) return;
    state = defaultState();
    saveState();
    renderAll();
    showToast("🗑️ 已重置全部學習進度");
  });
}

function renderAll() {
  renderHUD();
  renderDailyQuests();
  renderWeakBox();
  renderRoadmap();
  renderKanaSection();
  renderVocabSection();
  renderGrammarSection();
  renderLyricsSection();
  renderAchievements();

  const vs = getVoiceStatus();
  const badge = document.getElementById("voice-status-badge");
  badge.textContent = vs.ok ? `✅ ${vs.name}` : `⚠️ ${vs.name}`;
}

bindGlobalEvents();
renderAll();

// 支援網址 ?tab=kana|arcade|vocab|grammar|lyrics|awards 直接開啟指定分頁
const initTab = new URLSearchParams(window.location.search).get("tab");
if (initTab && document.getElementById(`panel-${initTab}`)) {
  switchTab(initTab);
}
