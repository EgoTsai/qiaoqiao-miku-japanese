/**
 * 喬喬的初音日文音樂學園 v2 — 多鄰國風格「單一路線」8 大單元 × 32 關循序課程引擎
 * 每關 2～3 分鐘（6～8 步節奏練習），融合：
 * 1. intro (新字日常圖卡)
 * 2. listen_pick (聽音選字／聽音選詞)
 * 3. match_pairs (4x4 配對消消樂)
 * 4. picture_pick (日常小物看圖認音)
 * 5. word_bank (日文積木組句)
 */
import { BASIC_KANA, DAKUTEN_KANA, YOON_KANA } from "./data_kana.js?v=20261219f";
import { VOCAB_LIST, GRAMMAR_UNITS, PRACTICE_SONGS } from "./data_curriculum.js?v=20261219f";

const kanaMap = Object.fromEntries(BASIC_KANA.map((k) => [k.h, k]));
const vocabById = Object.fromEntries(VOCAB_LIST.map((v) => [v.id, v]));

export const PATH_UNITS = [
  {
    id: "unit1",
    num: 1,
    yearTag: "Year 1｜第 1 個月",
    title: "初音 50 音起步：あ・か・さ行",
    subtitle: "認識最常用的 15 個平假名，聽懂「うた（歌）、きみ（你）、せかい（世界）」",
    color: "#14B8A6",
    colorDark: "#0F766E",
    lessons: [
      { id: "u1_l1", icon: "🎵", title: "母音あ行 (あ い う え お)", type: "kana_hira", chars: ["あ", "い", "う", "え", "お"] },
      { id: "u1_l2", icon: "🔑", title: "か行音符 (か き く け こ)", type: "kana_hira", chars: ["か", "き", "く", "け", "こ"] },
      { id: "u1_l3", icon: "🌸", title: "さ行世界 (さ し す せ そ)", type: "kana_hira", chars: ["さ", "し", "す", "せ", "そ"] },
      { id: "u1_l4", icon: "🏆", title: "Unit 1 總驗收：あ～さ行節奏考", type: "kana_review", chars: ["あ","い","う","え","お","か","き","く","け","こ","さ","し","す","せ","そ"], script: "hira" }
    ]
  },
  {
    id: "unit2",
    num: 2,
    yearTag: "Year 1｜第 2 個月",
    title: "溫柔平假名：た・な・は行",
    subtitle: "解鎖「ともだち（朋友）、なみだ（眼淚）、ほし（星星）、ひかり（光芒）」",
    color: "#EC4899",
    colorDark: "#BE185D",
    lessons: [
      { id: "u2_l1", icon: "🌊", title: "た行節拍 (た ち つ て と)", type: "kana_hira", chars: ["た", "ち", "つ", "て", "と"] },
      { id: "u2_l2", icon: "🌈", title: "な行彩虹 (な に ぬ ね の)", type: "kana_hira", chars: ["な", "に", "ぬ", "ね", "の"] },
      { id: "u2_l3", icon: "⭐", title: "は行星光 (は ひ ふ へ ほ)", type: "kana_hira", chars: ["は", "ひ", "ふ", "へ", "ほ"] },
      { id: "u2_l4", icon: "🏆", title: "Unit 2 總驗收：た～は行節奏考", type: "kana_review", chars: ["た","ち","つ","て","と","な","に","ぬ","ね","の","は","ひ","ふ","へ","ほ"], script: "hira" }
    ]
  },
  {
    id: "unit3",
    num: 3,
    yearTag: "Year 1｜第 3 個月",
    title: "平假名完全制霸：ま・や・ら・わ行",
    subtitle: "解鎖初音「みらい（未來）」與全部 46 個平假名＋濁音拗音！",
    color: "#7C5CFF",
    colorDark: "#5B21B6",
    lessons: [
      { id: "u3_l1", icon: "💚", title: "ま行未來 (ま み む め も)", type: "kana_hira", chars: ["ま", "み", "む", "め", "も"] },
      { id: "u3_l2", icon: "🌙", title: "や行夢想 (や ゆ よ)", type: "kana_hira", chars: ["や", "ゆ", "よ", "み", "も"] },
      { id: "u3_l3", icon: "🎀", title: "ら行旋律 (ら り る れ ろ)", type: "kana_hira", chars: ["ら", "り", "る", "れ", "ろ"] },
      { id: "u3_l4", icon: "🦢", title: "わ行收尾 (わ を ん)＋濁音入門", type: "kana_hira", chars: ["わ", "を", "ん", "ら", "り"] },
      { id: "u3_l5", icon: "👑", title: "50 音平假名大魔王考驗", type: "kana_review", chars: BASIC_KANA.map((x) => x.h), script: "hira" }
    ]
  },
  {
    id: "unit4",
    num: 4,
    yearTag: "Year 1｜第 4～5 個月",
    title: "破解初音節奏遊戲片假名！",
    subtitle: "看懂遊戲裡的「ミク、ライブ、コンボ、フルコンボ、ステージ、スコア」",
    color: "#0EA5E9",
    colorDark: "#0369A1",
    lessons: [
      { id: "u4_l1", icon: "🎮", title: "片假名あ・か・さ行 (ア～ソ)", type: "kana_kata", chars: ["あ","い","う","え","お","か","き","く","け","こ","さ","し","す","せ","そ"] },
      { id: "u4_l2", icon: "🎹", title: "片假名た～ほ行 (タ～ホ)", type: "kana_kata", chars: ["た","ち","つ","て","と","な","に","ぬ","ね","の","は","ひ","ふ","へ","ほ"] },
      { id: "u4_l3", icon: "💎", title: "片假名ま～ん行 (マ～ン)", type: "kana_kata", chars: ["ま","み","む","め","も","や","ゆ","よ","ら","り","る","れ","ろ","わ","ん"] },
      { id: "u4_l4", icon: "🕹️", title: "世界計畫遊戲單字實戰 (上)", type: "vocab", ids: ["g01", "g02", "g03", "g04", "g05", "g06"] },
      { id: "u4_l5", icon: "🏆", title: "世界計畫遊戲單字實戰 (下)", type: "vocab", ids: ["g07", "g08", "g09", "g10", "g11", "g13"] }
    ]
  },
  {
    id: "unit5",
    num: 5,
    yearTag: "Year 1｜第 6～8 個月",
    title: "初音歌詞出現率最高的核心詞！",
    subtitle: "聽歌立刻抓出「世界、星、光、夢、君、笑顔、歌う、届く」",
    color: "#F59E0B",
    colorDark: "#B45309",
    lessons: [
      { id: "u5_l1", icon: "🌌", title: "星空與夢幻意象（世界・空・星・光・夢・未来）", type: "vocab", ids: ["m01", "m02", "m03", "m04", "m05", "m06"] },
      { id: "u5_l2", icon: "🌸", title: "季節與歌聲（風・雨・桜・声・心・涙）", type: "vocab", ids: ["m07", "m08", "m09", "m16", "m17", "m18"] },
      { id: "u5_l3", icon: "💖", title: "稱呼與心意（君・僕・みんな・好き・ありがとう・笑顔）", type: "vocab", ids: ["e01", "e02", "e04", "e06", "e08", "e14"] },
      { id: "u5_l4", icon: "🎤", title: "歌曲最常唱的動作（歌う・聴く・届く・響く・笑う・忘れない）", type: "vocab", ids: ["v01", "v02", "v03", "v04", "v07", "v13"] }
    ]
  },
  {
    id: "unit6",
    num: 6,
    yearTag: "Year 1 達標｜JLPT N5",
    title: "把單字拼成句子：助詞＋動詞變身",
    subtitle: "看懂 40% 初音副歌！學會「君の声」「うたをうたう」「会いたい」「聴いて」",
    color: "#10B981",
    colorDark: "#047857",
    lessons: [
      { id: "u6_l1", icon: "🧱", title: "歌詞 6 大靈魂助詞（の / を / に / で / が）", type: "grammar", unitId: "u1" },
      { id: "u6_l2", icon: "✨", title: "動詞變身（〜たい好想 / 〜ない不 / 〜て請 / 〜よう一起）", type: "grammar", unitId: "u2" },
      { id: "u6_l3", icon: "🎼", title: "組句實戰：唱出第一首初音慢歌《星星的旋律》", type: "song", songId: "song1" }
    ]
  },
  {
    id: "unit7",
    num: 7,
    yearTag: "Year 2 達標｜JLPT N4",
    title: "破解初音歌口語密碼＆四大神器副詞",
    subtitle: "聽懂 70% 歌詞！學會「きっと・ずっと・そっと・もっと」與「〜てる / 〜ちゃう / 〜なきゃ」",
    color: "#F43F5E",
    colorDark: "#BE123C",
    lessons: [
      { id: "u7_l1", icon: "🌈", title: "初音四大副詞＋形容詞（きっと・ずっと・そっと・もっと）", type: "vocab", ids: ["a01", "a02", "a03", "a04", "a05", "a06"] },
      { id: "u7_l2", icon: "🔑", title: "歌曲口語縮寫密碼（〜てる / 〜ちゃう / 〜なきゃ）", type: "grammar", unitId: "u3" },
      { id: "u7_l3", icon: "🌸", title: "副歌挑戰：《櫻花色的舞台》逐句組裝＆聽力", type: "song", songId: "song2" }
    ]
  },
  {
    id: "unit8",
    num: 8,
    yearTag: "Year 3 達標｜JLPT N3+",
    title: "終極盲聽舞台：聽懂初音在唱什麼！",
    subtitle: "掌握感動副歌進階句型（ように / たら / のに / 飛べる）＋ 盲聽高難度副歌！",
    color: "#8B5CF6",
    colorDark: "#6D28D9",
    lessons: [
      { id: "u8_l1", icon: "⏰", title: "時間與轉折關鍵詞（今・明日・いつか・だから・でも・もし）", type: "vocab", ids: ["t01", "t03", "t07", "t09", "t10", "t11"] },
      { id: "u8_l2", icon: "🌟", title: "感動副歌進階句型（ように / たら / のに / 能做到）", type: "grammar", unitId: "u4" },
      { id: "u8_l3", icon: "🎧", title: "盲聽實戰：《光芒的訊號》無羅馬音聽力闖關", type: "song", songId: "song3" },
      { id: "u8_l4", icon: "👑", title: "初音畢業演唱會：全範圍終極盲聽挑戰！", type: "final_boss" }
    ]
  }
];

export function getAllLessonsFlat() {
  const out = [];
  for (const u of PATH_UNITS) {
    for (const l of u.lessons) {
      out.push({ ...l, unitId: u.id, unitNum: u.num, unitColor: u.color, unitTitle: u.title });
    }
  }
  return out;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 依據關卡類型，自動組裝出「多鄰國節奏感」的 7～8 步互動題組
 * （新字初見 → 聽音大卡 → 配對消消樂 → 描紅／組句 → 溫習收尾）
 */
export function buildLessonSteps(lesson) {
  const steps = [];

  if (lesson.type === "kana_hira" || lesson.type === "kana_kata") {
    const isKata = lesson.type === "kana_kata";
    const items = lesson.chars.map((ch) => kanaMap[ch]).filter(Boolean);
    const chosen = items.length <= 5 ? [...items] : shuffle(items).slice(0, 5);

    // Step 1-2: 2 張新字日常小物圖卡（輕量好記！）
    chosen.slice(0, 2).forEach((k) => {
      steps.push({
        kind: "intro",
        badge: isKata ? "新片假名圖卡" : "新平假名圖卡",
        main: isKata ? k.k : k.h,
        sub: `[${k.r}]  ${isKata ? `平假名：${k.h}` : `片假名：${k.k}`}`,
        speak: k.h,
        tip: k.mnemonic,
        exampleIcon: isKata ? k.kIcon : k.icon,
        example: isKata ? `${k.kWord}（${k.kWordZh}）` : `${k.word}（${k.wordZh}）`,
        exampleSpeak: isKata ? k.kWord : k.word,
        masterKana: k.h
      });
    });

    // Step 3-5: 3 題聽音選字大卡
    chosen.slice(0, 3).forEach((k) => {
      const distractors = shuffle(BASIC_KANA.filter((x) => x.h !== k.h)).slice(0, 3);
      const opts = shuffle([k, ...distractors]).map((o) => ({
        id: o.h,
        label: isKata ? o.k : o.h,
        sub: "",
        speak: o.h
      }));
      steps.push({
        kind: "listen_pick",
        badge: "🎧 聽發音選字",
        prompt: "聽聽看這是哪一個假名？",
        speak: k.h,
        options: opts,
        answerId: k.h,
        answerDisplay: `${isKata ? k.k : k.h} (${k.r})`,
        explain: k.mnemonic,
        masterKana: k.h
      });
    });

    // Step 6: 4 組配對消消樂！
    const pairItems = chosen.slice(0, 4);
    if (pairItems.length >= 4) {
      steps.push({
        kind: "match_pairs",
        badge: "✨ 配對消消樂",
        prompt: "點選左邊假名和右邊對應的讀音配對！",
        pairs: pairItems.map((k) => ({
          id: k.h,
          left: isKata ? k.k : k.h,
          right: k.r,
          speak: k.h
        }))
      });
    }

    // Step 7: 日常小物看圖認音！（用真實生活小物＋發音記假名，取代手寫！）
    const picTarget = chosen.find((k) => {
      const w = isKata ? k.kWord : k.word;
      const ch = isKata ? k.k : k.h;
      return w && w.startsWith(ch);
    }) || chosen[0];
    const picWord = isKata ? picTarget.kWord : picTarget.word;
    const picZh = isKata ? picTarget.kWordZh : picTarget.wordZh;
    const picIcon = isKata ? picTarget.kIcon : picTarget.icon;
    const targetGlyph = isKata ? picTarget.k : picTarget.h;
    const maskedWord = picWord.startsWith(targetGlyph)
      ? `[ ？ ] ${picWord.slice(targetGlyph.length)}`
      : `${picWord}（裡面的 ${picTarget.r}）`;
    const picDistractors = shuffle(BASIC_KANA.filter((x) => x.h !== picTarget.h)).slice(0, 3);
    steps.push({
      kind: "picture_pick",
      badge: "🖼️ 日常小物看圖認音",
      prompt: picWord.startsWith(targetGlyph)
        ? `看圖聽發音！「${picZh}」的第一個假名是哪個？`
        : `看圖聽發音！「${picZh}」裡面有哪個假名？`,
      picIcon,
      picZh,
      picWordMasked: maskedWord,
      picWordFull: picWord,
      speak: picWord,
      answerSpeak: picWord,
      options: shuffle([picTarget, ...picDistractors]).map((o) => ({
        id: o.h,
        label: isKata ? o.k : o.h,
        sub: "",
        speak: o.h
      })),
      answerId: picTarget.h,
      answerDisplay: `${targetGlyph} (${picTarget.r}) → ${picIcon} ${picWord}（${picZh}）`,
      explain: `記住日常小物：${picIcon} ${picWord} ＝ ${picZh}！`,
      masterKana: picTarget.h
    });

    // Step 8: 聽音選羅馬音收尾
    const lastK = chosen[chosen.length - 1];
    const distR = shuffle(BASIC_KANA.filter((x) => x.r !== lastK.r)).slice(0, 3);
    steps.push({
      kind: "choice",
      badge: "⚡ 讀音快速反應",
      prompt: `這個假名怎麼唸？`,
      heroText: isKata ? lastK.k : lastK.h,
      speak: lastK.h,
      options: shuffle([lastK, ...distR]).map((o) => ({ id: o.r, label: o.r, sub: "" })),
      answerId: lastK.r,
      answerDisplay: `${isKata ? lastK.k : lastK.h} = ${lastK.r}`,
      explain: `記住例詞：${isKata ? lastK.kWord : lastK.word}（${isKata ? lastK.kWordZh : lastK.wordZh}）！`
    });
    return steps;
  }

  if (lesson.type === "kana_review") {
    const isKata = lesson.script === "kata";
    const pool = lesson.chars.map((ch) => kanaMap[ch]).filter(Boolean);
    const chosen = shuffle(pool).slice(0, 8);
    chosen.slice(0, 5).forEach((k) => {
      const dist = shuffle(pool.filter((x) => x.h !== k.h)).slice(0, 3);
      steps.push({
        kind: "listen_pick",
        badge: "🏆 總驗收聽音關",
        prompt: "聽發音選出正確的假名！",
        speak: k.h,
        options: shuffle([k, ...dist]).map((o) => ({ id: o.h, label: isKata ? o.k : o.h, sub: "" })),
        answerId: k.h,
        answerDisplay: `${isKata ? k.k : k.h} (${k.r})`,
        explain: k.mnemonic,
        masterKana: k.h
      });
    });
    const pair4 = chosen.slice(3, 7);
    if (pair4.length === 4) {
      steps.push({
        kind: "match_pairs",
        badge: "✨ 速度配對消消樂",
        prompt: "把 4 組假名和讀音全部消除吧！",
        pairs: pair4.map((k) => ({ id: k.h, left: isKata ? k.k : k.h, right: k.r, speak: k.h }))
      });
    }
    return steps;
  }

  if (lesson.type === "vocab") {
    const items = lesson.ids.map((id) => vocabById[id]).filter(Boolean);
    // 2 張新詞認識卡
    items.slice(0, 2).forEach((v) => {
      steps.push({
        kind: "intro",
        badge: "✨ 新單字認識",
        main: v.jp,
        sub: `${v.kana} [${v.r}] ＝ ${v.zh}`,
        speak: v.kana,
        tip: `歌詞例句：${v.ex}`,
        example: v.exZh,
        exampleSpeak: v.ex,
        masterVocab: v.id
      });
    });

    // 3 題聽音選中文（練耳朵！）
    items.slice(0, 3).forEach((v) => {
      const dist = shuffle(VOCAB_LIST.filter((x) => x.id !== v.id)).slice(0, 3);
      steps.push({
        kind: "listen_pick",
        badge: "🎧 聽音抓詞意思",
        prompt: "初音剛唸了什麼詞？選出正確中文！",
        speak: v.kana,
        hintText: `${v.jp}（${v.kana}）`,
        options: shuffle([v, ...dist]).map((o) => ({ id: o.id, label: o.zh, sub: "" })),
        answerId: v.id,
        answerDisplay: `${v.jp}（${v.kana}）＝ ${v.zh}`,
        explain: `例句：${v.ex}（${v.exZh}）`,
        masterVocab: v.id
      });
    });

    // 1 題 4x4 配對消消樂
    const p4 = items.slice(2, 6);
    if (p4.length === 4) {
      steps.push({
        kind: "match_pairs",
        badge: "✨ 單字配對消消樂",
        prompt: "把日文單字和正確的中文意思連起來！",
        pairs: p4.map((v) => ({ id: v.id, left: v.jp, right: v.zh.replace(/（[^）]*）/g, ""), speak: v.kana }))
      });
    }

    // 2 題看中文選日文
    items.slice(4, 6).forEach((v) => {
      const dist = shuffle(VOCAB_LIST.filter((x) => x.id !== v.id)).slice(0, 3);
      steps.push({
        kind: "choice",
        badge: "🎤 歌詞單字反應",
        prompt: "哪一個日文詞代表這個意思？",
        heroText: v.zh,
        speak: "",
        options: shuffle([v, ...dist]).map((o) => ({ id: o.id, label: o.jp, sub: o.kana, speak: o.kana })),
        answerId: v.id,
        answerDisplay: `${v.jp}（${v.kana}）`,
        explain: `例句：${v.ex}（${v.exZh}）`,
        masterVocab: v.id
      });
    });
    return steps;
  }

  if (lesson.type === "grammar") {
    const unit = GRAMMAR_UNITS.find((u) => u.id === lesson.unitId) || GRAMMAR_UNITS[0];
    // 1 張重點速記卡
    steps.push({
      kind: "intro",
      badge: `🧱 ${unit.stage}`,
      main: unit.cheatsheet.map((c) => c.chip.split(" ")[0]).join(" ・ "),
      sub: unit.title,
      speak: unit.quizzes[0]?.fullJp || "",
      tip: unit.intro,
      example: unit.cheatsheet.map((c) => `${c.chip}：${c.desc}`).join(" ｜ "),
      exampleSpeak: ""
    });

    // 每題文法選擇填空
    unit.quizzes.forEach((q, qi) => {
      steps.push({
        kind: "choice",
        badge: "🧱 歌詞文法積木",
        prompt: q.prompt,
        heroText: `${q.before} [ ？ ] ${q.after}`,
        speak: "",
        options: shuffle(q.options).map((o) => ({ id: o, label: o, sub: "" })),
        answerId: q.answer,
        answerDisplay: `${q.fullJp}（${q.fullZh}）`,
        answerSpeak: q.fullJp,
        explain: q.explain,
        solveGrammar: `${unit.id}_${qi}`
      });
    });
    return steps;
  }

  if (lesson.type === "song") {
    const song = PRACTICE_SONGS.find((s) => s.id === lesson.songId) || PRACTICE_SONGS[0];
    // Step 1: 歌曲開唱前導
    steps.push({
      kind: "intro",
      badge: `🎤 ${song.level}`,
      main: song.title.replace(/（[^）]*）/g, ""),
      sub: song.bpmHint,
      speak: song.lines[0].jp,
      tip: "這一關會把這首歌一句一句拆成積木，讓你邊聽邊把歌詞拼出來！",
      example: `第一句：${song.lines[0].jp}（${song.lines[0].zh}）`,
      exampleSpeak: song.lines[0].jp
    });

    // 每句變成「多鄰國經典積木組句」或「盲聽選中文」！
    song.lines.forEach((line, idx) => {
      if (idx % 2 === 0) {
        // Word Bank 組句題！
        const usedSet = new Set(line.tokens.map((t) => t.jp));
        const extraTokens = shuffle(["です", "から", "でも", "もっと", "そして", "だね"].filter((x) => !usedSet.has(x))).slice(0, 2);
        const bank = shuffle([...line.tokens.map((t) => t.jp), ...extraTokens]);
        steps.push({
          kind: "word_bank",
          badge: "🧩 聽歌拼出歌詞積木",
          prompt: `把這句歌詞用日文積木排出來：「${line.zh}」`,
          speak: line.jp,
          bank,
          answerTokens: line.tokens.map((t) => t.jp),
          answerDisplay: `${line.jp}（${line.zh}）`,
          explain: line.tokens.map((t) => `${t.jp}=${t.zh}`).join(" ＋ ")
        });
      } else {
        // 盲聽選中文意思！
        const otherLines = PRACTICE_SONGS.flatMap((s) => s.lines).filter((l) => l.zh !== line.zh);
        const dist = shuffle(otherLines).slice(0, 3);
        steps.push({
          kind: "listen_pick",
          badge: "🎧 盲聽這句歌詞在唱什麼",
          prompt: "先仔細聽發音，選出正確的歌詞中文意思！",
          speak: line.jp,
          options: shuffle([line, ...dist]).map((o) => ({ id: o.zh, label: o.zh, sub: "" })),
          answerId: line.zh,
          answerDisplay: `${line.jp} ＝ ${line.zh}`,
          explain: line.tokens.map((t) => `${t.jp}(${t.r})=${t.zh}`).join(" ・ ")
        });
      }
    });
    return steps;
  }

  // Final Boss: 綜合盲聽畢業考！
  const allLines = shuffle(PRACTICE_SONGS.flatMap((s) => s.lines));
  allLines.slice(0, 4).forEach((line) => {
    const dist = shuffle(allLines.filter((l) => l.zh !== line.zh)).slice(0, 3);
    steps.push({
      kind: "listen_pick",
      badge: "👑 畢業盲聽挑戰",
      prompt: "不看字幕盲聽！這句初音歌詞是什麼意思？",
      speak: line.jp,
      options: shuffle([line, ...dist]).map((o) => ({ id: o.zh, label: o.zh, sub: "" })),
      answerId: line.zh,
      answerDisplay: `${line.jp} ＝ ${line.zh}`,
      explain: line.tokens.map((t) => `${t.jp}=${t.zh}`).join(" ・ ")
    });
  });
  const bossVocab = shuffle(VOCAB_LIST).slice(0, 4);
  steps.push({
    kind: "match_pairs",
    badge: "👑 終極單字速配",
    prompt: "最後一關！快速把 4 個高頻歌詞單字配對消除！",
    pairs: bossVocab.map((v) => ({ id: v.id, left: v.jp, right: v.zh.replace(/（[^）]*）/g, ""), speak: v.kana }))
  });
  return steps;
}
