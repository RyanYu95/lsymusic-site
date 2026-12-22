/* 林欣怡音樂創藝 — 網站資料檔（方便日後獨立維護課程、師資、消息與活動） */

window.SITE_DATA = {
  // 填入 Google Apps Script 部署後的網頁應用程式網址（結尾為 /exec）即可啟用 Gmail 通知與 Google 行事曆自動標記
  bookingEndpoint: "https://script.google.com/macros/s/AKfycbym2rlNBWDFV1lSW0RT1Va5ZtdfkW3bNrs161X02yv1GlVDJKr2syJT_GqSxsczxhQ/exec",

  brand: {
    en: "Lin Shin Yi",
    tagline: "Accomplishments and music",
    zh: "林欣怡音樂創藝",
    district: "台中市豐原區",
    address: "台中市豐原區文昌街196號",
    phone: "04-25221629",
    phoneHref: "tel:0425221629",
    email: "lsy.music@msa.hinet.net",
    hours: "週二至週六 10:00 – 21:00（週日、週一公休，可先線上預約）",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=台中市豐原區文昌街196號&t=&z=16&ie=UTF8&iwloc=&output=embed"
  },

  spaces: [
    {
      id: "piano",
      title: "獨立鋼琴教學室",
      desc: "隔音完善的直立式鋼琴個別琴房，提供專注且舒適的一對一練習與指導環境。",
      icon: "piano"
    },
    {
      id: "drum",
      title: "爵士鼓與樂器教室",
      desc: "配備電子鼓與多元樂器教具，讓長笛、直笛、陶笛與打擊課程都能安心揮灑。",
      icon: "drum"
    },
    {
      id: "dance",
      title: "舞蹈律動與空中瑜珈教室",
      desc: "明亮寬敞的木質地板與落地鏡面空間，適合街舞、芭蕾民俗、幼兒律動與空中瑜珈。",
      icon: "dance"
    },
    {
      id: "colearn",
      title: "共學秘密基地／樂高區",
      desc: "溫馨木桌與充足採光，專為小小樂高創藝家、機械師與共學課程打造的探索角落。",
      icon: "blocks"
    }
  ],

  courseCategories: [
    { id: "all", label: "全部課程" },
    { id: "music", label: "音樂器樂" },
    { id: "dance", label: "舞蹈與瑜珈" },
    { id: "art", label: "美術與創藝" },
    { id: "lego", label: "樂高與共學" }
  ],

  courses: [
    {
      id: "classical-piano",
      name: "古典鋼琴",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "兒童／青少年／成人",
      format: "一對一個別課",
      desc: "從基礎識譜、手型與音樂性出發，系統化培養讀譜力、表現力與檢定／比賽實力。"
    },
    {
      id: "jazz-piano",
      name: "爵士鋼琴",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "有基礎或零基礎皆可",
      format: "一對一個別課",
      desc: "結合和弦伴奏、即興語彙與流行編曲，輕鬆彈出自己喜愛的旋律與節奏。"
    },
    {
      id: "violin",
      name: "小提琴",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "學齡前／國小以上／成人",
      format: "個別／小班指導",
      desc: "建立正確持琴與運弓姿勢，搭配合奏訓練，感受弦樂細膩的音色與團隊樂趣。"
    },
    {
      id: "viola",
      name: "中提琴",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小以上／青少年／成人",
      format: "一對一個別課",
      desc: "溫潤厚實的中音域弦樂，適合喜歡樂團聲部合作與獨特音色表現的學員。"
    },
    {
      id: "cello",
      name: "大提琴",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小以上／青少年／成人",
      format: "一對一個別課",
      desc: "接近人聲的醇厚共鳴，從基本弓法與音準起步，循序進入經典曲目與重奏。"
    },
    {
      id: "flute",
      name: "長笛",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小中年級以上／成人",
      format: "一對一個別課",
      desc: "訓練呼吸控制、口風與手指靈活度，展現輕盈優美的木管樂音。"
    },
    {
      id: "recorder",
      name: "直笛",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小／教師／成人",
      format: "個別／木笛合奏班",
      desc: "由專業木笛團隊指導，從學校課程銜接到多聲部合奏與競賽表演。"
    },
    {
      id: "ocarina",
      name: "陶笛",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "兒童／親子／成人",
      format: "個別／團體班",
      desc: "輕巧易入門的吹奏樂器，快速建立音感與演奏成就感，享受隨身攜帶的音樂。"
    },
    {
      id: "drums",
      name: "爵士鼓",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "兒童／青少年／成人",
      format: "一對一個別課",
      desc: "強化節奏感與四肢協調性，從基礎鼓點到流行與搖滾歌曲實戰演練。"
    },
    {
      id: "music-play",
      name: "音樂唱遊班",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "幼兒／親子",
      format: "歡樂團體班",
      desc: "透過歌唱、故事、律動與小樂器探索，在遊戲中自然啟發音感與節奏能力。"
    },
    {
      id: "kids-art",
      name: "幼兒美術",
      category: "art",
      categoryLabel: "美術與創藝",
      target: "學齡前／國小低年級",
      format: "小班創作課",
      desc: "運用多元媒材引導觀察力與色彩搭配，鼓勵孩子自由表達內心創意。"
    },
    {
      id: "street-dance",
      name: "街舞（Hip Hop）",
      category: "dance",
      categoryLabel: "舞蹈與瑜珈",
      target: "兒童／青少年／成人",
      format: "活力團體班",
      desc: "從基礎律動、身體分離到完整排舞，培養舞台自信與節奏爆發力。"
    },
    {
      id: "folk-ballet",
      name: "民俗、芭蕾",
      category: "dance",
      categoryLabel: "舞蹈與瑜珈",
      target: "幼兒／國小",
      format: "團體基礎班",
      desc: "雕塑優雅體態與柔軟度，結合基本功訓練與年度魔幻舞台演出。"
    },
    {
      id: "kids-rhythm",
      name: "幼兒律動",
      category: "dance",
      categoryLabel: "舞蹈與瑜珈",
      target: "3–6 歲幼兒",
      format: "團體互動班",
      desc: "配合音樂節拍進行肢體伸展與遊戲，提升大小肌肉發展與專注協調力。"
    },
    {
      id: "aerial-yoga",
      name: "空中瑜珈",
      category: "dance",
      categoryLabel: "舞蹈與瑜珈",
      target: "青少年／成人（零基礎可）",
      format: "精緻小班",
      desc: "運用吊布輔助伸展與核心訓練，釋放肩頸壓力，在空中找回身體平衡。"
    },
    {
      id: "colearn-base",
      name: "共學秘密基地",
      category: "lego",
      categoryLabel: "樂高與共學",
      target: "幼兒／學齡兒童",
      format: "主題共學班",
      desc: "打造安全溫暖的陪伴空間，結合繪本、手作、感統遊戲與同儕互動。"
    },
    {
      id: "lego-creator",
      name: "小小樂高創藝家",
      category: "lego",
      categoryLabel: "樂高與共學",
      target: "4–7 歲",
      format: "小班積木課",
      desc: "從主題故事出發拼搭創意結構，培養空間感、觀察力與解決問題的習慣。"
    },
    {
      id: "lego-mechanic",
      name: "小小樂高機械師",
      category: "lego",
      categoryLabel: "樂高與共學",
      target: "國小學童",
      format: "小班科學積木課",
      desc: "結合齒輪、槓桿與動力原理動手組裝，在玩樂中理解基礎物理與邏輯思維。"
    }
  ],

  timeSlots: [
    "10:00",
    "11:00",
    "13:30",
    "14:30",
    "15:30",
    "16:30",
    "17:30",
    "18:30",
    "19:30"
  ],

  teacherCategories: [
    { id: "all", label: "全部師資" },
    { id: "music", label: "音樂師資" },
    { id: "dance", label: "舞蹈師資" },
    { id: "lego", label: "積木樂高師資" }
  ],

  teachers: [
    { name: "葫蘆墩教師木笛團", role: "木笛合奏團隊", category: "music", initials: "木笛" },
    { name: "林子傑 老師", role: "音樂專業師資", category: "music", initials: "林" },
    { name: "李瑛瑄 老師", role: "音樂專業師資", category: "music", initials: "李" },
    { name: "張晉瑋 老師", role: "音樂專業師資", category: "music", initials: "張" },
    { name: "呂惠凌 老師", role: "音樂專業師資", category: "music", initials: "呂" },
    { name: "高佳婷 老師", role: "音樂專業師資", category: "music", initials: "高" },
    { name: "凃詩潔 老師", role: "音樂專業師資", category: "music", initials: "凃" },
    { name: "陳文成 老師", role: "音樂專業師資", category: "music", initials: "陳" },
    { name: "廖宣雯 老師", role: "音樂專業師資", category: "music", initials: "廖" },
    { name: "蔡心蓓 老師", role: "音樂專業師資", category: "music", initials: "蔡" },
    { name: "林品岑 老師", role: "音樂專業師資", category: "music", initials: "林" },
    { name: "陳彥儒 老師", role: "音樂專業師資", category: "music", initials: "陳" },
    { name: "呂承翰 老師", role: "音樂專業師資", category: "music", initials: "呂" },
    { name: "徐秝楹 老師", role: "舞蹈專業師資", category: "dance", initials: "徐" },
    { name: "陳庭萱 老師", role: "舞蹈專業師資", category: "dance", initials: "陳" },
    { name: "高佳伶 老師", role: "舞蹈專業師資", category: "dance", initials: "高" },
    { name: "詹凱文 老師", role: "積木樂高師資", category: "lego", initials: "詹" },
    { name: "劉怡亭 老師", role: "積木樂高師資", category: "lego", initials: "劉" }
  ],

  news: [
    {
      date: "2026/03/23",
      tag: "年度活動",
      title: "2026 年度音樂會",
      summary: "年度學員成果發表圓滿籌備與演出，見證孩子一年的努力與舞台成長。",
      url: "https://lsymusic.topschool.tw/Bulletin/News-Detail?bulletinId=55133&pageIndex=1"
    },
    {
      date: "2024/11/12",
      tag: "招生中",
      title: "Hip Hop 基礎街舞熱情招生中",
      summary: "零基礎也能輕鬆上手！從律動與節奏感開始，歡迎報名試聽體驗。",
      url: "https://lsymusic.topschool.tw/Bulletin/News-Detail?bulletinId=44698&pageIndex=1"
    },
    {
      date: "2024/10/22",
      tag: "招生中",
      title: "空中瑜珈新班招生",
      summary: "精緻小班指導，運用吊布伸展核心、舒緩壓力，適合想開始運動的你。",
      url: "https://lsymusic.topschool.tw/Bulletin/News-Detail?bulletinId=44240&pageIndex=1"
    },
    {
      date: "2024/03/15",
      tag: "演出回顧",
      title: "純。音樂會",
      summary: "鋼琴、弦樂、管樂與打擊輪番登場，在純粹的旋律裡享受音樂對話。",
      url: "https://lsymusic.topschool.tw/Bulletin/News-Detail?bulletinId=39819&pageIndex=1"
    },
    {
      date: "2024/03/07",
      tag: "演出回顧",
      title: "魔幻舞台演出成功",
      summary: "恭喜所有參與舞蹈發表的小舞者們，用笑容與自信點亮整個舞台！",
      url: "https://lsymusic.topschool.tw/Bulletin/News-Detail?bulletinId=39605&pageIndex=1"
    }
  ],

  albums: [
    {
      title: "2026 年度音樂會",
      date: "2026",
      count: "成果發表",
      theme: "teal",
      url: "https://lsymusic.topschool.tw/Activity/School-Album-Detail?albumId=1841622&pageIndex=1"
    },
    {
      title: "純‧音樂會",
      date: "2024",
      count: "音樂演出",
      theme: "gold",
      url: "https://lsymusic.topschool.tw/Activity/School-Album-Detail?albumId=1146606&pageIndex=1"
    },
    {
      title: "20240228 魔幻舞台－舞蹈發表",
      date: "2024",
      count: "舞蹈專場",
      theme: "coral",
      url: "https://lsymusic.topschool.tw/Activity/School-Album-Detail?albumId=1138425&pageIndex=1"
    }
  ],

  videos: [
    { title: "豐洲國小─才藝表演", label: "校園演出" },
    { title: "歡喜鬧元宵", label: "節慶表演" },
    { title: "舞蹈表演－巾幗英雌", label: "舞蹈專場" },
    { title: "波斯市場（管絃樂＋舞蹈＋爵士鼓）", label: "跨領域合奏" }
  ]
};
