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
    hours: "週二至週六 12:00 – 21:00（週日、週一公休，可先線上預約）",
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
      id: "clarinet",
      name: "單簧管",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小以上／青少年／成人",
      format: "一對一個別課",
      desc: "音色溫暖寬廣的木管樂器，由專業師資從口型、氣息與指法循序引導。"
    },
    {
      id: "ukulele",
      name: "烏克麗麗",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "兒童／親子／成人",
      format: "個別／小班指導",
      desc: "輕巧好上手的四弦撥弦樂器，輕鬆學會和弦自彈自唱，享受歡樂音樂時光。"
    },
    {
      id: "guitar",
      name: "吉他",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "國小以上／青少年／成人",
      format: "一對一個別課",
      desc: "從基礎指法、節奏刷扣到流行彈唱與指彈曲目，打造專屬自己的吉他風格。"
    },
    {
      id: "music-theory",
      name: "音樂理論／升學班",
      category: "music",
      categoryLabel: "音樂器樂",
      target: "音樂班升學／檢定學員",
      format: "個別／專班輔導",
      desc: "系統化訓練樂理、視唱聽寫與和聲基礎，協助銜接音樂班考試與各級檢定。"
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
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
  ],

  // 參數化預約安全驗證規則（與後端 Code.gs 同步）
  bookingRules: {
    allowedGenders: ["男", "女", "不願透露"],
    maxFutureBookingDays: 180,
    minBirthYear: 1920,
    // 預留分齡篩選開關：待收到教室各課程完整年齡限制後，在 courses 補上 minAge / maxAge 並將此處改為 true 即可自動啟用
    enforceAgeFilter: false,
    ageStages: [
      { maxAge: 2, label: "嬰幼兒" },
      { maxAge: 5, label: "學齡前幼兒" },
      { maxAge: 11, label: "國小學童" },
      { maxAge: 17, label: "青少年" },
      { maxAge: 120, label: "成人" }
    ],
    maxLengths: {
      parentName: 40,
      studentName: 40,
      phone: 20,
      email: 100,
      address: 150,
      schoolName: 60
    }
  },

  teacherCategories: [
    { id: "all", label: "全部師資" },
    { id: "music", label: "音樂師資" },
    { id: "dance", label: "舞蹈師資" },
    { id: "lego", label: "積木樂高師資" }
  ],

  teachers: [
    {
      id: "3513",
      name: "葫蘆墩教師木笛團",
      role: "木笛合奏團隊",
      category: "music",
      initials: "木笛",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/2020021121232545A127C9.jpg",
      education: "組成於 2008 年（團員：林欣怡、高佳婷、蔡心蓓、呂惠凌、李嘉妮、王嘉嬅、莊雅錡）",
      subjects: "木笛合奏、直笛指導、重奏演出",
      bookCourse: "直笛",
      courses: ["直笛", "陶笛"],
      bio: "「葫蘆墩教師木笛團」由豐原林欣怡音樂創藝的一群音樂工作者組成，師事卡農木笛合奏團蔡昀耘老師、黃世雄老師。曲目跨越文藝復興、巴洛克、古典浪漫至現代流行與爵士，涵蓋二重奏、三重奏至四重奏編制，期望以專業且活潑的態度推廣木笛音樂的溫柔與感動。"
    },
    {
      id: "3585",
      name: "林子傑 老師",
      role: "小提琴、鋼琴",
      category: "music",
      initials: "林",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200222105658E12F7B00.jpg",
      education: "國立臺灣師範大學 音樂研究所碩士",
      subjects: "小提琴、鋼琴",
      bookCourse: "小提琴",
      courses: ["小提琴", "中提琴", "古典鋼琴"],
      bio: "專精小提琴與鋼琴教學，具備紮實學院派訓練與完整個別指導經驗。"
    },
    {
      id: "3492",
      name: "李瑛瑄 老師",
      role: "鋼琴、單簧管",
      category: "music",
      initials: "李",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/2020052309350645A442D5.jpg",
      education: "台北關渡基督教書院",
      subjects: "鋼琴、單簧管",
      bookCourse: "古典鋼琴",
      courses: ["古典鋼琴", "單簧管"],
      bio: "教授鋼琴與單簧管課程，注重音色掌握與基礎音樂能力建立。"
    },
    {
      id: "3493",
      name: "張晉瑋 老師",
      role: "鋼琴、小提琴",
      category: "music",
      initials: "張",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/202006121542049764B11B.jpg",
      education: "東吳大學 音樂系",
      subjects: "鋼琴、小提琴",
      bookCourse: "小提琴",
      courses: ["古典鋼琴", "小提琴", "中提琴"],
      bio: "畢業於東吳大學音樂系，擅長鋼琴與小提琴個別指導，循序引導學員建立演奏實力。"
    },
    {
      id: "3494",
      name: "呂惠凌 老師",
      role: "古典／爵士鋼琴、直笛、烏克麗麗",
      category: "music",
      initials: "呂",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/202003201725196D3D6D86.jpg",
      education: "聖德基督書院 音樂系",
      subjects: "古典鋼琴、爵士鋼琴、直笛、烏克麗麗",
      bookCourse: "爵士鋼琴",
      courses: ["古典鋼琴", "爵士鋼琴", "直笛", "陶笛", "烏克麗麗"],
      bio: "涵蓋古典、爵士鋼琴、直笛與烏克麗麗多元樂器教學，讓學員快樂親近不同音樂風格。"
    },
    {
      id: "3496",
      name: "高佳婷 老師",
      role: "鋼琴、大提琴、音樂理論、烏克麗麗",
      category: "music",
      initials: "高",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200515202923C70425FC.jpg",
      education: "台南科技大學 音樂系",
      subjects: "鋼琴、大提琴、音樂理論升學班、烏克麗麗",
      bookCourse: "大提琴",
      courses: ["古典鋼琴", "大提琴", "音樂理論／升學班", "烏克麗麗"],
      bio: "兼具鋼琴、大提琴與音樂理論升學指導經驗，協助學員從興趣啟蒙一路銜接專業能力。"
    },
    {
      id: "3497",
      name: "凃詩潔 老師",
      role: "小提琴、鋼琴",
      category: "music",
      initials: "凃",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200612153933FE8AE71B.jpg",
      education: "音樂系畢業",
      subjects: "小提琴、鋼琴",
      bookCourse: "小提琴",
      courses: ["小提琴", "中提琴", "古典鋼琴"],
      bio: "教授小提琴與鋼琴課程，耐心細心引導孩子掌握姿勢與音感。"
    },
    {
      id: "3498",
      name: "陳文成 老師",
      role: "爵士鼓",
      category: "music",
      initials: "陳",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200211002055CAA8F84D.jpg",
      education: "爵士鼓專業師資",
      subjects: "爵士鼓",
      bookCourse: "爵士鼓",
      courses: ["爵士鼓"],
      bio: "專任爵士鼓指導，強化節奏感與四肢協調性，結合流行曲目讓學習充滿動力。"
    },
    {
      id: "3499",
      name: "廖宣雯 老師",
      role: "小提琴、鋼琴",
      category: "music",
      initials: "廖",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/2020052217340526D1CFC0.jpg",
      education: "音樂專業師資",
      subjects: "小提琴、鋼琴",
      bookCourse: "古典鋼琴",
      courses: ["小提琴", "中提琴", "古典鋼琴"],
      bio: "教授小提琴與鋼琴課程，著重培養學員的音樂表現力與穩定練習習慣。"
    },
    {
      id: "3502",
      name: "蔡心蓓 老師",
      role: "鋼琴",
      category: "music",
      initials: "蔡",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200211002539B6A85AFF.jpg",
      education: "輔仁大學 音樂系",
      subjects: "鋼琴",
      bookCourse: "古典鋼琴",
      courses: ["古典鋼琴", "直笛"],
      bio: "畢業於輔仁大學音樂系，專精鋼琴教學，同時亦為葫蘆墩教師木笛團成員。"
    },
    {
      id: "3503",
      name: "林品岑 老師",
      role: "鋼琴、大提琴",
      category: "music",
      initials: "林",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200306104544D745B895.jpg",
      education: "輔仁大學 音樂系",
      subjects: "鋼琴、大提琴",
      bookCourse: "大提琴",
      courses: ["古典鋼琴", "大提琴"],
      bio: "畢業於輔仁大學音樂系，教授鋼琴與大提琴，重視基礎功與溫潤音色表現。"
    },
    {
      id: "3505",
      name: "陳彥儒 老師",
      role: "長笛、鋼琴",
      category: "music",
      initials: "陳",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200224171632385F7AE1.jpg",
      education: "嘉義大學 音樂系",
      subjects: "長笛、鋼琴",
      bookCourse: "長笛",
      courses: ["長笛", "陶笛", "古典鋼琴"],
      bio: "畢業於嘉義大學音樂系，教授長笛與鋼琴，細心指導呼吸控制與樂句詮釋。"
    },
    {
      id: "3506",
      name: "呂承翰 老師",
      role: "鋼琴、吉他、音樂唱遊",
      category: "music",
      initials: "呂",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/202002221012132DBBD5B6.jpg",
      education: "台南大學 音樂系",
      subjects: "鋼琴、吉他、音樂唱遊",
      bookCourse: "音樂唱遊班",
      courses: ["古典鋼琴", "爵士鋼琴", "吉他", "音樂唱遊班"],
      bio: "畢業於台南大學音樂系，教學活潑親切，涵蓋鋼琴、吉他與幼兒音樂唱遊。"
    },
    {
      id: "4187",
      name: "徐秝楹 老師",
      role: "中國舞、芭蕾、幼兒律動",
      category: "dance",
      initials: "徐",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/2020051517331870CAE68E.jpg",
      education: "國立台灣體育運動大學 舞蹈系",
      subjects: "中國舞、芭蕾、幼兒律動",
      bookCourse: "民俗、芭蕾",
      courses: ["民俗、芭蕾", "幼兒律動", "空中瑜珈"],
      bio: "畢業於國立台灣體育運動大學舞蹈系，教授中國舞、芭蕾與幼兒律動，培養優雅體態與自信舞台感。"
    },
    {
      id: "3508",
      name: "陳庭萱 老師",
      role: "舞蹈・表演創作",
      category: "dance",
      initials: "陳",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200320172623BD999C32.jpg",
      education: "國立台灣體育運動大學 舞蹈系碩士（主修：表演創作）",
      subjects: "舞蹈、表演創作",
      bookCourse: "幼兒律動",
      courses: ["民俗、芭蕾", "幼兒律動", "空中瑜珈"],
      bio: "國立台灣體育運動大學舞蹈系碩士，主修表演創作，擅長啟發孩子的肢體表達與創作想像。"
    },
    {
      id: "3507",
      name: "高佳伶 老師",
      role: "兒童街舞",
      category: "dance",
      initials: "高",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/20200523093242FC2979CC.jpg",
      education: "國立台灣藝術大學 舞蹈系",
      subjects: "兒童街舞（Hip Hop）",
      bookCourse: "街舞（Hip Hop）",
      courses: ["街舞（Hip Hop）"],
      bio: "畢業於國立台灣藝術大學舞蹈系，帶領孩子在充滿活力的街舞律動中建立節奏感與自信。"
    },
    {
      id: "3584",
      name: "詹凱文 老師",
      role: "積木樂高師資",
      category: "lego",
      initials: "詹",
      avatar: "https://lsymusic.topschool.tw/FilePools/1252/SCH06/2020022210463041786838.jpg",
      education: "積木樂高專業師資",
      subjects: "小小樂高創藝家、小小樂高機械師",
      bookCourse: "小小樂高創藝家",
      courses: ["小小樂高創藝家", "小小樂高機械師", "共學秘密基地", "幼兒美術"],
      bio: "帶領學員透過積木結構與機械原理動手探索，培養空間概念與問題解決能力。（詳細經歷歡迎洽詢教室）"
    },
    {
      id: "3586",
      name: "劉怡亭 老師",
      role: "積木樂高師資",
      category: "lego",
      initials: "劉",
      avatar: "",
      education: "積木樂高專業師資",
      subjects: "小小樂高創藝家、小小樂高機械師",
      bookCourse: "小小樂高創藝家",
      courses: ["小小樂高創藝家", "小小樂高機械師", "共學秘密基地", "幼兒美術"],
      bio: "專注兒童積木與創意思考教學，陪伴孩子在拼搭過程中快樂成長。（詳細經歷歡迎洽詢教室）"
    }
  ],

  news: [
    {
      id: "55133",
      date: "2026/03/23",
      tag: "年度活動",
      title: "2026 年度音樂會",
      summary: "2026 年度音樂會圓滿成功！精彩表演相片已整理至活動相簿。",
      body: "2026 年度音樂會～成功！\n感謝所有學員、家長與老師們的投入與支持，演出精彩相片已經整理在下方「2026 年度音樂會」活動相簿中，歡迎點選回顧。",
      image: "https://lsymusic.topschool.tw/FilePools/1252/Editor/aa8b1a57-54c1-419d-8aa5-3b173f8b84b7.jpg",
      albumId: "1841622"
    },
    {
      id: "44698",
      date: "2024/11/12",
      tag: "招生中",
      title: "Hip Hop 基礎街舞熱情招生中",
      summary: "張琬青老師專業教學，內含示範影片！零基礎也能輕鬆挑戰。",
      body: "Hip Hop 基礎街舞熱情招生中！\n張琬青 老師 專業教學，內含老師示範影片。\n給自己挑戰的勇氣專線：04-25221629\n林欣怡音樂創藝 歡迎您！",
      image: "https://lsymusic.topschool.tw/FilePools/1252/Editor/98e31120-bf2b-44a9-935e-75bdd4be3a7d.jpg",
      youtubeId: "aDiTn6ViwoI",
      bookCourse: "街舞（Hip Hop）"
    },
    {
      id: "44240",
      date: "2024/10/22",
      tag: "招生中",
      title: "空中瑜珈",
      summary: "小班教學輕鬆無壓力，小朋友到大人、男女皆可體驗的有氧伸展運動。",
      body: "年紀在走…柔軟度要有！為了儲存健康本，訓練肌耐力是必須的。\n「空中瑜珈」是不錯的選擇…小朋友到大人、男女皆可操作的有氧運動，歡迎預約體驗課程！\n\n#小班教學輕鬆無壓力\n#全家運動父母小孩一起來動一動\n#體驗專線 04-25221629\n#豐原區文昌街196號",
      image: "https://lsymusic.topschool.tw/FilePools/1252/Editor/babeb1f2-3b83-477c-927d-5058b1cec265.jpg",
      bookCourse: "空中瑜珈"
    },
    {
      id: "39819",
      date: "2024/03/15",
      tag: "演出回顧",
      title: "純。音樂會",
      summary: "好久沒有來一場單純的音樂會，單純地沉浸古典、享受搖滾。",
      body: "好久沒有來一場單純的音樂會\n單純的沉浸古典～享受搖滾～\n※ 演出的精彩照片已收錄於活動相簿中，歡迎點擊瀏覽。",
      image: "https://lsymusic.topschool.tw/FilePools/1252/Editor/f1ba329d-82dc-4d84-bfcc-8c34ce5e5e6e.jpg",
      albumId: "1146606"
    },
    {
      id: "39605",
      date: "2024/03/07",
      tag: "演出回顧",
      title: "魔幻舞台演出成功",
      summary: "感謝家長、志工媽媽與工作人員強大支援，讓孩子在舞台上自信閃耀。",
      body: "從去年開始籌備這場活動，這段期間碰到了不少問題，就一個一個慢慢解決，所幸都能迎刃而解，謝謝這一路上的貴人們。\n\n感謝這段期間家長們的配合、包容、意見。辦一場活動一定會有很多不同的聲音，這些我們都虛心接受，並作為下次再辦活動時的參考，相信我們可以做得更好、更圓融。\n\n能夠圓滿成功演出，除了指導老師之外，還有許多在我們背後默默幫忙的志工媽媽、工作人員們、親愛的家人們，謝謝您們強大的支援，讓活動順利、讓孩子一首接著一首的演出，謝謝大家！讓我們一起期待下次的演出喔。\n※ 精彩圖片已收錄在活動相簿中。",
      image: "https://lsymusic.topschool.tw/FilePools/1252/Editor/f1d0cb3b-05a3-49cf-a493-fc919cf8cfdd.jpg",
      albumId: "1138425"
    }
  ],

  albums: [
    {
      id: "1841622",
      title: "2026 年度音樂會",
      date: "2026",
      count: "12 張精選",
      theme: "teal",
      desc: "2026 年度音樂會學員成果發表精彩瞬間。",
      photos: [
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_b6849f4d-209c-49a0-be40-2ec6446b0ff7.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_6ece5895-c71d-484a-a39f-97ad7790e376.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_9b254912-009c-46d1-80b3-0067b1fa9e8b.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_cbad0834-685f-4287-9bed-3b91b3f6cd99.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_eb0834a4-2f04-46f5-90ce-c5912e344226.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_7e1e91b7-a824-4697-b4da-9aef7176d3b9.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_1cf15291-0762-41d0-94cb-778acbdb3a36.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_40373cd2-dd0e-4cb2-b0c3-2c3318c5a154.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_9a5ca1dc-bce9-4a84-8c5f-78d404e2cc4c.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_5b9ed392-1bc1-4271-a6a9-82e55e3926c6.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_1ae48b17-c189-4fbe-a560-86c2da40c733.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_c67c86ff-d120-49e8-995d-5125ed4db961.jpg"
      ]
    },
    {
      id: "1146606",
      title: "純‧音樂會",
      date: "2024",
      count: "12 張精選",
      theme: "gold",
      desc: "好久沒有來一場單純的音樂會，單純的沉浸古典～享受搖滾～",
      photos: [
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_d0da53c5-5f13-4dde-9dcb-0d4696517d8b.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_a98ad849-8f59-4d59-9a41-a87b5d6b00b1.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_24e4bcc0-b33d-4295-b8e8-f0998dedaa07.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_a59af258-421a-4f94-826a-c487357a5394.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_17d03fe8-c959-4e4d-a374-d5745293ca4b.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_2ca86dbb-6662-48bd-8815-ffa6b10fb8fd.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_65effca1-3c59-44e9-94c4-9766c54ebb97.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_021da987-fb4e-4edb-a7e4-3824b155e55f.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_b6a92a4d-c1f0-4475-b7fd-e68ee260b32c.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_3b440948-9a02-4bf3-93aa-78d02e8478d0.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_b5e78035-bfab-4987-b476-81852bbafd63.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_19f20f60-6592-40d2-9a78-8cb9a3a7afe2.jpg"
      ]
    },
    {
      id: "1138425",
      title: "20240228 魔幻舞台－舞蹈發表",
      date: "2024",
      count: "12 張精選",
      theme: "coral",
      desc: "魔幻舞台舞蹈發表會圓滿成功！感謝所有指導老師、家長、志工媽媽與工作人員的強大支援。",
      photos: [
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_91d2ea4c-d014-4506-ba81-d3818b379596.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_6c0f7a2f-1c3b-4913-b4bd-ade729cdaf95.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_7a1d7d3f-53b8-4085-9214-bdeca0788826.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_69b85018-8f80-43e9-bb36-266770bd7cbd.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_7f68918e-be93-4de0-9c1a-e3c243c86b76.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_90aab545-b850-446e-85b5-4c3c24163470.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_619ff355-c4e9-4c10-b989-467b6d7b147a.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_3d2cfae5-f4eb-4cf2-93a5-f2fab921f79b.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_1ae60e6e-f0ba-46ef-9c7c-9f6bc571825f.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_6cad23bf-b734-4749-8e69-11c4f4274da1.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_41811a3c-3386-4b57-8541-fd3f727fa8f5.jpg",
        "https://isai-prod-v2.s3.hicloud.net.tw/image_as0_sid1252_uid449564_19823e9c-c6d4-4657-be8b-4a469430411c.jpg"
      ]
    }
  ],

  videos: [
    { id: "i5rqesKh49E", title: "豐洲國小─才藝表演", label: "校園演出" },
    { id: "pqx0-irq1zU", title: "歡喜鬧元宵", label: "節慶表演" },
    { id: "c2LmrZnqktc", title: "舞蹈表演－巾幗英雌", label: "舞蹈專場" },
    { id: "qAsnB_Nz_qM", title: "波斯市場（管絃樂＋舞蹈＋爵士鼓）", label: "跨領域合奏" }
  ]
};
