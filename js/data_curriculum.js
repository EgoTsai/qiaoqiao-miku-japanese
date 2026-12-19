/**
 * 喬喬的初音日文音樂學園 — 3 年聽懂初音歌詞完整課程、單字庫、文法闖關與歌詞拆解資料
 */

export const ROADMAP_STAGES = [
  {
    id: "s1",
    phase: "第 1～3 個月",
    year: "Year 1",
    title: "Stage 1｜50 音覺醒：解鎖日文歌譜",
    levelGoal: "Lv.1 ～ Lv.5",
    dailyMins: "每天 10～15 分鐘",
    target: "看到平假名、片假名 2 秒內唸出來，玩初音遊戲看懂「ミク、ライブ、コンボ」！",
    milestones: [
      "熟記平假名 46 音（あ行→わ行，配合聯想口訣與手寫描紅）",
      "熟記片假名 46 音（破解節奏遊戲英文外來語按鈕）",
      "搞懂濁音（゛）、半濁音（゜）、拗音（きゃ/しゅ）與小「っ」停頓"
    ],
    actionTab: "kana",
    actionLabel: "進入 50 音互動道館"
  },
  {
    id: "s2",
    phase: "第 4～6 個月",
    year: "Year 1",
    title: "Stage 2｜節奏遊戲詞庫 ＋ 初音高頻 100 詞",
    levelGoal: "Lv.6 ～ Lv.10",
    dailyMins: "每天 15 分鐘",
    target: "不用翻譯就看得懂遊戲任務介面，聽歌能瞬間抓出「世界、星、光、夢、君、声」！",
    milestones: [
      "記熟 18 個 Project SEKAI／初音節奏遊戲必懂單字",
      "用 SRS 閃卡掌握初音歌詞出現率最高的 100 個核心單字",
      "節奏音遊聽音挑戰達成連續 15 Combo！"
    ],
    actionTab: "vocab",
    actionLabel: "開啟歌詞單字閃卡"
  },
  {
    id: "s3",
    phase: "第 7～12 個月",
    year: "Year 1 達標 (JLPT N5)",
    title: "Stage 3｜助詞積木 ＋ 動詞變形（看懂 40% 副歌）",
    levelGoal: "Lv.11 ～ Lv.18",
    dailyMins: "每天 15～20 分鐘",
    target: "把單字連成完整句子！聽懂「想唱歌（歌いたい）」「傳達給你（君に届けて）」！",
    milestones: [
      "精通歌詞 6 大靈魂助詞：の（的）、は/が（主角）、を（對象）、に（方向）、で（地點）",
      "學會動詞 4 大基礎變身：ます禮貌、ない否定、たい好想…、て請求",
      "關掉羅馬拼音，只看假名唱完 Lv.1 & Lv.2 練習曲"
    ],
    actionTab: "grammar",
    actionLabel: "挑戰文法樂高積木"
  },
  {
    id: "s4",
    phase: "第 2 年 (13～24 個月)",
    year: "Year 2 達標 (JLPT N4)",
    title: "Stage 4｜歌詞口語密碼 ＋ 四大副詞（聽懂 70% 歌詞）",
    levelGoal: "Lv.19 ～ Lv.30",
    dailyMins: "每天 20 分鐘",
    target: "破解教科書沒教、但初音歌裡瘋狂出現的口語縮寫（〜てる、〜ちゃう、〜なきゃ）！",
    milestones: [
      "掌握初音四大副詞：きっと（一定）、ずっと（一直）、そっと（輕輕地）、もっと（更加）",
      "學會歌曲口語縮寫：歌ってる＝正在唱、忘れちゃう＝不小心忘記、行かなきゃ＝必須去",
      "學會可能形（能做到）、條件（如果…）與推測句型，實戰拆解 5 首以上最愛初音歌"
    ],
    actionTab: "lyrics",
    actionLabel: "進入歌詞拆解舞台"
  },
  {
    id: "s5",
    phase: "第 3 年 (25～36 個月)",
    year: "Year 3 達標 (JLPT N3+)",
    title: "Stage 5｜盲聽跟讀 Shadowing（聽懂 85%+ 初音歌！）",
    levelGoal: "Lv.31 ～ Lv.50",
    dailyMins: "每天 20 分鐘",
    target: "不看中文字幕，直接聽懂初音新歌大部分歌詞意思，甚至能跟著原速開唱！",
    milestones: [
      "看懂歌詞常見倒裝句、省略助詞與詩意比喻（夜空、齒輪、旋律、季節）",
      "每週挑 1 首自己喜歡的新曲做「盲聽抓詞 → 0.8x 跟讀 → 原速跟唱」三步驟",
      "累積 1,500+ 歌詞單字，達成 3 年「聽懂初音唱歌」大目標！"
    ],
    actionTab: "arcade",
    actionLabel: "挑戰盲聽音遊模式"
  }
];

export const VOCAB_CATEGORIES = [
  { id: "all", label: "🌟 全部 (100詞)" },
  { id: "game", label: "🎮 節奏遊戲必懂" },
  { id: "miku", label: "✨ 初音夢幻意象" },
  { id: "emotion", label: "💖 情感與稱呼" },
  { id: "verb", label: "🎤 歌曲高頻動詞" },
  { id: "adj", label: "🌈 形容詞與四大副詞" },
  { id: "time", label: "⏰ 時間與連接詞" }
];

export const VOCAB_LIST = [
  // 🎮 節奏遊戲必懂 (18)
  { id: "g01", cat: "game", stage: 1, jp: "ミク", kana: "みく", r: "miku", zh: "初音未來（Miku）", ex: "ミクの うたが だいすき！", exZh: "最喜歡初音的歌！" },
  { id: "g02", cat: "game", stage: 1, jp: "ライブ", kana: "らいぶ", r: "raibu", zh: "演唱會／Live 演出", ex: "きょう ライブを するよ！", exZh: "今天要開演唱會喔！" },
  { id: "g03", cat: "game", stage: 1, jp: "リズム", kana: "りずむ", r: "rizumu", zh: "節奏", ex: "リズムに のって おどろう！", exZh: "跟著節奏跳舞吧！" },
  { id: "g04", cat: "game", stage: 1, jp: "メロディ", kana: "めろでぃ", r: "merodi", zh: "旋律", ex: "すてきな メロディが ひびく。", exZh: "美妙的旋律響起。" },
  { id: "g05", cat: "game", stage: 1, jp: "コンボ", kana: "こんぼ", r: "konbo", zh: "連擊 (Combo)", ex: "100 コンボ たっせい！", exZh: "達成 100 連擊！" },
  { id: "g06", cat: "game", stage: 1, jp: "フルコンボ", kana: "ふるこんぼ", r: "furukonbo", zh: "全連擊 (Full Combo)", ex: "フルコンボ おめでとう！", exZh: "恭喜全連擊！" },
  { id: "g07", cat: "game", stage: 1, jp: "スコア", kana: "すこあ", r: "sukoa", zh: "分數 (Score)", ex: "ハイスコアを めざそう！", exZh: "朝最高分邁進吧！" },
  { id: "g08", cat: "game", stage: 1, jp: "クリア", kana: "くりあ", r: "kuria", zh: "通關 (Clear)", ex: "むずかしい きょくを クリア！", exZh: "高難度曲目通關！" },
  { id: "g09", cat: "game", stage: 1, jp: "ステージ", kana: "すてーじ", r: "suteeji", zh: "舞台 (Stage)", ex: "きらめく ステージへ！", exZh: "前往閃耀的舞台！" },
  { id: "g10", cat: "game", stage: 1, jp: "ストーリー", kana: "すとーりー", r: "sutoorii", zh: "劇情故事 (Story)", ex: "あたらしい ストーリーを よむ。", exZh: "閱讀新劇情。" },
  { id: "g11", cat: "game", stage: 1, jp: "イベント", kana: "いべんと", r: "ibento", zh: "活動 (Event)", ex: "イベントで ポイントを あつめる。", exZh: "在活動中收集點數。" },
  { id: "g12", cat: "game", stage: 1, jp: "スキル", kana: "すきる", r: "sukiru", zh: "技能 (Skill)", ex: "スキルが はつどう した！", exZh: "技能發動了！" },
  { id: "g13", cat: "game", stage: 1, jp: "ミッション", kana: "みっしょん", r: "misshon", zh: "任務 (Mission)", ex: "きょうの ミッションを クリア！", exZh: "完成今日任務！" },
  { id: "g14", cat: "game", stage: 1, jp: "ガチャ", kana: "がちゃ", r: "gacha", zh: "抽卡／轉蛋", ex: "ガチャで おしを ひきたい！", exZh: "想在抽卡抽到本命！" },
  { id: "g15", cat: "game", stage: 1, jp: "チャレンジ", kana: "ちゃれんじ", r: "charenji", zh: "挑戰 (Challenge)", ex: "まいにち チャレンジしよう！", exZh: "每天都來挑戰吧！" },
  { id: "g16", cat: "game", stage: 2, jp: "曲", kana: "きょく", r: "kyoku", zh: "歌曲／樂曲", ex: "この 曲（きょく）が いちばん すき。", exZh: "我最喜歡這首歌。" },
  { id: "g17", cat: "game", stage: 2, jp: "音符", kana: "おんぷ", r: "onpu", zh: "音符", ex: "音符（おんぷ）が そらに まう。", exZh: "音符在空中飛舞。" },
  { id: "g18", cat: "game", stage: 2, jp: "難易度", kana: "なんいど", r: "nan'ido", zh: "難度等級", ex: "難易度（なんいど）を えらぶ。", exZh: "選擇關卡難度。" },

  // ✨ 初音歌詞夢幻意象 (18)
  { id: "m01", cat: "miku", stage: 1, jp: "世界", kana: "せかい", r: "sekai", zh: "世界（初音神詞第 1 名！）", ex: "ぼくらの 世界（せかい）が ひろがる。", exZh: "我們的世界正在展開。" },
  { id: "m02", cat: "miku", stage: 1, jp: "空", kana: "そら", r: "sora", zh: "天空", ex: "あおい 空（そら）を みあげて。", exZh: "抬頭仰望藍天。" },
  { id: "m03", cat: "miku", stage: 1, jp: "星", kana: "ほし", r: "hoshi", zh: "星星", ex: "よぞらの 星（ほし）に ねがう。", exZh: "向夜空的星星許願。" },
  { id: "m04", cat: "miku", stage: 1, jp: "光", kana: "ひかり", r: "hikari", zh: "光芒", ex: "みらいの 光（ひかり）が みえる。", exZh: "看得見未來的光芒。" },
  { id: "m05", cat: "miku", stage: 1, jp: "夢", kana: "ゆめ", r: "yume", zh: "夢想／夢境", ex: "夢（ゆめ）を かなえたい！", exZh: "想要實現夢想！" },
  { id: "m06", cat: "miku", stage: 1, jp: "未来", kana: "みらい", r: "mirai", zh: "未來（Miku 的名字由來！）", ex: "いっしょに 未来（みらい）へ いこう。", exZh: "一起走向未來吧。" },
  { id: "m07", cat: "miku", stage: 1, jp: "風", kana: "かぜ", r: "kaze", zh: "風", ex: "やさしい 風（かぜ）が ふく。", exZh: "溫柔的風吹拂著。" },
  { id: "m08", cat: "miku", stage: 1, jp: "雨", kana: "あめ", r: "ame", zh: "雨", ex: "雨（あめ）の あとに にじが でる。", exZh: "雨過之後會出現彩虹。" },
  { id: "m09", cat: "miku", stage: 1, jp: "桜", kana: "さくら", r: "sakura", zh: "櫻花（千本櫻！）", ex: "桜（さくら）の はなびらが まう。", exZh: "櫻花花瓣飛舞著。" },
  { id: "m10", cat: "miku", stage: 1, jp: "花", kana: "はな", r: "hana", zh: "花朵", ex: "きれいな 花（はな）が さいた。", exZh: "漂亮的花開了。" },
  { id: "m11", cat: "miku", stage: 2, jp: "夜", kana: "よる", r: "yoru", zh: "夜晚", ex: "しずかな 夜（よる）に うたう。", exZh: "在安靜的夜晚歌唱。" },
  { id: "m12", cat: "miku", stage: 2, jp: "朝", kana: "あさ", r: "asa", zh: "早晨", ex: "あたらしい 朝（あさ）が くる。", exZh: "嶄新的早晨到來了。" },
  { id: "m13", cat: "miku", stage: 2, jp: "翼", kana: "つばさ", r: "tsubasa", zh: "翅膀", ex: "しろい 翼（つばさ）を ひろげて。", exZh: "展開白色的翅膀。" },
  { id: "m14", cat: "miku", stage: 2, jp: "虹", kana: "にじ", r: "niji", zh: "彩虹", ex: "七色（なないろ）の 虹（にじ）。", exZh: "七彩的彩虹。" },
  { id: "m15", cat: "miku", stage: 2, jp: "色", kana: "いろ", r: "iro", zh: "顏色", ex: "きみの 色（いろ）で えがこう。", exZh: "用你的顏色來描繪吧。" },
  { id: "m16", cat: "miku", stage: 1, jp: "声", kana: "こえ", r: "koe", zh: "聲音／歌聲", ex: "きみの 声（こえ）が きこえる。", exZh: "聽得見你的聲音。" },
  { id: "m17", cat: "miku", stage: 1, jp: "心", kana: "こころ", r: "kokoro", zh: "心靈／內心", ex: "心（こころ）が つながる。", exZh: "心與心相連。" },
  { id: "m18", cat: "miku", stage: 2, jp: "涙", kana: "なみだ", r: "namida", zh: "眼淚", ex: "涙（なみだ）を ふいて わらおう。", exZh: "擦乾眼淚微笑吧。" },

  // 💖 情感與稱呼 (16)
  { id: "e01", cat: "emotion", stage: 1, jp: "君", kana: "きみ", r: "kimi", zh: "你（歌詞最常用！）", ex: "君（きみ）に とどけたい うた。", exZh: "想傳達給你的歌。" },
  { id: "e02", cat: "emotion", stage: 1, jp: "僕", kana: "ぼく", r: "boku", zh: "我（歌詞常用，女生唱也常用）", ex: "僕（ぼく）は ここに いるよ。", exZh: "我就在這裡喔。" },
  { id: "e03", cat: "emotion", stage: 1, jp: "私", kana: "わたし", r: "watashi", zh: "我（標準／女生常用）", ex: "私（わたし）の ゆめを きいて。", exZh: "聽聽我的夢想吧。" },
  { id: "e04", cat: "emotion", stage: 1, jp: "みんな", kana: "みんな", r: "minna", zh: "大家", ex: "みんなで いっしょに うたおう！", exZh: "大家一起唱吧！" },
  { id: "e05", cat: "emotion", stage: 1, jp: "友達", kana: "ともだち", r: "tomodachi", zh: "朋友", ex: "たいせつな 友達（ともだち）。", exZh: "重要的朋友。" },
  { id: "e06", cat: "emotion", stage: 1, jp: "好き", kana: "すき", r: "suki", zh: "喜歡", ex: "おんがくが 好き（すき）！", exZh: "我喜歡音樂！" },
  { id: "e07", cat: "emotion", stage: 1, jp: "大好き", kana: "だいすき", r: "daisuki", zh: "最喜歡", ex: "ミクが 大好き（だいすき）！", exZh: "最喜歡初音了！" },
  { id: "e08", cat: "emotion", stage: 1, jp: "ありがとう", kana: "ありがとう", r: "arigatou", zh: "謝謝", ex: "いつも ありがとう！", exZh: "一直以來謝謝你！" },
  { id: "e09", cat: "emotion", stage: 1, jp: "ごめんね", kana: "ごめんね", r: "gomen ne", zh: "對不起喔", ex: "おくれて ごめんね。", exZh: "遲到了對不起喔。" },
  { id: "e10", cat: "emotion", stage: 1, jp: "大丈夫", kana: "だいじょうぶ", r: "daijoubu", zh: "沒關係／沒問題的", ex: "きっと 大丈夫（だいじょうぶ）だよ。", exZh: "一定沒問題的喔。" },
  { id: "e11", cat: "emotion", stage: 2, jp: "嬉しい", kana: "うれしい", r: "ureshii", zh: "開心／高興", ex: "きみに あえて 嬉しい（うれしい）。", exZh: "能見到你真開心。" },
  { id: "e12", cat: "emotion", stage: 2, jp: "悲しい", kana: "かなしい", r: "kanashii", zh: "難過／悲傷", ex: "悲しい（かなしい） ときも そばに いるよ。", exZh: "難過的時候也在你身邊喔。" },
  { id: "e13", cat: "emotion", stage: 2, jp: "寂しい", kana: "さびしい", r: "sabishii", zh: "寂寞", ex: "ひとりは ちょっと 寂しい（さびしい）。", exZh: "一個人有點寂寞。" },
  { id: "e14", cat: "emotion", stage: 2, jp: "笑顔", kana: "えがお", r: "egao", zh: "笑容", ex: "きみの 笑顔（えがお）が みたい。", exZh: "想看見你的笑容。" },
  { id: "e15", cat: "emotion", stage: 2, jp: "約束", kana: "やくそく", r: "yakusoku", zh: "約定", ex: "あしたの 約束（やくそく）を まもる。", exZh: "遵守明天的約定。" },
  { id: "e16", cat: "emotion", stage: 2, jp: "秘密", kana: "ひみつ", r: "himitsu", zh: "秘密", ex: "ふたりの 秘密（ひみつ）の ばしょ。", exZh: "兩人的秘密基地。" },

  // 🎤 歌曲高頻動詞 (18)
  { id: "v01", cat: "verb", stage: 1, jp: "歌う", kana: "うたう", r: "utau", zh: "唱歌", ex: "そらに むかって 歌う（うたう）。", exZh: "朝著天空歌唱。" },
  { id: "v02", cat: "verb", stage: 1, jp: "聴く", kana: "きく", r: "kiku", zh: "聽（音樂）", ex: "まいにち うたを 聴く（きく）。", exZh: "每天聽歌。" },
  { id: "v03", cat: "verb", stage: 2, jp: "届く", kana: "とどく", r: "todoku", zh: "傳達到", ex: "この おもいが 届く（とどく）ように。", exZh: "願這份心意能傳達到。" },
  { id: "v04", cat: "verb", stage: 2, jp: "響く", kana: "ひびく", r: "hibiku", zh: "迴響／響徹", ex: "せかいに 響く（ひびく） メロディ。", exZh: "響徹世界的旋律。" },
  { id: "v05", cat: "verb", stage: 2, jp: "走る", kana: "はしる", r: "hashiru", zh: "奔跑", ex: "みらいへ 走る（はしる）！", exZh: "奔向未來！" },
  { id: "v06", cat: "verb", stage: 2, jp: "飛ぶ", kana: "とぶ", r: "tobu", zh: "飛翔", ex: "そらを たかく 飛ぶ（とぶ）。", exZh: "在空中高高飛翔。" },
  { id: "v07", cat: "verb", stage: 2, jp: "笑う", kana: "わらう", r: "warau", zh: "微笑／大笑", ex: "きみと いっしょに 笑う（わらう）。", exZh: "和你一起笑。" },
  { id: "v08", cat: "verb", stage: 2, jp: "泣く", kana: "なく", r: "naku", zh: "哭泣", ex: "もう 泣か（なか）ないで。", exZh: "別再哭了。" },
  { id: "v09", cat: "verb", stage: 1, jp: "見る", kana: "みる", r: "miru", zh: "看", ex: "ほしぞらを 見る（みる）。", exZh: "仰望星空。" },
  { id: "v10", cat: "verb", stage: 2, jp: "会う", kana: "あう", r: "au", zh: "見面", ex: "はやく きみに 会い（あい）たい。", exZh: "好想快點見到你。" },
  { id: "v11", cat: "verb", stage: 2, jp: "待つ", kana: "まつ", r: "matsu", zh: "等待", ex: "ここで ずっと 待って（まって）いるよ。", exZh: "會在這裡一直等著你喔。" },
  { id: "v12", cat: "verb", stage: 2, jp: "信じる", kana: "しんじる", r: "shinjiru", zh: "相信", ex: "じぶんの ゆめを 信じる（しんじる）。", exZh: "相信自己的夢想。" },
  { id: "v13", cat: "verb", stage: 2, jp: "忘れない", kana: "わすれない", r: "wasurenai", zh: "不會忘記", ex: "きょうの ひを 忘れない（わすれない）。", exZh: "不會忘記今天這一天。" },
  { id: "v14", cat: "verb", stage: 2, jp: "守る", kana: "まもる", r: "mamoru", zh: "守護", ex: "きみの えがおを 守る（まもる）。", exZh: "守護你的笑容。" },
  { id: "v15", cat: "verb", stage: 2, jp: "描く", kana: "えがく", r: "egaku", zh: "描繪", ex: "あしたの ちずを 描く（えがく）。", exZh: "描繪明天的地圖。" },
  { id: "v16", cat: "verb", stage: 2, jp: "始める", kana: "はじめる", r: "hajimeru", zh: "開始", ex: "さあ、ものがたりを 始めよう！", exZh: "來吧，開始我們的故事吧！" },
  { id: "v17", cat: "verb", stage: 2, jp: "終わる", kana: "おわる", r: "owaru", zh: "結束", ex: "ゆめは まだ 終わら（おわら）ない。", exZh: "夢想還沒結束。" },
  { id: "v18", cat: "verb", stage: 2, jp: "変わる", kana: "かわる", r: "kawaru", zh: "改變", ex: "せかいが きっと 変わる（かわる）。", exZh: "世界一定會改變。" },

  // 🌈 形容詞與四大副詞 (16)
  { id: "a01", cat: "adj", stage: 2, jp: "きっと", kana: "きっと", r: "kitto", zh: "一定！（初音四大副詞 #1）", ex: "きっと とどくよ！", exZh: "一定會傳達到的！" },
  { id: "a02", cat: "adj", stage: 2, jp: "ずっと", kana: "ずっと", r: "zutto", zh: "一直！（初音四大副詞 #2）", ex: "ずっと そばに いるよ。", exZh: "會一直陪在你身邊。" },
  { id: "a03", cat: "adj", stage: 2, jp: "そっと", kana: "そっと", r: "sotto", zh: "輕輕地（初音四大副詞 #3）", ex: "そっと てを つなぐ。", exZh: "輕輕地牽起手。" },
  { id: "a04", cat: "adj", stage: 2, jp: "もっと", kana: "もっと", r: "motto", zh: "更加／再多一點（四大副詞 #4）", ex: "もっと たかく とべ！", exZh: "飛得更高吧！" },
  { id: "a05", cat: "adj", stage: 2, jp: "新しい", kana: "あたらしい", r: "atarashii", zh: "嶄新的", ex: "新しい（あたらしい） せかい。", exZh: "嶄新的世界。" },
  { id: "a06", cat: "adj", stage: 2, jp: "優しい", kana: "やさしい", r: "yasashii", zh: "溫柔的", ex: "優しい（やさしい） こえ。", exZh: "溫柔的聲音。" },
  { id: "a07", cat: "adj", stage: 2, jp: "強い", kana: "つよい", r: "tsuyoi", zh: "堅強的／強大的", ex: "強い（つよい） こころを もつ。", exZh: "擁有堅強的心。" },
  { id: "a08", cat: "adj", stage: 1, jp: "小さい", kana: "ちいさい", r: "chiisai", zh: "小小的", ex: "小さい（ちいさい） ゆうき。", exZh: "小小的勇氣。" },
  { id: "a09", cat: "adj", stage: 1, jp: "大きい", kana: "おおきい", r: "ookii", zh: "大大的", ex: "大きい（おおきい） ゆめ！", exZh: "大大的夢想！" },
  { id: "a10", cat: "adj", stage: 2, jp: "綺麗", kana: "きれい", r: "kirei", zh: "美麗的／乾淨的", ex: "綺麗（きれい）な ほしぞら。", exZh: "美麗的星空。" },
  { id: "a11", cat: "adj", stage: 1, jp: "楽しい", kana: "たのしい", r: "tanoshii", zh: "快樂的／有趣的", ex: "にほんごは 楽しい（たのしい）！", exZh: "學日文真有趣！" },
  { id: "a12", cat: "adj", stage: 2, jp: "不思議", kana: "ふしぎ", r: "fushigi", zh: "不可思議的", ex: "不思議（ふしぎ）な まほう。", exZh: "不可思議的魔法。" },
  { id: "a13", cat: "adj", stage: 1, jp: "青い", kana: "あおい", r: "aoi", zh: "藍色的", ex: "青い（あおい） そらと うみ。", exZh: "藍色的天空與大海。" },
  { id: "a14", cat: "adj", stage: 1, jp: "白い", kana: "しろい", r: "shiroi", zh: "白色的", ex: "白い（しろい） くもが うかぶ。", exZh: "白色的雲朵飄浮著。" },
  { id: "a15", cat: "adj", stage: 2, jp: "遠い", kana: "とおい", r: "tooi", zh: "遙遠的", ex: "遠い（とおい） ばしょまで。", exZh: "直到遙遠的地方。" },
  { id: "a16", cat: "adj", stage: 2, jp: "近い", kana: "ちかい", r: "chikai", zh: "接近的", ex: "ゆめに 近い（ちかい） ばしょ。", exZh: "靠近夢想的地方。" },

  // ⏰ 時間與連接詞 (14)
  { id: "t01", cat: "time", stage: 1, jp: "今", kana: "いま", r: "ima", zh: "現在／此刻", ex: "今（いま）、うたいだそう！", exZh: "現在，開始歌唱吧！" },
  { id: "t02", cat: "time", stage: 1, jp: "今日", kana: "きょう", r: "kyou", zh: "今天", ex: "今日（きょう）も がんばろう！", exZh: "今天也要加油！" },
  { id: "t03", cat: "time", stage: 1, jp: "明日", kana: "あした", r: "ashita", zh: "明天（歌詞有時也唸 あす）", ex: "明日（あした）は きっと はれる。", exZh: "明天一定會放晴。" },
  { id: "t04", cat: "time", stage: 2, jp: "昨日", kana: "きのう", r: "kinou", zh: "昨天", ex: "昨日（きのう）より つよく なる。", exZh: "變得比昨天更堅強。" },
  { id: "t05", cat: "time", stage: 1, jp: "毎日", kana: "まいにち", r: "mainichi", zh: "每天", ex: "毎日（まいにち） 15ふん べんきょう！", exZh: "每天學習 15 分鐘！" },
  { id: "t06", cat: "time", stage: 2, jp: "いつも", kana: "いつも", r: "itsumo", zh: "總是／一直", ex: "いつも きみを おうえん してるよ。", exZh: "一直都在為你加油喔。" },
  { id: "t07", cat: "time", stage: 2, jp: "いつか", kana: "いつか", r: "itsuka", zh: "總有一天", ex: "いつか みくの うたが ぜんぶ わかる！", exZh: "總有一天會聽懂初音所有的歌！" },
  { id: "t08", cat: "time", stage: 2, jp: "もう一度", kana: "もういちど", r: "mou ichido", zh: "再一次", ex: "もう一度（もういちど） きかせて！", exZh: "再讓我聽一次！" },
  { id: "t09", cat: "time", stage: 2, jp: "だから", kana: "だから", r: "dakara", zh: "所以", ex: "だから、まえを むいて すすもう。", exZh: "所以，向前看繼續前進吧。" },
  { id: "t10", cat: "time", stage: 2, jp: "でも", kana: "でも", r: "demo", zh: "但是／可是", ex: "むずかしい。でも、あきらめない！", exZh: "雖然很難，可是我不會放棄！" },
  { id: "t11", cat: "time", stage: 2, jp: "もし", kana: "もし", r: "moshi", zh: "如果", ex: "もし つばさが あったら。", exZh: "如果擁有翅膀的話。" },
  { id: "t12", cat: "time", stage: 2, jp: "全部", kana: "ぜんぶ", r: "zenbu", zh: "全部", ex: "ぜんぶ たからもの だよ。", exZh: "全部都是寶物喔。" },
  { id: "t13", cat: "time", stage: 2, jp: "一人", kana: "ひとり", r: "hitori", zh: "一個人", ex: "もう 一人（ひとり）じゃ ないよ。", exZh: "你已經不是一個人了喔。" },
  { id: "t14", cat: "time", stage: 1, jp: "一緒に", kana: "いっしょに", r: "issho ni", zh: "一起", ex: "一緒に（いっしょに） せかいを うたおう！", exZh: "一起向世界歌唱吧！" }
];

// =========================================================================
// 互動文法樂高關卡（4 單元 × 4～5 題 = 18 題，涵蓋 Year 1 → Year 3 歌詞核心文法）
// =========================================================================
export const GRAMMAR_UNITS = [
  {
    id: "u1",
    stage: "Year 1｜N5 基礎",
    title: "Unit 1｜歌詞 6 大靈魂助詞（の / は / が / を / に / で）",
    intro: "日文句子就像樂高，靠「助詞」把單字黏在一起！學會這 6 個小字，你就能瞬間看懂一半的副歌結構。",
    cheatsheet: [
      { chip: "の (no)", desc: "「的」：君の声＝你的聲音、未来の星＝未來的星星" },
      { chip: "は (wa)", desc: "標記「主角/話題」：僕は歌う＝我呢，要唱歌" },
      { chip: "が (ga)", desc: "強調「主語/喜歡對象」：歌が好き＝喜歡歌、声が届く＝聲音傳達到了" },
      { chip: "を (o)", desc: "動作的「對象」：歌を歌う＝唱歌、夢を描く＝描繪夢想" },
      { chip: "に (ni)", desc: "方向／對象「給誰／往哪」：君に届ける＝傳達給你、星に願う＝向星星許願" },
      { chip: "で (de)", desc: "動作發生的「地點／工具」：ステージで歌う＝在舞台上唱歌" }
    ],
    quizzes: [
      {
        prompt: "填入正確助詞，表達「你的聲音」：",
        before: "君（きみ）",
        after: " 声（こえ）",
        fullJp: "君の声",
        fullZh: "你的聲音",
        options: ["の", "を", "で", "に"],
        answer: "の",
        explain: "「A の B」就是中文的「A 的 B」！君（你）＋ の（的）＋ 声（聲音）。"
      },
      {
        prompt: "填入正確助詞，表達「唱一首歌」：",
        before: "うた",
        after: " うたう",
        fullJp: "うたをうたう",
        fullZh: "唱歌",
        options: ["を", "の", "で", "は"],
        answer: "を",
        explain: "「を (o)」用來接在動作的對象後面：歌（うた）＋ を ＋ 唱（うたう）。"
      },
      {
        prompt: "填入正確助詞，表達「向星星許願」：",
        before: "ほし",
        after: " ねがう",
        fullJp: "ほしにねがう",
        fullZh: "向星星許願",
        options: ["に", "を", "の", "は"],
        answer: "に",
        explain: "「に (ni)」表示目標對象或方向：對著星星（ほしに）許願（ねがう）！"
      },
      {
        prompt: "填入正確助詞，表達「在舞台上唱歌」：",
        before: "ステージ",
        after: " うたう",
        fullJp: "ステージでうたう",
        fullZh: "在舞台上唱歌",
        options: ["で", "を", "の", "が"],
        answer: "で",
        explain: "動作發生的地點（在哪裡唱歌、跳舞、玩遊戲）一律用「で (de)」！"
      },
      {
        prompt: "填入正確助詞，表達「我最喜歡初音的歌」：",
        before: "ミクの うた",
        after: " だいすき！",
        fullJp: "ミクのうたがだいすき！",
        fullZh: "最喜歡初音的歌！",
        options: ["が", "を", "で", "に"],
        answer: "が",
        explain: "遇到「好き／大好き（喜歡）」時，喜歡的對象前面要接「が (ga)」喔！"
      }
    ]
  },
  {
    id: "u2",
    stage: "Year 1｜N5 進階",
    title: "Unit 2｜初音最常唱的 4 種動詞變身（〜たい / 〜ない / 〜て / 〜よう）",
    intro: "記住這 4 個動詞尾巴，你就能聽懂歌手是在說「好想做…」、「不要…」、「請做…」還是「一起做吧」！",
    cheatsheet: [
      { chip: "〜たい (tai)", desc: "「好想…」：歌いたい＝好想唱、会いたい＝好想見你" },
      { chip: "〜ない (nai)", desc: "「不…」：忘れない＝不會忘記、負けない＝不會認輸" },
      { chip: "〜て (te)", desc: "「請…／…吧」：聴いて＝聽我說、届けて＝傳達出去吧" },
      { chip: "〜よう / 〜おう", desc: "「一起…吧！」：歌おう＝一起唱吧、行こう＝出發吧" }
    ],
    quizzes: [
      {
        prompt: "「会う（見面）」想表達「好想見你」，動詞尾巴應該變成？",
        before: "きみに ",
        after: "！",
        fullJp: "きみにあいたい！",
        fullZh: "好想見你！",
        options: ["あいたい", "あわない", "あって", "あおう"],
        answer: "あいたい",
        explain: "尾巴是「〜たい」代表「好想做某件事」：会いたい（あいたい）＝好想見面！"
      },
      {
        prompt: "「忘れる（忘記）」想表達「絕不會忘記今天」，要選哪一個？",
        before: "きょうを ",
        after: "よ。",
        fullJp: "きょうをわすれないよ。",
        fullZh: "不會忘記今天喔。",
        options: ["わすれない", "わすれたい", "わすれて", "わすれよう"],
        answer: "わすれない",
        explain: "尾巴是「〜ない」表示否定「不…」：忘れない（わすれない）＝不會忘記！"
      },
      {
        prompt: "想溫柔地對聽眾說「請聽我的歌吧！」，「聴く」要變成？",
        before: "わたしの うたを ",
        after: "！",
        fullJp: "わたしのうたをきいて！",
        fullZh: "請聽我的歌吧！",
        options: ["きいて", "きかない", "ききたい", "きく"],
        answer: "きいて",
        explain: "動詞「て形」在歌詞裡最常用來做溫柔的請求或呼喚：聴いて（きいて）＝請聽吧！"
      },
      {
        prompt: "想邀大家「一起走向未來吧！」，「行く（去）」應該變成？",
        before: "いっしょに みらいへ ",
        after: "！",
        fullJp: "いっしょにみらいへいこう！",
        fullZh: "一起走向未來吧！",
        options: ["いこう", "いかない", "いきたい", "いって"],
        answer: "いこう",
        explain: "「〜おう／〜よう」是意志形「一起…吧！」：行こう（いこう）＝走吧、出發吧！"
      }
    ]
  },
  {
    id: "u3",
    stage: "Year 2｜N4 歌詞密碼",
    title: "Unit 3｜教科書少教、但初音歌爆多的口語縮寫！",
    intro: "為什麼背完 N5 還是聽不懂歌？因為歌手唱歌為了合節拍，常把「い」省掉或把字縮短！學會這 4 招馬上聽懂 70%！",
    cheatsheet: [
      { chip: "〜てる ＝ 〜ている", desc: "「正在…／一直…」：待ってる＝正在等、笑ってる＝正笑著" },
      { chip: "〜ちゃう ＝ 〜てしまう", desc: "「不小心…／徹底…」：泣いちゃう＝忍不住哭了、忘れちゃう＝忘光光" },
      { chip: "〜なきゃ ＝ 〜なければ", desc: "「必須／非得…」：行かなきゃ＝必須得走了" },
      { chip: "〜じゃん / 〜よね", desc: "「不是嗎！／對吧」：いいじゃん＝很好嘛！、そうだよね＝沒錯吧" }
    ],
    quizzes: [
      {
        prompt: "歌詞唱到「ずっと 待ってる（まってる）よ」，這裡的「〜てる」其實是哪個文法的縮寫？",
        before: "ずっと まっ",
        after: " よ（一直等著你喔）",
        fullJp: "ずっとまってるよ",
        fullZh: "一直等著你喔",
        options: ["てる（ている）", "たい", "ちゃう", "なきゃ"],
        answer: "てる（ている）",
        explain: "唱歌時把「待っている」中間的「い」省掉變成「待ってる」，意思是「正一直在等著」！超常見！"
      },
      {
        prompt: "歌詞唱「うれしくて 泣いちゃう（ないちゃう）」，表示「開心到忍不住哭出來」，這是哪個縮寫？",
        before: "うれしくて ない",
        after: "！",
        fullJp: "うれしくてないちゃう！",
        fullZh: "開心到忍不住哭出來！",
        options: ["ちゃう（てしまう）", "てる（ている）", "なきゃ", "よう"],
        answer: "ちゃう（てしまう）",
        explain: "「〜てしまう」口語縮成「〜ちゃう」，在歌詞裡常用來表達「忍不住…／不小心就…了」的情感！"
      },
      {
        prompt: "歌詞唱「もう 行かなきゃ（いかなきゃ）」，代表「已經必須要走了」，是用哪個尾巴？",
        before: "もう いか",
        after: "！",
        fullJp: "もういかなきゃ！",
        fullZh: "已經必須要出發了！",
        options: ["なきゃ", "てる", "ちゃう", "たい"],
        answer: "なきゃ",
        explain: "「〜なければいけない（必須…）」太長了，歌裡幾乎都縮成短短的「〜なきゃ」！"
      },
      {
        prompt: "初音四大副詞考驗！哪一個副詞代表「一直（持續不變）」？",
        before: "",
        after: " いっしょに いようね。",
        fullJp: "ずっといっしょにいようね。",
        fullZh: "要一直在一起喔。",
        options: ["ずっと", "きっと", "そっと", "もっと"],
        answer: "ずっと",
        explain: "必背四大副詞：ずっと＝一直、きっと＝一定、そっと＝輕輕地、もっと＝更加！"
      }
    ]
  },
  {
    id: "u4",
    stage: "Year 3｜N3 進階副歌",
    title: "Unit 4｜聽懂感動副歌的進階句型（ように / たら / のに / られる）",
    intro: "Year 3 的秘密武器！掌握祈願、假設與轉折句型，整首 Vocaloid 歌曲的情感起伏都能聽得一清二楚！",
    cheatsheet: [
      { chip: "〜ように", desc: "「祈願能…／為了能…」：届くように＝願能傳達到" },
      { chip: "〜たら", desc: "「如果…的話」：目を閉じたら＝如果閉上眼睛" },
      { chip: "〜のに", desc: "「明明…卻…」：好きなのに＝明明這麼喜歡卻…" },
      { chip: "〜できる / 〜られる", desc: "「能夠做到…」：飛べる＝能夠飛翔、歌える＝能夠歌唱" }
    ],
    quizzes: [
      {
        prompt: "副歌結尾常唱「這個聲音，願能傳達給你」，要接哪個句型？",
        before: "この こえが とどく ",
        after: "。",
        fullJp: "このこえがとどくように。",
        fullZh: "願這份歌聲能夠傳達到。",
        options: ["ように", "のに", "たら", "から"],
        answer: "ように",
        explain: "動詞原形＋「ように」常放句尾代表「祈禱／希望能夠…」，是初音抒情歌最催淚的句型！"
      },
      {
        prompt: "「如果明天放晴的話，一起去見面吧！」，「如果…」要用？",
        before: "あした はれ",
        after: "、あいに いこう！",
        fullJp: "あしたはれたら、あいにいこう！",
        fullZh: "如果明天放晴的話，去見面吧！",
        options: ["たら", "のに", "ように", "けど"],
        answer: "たら",
        explain: "「〜たら」就是最萬用的「如果…的話」：晴れたら＝如果放晴的話！"
      },
      {
        prompt: "「明明就在這麼近的地方，卻說不出口」，「明明…卻…」要用？",
        before: "こんなに ちかい ",
        after: "、いえないよ。",
        fullJp: "こんなにちかいのに、いえないよ。",
        fullZh: "明明這麼近，卻說不出口。",
        options: ["のに", "から", "ように", "まで"],
        answer: "のに",
        explain: "「のに」帶有滿滿的遺憾或反差感：「明明〇〇，卻××」，在戀愛／熱血歌詞裡超常用！"
      },
      {
        prompt: "「我們一定能夠飛向天空！」中，「飛ぶ（飛）」變成「能夠飛」是？",
        before: "ぼくらは きっと そらを ",
        after: "！",
        fullJp: "ぼくらはきっとそらをとべる！",
        fullZh: "我們一定能夠飛翔於天空！",
        options: ["とべる", "とばない", "とんで", "とぼう"],
        answer: "とべる",
        explain: "「飛ぶ (tobu)」把 u 段改成 e 段＋る → 「飛べる (toberu)」，意思是「能夠飛」！同理：歌う → 歌える（能唱）！"
      }
    ]
  }
];

// =========================================================================
// 🎤 原創分級「初音風格」互動歌詞拆解練習曲（逐詞點擊發音＋三階段盲聽）
// =========================================================================
export const PRACTICE_SONGS = [
  {
    id: "song1",
    level: "Lv.1｜第 1 年超友善・全平假名慢速",
    title: "星（ほし）の メロディ（星星的旋律）",
    bpmHint: "慢板療癒電音風・適合剛學完 50 音與基礎助詞",
    lines: [
      {
        jp: "あおい そら に ひかる ほし",
        zh: "在藍色天空中閃耀的星星",
        tokens: [
          { jp: "あおい", kana: "あおい", r: "aoi", zh: "藍色的", role: "形容詞" },
          { jp: "そら", kana: "そら", r: "sora", zh: "天空", role: "名詞" },
          { jp: "に", kana: "に", r: "ni", zh: "在（存在地點）", role: "助詞" },
          { jp: "ひかる", kana: "ひかる", r: "hikaru", zh: "閃耀著", role: "動詞" },
          { jp: "ほし", kana: "ほし", r: "hoshi", zh: "星星", role: "名詞" }
        ]
      },
      {
        jp: "きみ の こえ が きこえる よ",
        zh: "聽得見你的聲音喔",
        tokens: [
          { jp: "きみ", kana: "きみ", r: "kimi", zh: "你", role: "代名詞" },
          { jp: "の", kana: "の", r: "no", zh: "的", role: "助詞" },
          { jp: "こえ", kana: "こえ", r: "koe", zh: "聲音", role: "名詞" },
          { jp: "が", kana: "が", r: "ga", zh: "（標記主語）", role: "助詞" },
          { jp: "きこえる", kana: "きこえる", r: "kikoeru", zh: "聽得見", role: "動詞" },
          { jp: "よ", kana: "よ", r: "yo", zh: "喔（語氣）", role: "語尾" }
        ]
      },
      {
        jp: "いっしょ に うた を うたおう",
        zh: "一起來唱歌吧",
        tokens: [
          { jp: "いっしょに", kana: "いっしょに", r: "issho ni", zh: "一起", role: "副詞" },
          { jp: "うた", kana: "うた", r: "uta", zh: "歌", role: "名詞" },
          { jp: "を", kana: "を", r: "o", zh: "（動作對象）", role: "助詞" },
          { jp: "うたおう", kana: "うたおう", r: "utaou", zh: "一起唱吧！", role: "動詞意志形" }
        ]
      },
      {
        jp: "みらい の せかい へ とどけ",
        zh: "傳達到未來的世界吧",
        tokens: [
          { jp: "みらい", kana: "みらい", r: "mirai", zh: "未來", role: "名詞" },
          { jp: "の", kana: "の", r: "no", zh: "的", role: "助詞" },
          { jp: "せかい", kana: "せかい", r: "sekai", zh: "世界", role: "名詞" },
          { jp: "へ", kana: "へ", r: "e", zh: "朝向／往", role: "助詞" },
          { jp: "とどけ", kana: "とどけ", r: "todoke", zh: "傳達到吧！", role: "命令祈願" }
        ]
      }
    ]
  },
  {
    id: "song2",
    level: "Lv.2｜第 1～2 年・輕快電子流行副歌",
    title: "桜（さくら）色（いろ）の ステージ（櫻花色的舞台）",
    bpmHint: "節奏遊戲感輕快副歌・含片假名、四大副詞與「たい/ない」",
    lines: [
      {
        jp: "桜 の 風 が ほら 吹いてる",
        zh: "看呀，櫻花的風正吹拂著",
        tokens: [
          { jp: "桜", kana: "さくら", r: "sakura", zh: "櫻花", role: "名詞" },
          { jp: "の", kana: "の", r: "no", zh: "的", role: "助詞" },
          { jp: "風", kana: "かぜ", r: "kaze", zh: "風", role: "名詞" },
          { jp: "が", kana: "が", r: "ga", zh: "（主語）", role: "助詞" },
          { jp: "ほら", kana: "ほら", r: "hora", zh: "看呀！", role: "感嘆詞" },
          { jp: "吹いてる", kana: "ふいてる", r: "fuiteru", zh: "正在吹（吹いている縮寫）", role: "口語進行" }
        ]
      },
      {
        jp: "もっと 君 の 笑顔 が 見たい",
        zh: "好想再多看看你的笑容",
        tokens: [
          { jp: "もっと", kana: "もっと", r: "motto", zh: "更加／再多一點", role: "四大副詞" },
          { jp: "君", kana: "きみ", r: "kimi", zh: "你", role: "代名詞" },
          { jp: "の", kana: "の", r: "no", zh: "的", role: "助詞" },
          { jp: "笑顔", kana: "えがお", r: "egao", zh: "笑容", role: "名詞" },
          { jp: "が", kana: "が", r: "ga", zh: "（想看的對象）", role: "助詞" },
          { jp: "見たい", kana: "みたい", r: "mitai", zh: "好想看", role: "動詞たい形" }
        ]
      },
      {
        jp: "涙 は そっと 雲 に 隠して",
        zh: "把眼淚輕輕地藏進雲朵裡",
        tokens: [
          { jp: "涙", kana: "なみだ", r: "namida", zh: "眼淚", role: "名詞" },
          { jp: "は", kana: "は", r: "wa", zh: "（話題）", role: "助詞" },
          { jp: "そっと", kana: "そっと", r: "sotto", zh: "輕輕地", role: "四大副詞" },
          { jp: "雲", kana: "くも", r: "kumo", zh: "雲朵", role: "名詞" },
          { jp: "に", kana: "に", r: "ni", zh: "在…裡面", role: "助詞" },
          { jp: "隠して", kana: "かくして", r: "kakushite", zh: "藏起來", role: "動詞て形" }
        ]
      },
      {
        jp: "きらめく ステージ で ずっと 忘れない",
        zh: "在閃耀的舞台上永遠不會忘記",
        tokens: [
          { jp: "きらめく", kana: "きらめく", r: "kirameku", zh: "閃閃發光的", role: "動詞修飾" },
          { jp: "ステージ", kana: "すてーじ", r: "suteeji", zh: "舞台", role: "片假名" },
          { jp: "で", kana: "で", r: "de", zh: "在（地點）", role: "助詞" },
          { jp: "ずっと", kana: "ずっと", r: "zutto", zh: "一直／永遠", role: "四大副詞" },
          { jp: "忘れない", kana: "わすれない", r: "wasurenai", zh: "不會忘記", role: "動詞ない形" }
        ]
      }
    ]
  },
  {
    id: "song3",
    level: "Lv.3｜第 2～3 年・疾走感 Vocaloid 副歌挑戰",
    title: "光（ひかり）の シグナル（光芒的訊號）",
    bpmHint: "N4～N3 真實歌曲句型・含「たら／ように／できる／ちゃう」",
    lines: [
      {
        jp: "もし 一人 で 迷った なら",
        zh: "如果一個人迷路了的話",
        tokens: [
          { jp: "もし", kana: "もし", r: "moshi", zh: "如果", role: "副詞" },
          { jp: "一人", kana: "ひとり", r: "hitori", zh: "一個人", role: "名詞" },
          { jp: "で", kana: "で", r: "de", zh: "獨自（狀態）", role: "助詞" },
          { jp: "迷った", kana: "まよった", r: "mayotta", zh: "迷惘／迷路了", role: "過去形" },
          { jp: "なら", kana: "なら", r: "nara", zh: "的話", role: "條件" }
        ]
      },
      {
        jp: "この メロディ を 思い出して",
        zh: "請想起這段旋律吧",
        tokens: [
          { jp: "この", kana: "この", r: "kono", zh: "這段", role: "指示詞" },
          { jp: "メロディ", kana: "めろでぃ", r: "merodi", zh: "旋律", role: "片假名" },
          { jp: "を", kana: "を", r: "o", zh: "把…", role: "助詞" },
          { jp: "思い出して", kana: "おもいだして", r: "omoidashite", zh: "想起來吧", role: "動詞て形" }
        ]
      },
      {
        jp: "きっと 遠く まで 飛べる から",
        zh: "因為一定能飛到遙遠的地方",
        tokens: [
          { jp: "きっと", kana: "きっと", r: "kitto", zh: "一定", role: "四大副詞" },
          { jp: "遠く", kana: "とおく", r: "tooku", zh: "遠方", role: "名詞/副詞" },
          { jp: "まで", kana: "まで", r: "made", zh: "直到…", role: "助詞" },
          { jp: "飛べる", kana: "とべる", r: "toberu", zh: "能夠飛翔", role: "可能形" },
          { jp: "から", kana: "から", r: "kara", zh: "因為…", role: "原因" }
        ]
      },
      {
        jp: "僕ら の 夢 が 届く ように",
        zh: "願我們的夢想都能傳達到",
        tokens: [
          { jp: "僕ら", kana: "ぼくら", r: "bokura", zh: "我們", role: "代名詞" },
          { jp: "の", kana: "の", r: "no", zh: "的", role: "助詞" },
          { jp: "夢", kana: "ゆめ", r: "yume", zh: "夢想", role: "名詞" },
          { jp: "が", kana: "が", r: "ga", zh: "（主語）", role: "助詞" },
          { jp: "届く", kana: "とどく", r: "todoku", zh: "傳達到", role: "動詞" },
          { jp: "ように", kana: "ように", r: "you ni", zh: "祈願能夠…", role: "祈願句型" }
        ]
      }
    ]
  }
];

// =========================================================================
// 💿 初音經典名曲「曲名＋必聽關鍵字」解碼卡（純教學單字整理）
// =========================================================================
export const CLASSIC_SONG_DECODERS = [
  {
    titleJp: "千本桜",
    kana: "せんぼんざくら",
    zh: "千本櫻（黑兔P）",
    difficulty: "★★☆☆☆ 入門必認識",
    keywords: [
      { jp: "桜（さくら）", zh: "櫻花" },
      { jp: "夜（よる）", zh: "夜晚" },
      { jp: "声（こえ）", zh: "聲音" },
      { jp: "届く（とどく）", zh: "傳達到" }
    ],
    tip: "副歌節奏超快！先練熟「さくら（櫻花）」「よる（夜）」「こえ（聲音）」，聽的時候就能立刻抓到關鍵字！"
  },
  {
    titleJp: "ワールドイズマイン",
    kana: "わーるど いず まいん",
    zh: "World is Mine（世界第一公主殿下）",
    difficulty: "★☆☆☆☆ 片假名超好懂",
    keywords: [
      { jp: "世界（せかい）", zh: "世界" },
      { jp: "お姫様（おひめさま）", zh: "公主殿下" },
      { jp: "一番（いちばん）", zh: "第一名" },
      { jp: "気づく（きづく）", zh: "注意到" }
    ],
    tip: "開頭第一句「世界で一番おひめさま」就是「世界上第一名的公主殿下」！學完 N5 助詞 で 跟 の 立刻聽懂！"
  },
  {
    titleJp: "メルト",
    kana: "めると",
    zh: "Melt（融化 / ryo）",
    difficulty: "★★☆☆☆ 日常對話超多",
    keywords: [
      { jp: "朝（あさ）", zh: "早晨" },
      { jp: "天気予報（てんきよほう）", zh: "天氣預報" },
      { jp: "好き（すき）", zh: "喜歡" },
      { jp: "お願い（おねがい）", zh: "拜託了" }
    ],
    tip: "這首歌像女生寫日記一樣，超多實用的生活單字（早晨、雨傘、天氣預報），非常適合第 1 年當聽力教材！"
  },
  {
    titleJp: "Tell Your World",
    kana: "てる ゆあ わーるど",
    zh: "告訴你的世界（kz / livetune）",
    difficulty: "★★☆☆☆ 勵志神曲",
    keywords: [
      { jp: "カタチ", zh: "形狀（片假名強調）" },
      { jp: "言葉（ことば）", zh: "話語" },
      { jp: "繋ぐ（つなぐ）", zh: "連結起來" },
      { jp: "響く（ひびく）", zh: "迴響" }
    ],
    tip: "初音代表作！曲風明亮清晰、咬字清楚，很適合第 2 年拿來做「0.85x 慢速跟讀練習」！"
  },
  {
    titleJp: "地球最後の告白を",
    kana: "ちきゅう さいご の こくはく を",
    zh: "地球最後的告白（kemu）",
    difficulty: "★★★☆☆ Year 2～3 挑戰",
    keywords: [
      { jp: "地球（ちきゅう）", zh: "地球" },
      { jp: "最後（さいご）", zh: "最後" },
      { jp: "夕暮れ（ゆうぐれ）", zh: "黃昏" },
      { jp: "ずっと", zh: "一直" }
    ],
    tip: "標題最後留著一個助詞「を」，是日文歌詞最愛的「省略結尾留白感（想像後面接著『傳達給你』）」！"
  },
  {
    titleJp: "ヴァンパイア",
    kana: "ゔぁんぱいあ",
    zh: "吸血鬼 (Vampire / DECO*27)",
    difficulty: "★★☆☆☆ 節奏遊戲超夯",
    keywords: [
      { jp: "いいの？", zh: "可以嗎？" },
      { jp: "吸っちゃって", zh: "吸下去（〜ちゃう口語！）" },
      { jp: "大好き（だいすき）", zh: "最喜歡" },
      { jp: "もっと", zh: "再多一點" }
    ],
    tip: "世界計畫超熱門曲！裡面充滿「〜ちゃう（口語縮寫）」與「もっと（更多）」，學完 Unit 3 立刻聽懂副歌！"
  }
];

export const ACHIEVEMENTS = [
  { id: "first_kana", icon: "🎵", title: "初音第一聲", desc: "點聽或練習第 1 個 50 音", check: (s) => Object.keys(s.kanaMastered).length >= 1 },
  { id: "row_a", icon: "🌸", title: "母音小精靈", desc: "解鎖あ行 5 個平假名", check: (s) => ["あ","い","う","え","お"].every((k) => s.kanaMastered[k]) },
  { id: "kana_20", icon: "✨", title: "假名收集家", desc: "掌握 20 個 50 音", check: (s) => Object.keys(s.kanaMastered).length >= 20 },
  { id: "kana_all", icon: "👑", title: "50 音完全制霸", desc: "掌握全部 46 個基本 50 音", check: (s) => Object.keys(s.kanaMastered).length >= 46 },
  { id: "first_write", icon: "🖼️", title: "日常圖卡記憶王", desc: "完成 3 題看圖認假名挑戰", check: (s) => ((s.pictureCount || 0) + (s.writeCount || 0)) >= 3 },
  { id: "vocab_10", icon: "📚", title: "歌詞詞彙庫", desc: "標記「秒懂」10 個單字", check: (s) => Object.keys(s.vocabMastered).length >= 10 },
  { id: "vocab_40", icon: "💎", title: "初音單字達人", desc: "標記「秒懂」40 個單字", check: (s) => Object.keys(s.vocabMastered).length >= 40 },
  { id: "combo_10", icon: "🎹", title: "10 COMBO!", desc: "在節奏聽音挑戰達成 10 連擊", check: (s) => (s.bestCombo || 0) >= 10 },
  { id: "full_combo", icon: "🏆", title: "FULL COMBO!", desc: "節奏聽音挑戰單局 10 題全對", check: (s) => (s.fullCombos || 0) >= 1 },
  { id: "grammar_5", icon: "🧱", title: "助詞建築師", desc: "答對 5 題文法樂高積木", check: (s) => Object.keys(s.grammarSolved).length >= 5 },
  { id: "lyric_1", icon: "🎤", title: "歌詞翻譯官", desc: "在歌詞拆解舞台聽完並點擊學習詞彙", check: (s) => (s.lyricClicks || 0) >= 5 },
  { id: "streak_3", icon: "🔥", title: "自律小天使", desc: "累積學習打卡達 3 天", check: (s) => (s.streak || 0) >= 3 }
];

export const TITLES_BY_LEVEL = [
  { minLv: 1, title: "🌱 音符見習生" },
  { minLv: 4, title: "🎀 50 音小精靈" },
  { minLv: 8, title: "🎹 節奏打擊新星" },
  { minLv: 13, title: "🌸 歌詞解碼少女" },
  { minLv: 20, title: "💎 世界計畫應援長" },
  { minLv: 30, title: "🎤 副歌聽譯高手" },
  { minLv: 45, title: "👑 初音同步大師" }
];
