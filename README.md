# 林欣怡音樂創藝 — 全新官方網站

台中市豐原區林欣怡音樂創藝全新改版靜態網站，支援桌機／平板／手機響應式排版，內建 **11 欄位線上預約試聽表單**，並透過 **Google Apps Script** 串接：
- 店家 **Gmail** 即時預約通知
- 店家 **Google 行事曆** 自動標記（含前 1 天與前 30 分鐘提醒）
- 家長 **Email** 預約確認信（免費，預設開啟）
- 家長 **手機簡訊（SMS）** 發送模組（支援台灣三竹簡訊 Mitake／Twilio，填入帳號後即可啟用）

## 免費上線部署到 GitHub Pages（免安裝指令，3 分鐘完成）

1. 登入 [GitHub](https://github.com/) → 點右上角 **`+`** → **`New repository`**。
2. `Repository name` 輸入例如 `lsymusic-site`，選擇 **`Public`**，點 **`Create repository`**。
3. 在新 repo 頁面點 **`uploading an existing file`**。
4. 把這個資料夾裡的檔案**全部拖曳上傳**（包含 `index.html`、`styles.css`、`data.js`、`app.js`、`.nojekyll`、`google-apps-script` 資料夾），按 **`Commit changes`**。
5. 點 repo 上方的 **`Settings`** → 左側 **`Pages`**。
6. 在 **Build and deployment** → `Source` 選 **`Deploy from a branch`**，Branch 選 **`main`** / **`/ (root)`**，按 **`Save`**。
7. 等待約 1–2 分鐘重新整理頁面，就會看到你的免費公開網址：
   `https://<你的GitHub帳號>.github.io/lsymusic-site/`

## 啟用「家長 Email 確認信」與「手機簡訊」

1. 打開 [Apps Script 專案編輯器](https://script.google.com/)，將最新的 [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) 覆蓋貼上並儲存。
2. `ENABLE_PARENT_EMAIL: true` 已預設開啟，送出預約就會**免費同時寄確認信給家長 Email**。
3. 若需要**真正手機簡訊（SMS）**（台灣三竹簡訊 Mitake 或國際 Twilio，屬於電信付費服務）：
   - 申請帳號後，在 `Code.gs` 填入 `MITAKE_USERNAME` / `MITAKE_PASSWORD`（或 Twilio 金鑰）
   - 將 `ENABLE_SMS` 改為 `true`
4. 點右上角 **「部署」→「管理部署作業」→ 鉛筆圖示 → 版本選「新版本」→「部署」**（網址不變，網站不需重改！）。
