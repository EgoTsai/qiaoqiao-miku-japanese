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
  { h: "あ", k: "ア", r: "a", row: "a", mnemonic: "平假名像女生張大嘴唱「阿～」；片假名像「阿」的左邊耳朵！", word: "あした", wordZh: "明天", kWord: "アイドル", kWordZh: "偶像 (Idol)" },
  { h: "い", k: "イ", r: "i", row: "a", mnemonic: "平假名像兩根直立的音符柱子；片假名像中文的「亻（人）」！", word: "いのち", wordZh: "生命", kWord: "イベント", kWordZh: "活動 (Event)" },
  { h: "う", k: "ウ", r: "u", row: "a", mnemonic: "平假名像耳朵彎彎聽「うた（歌）」；片假名像屋頂蓋「宀」！", word: "うた", wordZh: "歌", kWord: "ウィンク", kWordZh: "眨眼 (Wink)" },
  { h: "え", k: "エ", r: "e", row: "a", mnemonic: "平假名像舞者在伸展跳舞；片假名就是中文的「工」字！", word: "えがお", wordZh: "笑容", kWord: "エネルギー", kWordZh: "能量 (Energy)" },
  { h: "お", k: "オ", r: "o", row: "a", mnemonic: "平假名像高音譜號繞一圈加一點；片假名像中文的「才」！", word: "おと", wordZh: "聲音", kWord: "オリジナル", kWordZh: "原創 (Original)" },
  // か行
  { h: "か", k: "カ", r: "ka", row: "ka", mnemonic: "平假名和片假名都像中文的「力」字，平假名多一撇羽毛！", word: "かぜ", wordZh: "風", kWord: "カラー", kWordZh: "顏色 (Color)" },
  { h: "き", k: "キ", r: "ki", row: "ka", mnemonic: "長得像一把鑰匙（Key）！初音歌裡最常唱「きみ（你）」！", word: "きみ", wordZh: "你", kWord: "キーボード", kWordZh: "鍵盤 (Keyboard)" },
  { h: "く", k: "ク", r: "ku", row: "ka", mnemonic: "平假名像小鳥張嘴「咕 (ku)」；初音「ミク (Miku)」的第二個字！", word: "くも", wordZh: "雲", kWord: "クリア", kWordZh: "通關 (Clear)" },
  { h: "け", k: "ケ", r: "ke", row: "ka", mnemonic: "平假名像「計」的草寫；片假名像竹子的一半！", word: "けしき", wordZh: "景色", kWord: "ケーキ", kWordZh: "蛋糕 (Cake)" },
  { h: "こ", k: "コ", r: "ko", row: "ka", mnemonic: "平假名像兩隻小魚上下游；片假名像一個方框少一邊（Corner）！", word: "こえ", wordZh: "聲音／歌聲", kWord: "コンボ", kWordZh: "連擊 (Combo)" },
  // さ行
  { h: "さ", k: "サ", r: "sa", row: "sa", mnemonic: "平假名像微笑的臉（比 き 少一橫）；片假名像草字頭「艹」！", word: "さくら", wordZh: "櫻花", kWord: "サウンド", kWordZh: "音效 (Sound)" },
  { h: "し", k: "シ", r: "shi", row: "sa", mnemonic: "平假名像魚鉤釣魚（吸管彎彎）；片假名像三點水微笑！", word: "しろ", wordZh: "白色", kWord: "シリーズ", kWordZh: "系列 (Series)" },
  { h: "す", k: "ス", r: "su", row: "sa", mnemonic: "平假名打個圈圈超順手（すき＝喜歡）；片假名像跑步的人！", word: "すき", wordZh: "喜歡", kWord: "スコア", kWordZh: "分數 (Score)" },
  { h: "せ", k: "セ", r: "se", row: "sa", mnemonic: "來自中文「世」字！世界計畫的「セカイ (Sekai)」第一個字！", word: "せかい", wordZh: "世界", kWord: "セカイ", kWordZh: "世界 (Sekai)" },
  { h: "そ", k: "ソ", r: "so", row: "sa", mnemonic: "平假名像閃電 Z 加彎鉤（そら＝天空）；片假名像兩滴雨！", word: "そら", wordZh: "天空", kWord: "ソング", kWordZh: "歌曲 (Song)" },
  // た行
  { h: "た", k: "タ", r: "ta", row: "ta", mnemonic: "平假名看起來就像英文「t + a」合體；片假名像「夕」陽！", word: "たのしい", wordZh: "開心", kWord: "タイム", kWordZh: "時間 (Time)" },
  { h: "ち", k: "チ", r: "chi", row: "ta", mnemonic: "平假名像數字 5（想像啦啦隊 Cheer！）；片假名像中文「千」！", word: "ちいさい", wordZh: "小小的", kWord: "チャンス", kWordZh: "機會 (Chance)" },
  { h: "つ", k: "ツ", r: "tsu", row: "ta", mnemonic: "平假名像海浪捲起來（Tsunami）；片假名像三根睫毛睜大眼！", word: "つばさ", wordZh: "翅膀", kWord: "ツインテール", kWordZh: "雙馬尾" },
  { h: "て", k: "テ", r: "te", row: "ta", mnemonic: "平假名像伸出來的手（て＝手）；片假名像英文大寫 T 加一橫！", word: "てがみ", wordZh: "信", kWord: "テーマ", kWordZh: "主題 (Theme)" },
  { h: "と", k: "ト", r: "to", row: "ta", mnemonic: "平假名像腳趾頭（Toe）；片假名像中文的「卜」！", word: "ともだち", wordZh: "朋友", kWord: "トーク", kWordZh: "對話 (Talk)" },
  // な行
  { h: "な", k: "ナ", r: "na", row: "na", mnemonic: "平假名左邊「十」右邊打個結（なみだ＝眼淚）；片假名像簡化十！", word: "なみだ", wordZh: "眼淚", kWord: "ナイト", kWordZh: "夜晚 (Night)" },
  { h: "に", k: "ニ", r: "ni", row: "na", mnemonic: "片假名就是中文「二（ni）」！平假名左邊多一條直線！", word: "にじ", wordZh: "彩虹", kWord: "ニュース", kWordZh: "新聞 (News)" },
  { h: "ぬ", k: "ヌ", r: "nu", row: "na", mnemonic: "平假名像一碗捲捲拉麵（Noodle）還打了蝴蝶結！", word: "ぬくもり", wordZh: "溫暖", kWord: "ぬいぐるみ", kWordZh: "絨毛娃娃" },
  { h: "ね", k: "ネ", r: "ne", row: "na", mnemonic: "平假名像蜷縮的貓咪（ねこ＝貓）尾巴捲起來！", word: "ねがい", wordZh: "願望", kWord: "ネクスト", kWordZh: "下一個 (Next)" },
  { h: "の", k: "ノ", r: "no", row: "na", mnemonic: "平假名就是「禁止標誌 🚫 (NO)」！歌詞最常見「〇〇の（〇〇的）」！", word: "のぞみ", wordZh: "希望", kWord: "ノート", kWordZh: "音符／筆記" },
  // は行
  { h: "は", k: "ハ", r: "ha", row: "ha", mnemonic: "平假名像大笑「哈 (Ha)」打結；片假名是中文「八」！", word: "はな", wordZh: "花", kWord: "ハート", kWordZh: "愛心 (Heart)" },
  { h: "ひ", k: "ヒ", r: "hi", row: "ha", mnemonic: "平假名像大笑的嘴巴「嘻嘻 (Hi)」；片假名像小匕首！", word: "ひかり", wordZh: "光芒", kWord: "ヒーロー", kWordZh: "英雄 (Hero)" },
  { h: "ふ", k: "フ", r: "fu", row: "ha", mnemonic: "平假名像富士山（Fuji）山頂加雲朵！片假名像滑梯！", word: "ふしぎ", wordZh: "不可思議", kWord: "フルコンボ", kWordZh: "全連擊 (Full Combo)" },
  { h: "へ", k: "ヘ", r: "he", row: "ha", mnemonic: "平假名跟片假名長得一模一樣！像一座小山坡（Heaven）！", word: "へや", wordZh: "房間", kWord: "ヘッドホン", kWordZh: "耳機 (Headphone)" },
  { h: "ほ", k: "ホ", r: "ho", row: "ha", mnemonic: "平假名像 は 多戴了一頂帽子（ほし＝星星）；片假名像「木」！", word: "ほし", wordZh: "星星", kWord: "ホーム", kWordZh: "主頁 (Home)" },
  // ま行
  { h: "ま", k: "マ", r: "ma", row: "ma", mnemonic: "平假名像媽媽（Mama）的圍裙綁帶；片假名像小三角旗！", word: "まほう", wordZh: "魔法", kWord: "マイク", kWordZh: "麥克風 (Mic)" },
  { h: "み", k: "ミ", r: "mi", row: "ma", mnemonic: "初音未來（ミク）的「ミ」！平假名像數字 21，片假名是三條音軌！", word: "みらい", wordZh: "未來", kWord: "ミク", kWordZh: "初音未來 (Miku)" },
  { h: "む", k: "ム", r: "mu", row: "ma", mnemonic: "平假名像乳牛「哞 (Mu)」的臉加牛角；片假名像三角飯糰！", word: "むね", wordZh: "胸口／心裡", kWord: "ムービー", kWordZh: "影片 (Movie)" },
  { h: "め", k: "メ", r: "me", row: "ma", mnemonic: "平假名像眼睛（め＝眼睛），比 ぬ 少一個蝴蝶結；片假名像叉叉！", word: "めろでぃ", wordZh: "旋律", kWord: "メロディ", kWordZh: "旋律 (Melody)" },
  { h: "も", k: "モ", r: "mo", row: "ma", mnemonic: "來自中文「毛」字！歌詞常唱「もっと（更多 More）」！", word: "もっと", wordZh: "更加／更多", kWord: "モード", kWordZh: "模式 (Mode)" },
  // や行
  { h: "や", k: "ヤ", r: "ya", row: "ya", mnemonic: "平假名和片假名都像「也」的簡寫，像小犛牛（Yak）！", word: "やさしい", wordZh: "溫柔的", kWord: "ヤッホー", kWordZh: "呀呼！" },
  { h: "ゆ", k: "ユ", r: "yu", row: "ya", mnemonic: "平假名像小魚吐泡泡（ゆめ＝夢想）；片假名像跳水台！", word: "ゆめ", wordZh: "夢想", kWord: "ユニット", kWordZh: "團體 (Unit)" },
  { h: "よ", k: "ヨ", r: "yo", row: "ya", mnemonic: "平假名像溜溜球（Yo-yo）掛在手上；片假名像反過來的 E！", word: "よる", wordZh: "夜晚", kWord: "ヨーロッパ", kWordZh: "歐洲" },
  // ら行
  { h: "ら", k: "ラ", r: "ra", row: "ra", mnemonic: "平假名像數字 5 戴小帽子（像兔子 Rabbit）；片假名像一橫加フ！", word: "らいぶ", wordZh: "演唱會", kWord: "ライブ", kWordZh: "Live 演唱會" },
  { h: "り", k: "リ", r: "ri", row: "ra", mnemonic: "平假名和片假名都像「利」的右邊兩條緞帶（Ribbon）！", word: "りずむ", wordZh: "節奏", kWord: "リズム", kWordZh: "節奏 (Rhythm)" },
  { h: "る", k: "ル", r: "ru", row: "ra", mnemonic: "平假名像數字 3 尾巴捲成紅寶石（Ruby）；片假名像「儿」！", word: "るーる", wordZh: "規則", kWord: "ルール", kWordZh: "規則 (Rule)" },
  { h: "れ", k: "レ", r: "re", row: "ra", mnemonic: "平假名像舞者踢腿（比 ね 少了小圈圈）；片假名像打勾勾！", word: "れべる", wordZh: "等級", kWord: "レベル", kWordZh: "等級 (Level)" },
  { h: "ろ", k: "ロ", r: "ro", row: "ra", mnemonic: "平假名像沒有圈圈的 3（像彎彎道路 Road）；片假名是口！", word: "ろっく", wordZh: "搖滾", kWord: "ロック", kWordZh: "搖滾 (Rock)" },
  // わ行 + ん
  { h: "わ", k: "ワ", r: "wa", row: "wa", mnemonic: "平假名像天鵝展開翅膀（わたし＝我）；片假名像紅酒杯！", word: "わたし", wordZh: "我", kWord: "ワールド", kWordZh: "世界 (World)" },
  { h: "を", k: "ヲ", r: "o", row: "wa", mnemonic: "超專用助詞！現在幾乎只唸 o，接在動作對象後面（うたをうたう＝唱歌）！", word: "うたを", wordZh: "把歌…（助詞）", kWord: "ヲタク", kWordZh: "動漫迷" },
  { h: "ん", k: "ン", r: "n", row: "wa", mnemonic: "平假名長得就是英文小寫「n」！不會出現在字首，跟前面連著唸鼻音！", word: "みんな", wordZh: "大家", kWord: "アンコール", kWordZh: "安可 (Encore)" }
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
