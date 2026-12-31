# 林欣怡音樂創藝網站改版 — 專案交接筆記（PROJECT_HANDOFF）

> 換電腦開始新對話時，請讓 AI 先讀取本檔案即可立即掌握完整專案背景與設定，無需舊聊天紀錄。

---

## 1. 雲端資源與連結總覽

- **正式上線網站（GitHub Pages）**：https://ryanyu95.github.io/lsymusic-site/
- **GitHub 專案**：https://github.com/RyanYu95/lsymusic-site（`main` 分支根目錄自動部署）
- **Google 試算表（老師排班＋預約名單）**：`https://docs.google.com/spreadsheets/d/1SlUC68mdHSEbNnx74j5XGogo-T0ZUR8ZO9ihNmkUxBI/edit`
  - Spreadsheet ID：`1SlUC68mdHSEbNnx74j5XGogo-T0ZUR8ZO9ihNmkUxBI`
- **Google Apps Script 後端編輯器**：`https://script.google.com/home/projects/1WYuJYix3lWMfASlIdQc2yvSD-dhv0UcjDUJOsBaB7_OpBpp_3BcV8wwm/edit`
- **Apps Script 正式 API 網址（已設定於 `data.js`）**：
  `https://script.google.com/macros/s/AKfycbym2rlNBWDFV1lSW0RT1Va5ZtdfkW3bNrs161X02yv1GlVDJKr2syJT_GqSxsczxhQ/exec`
- **店家通知收件 Gmail**：`ryanviolin95@gmail.com`
- **原參考網站**：`https://lsymusic.topschool.tw/Home/Main`（本站已全面獨立，零跳轉回原站之連結）

---

## 2. 專案檔案架構（純靜態 HTML / CSS / JS）

- `index.html`：主頁面結構、SEO（與舊版一致之 `<title>`、`WebSite` + `MusicSchool` JSON-LD、Open Graph、Google Search Console 驗證標籤）、預約表單、師資彈窗、消息／相簿／影片彈窗與相片 Lightbox。
- `styles.css`：延續舊版品牌色調的現代化 RWD 樣式（淺灰底 `#F5F5F5`、純白卡片、青藍 `#008BA3` 強調、金棕 `#B89149` / `#7A6855` 品牌色、珊瑚紅 `#E05252` CTA、高對比深炭灰頁尾）。
- `data.js`：所有內容資料、22 門課程、18 位師資真實資料與頭像、5 篇消息、3 本活動相簿（36 張照片）、4 支演出 YouTube 影片、預約時段（`12:00`～`21:00` 每小時整點）與參數化安全驗證規則（`bookingRules`）。
- `app.js`：課程／師資篩選、師資與活動彈窗、11+1 欄位預約表單驗證、即時單一老師／全師資 Google 試算表同步、記憶體暫存本次預約紀錄（每次重開網頁自動歸零保護隱私）、背景年齡計算（不顯示給家長看）。
- `favicon.svg`：金色音符品牌圖示。
- `sitemap.xml`、`robots.txt`、`.nojekyll`：SEO 與 GitHub Pages 靜態部署配置。
- `google-apps-script/Code.gs`（本機備份；雲端最新程式碼在上方 Apps Script 編輯器）：Google 試算表管理後台＋即時空檔查詢＋行事曆自動同步＋雙向 Email＋前後端白名單安全強化。

---

## 3. 已完成的核心設計與業務規則

### 視覺與體驗
- 延續舊版品牌色調，全站桌機／平板／手機 RWD。
- **零外部跳回原站**：師資介紹、最新消息（含 Hip Hop 示範影片）、活動相簿（含全螢幕大圖 Lightbox 左右切換）、活動影片（YouTube 嵌入播放）皆在站內完成。
- 點擊「預約日期」與「出生日期」任一處皆自動呼叫 `showPicker()` 彈出月曆。

### 預約試聽流程（三步驟順序）
1. **步驟 1：學生基本資料**：學生姓名、學生性別、出生日期（背景計算年齡，**不顯示給家長看**）、學校名稱。
2. **步驟 2：試聽課程與時段**：想要試聽什麼課（22 門課白名單）、指定老師（選填，依課程自動篩選對應老師）、預約日期、預約時間（`12:00`～`21:00` 每小時整點，即時查詢空檔）。
3. **步驟 3：家長聯絡資訊**：家長姓名、連絡電話、電子郵件、地址。

### Google 試算表管理後台與即時同步
- **預約名單**分頁：每筆預約自動寫入一列，含狀態下拉選單（`已預約`、`請假`、`已取消`、`已完成`）。
  - 店家於試算表將狀態改為 `請假` 或 `已取消`，或修改日期／時間時，透過 `onSheetEdit` 觸發器**自動同步更新 Google 行事曆並釋出網站可預約時段**，無需手動操作行事曆。
- **18 位老師專屬週課表分頁**：每位老師一個分頁，以 `週一～週日 × 12:00～21:00` 核取方塊（☑ / ☐）像日曆一樣直接勾選排班。
- **前端即時同步優化**：切回分頁／每 5 秒自動背景同步；已選特定老師時改呼叫 `action=teacher` 單一分頁快速讀取，且下拉選單原地更新不閃爍。
- **通知機制**：送出預約自動寄送店家 Gmail、標記 Google 行事曆（含前 1 天與前 30 分鐘提醒）、並免費寄送確認信給家長 Email（已移除付費簡訊功能）。

### 資料安全與隱私
- 前後端雙層白名單：22 門課程、10 個整點時段、3 種性別、有效師資名單。
- 防 Email Header Injection（清除控制字元與換行）、HTML 跳脫防 XSS、伺服器端產生預約編號、單筆請求上限 `4096 bytes`、`LockService` 防同時搶單、`CacheService` 速率限制防灌水。
- 預約紀錄僅存於瀏覽器本次記憶體，每次重開／刷新自動歸零（不寫入 `localStorage`）。

---

## 4. 後續待辦（等教室提供完整資料後再調整）

1. **各課程完整分齡規則**：收到教室各課程最新年齡限制後，在 `data.js` 各課程填入 `minAge` / `maxAge` 並將 `bookingRules.enforceAgeFilter` 改為 `true`，即可自動依出生日期篩選適齡課程（年齡仍不顯示給家長看）。
2. **各老師實際課表**：直接在 Google 試算表 18 個老師分頁勾選 ☑／☐ 即可即時生效（若需調整老師授課項目，直接修改該分頁 `D1` 格）。
3. **（選配）專屬網域或 PWA**：若未來想消除 Google 搜尋結果最上方的 `github.io` 網域字樣可綁定自訂網域；若想讓家長可「加入手機主畫面」當 App 使用，可加上 `manifest.json` 與 `service-worker.js`（PWA）。
