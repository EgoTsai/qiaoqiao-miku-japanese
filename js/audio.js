/**
 * 喬喬的初音日文音樂學園 — 跨裝置雙引擎日語發音引擎
 * 主引擎：527 支預錄真人日語神經語音 MP3 (ja-JP-NanamiNeural) ＋ 共享 HTML5 Audio（解決 Android Pixel / iPhone 無系統日語包或 Chrome speechSynthesis 無聲問題）
 * 備援引擎：修復版 Web Speech API (ja-JP)
 * 音效引擎：支援行動裝置手勢解鎖與 suspend 續播的 Web Audio API 電子合成音效
 */
import { AUDIO_MANIFEST } from "./audio_manifest.js?v=20261219f";

let cachedJaVoice = null;
let audioCtx = null;
let sharedAudio = null;
let activeUtterance = null;
let activeWebAudioSource = null;
let gestureUnlocked = false;
const preloadedUrls = new Set();
const decodedBufferCache = new Map();

export function isLineInAppBrowser() {
  return typeof navigator !== "undefined" && /\bLine\//i.test(navigator.userAgent || "");
}

function cleanJpText(text) {
  return String(text || "")
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .trim();
}

function getSharedAudio() {
  if (typeof window === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "auto";
    sharedAudio.playsInline = true;
    sharedAudio.volume = 1.0;
  }
  return sharedAudio;
}

function getAudioCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

/**
 * 在手機／平板第一個觸控手勢中同步解鎖 Web Audio 與 HTML5 Audio（Android Chrome & iOS Safari 必備）
 */
export function unlockAudioSystem() {
  if (typeof window === "undefined") return;
  const ctx = getAudioCtx();
  if (ctx) {
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    try {
      // 播放 1 樣本極短靜音緩衝區，徹底喚醒行動裝置音訊管線
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
  }
  getSharedAudio();
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // ignore
    }
  }
  gestureUnlocked = true;
}

if (typeof window !== "undefined") {
  const onFirstGesture = () => {
    unlockAudioSystem();
    window.removeEventListener("pointerdown", onFirstGesture, true);
    window.removeEventListener("touchstart", onFirstGesture, true);
    window.removeEventListener("click", onFirstGesture, true);
  };
  window.addEventListener("pointerdown", onFirstGesture, { capture: true, passive: true });
  window.addEventListener("touchstart", onFirstGesture, { capture: true, passive: true });
  window.addEventListener("click", onFirstGesture, { capture: true, passive: true });
}

export function pickJapaneseVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const jaVoices = voices.filter((v) => /^ja(-|_|$)/i.test(v.lang));
  if (!jaVoices.length) return null;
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

export function resolveAudioUrl(text) {
  const clean = cleanJpText(text);
  if (!clean) return "";
  return AUDIO_MANIFEST[clean] || AUDIO_MANIFEST[clean.replace(/\s+/g, "")] || "";
}

/**
 * 進入關卡時預先背景快取本關會用到的幾支小 MP3（每支僅約 10KB），讓手機點選瞬間零延遲！
 */
export function preloadLessonAudio(steps = []) {
  if (typeof window === "undefined" || typeof fetch !== "function") return;
  const urls = new Set();
  const collect = (t) => {
    const u = resolveAudioUrl(t);
    if (u && !preloadedUrls.has(u)) urls.add(u);
  };
  for (const s of steps) {
    collect(s.speak);
    collect(s.exampleSpeak);
    collect(s.answerSpeak);
    if (Array.isArray(s.options)) s.options.forEach((o) => collect(o.speak));
    if (Array.isArray(s.pairs)) s.pairs.forEach((p) => collect(p.speak));
    if (Array.isArray(s.bank)) s.bank.forEach((b) => collect(b));
  }
  urls.forEach((u) => {
    preloadedUrls.add(u);
    fetch(u, { cache: "force-cache" }).catch(() => {});
  });
}

function speakViaWebSpeechFallback(clean, { rate = 0.9, pitch = 1.08, onEnd } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return false;
  }
  try {
    const synth = window.speechSynthesis;
    const doSpeak = () => {
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "ja-JP";
      const voice = cachedJaVoice || pickJapaneseVoice();
      if (voice) u.voice = voice;
      u.rate = Math.max(0.55, Math.min(1.25, Number(rate) || 0.9));
      u.pitch = pitch;
      u.volume = 1.0;
      activeUtterance = u;
      u.onend = () => {
        activeUtterance = null;
        if (onEnd) onEnd();
      };
      u.onerror = () => {
        activeUtterance = null;
        if (onEnd) onEnd();
      };
      synth.speak(u);
    };

    // 修復 Android Chrome 著名 Bug：僅在正在發音時才 cancel，且等 60ms 再 speak
    if (synth.speaking || synth.pending) {
      synth.cancel();
      setTimeout(doSpeak, 60);
    } else {
      doSpeak();
    }
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}

export function stopJapaneseAudio() {
  if (activeWebAudioSource) {
    try {
      activeWebAudioSource.stop();
    } catch {
      // ignore
    }
    activeWebAudioSource = null;
  }
  if (sharedAudio) {
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // ignore
    }
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }
}

async function playMp3ViaWebAudio(mp3Url, mp3Rate, onEnd) {
  const ctx = getAudioCtx();
  if (!ctx) return false;
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  let audioBuf = decodedBufferCache.get(mp3Url);
  if (!audioBuf) {
    const resp = await fetch(mp3Url, { cache: "force-cache" });
    if (!resp.ok) return false;
    const ab = await resp.arrayBuffer();
    audioBuf = await ctx.decodeAudioData(ab.slice(0));
    decodedBufferCache.set(mp3Url, audioBuf);
  }
  if (activeWebAudioSource) {
    try {
      activeWebAudioSource.stop();
    } catch {
      // ignore
    }
  }
  const src = ctx.createBufferSource();
  src.buffer = audioBuf;
  src.playbackRate.value = mp3Rate;
  const gain = ctx.createGain();
  gain.gain.value = 1.15;
  src.connect(gain);
  gain.connect(ctx.destination);
  activeWebAudioSource = src;
  src.onended = () => {
    if (activeWebAudioSource === src) activeWebAudioSource = null;
    if (onEnd) onEnd();
  };
  src.start(0);
  return true;
}

export function speakJapanese(text, { rate = 0.92, pitch = 1.08, onEnd, onBlocked } = {}) {
  const clean = cleanJpText(text);
  if (!clean) return false;

  const mp3Url = resolveAudioUrl(clean);
  const mp3Rate = rate <= 0.75 ? 0.72 : 1.0;

  // 在 LINE 內建 WebView 優先改用 Web Audio decodeAudioData 播放 MP3，繞過 LINE 內建瀏覽器對 <audio> 標籤的靜音封鎖！
  if (mp3Url && isLineInAppBrowser()) {
    playMp3ViaWebAudio(mp3Url, mp3Rate, onEnd).then((ok) => {
      if (!ok) speakViaWebSpeechFallback(clean, { rate, pitch, onEnd });
    }).catch(() => {
      speakViaWebSpeechFallback(clean, { rate, pitch, onEnd });
    });
    return true;
  }

  const audio = getSharedAudio();

  if (mp3Url && audio) {
    try {
      stopJapaneseAudio();
      audio.defaultPlaybackRate = mp3Rate;
      audio.playbackRate = mp3Rate;
      audio.src = mp3Url;
      audio.currentTime = 0;
      if ("preservesPitch" in audio) audio.preservesPitch = true;
      if ("webkitPreservesPitch" in audio) audio.webkitPreservesPitch = true;
      audio.onended = () => {
        if (onEnd) onEnd();
      };
      audio.onerror = () => {
        playMp3ViaWebAudio(mp3Url, mp3Rate, onEnd).catch(() =>
          speakViaWebSpeechFallback(clean, { rate, pitch, onEnd })
        );
      };

      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          if (err && err.name === "NotAllowedError") {
            if (onBlocked) onBlocked();
          } else if (err && err.name !== "AbortError") {
            playMp3ViaWebAudio(mp3Url, mp3Rate, onEnd).catch(() =>
              speakViaWebSpeechFallback(clean, { rate, pitch, onEnd })
            );
          }
        });
      }
      return true;
    } catch {
      return speakViaWebSpeechFallback(clean, { rate, pitch, onEnd });
    }
  }

  return speakViaWebSpeechFallback(clean, { rate, pitch, onEnd });
}

export function getVoiceStatus() {
  const count = Object.keys(AUDIO_MANIFEST).length;
  if (count > 0) {
    return { ok: true, name: `真人日語音檔就緒 (${count} 句)`, mode: "mp3", unlocked: gestureUnlocked };
  }
  const v = cachedJaVoice || pickJapaneseVoice();
  if (v) return { ok: true, name: v.name, mode: "webspeech", unlocked: gestureUnlocked };
  return { ok: false, name: "音效模式", mode: "none", unlocked: gestureUnlocked };
}

/**
 * 節奏遊戲風格合成音效（針對手機揚聲器調優音量，並自動等待 Android AudioContext resume）
 */
export function playNoteSound(type = "perfect", combo = 1) {
  const ctx = getAudioCtx();
  if (!ctx) return;

  const schedule = () => {
    const now = ctx.currentTime + 0.005;
    const playTone = (freq, startOffset, dur, gainPeak = 0.24, wave = "triangle") => {
      try {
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
      } catch {
        // ignore audio context disposal errors
      }
    };

    if (type === "perfect") {
      const semitoneBoost = Math.min(combo, 12) * 0.4;
      const mult = Math.pow(2, semitoneBoost / 12);
      playTone(587.33 * mult, 0, 0.14, 0.24, "triangle");
      playTone(880.0 * mult, 0.055, 0.24, 0.22, "sine");
    } else if (type === "pop") {
      playTone(720, 0, 0.075, 0.18, "sine");
    } else if (type === "miss") {
      playTone(230, 0, 0.14, 0.20, "triangle");
      playTone(175, 0.07, 0.20, 0.18, "triangle");
    } else if (type === "levelup" || type === "fullcombo") {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((f, i) => playTone(f, i * 0.085, 0.28, 0.22, "triangle"));
    } else {
      playTone(660, 0, 0.09, 0.16, "sine");
    }
  };

  if (ctx.state === "suspended") {
    ctx.resume().then(schedule).catch(() => {});
  } else {
    schedule();
  }
}
