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
      bio: "專注兒童積木與創意思考教學，陪伴孩子在拼搭過程中快樂成長。（詳細經歷歡迎洽詢教室）"
    }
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
