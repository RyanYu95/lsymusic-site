/**
 * 林欣怡音樂創藝 — 線上預約試聽 Google Apps Script 後端（含店家通知＋行事曆＋家長確認信＋簡訊模組）
 *
 * 功能：
 * 1. 接收網站送出的 11 欄位預約試聽資料（POST JSON）
 * 2. 在店家的 Google 行事曆自動建立試聽預約事件（預設 60 分鐘）
 * 3. 自動寄送預約通知信至店家的 Gmail
 * 4. 自動寄送「預約確認信」給家長 Email（免費，預設開啟）
 * 5. 預留台灣簡訊（Mitake 三竹簡訊／Twilio）發送模組，填入帳號後將 ENABLE_SMS 設為 true 即可啟用
 */

const CONFIG = {
  // 店家接收預約通知的 Gmail
  SHOP_EMAIL: "ryanviolin95@gmail.com",
  // 行事曆 ID：'primary' 代表主行事曆
  CALENDAR_ID: "primary",
  // 每堂試聽預設長度（分鐘）
  EVENT_DURATION_MINUTES: 60,
  // 網站顯示名稱與聯絡資訊
  SHOP_NAME: "林欣怡音樂創藝",
  SHOP_PHONE: "04-25221629",
  SHOP_ADDRESS: "台中市豐原區文昌街196號",
  TIMEZONE: "Asia/Taipei",

  // ====== 家長通知設定 ======
  // 免費寄送預約確認信給家長 Email（建議保持 true）
  ENABLE_PARENT_EMAIL: true,

  // 簡訊（SMS）通知：需向付費簡訊商申請帳號後開啟
  ENABLE_SMS: false,
  // 支援 "mitake"（台灣三竹簡訊）或 "twilio"（國際 Twilio）
  SMS_PROVIDER: "mitake",

  // Mitake 三竹簡訊設定（申請後填入）
  MITAKE_USERNAME: "",
  MITAKE_PASSWORD: "",

  // Twilio 設定（申請後填入）
  TWILIO_ACCOUNT_SID: "",
  TWILIO_AUTH_TOKEN: "",
  TWILIO_FROM_NUMBER: ""
};

/**
 * 瀏覽器直接開啟部署網址時的健康檢查
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: `${CONFIG.SHOP_NAME} 預約試聽 API`,
    calendarId: CONFIG.CALENDAR_ID,
    configured: Boolean(CONFIG.SHOP_EMAIL && CONFIG.SHOP_EMAIL.includes("@")),
    parentEmailEnabled: CONFIG.ENABLE_PARENT_EMAIL,
    smsEnabled: CONFIG.ENABLE_SMS,
    smsProvider: CONFIG.SMS_PROVIDER
  });
}

/**
 * 接收前端 POST 請求
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "未收到預約資料" });
    }

    const data = JSON.parse(e.postData.contents);
    const requiredFields = [
      "course",
      "bookingDate",
      "bookingTime",
      "parentName",
      "phone",
      "email",
      "address",
      "studentName",
      "studentGender",
      "birthDate",
      "schoolName"
    ];

    for (let i = 0; i < requiredFields.length; i++) {
      const key = requiredFields[i];
      if (!data[key] || String(data[key]).trim() === "") {
        return jsonResponse({ ok: false, error: `缺少必填欄位：${key}` });
      }
    }

    const refId =
      data.refId || `LSY-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const startTime = parseTaipeiDateTime(data.bookingDate, data.bookingTime);
    const endTime = new Date(
      startTime.getTime() + CONFIG.EVENT_DURATION_MINUTES * 60 * 1000
    );

    // 1. 建立 Google 行事曆事件
    const calendar =
      CONFIG.CALENDAR_ID === "primary"
        ? CalendarApp.getDefaultCalendar()
        : CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);

    if (!calendar) {
      return jsonResponse({
        ok: false,
        error: "找不到指定的 Google 行事曆，請檢查 CALENDAR_ID"
      });
    }

    const eventTitle = `[試聽預約] ${data.course} - ${data.studentName}（家長：${data.parentName}）`;
    const eventDescription = [
      `預約編號：${refId}`,
      `試聽課程：${data.course}`,
      `預約時間：${data.bookingDate} ${data.bookingTime}`,
      "",
      "【家長聯絡資訊】",
      `家長姓名：${data.parentName}`,
      `連絡電話：${data.phone}`,
      `電子郵件：${data.email}`,
      `聯絡地址：${data.address}`,
      "",
      "【學生基本資料】",
      `學生姓名：${data.studentName}`,
      `學生性別：${data.studentGender}`,
      `出生日期：${data.birthDate}`,
      `學校名稱：${data.schoolName}`
    ].join("\n");

    const event = calendar.createEvent(eventTitle, startTime, endTime, {
      description: eventDescription,
      location: CONFIG.SHOP_ADDRESS
    });
    event.addPopupReminder(30);
    event.addPopupReminder(60 * 24);

    // 2. 寄送通知信給店家 Gmail
    const shopSubject = `【新預約試聽】${data.course}｜${data.bookingDate} ${data.bookingTime}｜${data.studentName}（${refId}）`;
    MailApp.sendEmail({
      to: CONFIG.SHOP_EMAIL,
      subject: shopSubject,
      body: eventDescription,
      htmlBody: buildShopEmailHtml(refId, data, event.getId()),
      replyTo: data.email,
      name: `${CONFIG.SHOP_NAME} 線上預約系統`
    });

    // 3. 免費寄送確認信給家長 Email
    let parentEmailSent = false;
    if (CONFIG.ENABLE_PARENT_EMAIL && data.email) {
      const parentSubject = `【預約確認】${CONFIG.SHOP_NAME}｜${data.course} ${data.bookingDate} ${data.bookingTime}（${refId}）`;
      const parentText = [
        `${data.parentName} 您好：`,
        "",
        `感謝您預約「${CONFIG.SHOP_NAME}」試聽課程，我們已收到您的申請！`,
        "",
        `預約編號：${refId}`,
        `試聽課程：${data.course}`,
        `預約時間：${data.bookingDate} ${data.bookingTime}`,
        `學生姓名：${data.studentName}`,
        `教室地址：${CONFIG.SHOP_ADDRESS}`,
        `洽詢專線：${CONFIG.SHOP_PHONE}`,
        "",
        "【行前小提醒】",
        "・建議提前 10 分鐘報到，讓孩子先熟悉教室環境。",
        "・器樂課程皆備有公用樂器與教具，試聽無需自備。",
        "・舞蹈與空中瑜珈請穿著輕便彈性運動服並攜帶水壺。",
        "・若需更改或取消時段，請直接回覆此信或來電聯繫。",
        "",
        `${CONFIG.SHOP_NAME} 敬上`
      ].join("\n");

      MailApp.sendEmail({
        to: data.email,
        subject: parentSubject,
        body: parentText,
        htmlBody: buildParentEmailHtml(refId, data),
        replyTo: CONFIG.SHOP_EMAIL,
        name: CONFIG.SHOP_NAME
      });
      parentEmailSent = true;
    }

    // 4. 簡訊通知家長（僅在 ENABLE_SMS 為 true 且填入簡訊商帳號時發送）
    let smsResult = { sent: false, skipped: true, reason: "尚未啟用簡訊服務" };
    if (CONFIG.ENABLE_SMS) {
      smsResult = sendParentSms(data, refId);
    }

    return jsonResponse({
      ok: true,
      refId: refId,
      calendarEventId: event.getId(),
      emailSent: true,
      parentEmailSent: parentEmailSent,
      smsSent: Boolean(smsResult.sent),
      smsNote: smsResult.reason || ""
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

/**
 * 發送簡訊給家長手機
 */
function sendParentSms(data, refId) {
  const digits = String(data.phone || "").replace(/[^\d]/g, "");
  // 僅支援台灣手機門號（09 開頭共 10 碼，或 8869 開頭）
  let localMobile = "";
  if (/^09\d{8}$/.test(digits)) {
    localMobile = digits;
  } else if (/^8869\d{8}$/.test(digits)) {
    localMobile = "0" + digits.slice(3);
  } else {
    return { sent: false, skipped: true, reason: "連絡電話非台灣手機門號，略過簡訊" };
  }

  const smsText = `【${CONFIG.SHOP_NAME}】${data.parentName}您好，已收到${data.studentName}的試聽預約！課程：${data.course}，時間：${data.bookingDate} ${data.bookingTime}，編號：${refId}。地址：${CONFIG.SHOP_ADDRESS}，電話：${CONFIG.SHOP_PHONE}`;

  if (CONFIG.SMS_PROVIDER === "mitake") {
    if (!CONFIG.MITAKE_USERNAME || !CONFIG.MITAKE_PASSWORD) {
      return { sent: false, skipped: true, reason: "尚未設定三竹簡訊帳號密碼" };
    }
    const url = "https://smsapi.mitake.com.tw/api/mtk/SmSend?CharsetURL=UTF-8";
    const payload =
      "username=" + encodeURIComponent(CONFIG.MITAKE_USERNAME) +
      "&password=" + encodeURIComponent(CONFIG.MITAKE_PASSWORD) +
      "&dstaddr=" + encodeURIComponent(localMobile) +
      "&smbody=" + encodeURIComponent(smsText);

    const response = UrlFetchApp.fetch(url, {
      method: "post",
      contentType: "application/x-www-form-urlencoded",
      payload: payload,
      muteHttpExceptions: true
    });
    const text = response.getContentText();
    const ok = text.indexOf("statuscode=1") !== -1 || text.indexOf("statuscode=0") !== -1;
    return {
      sent: ok,
      skipped: false,
      reason: ok ? "三竹簡訊已送出" : `三竹簡訊回應異常：${text.slice(0, 80)}`
    };
  }

  if (CONFIG.SMS_PROVIDER === "twilio") {
    if (!CONFIG.TWILIO_ACCOUNT_SID || !CONFIG.TWILIO_AUTH_TOKEN || !CONFIG.TWILIO_FROM_NUMBER) {
      return { sent: false, skipped: true, reason: "尚未設定 Twilio 金鑰或發送門號" };
    }
    const e164 = "+886" + localMobile.slice(1);
    const url = `https://api.twilio.com/2010-04-01/Accounts/${CONFIG.TWILIO_ACCOUNT_SID}/Messages.json`;
    const auth = Utilities.base64Encode(`${CONFIG.TWILIO_ACCOUNT_SID}:${CONFIG.TWILIO_AUTH_TOKEN}`);
    const response = UrlFetchApp.fetch(url, {
      method: "post",
      headers: { Authorization: `Basic ${auth}` },
      payload: {
        To: e164,
        From: CONFIG.TWILIO_FROM_NUMBER,
        Body: smsText
      },
      muteHttpExceptions: true
    });
    const code = response.getResponseCode();
    return {
      sent: code >= 200 && code < 300,
      skipped: false,
      reason: code >= 200 && code < 300 ? "Twilio 簡訊已送出" : `Twilio HTTP ${code}`
    };
  }

  return { sent: false, skipped: true, reason: `不支援的簡訊商：${CONFIG.SMS_PROVIDER}` };
}

function parseTaipeiDateTime(dateStr, timeStr) {
  const normalizedTime = String(timeStr).trim();
  return new Date(`${String(dateStr).trim()}T${normalizedTime}:00+08:00`);
}

function escHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function htmlRow(label, value) {
  return `<tr>
    <td style="padding:8px 12px;border-bottom:1px solid #e5eaed;color:#5b6268;width:130px;font-weight:600;">${label}</td>
    <td style="padding:8px 12px;border-bottom:1px solid #e5eaed;color:#2d3134;">${escHtml(value)}</td>
  </tr>`;
}

function buildShopEmailHtml(refId, d, eventId) {
  return `
    <div style="font-family:'Noto Sans TC',Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e1e6e9;border-radius:10px;overflow:hidden;">
      <div style="background:#008ba3;color:#ffffff;padding:18px 22px;">
        <h2 style="margin:0;font-size:18px;">${escHtml(CONFIG.SHOP_NAME)} — 收到新的試聽預約</h2>
        <p style="margin:6px 0 0;font-size:13px;opacity:0.92;">預約編號：${escHtml(refId)}（已同步標記至 Google 行事曆）</p>
      </div>
      <div style="padding:18px 22px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRow("想要試聽課程", d.course)}
          ${htmlRow("預約日期與時間", `${d.bookingDate} ${d.bookingTime}`)}
          ${htmlRow("家長姓名", d.parentName)}
          ${htmlRow("連絡電話", d.phone)}
          ${htmlRow("電子郵件", d.email)}
          ${htmlRow("地址", d.address)}
          ${htmlRow("學生姓名", d.studentName)}
          ${htmlRow("學生性別", d.studentGender)}
          ${htmlRow("出生日期", d.birthDate)}
          ${htmlRow("學校名稱", d.schoolName)}
        </table>
        <p style="margin:16px 0 0;font-size:12px;color:#5b6268;">
          直接回覆此信件即可聯絡家長（Reply-To 已設為家長信箱）。<br/>
          行事曆事件 ID：${escHtml(eventId)}
        </p>
      </div>
    </div>
  `;
}

function buildParentEmailHtml(refId, d) {
  return `
    <div style="font-family:'Noto Sans TC',Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e1e6e9;border-radius:10px;overflow:hidden;">
      <div style="background:#b89149;color:#ffffff;padding:18px 22px;">
        <h2 style="margin:0;font-size:18px;">${escHtml(CONFIG.SHOP_NAME)} — 試聽預約確認</h2>
        <p style="margin:6px 0 0;font-size:13px;opacity:0.95;">${escHtml(d.parentName)} 您好，我們已收到您的試聽預約！</p>
      </div>
      <div style="padding:18px 22px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRow("預約編號", refId)}
          ${htmlRow("試聽課程", d.course)}
          ${htmlRow("預約時間", `${d.bookingDate} ${d.bookingTime}`)}
          ${htmlRow("學生姓名", d.studentName)}
          ${htmlRow("教室地址", CONFIG.SHOP_ADDRESS)}
          ${htmlRow("洽詢專線", CONFIG.SHOP_PHONE)}
        </table>
        <div style="margin-top:16px;padding:12px 14px;background:#f5f9fa;border-radius:8px;font-size:13px;color:#2d3134;line-height:1.6;">
          <strong>行前小提醒：</strong><br/>
          • 建議提前 10 分鐘報到，讓孩子先熟悉教室環境。<br/>
          • 器樂課程皆備有公用樂器與教具，試聽無需自備。<br/>
          • 舞蹈與空中瑜珈請穿著輕便彈性運動服裝並攜帶水壺。<br/>
          • 若需調整時段，請直接回覆此信或致電 ${escHtml(CONFIG.SHOP_PHONE)}。
        </div>
      </div>
    </div>
  `;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * 首次設定測試用函式
 */
function testAuthorizeAndSend() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        refId: "LSY-TEST01",
        course: "古典鋼琴",
        bookingDate: Utilities.formatDate(
          new Date(Date.now() + 86400000),
          CONFIG.TIMEZONE,
          "yyyy-MM-dd"
        ),
        bookingTime: "15:30",
        parentName: "測試家長",
        phone: "0912-345-678",
        email: CONFIG.SHOP_EMAIL,
        address: CONFIG.SHOP_ADDRESS,
        studentName: "測試學生",
        studentGender: "女",
        birthDate: "2018-05-12",
        schoolName: "豐原國小"
      })
    }
  });
  Logger.log(res.getContent());
}
