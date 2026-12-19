/**
 * 喬喬的初音日文音樂學園 — 完整 50 音（平假名 / 片假名 / 濁音 / 半濁音 / 拗音）互動教材資料
 */

export const KANA_ROWS = [
  { id: "a", label: "あ行 (母音)", tip: "日文最重要的 5 個母音！所有音都從這 5 個出發。" },
  { id: "ka", label: "か行 (K)", tip: "k + 母音：輕輕發出「卡、Ki、Ku、Ke、Ko」。" },
  { id: "sa", label: "さ行 (S)", tip: "注意「し」唸 shi（西），不是 si 喔！" },
  { id: "ta", label: "た行 (T)", tip: "注意「ち」唸 chi（七）、「つ」唸 tsu（次）！" },
  { id: "na", label: "な行 (N)", tip: "溫柔的鼻音 n，歌詞裡常出現「なみだ（眼淚）」！" },
  { id: "ha", label: "は行 (H)", tip: "注意「ふ」唸 fu（輕吹氣），「は」當助詞時唸 wa！" },
  { id: "ma", label: "ま行 (M)", tip: "初音「みく (Miku)」的「み」就在這一行！" },
  { id: "ya", label: "や行 (Y)", tip: "只有 3 個字，很常縮寫成小字變成拗音（きゃ/しゅ/ちょ）！" },
  { id: "ra", label: "ら行 (R)", tip: "舌尖輕彈上顎，介於中文 L 與 R 之間。" },
  { id: "wa", label: "わ行 + ん", tip: "「を」當助詞唸 o，「ん」是超重要的撥音（鼻音 n）。" }
];

export const BASIC_KANA = [
  // あ行
  { h: "あ", k: "ア", r: "a", row: "a", mnemonic: "像張大嘴唱「阿～」；看日出迎向「あした（明天）」！", word: "あした", wordZh: "明天日出", icon: "🌅", kWord: "アイドル", kWordZh: "閃亮偶像", kIcon: "🌟" },
  { h: "い", k: "イ", r: "i", row: "a", mnemonic: "像兩根直立的音符柱子；片假名像中文「亻（人）」！", word: "いのち", wordZh: "嫩芽生命", icon: "🌱", kWord: "イベント", kWordZh: "嘉年華活動", kIcon: "🎪" },
  { h: "う", k: "ウ", r: "u", row: "a", mnemonic: "像彎彎耳朵在聽「うた（歌）」；片假名像屋頂「宀」！", word: "うた", wordZh: "一首歌", icon: "🎵", kWord: "ウィンク", kWordZh: "可愛眨眼", kIcon: "😉" },
  { h: "え", k: "エ", r: "e", row: "a", mnemonic: "像開心的舞者；片假名就是中文的「工」字！", word: "えがお", wordZh: "開心笑容", icon: "😊", kWord: "エネルギー", kWordZh: "滿滿能量", kIcon: "🔋" },
  { h: "お", k: "オ", r: "o", row: "a", mnemonic: "像高音譜號繞一圈加一點；片假名像中文的「才」！", word: "おと", wordZh: "清脆聲音", icon: "🔔", kWord: "オリジナル", kWordZh: "原創畫作", kIcon: "🎨" },
  // か行
  { h: "か", k: "カ", r: "ka", row: "ka", mnemonic: "平假名和片假名都像中文的「力」字，平假名多一撇羽毛！", word: "かぜ", wordZh: "涼爽微風", icon: "🍃", kWord: "カラー", kWordZh: "彩色蠟筆", kIcon: "🖍️" },
  { h: "き", k: "キ", r: "ki", row: "ka", mnemonic: "長得像一把鑰匙（Key）！初音歌裡最常唱「きみ（你）」！", word: "きみ", wordZh: "重要的你", icon: "👧", kWord: "キーボード", kWordZh: "電子琴鍵盤", kIcon: "🎹" },
  { h: "く", k: "ク", r: "ku", row: "ka", mnemonic: "平假名像小鳥張嘴「咕 (ku)」；初音「ミク (Miku)」的第二個字！", word: "くも", wordZh: "軟綿綿雲朵", icon: "☁️", kWord: "クリア", kWordZh: "通關獎盃", kIcon: "🏆" },
  { h: "け", k: "ケ", r: "ke", row: "ka", mnemonic: "平假名像「計」的草寫；片假名「ケ」是美味蛋糕第一個字！", word: "けしき", wordZh: "美麗風景", icon: "🏞️", kWord: "ケーキ", kWordZh: "草莓蛋糕", kIcon: "🍰" },
  { h: "こ", k: "コ", r: "ko", row: "ka", mnemonic: "平假名像兩條小魚上下游；片假名像方框少一邊！", word: "こえ", wordZh: "美妙歌聲", icon: "🎤", kWord: "コンボ", kWordZh: "火熱連擊", kIcon: "🔥" },
  // さ行
  { h: "さ", k: "サ", r: "sa", row: "sa", mnemonic: "平假名像微笑的臉（比 き 少一橫）；片假名像草字頭「艹」！", word: "さくら", wordZh: "粉紅櫻花", icon: "🌸", kWord: "サウンド", kWordZh: "立體音效", kIcon: "🔊" },
  { h: "し", k: "シ", r: "shi", row: "sa", mnemonic: "平假名像彎彎魚鉤或吸管；片假名像三點水微笑！", word: "しろ", wordZh: "純潔白色", icon: "🤍", kWord: "シリーズ", kWordZh: "全套書本", kIcon: "📚" },
  { h: "す", k: "ス", r: "su", row: "sa", mnemonic: "平假名打個圈圈超順手（すき＝喜歡）；片假名像跑步的人！", word: "すき", wordZh: "最喜歡你", icon: "💖", kWord: "スコア", kWordZh: "滿分成績", kIcon: "💯" },
  { h: "せ", k: "セ", r: "se", row: "sa", mnemonic: "來自中文「世」字！世界計畫的「セカイ (Sekai)」第一個字！", word: "せかい", wordZh: "繽紛世界", icon: "🌍", kWord: "セカイ", kWordZh: "數位世界", kIcon: "🌐" },
  { h: "そ", k: "ソ", r: "so", row: "sa", mnemonic: "平假名像閃電 Z 加彎鉤（そら＝天空）；片假名像兩滴雨！", word: "そら", wordZh: "晴朗天空", icon: "🌤️", kWord: "ソング", kWordZh: "流行歌曲", kIcon: "🎶" },
  // た行
  { h: "た", k: "タ", r: "ta", row: "ta", mnemonic: "平假名就像英文「t + a」合體；片假名像「夕」陽！", word: "たのしい", wordZh: "開心派對", icon: "🎉", kWord: "タイム", kWordZh: "計時碼錶", kIcon: "⏱️" },
  { h: "ち", k: "チ", r: "chi", row: "ta", mnemonic: "平假名像數字 5（啦啦隊 Cheer！）；片假名像中文「千」！", word: "ちいさい", wordZh: "小小雛鳥", icon: "🐣", kWord: "チャンス", kWordZh: "幸運四葉草", kIcon: "🍀" },
  { h: "つ", k: "ツ", r: "tsu", row: "ta", mnemonic: "平假名像海浪捲起來；片假名像三根睫毛睜大眼！", word: "つばさ", wordZh: "純白翅膀", icon: "🪽", kWord: "ツインテール", kWordZh: "可愛雙馬尾", kIcon: "🎀" },
  { h: "て", k: "テ", r: "te", row: "ta", mnemonic: "平假名像伸出來的手（て＝手）；片假名像大寫 T 加一橫！", word: "てがみ", wordZh: "一封信件", icon: "✉️", kWord: "テーマ", kWordZh: "舞台主題", kIcon: "🎭" },
  { h: "と", k: "ト", r: "to", row: "ta", mnemonic: "平假名像腳趾頭（Toe）；片假名像中文的「卜」！", word: "ともだち", wordZh: "好朋友", icon: "🤝", kWord: "トーク", kWordZh: "聊天對話", kIcon: "💬" },
  // な行
  { h: "な", k: "ナ", r: "na", row: "na", mnemonic: "平假名左邊「十」右邊打個結；片假名像簡化十！", word: "なみだ", wordZh: "晶瑩水滴", icon: "💧", kWord: "ナイト", kWordZh: "星空夜晚", kIcon: "🌌" },
  { h: "に", k: "ニ", r: "ni", row: "na", mnemonic: "片假名就是中文「二（ni）」！平假名左邊多一條直線！", word: "にじ", wordZh: "七色彩虹", icon: "🌈", kWord: "ニュース", kWordZh: "頭條新聞", kIcon: "📰" },
  { h: "ぬ", k: "ヌ", r: "nu", row: "na", mnemonic: "平假名像一碗捲捲拉麵（Noodle）還打了蝴蝶結！", word: "ぬくもり", wordZh: "溫暖圍巾", icon: "🧣", kWord: "ぬいぐるみ", kWordZh: "泰迪絨毛娃", kIcon: "🧸" },
  { h: "ね", k: "ネ", r: "ne", row: "na", mnemonic: "平假名像蜷縮的貓咪（ねこ＝貓）尾巴捲起來！", word: "ねがい", wordZh: "流星許願", icon: "🌠", kWord: "ネクスト", kWordZh: "下一首按鈕", kIcon: "⏭️" },
  { h: "の", k: "ノ", r: "no", row: "na", mnemonic: "平假名就像圓圓禁止標誌 (NO)！歌詞最常見「〇〇の（〇〇的）」！", word: "のぞみ", wordZh: "閃耀希望", icon: "✨", kWord: "ノート", kWordZh: "記事筆記本", kIcon: "📓" },
  // は行
  { h: "は", k: "ハ", r: "ha", row: "ha", mnemonic: "平假名像大笑「哈 (Ha)」打結；片假名是中文「八」！", word: "はな", wordZh: "鬱金香花朵", icon: "🌷", kWord: "ハート", kWordZh: "紅紅愛心", kIcon: "❤️" },
  { h: "ひ", k: "ヒ", r: "hi", row: "ha", mnemonic: "平假名像大笑的嘴巴「嘻嘻 (Hi)」；片假名像小匕首！", word: "ひかり", wordZh: "溫暖陽光", icon: "☀️", kWord: "ヒーロー", kWordZh: "超級英雄", kIcon: "🦸" },
  { h: "ふ", k: "フ", r: "fu", row: "ha", mnemonic: "平假名像富士山（Fuji）山頂加雲朵！片假名像滑梯！", word: "ふしぎ", wordZh: "神奇水晶球", icon: "🔮", kWord: "フルコンボ", kWordZh: "全連擊皇冠", kIcon: "👑" },
  { h: "へ", k: "ヘ", r: "he", row: "ha", mnemonic: "平假名跟片假名長得一模一樣！像一座小山坡！", word: "へや", wordZh: "溫馨房間", icon: "🛏️", kWord: "ヘッドホン", kWordZh: "音樂耳機", kIcon: "🎧" },
  { h: "ほ", k: "ホ", r: "ho", row: "ha", mnemonic: "平假名像 は 多戴了一頂帽子（ほし＝星星）；片假名像「木」！", word: "ほし", wordZh: "閃亮星星", icon: "⭐", kWord: "ホーム", kWordZh: "溫暖的家", kIcon: "🏠" },
  // ま行
  { h: "ま", k: "マ", r: "ma", row: "ma", mnemonic: "平假名像媽媽（Mama）的圍裙綁帶；片假名像小三角旗！", word: "まほう", wordZh: "神奇魔法棒", icon: "🪄", kWord: "マイク", kWordZh: "舞台麥克風", kIcon: "🎤" },
  { h: "み", k: "ミ", r: "mi", row: "ma", mnemonic: "初音未來（ミク）的「ミ」！平假名像數字 21，片假名是三條音軌！", word: "みらい", wordZh: "飛向未來", icon: "🚀", kWord: "ミク", kWordZh: "初音未來", kIcon: "🩵" },
  { h: "む", k: "ム", r: "mu", row: "ma", mnemonic: "平假名像乳牛「哞 (Mu)」的臉；片假名像三角飯糰！", word: "むね", wordZh: "撲通心跳", icon: "💓", kWord: "ムービー", kWordZh: "電影場記板", kIcon: "🎬" },
  { h: "め", k: "メ", r: "me", row: "ma", mnemonic: "平假名像眼睛（め＝眼睛），比 ぬ 少一個蝴蝶結；片假名像叉叉！", word: "めろでぃ", wordZh: "動聽旋律", icon: "🎼", kWord: "メロディ", kWordZh: "輕快旋律", kIcon: "🎵" },
  { h: "も", k: "モ", r: "mo", row: "ma", mnemonic: "來自中文「毛」字！歌詞常唱「もっと（更多 More）」！", word: "もっと", wordZh: "再多一點", icon: "➕", kWord: "モード", kWordZh: "遊戲模式", kIcon: "🎮" },
  // や行
  { h: "や", k: "ヤ", r: "ya", row: "ya", mnemonic: "平假名和片假名都像「也」的簡寫，像溫柔的小熊！", word: "やさしい", wordZh: "溫柔小熊", icon: "🧸", kWord: "ヤッホー", kWordZh: "山頂呀呼", kIcon: "🏔️" },
  { h: "ゆ", k: "ユ", r: "yu", row: "ya", mnemonic: "平假名像小魚吐泡泡（ゆめ＝夢想）；片假名像跳水台！", word: "ゆめ", wordZh: "美夢月亮", icon: "🌙", kWord: "ユニット", kWordZh: "偶像團體", kIcon: "👯" },
  { h: "よ", k: "ヨ", r: "yo", row: "ya", mnemonic: "平假名像溜溜球（Yo-yo）掛在手上；片假名像反過來的 E！", word: "よる", wordZh: "城市夜景", icon: "🌃", kWord: "ヨーロッパ", kWordZh: "歐洲地圖", kIcon: "🗺️" },
  // ら行
  { h: "ら", k: "ラ", r: "ra", row: "ra", mnemonic: "平假名像數字 5 戴小帽子（像兔子 Rabbit）；片假名像一橫加フ！", word: "らいぶ", wordZh: "搖滾演唱會", icon: "🎸", kWord: "ライブ", kWordZh: "Live 舞台", kIcon: "🏟️" },
  { h: "り", k: "リ", r: "ri", row: "ra", mnemonic: "平假名和片假名都像「利」的右邊兩條緞帶（Ribbon）！", word: "りずむ", wordZh: "節奏鼓點", icon: "🥁", kWord: "リズム", kWordZh: "明快節奏", kIcon: "🥁" },
  { h: "る", k: "ル", r: "ru", row: "ra", mnemonic: "平假名像數字 3 尾巴捲成紅寶石（Ruby）；片假名像「儿」！", word: "るーる", wordZh: "遊戲規則表", icon: "📋", kWord: "ルール", kWordZh: "小規則捲軸", kIcon: "📜" },
  { h: "れ", k: "レ", r: "re", row: "ra", mnemonic: "平假名像舞者踢腿（比 ね 少了小圈圈）；片假名像打勾勾！", word: "れべる", wordZh: "升級記號", icon: "🆙", kWord: "レベル", kWordZh: "等級提升", kIcon: "⬆️" },
  { h: "ろ", k: "ロ", r: "ro", row: "ra", mnemonic: "平假名像沒有圈圈的 3（彎彎道路 Road）；片假名就是口！", word: "ろっく", wordZh: "閃電搖滾", icon: "⚡", kWord: "ロック", kWordZh: "電吉他搖滾", kIcon: "🎸" },
  // わ行 + ん
  { h: "わ", k: "ワ", r: "wa", row: "wa", mnemonic: "平假名像天鵝展開翅膀（わたし＝我）；片假名像杯子！", word: "わたし", wordZh: "舉手的我", icon: "🙋", kWord: "ワールド", kWordZh: "地球世界", kIcon: "🌎" },
  { h: "を", k: "ヲ", r: "o", row: "wa", mnemonic: "超專用助詞！現在幾乎只唸 o，接在動作對象後面（うたをうたう＝唱歌）！", word: "うたを", wordZh: "戴耳機聽歌", icon: "🎧", kWord: "ヲタク", kWordZh: "電玩迷手把", kIcon: "🕹️" },
  { h: "ん", k: "ン", r: "n", row: "wa", mnemonic: "平假名長得就是英文小寫「n」！跟前面連著唸鼻音！", word: "みんな", wordZh: "大家在一起", icon: "👨‍👩‍👧‍👦", kWord: "アンコール", kWordZh: "鼓掌安可", kIcon: "👏" }
];

export const DAKUTEN_KANA = [
  { group: "が行 (G = か行加兩點 ゛)", items: [
    { h: "が", k: "ガ", r: "ga", word: "えがお", wordZh: "笑容" },
    { h: "ぎ", k: "ギ", r: "gi", word: "ギター", wordZh: "吉他" },
    { h: "ぐ", k: "グ", r: "gu", word: "グループ", wordZh: "團體" },
    { h: "げ", k: "ゲ", r: "ge", word: "ゲーム", wordZh: "遊戲" },
    { h: "ご", k: "ゴ", r: "go", word: "ごめんね", wordZh: "對不起" }
  ]},
  { group: "ざ行 (Z/J = さ行加兩點 ゛)", items: [
    { h: "ざ", k: "ザ", r: "za", word: "せいざ", wordZh: "星座" },
    { h: "じ", k: "ジ", r: "ji", word: "じかん", wordZh: "時間" },
    { h: "ず", k: "ズ", r: "zu", word: "ずっと", wordZh: "一直" },
    { h: "ぜ", k: "ゼ", r: "ze", word: "ぜんぶ", wordZh: "全部" },
    { h: "ぞ", k: "ゾ", r: "zo", word: "ぞう", wordZh: "大象／塑像" }
  ]},
  { group: "だ行 (D = た行加兩點 ゛)", items: [
    { h: "だ", k: "ダ", r: "da", word: "だいすき", wordZh: "最喜歡" },
    { h: "ぢ", k: "ヂ", r: "ji", word: "つづく", wordZh: "持續（少用）" },
    { h: "づ", k: "ヅ", r: "zu", word: "つづく", wordZh: "持續" },
    { h: "で", k: "デ", r: "de", word: "デジタル", wordZh: "數位" },
    { h: "ど", k: "ド", r: "do", word: "とどく", wordZh: "傳達到" }
  ]},
  { group: "ば行 (B = は行加兩點 ゛)", items: [
    { h: "ば", k: "バ", r: "ba", word: "つばさ", wordZh: "翅膀" },
    { h: "び", k: "ビ", r: "bi", word: "ひびく", wordZh: "迴響" },
    { h: "ぶ", k: "ブ", r: "bu", word: "ぶたい", wordZh: "舞台" },
    { h: "べ", k: "ベ", r: "be", word: "ベスト", wordZh: "最佳" },
    { h: "ぼ", k: "ボ", r: "bo", word: "ぼく", wordZh: "我（歌詞常用）" }
  ]},
  { group: "ぱ行 (P = は行加圓圈 ゜)", items: [
    { h: "ぱ", k: "パ", r: "pa", word: "パーティ", wordZh: "派對" },
    { h: "ぴ", k: "ピ", r: "pi", word: "ピアノ", wordZh: "鋼琴" },
    { h: "ぷ", k: "プ", r: "pu", word: "プレイ", wordZh: "遊玩" },
    { h: "ぺ", k: "ペ", r: "pe", word: "ペンライト", wordZh: "應援螢光棒" },
    { h: "ぽ", k: "ポ", r: "po", word: "ポップ", wordZh: "流行樂" }
  ]}
];

export const YOON_KANA = [
  { h: "きゃ", k: "キャ", r: "kya", word: "キャラクター", wordZh: "角色" },
  { h: "きゅ", k: "キュ", r: "kyu", word: "キュート", wordZh: "可愛" },
  { h: "きょ", k: "キョ", r: "kyo", word: "きょく（曲）", wordZh: "歌曲" },
  { h: "しゃ", k: "シャ", r: "sha", word: "しゃしん", wordZh: "照片" },
  { h: "しゅ", k: "シュ", r: "shu", word: "しゅんかん", wordZh: "瞬間" },
  { h: "しょ", k: "ショ", r: "sho", word: "いっしょに", wordZh: "一起" },
  { h: "ちゃ", k: "チャ", r: "cha", word: "チャレンジ", wordZh: "挑戰" },
  { h: "ちゅ", k: "チュ", r: "chu", word: "うちゅう", wordZh: "宇宙" },
  { h: "ちょ", k: "チョ", r: "cho", word: "ちょっと", wordZh: "一點點" },
  { h: "にゃ", k: "ニャ", r: "nya", word: "にゃんこ", wordZh: "喵咪" },
  { h: "みゃ", k: "ミャ", r: "mya", word: "みゃくどう", wordZh: "脈動" },
  { h: "りょ", k: "リョ", r: "ryo", word: "りょうて", wordZh: "雙手" },
  { h: "じゅ", k: "ジュ", r: "ju", word: "じゅもん", wordZh: "咒語" },
  { h: "びょ", k: "ビョ", r: "byo", word: "いちびょう", wordZh: "一秒" },
  { h: "ぴょ", k: "ピョ", r: "pyo", word: "ぴょんぴょん", wordZh: "蹦蹦跳跳" }
];
