/**
 * 喬喬的初音日文音樂學園 — 真人日語發音引擎 (Web Speech API ja-JP) ＋ 節奏遊戲電子合成音效 (Web Audio API)
 */

let cachedJaVoice = null;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && typeof window !== "undefined") {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function pickJapaneseVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const jaVoices = voices.filter((v) => /^ja(-|_|$)/i.test(v.lang));
  if (!jaVoices.length) return null;
  // 優先挑選最自然甜美的女聲日語語音
  const preferred =
    jaVoices.find((v) => /Nanami|Google 日本語|Kyoko|Haruka|O-Ren/i.test(v.name)) ||
    jaVoices[0];
  cachedJaVoice = preferred;
  return preferred;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    pickJapaneseVoice();
  };
  pickJapaneseVoice();
}

export function speakJapanese(text, { rate = 0.9, pitch = 1.08, onEnd } = {}) {
  const clean = String(text || "")
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .trim();
  if (!clean) return false;

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    playNoteSound("tap");
    if (onEnd) onEnd();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "ja-JP";
    const voice = cachedJaVoice || pickJapaneseVoice();
    if (voice) u.voice = voice;
    u.rate = Math.max(0.55, Math.min(1.3, Number(rate) || 0.9));
    u.pitch = pitch;
    u.volume = 1.0;
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}

export function getVoiceStatus() {
  const v = cachedJaVoice || pickJapaneseVoice();
  if (v) return { ok: true, name: v.name };
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    return { ok: true, name: "系統預設日語語音 (ja-JP)" };
  }
  return { ok: false, name: "此瀏覽器未支援語音" };
}

/**
 * 節奏遊戲風格合成音效（零外部 MP3 依賴、毫秒級零延遲！）
 */
export function playNoteSound(type = "perfect", combo = 1) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const playTone = (freq, startOffset, dur, gainPeak = 0.14, wave = "triangle") => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    g.gain.setValueAtTime(0.0001, now + startOffset);
    g.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + dur + 0.02);
  };

  if (type === "perfect") {
    // 多鄰國風格明亮上揚雙音清脆和弦
    const semitoneBoost = Math.min(combo, 12) * 0.4;
    const mult = Math.pow(2, semitoneBoost / 12);
    playTone(587.33 * mult, 0, 0.14, 0.14, "triangle");
    playTone(880.0 * mult, 0.055, 0.24, 0.13, "sine");
  } else if (type === "pop") {
    playTone(720, 0, 0.07, 0.09, "sine");
  } else if (type === "miss") {
    playTone(230, 0, 0.14, 0.11, "triangle");
    playTone(175, 0.07, 0.20, 0.10, "triangle");
  } else if (type === "levelup" || type === "fullcombo") {
    // 歡樂 5 音上行慶祝曲 (C5-E5-G5-B5-C6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((f, i) => playTone(f, i * 0.085, 0.28, 0.13, "triangle"));
  } else {
    playTone(660, 0, 0.09, 0.08, "sine");
  }
}
