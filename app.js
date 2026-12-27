/* 林欣怡音樂創藝 — 前端互動邏輯（課程/師資篩選、11 欄位預約試聽表單驗證與本機紀錄） */

(function () {
  "use strict";

  const LEGACY_STORAGE_KEY = "lsymusic_trial_bookings_v1";
  const data = window.SITE_DATA;
  // 僅暫存於本次瀏覽記憶體，每次重新開啟或重新整理網頁皆自動歸零，避免共用裝置外洩個資
  let sessionBookings = [];
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // 忽略隱私模式儲存限制
  }

  // 參數化白名單（由 data.js 統一來源產生，不接受清單以外的值）
  const ALLOWED_COURSES = new Set(data.courses.map((c) => c.name));
  const ALLOWED_TIME_SLOTS = new Set(data.timeSlots);
  const BOOKING_RULES = data.bookingRules || {
    allowedGenders: ["男", "女", "不願透露"],
    maxFutureBookingDays: 180,
    minBirthYear: 1920,
    maxLengths: {
      parentName: 40,
      studentName: 40,
      phone: 20,
      email: 100,
      address: 150,
      schoolName: 60
    }
  };
  const ALLOWED_GENDERS = new Set(BOOKING_RULES.allowedGenders);
  const WEEKDAY_NAMES = {
    1: "週一",
    2: "週二",
    3: "週三",
    4: "週四",
    5: "週五",
    6: "週六",
    7: "週日"
  };

  // 從 Google 試算表同步下來的即時班表快取
  let remoteTeacherSchedules = [];
  let availabilityFetchSeq = 0;
  let isFetchingSchedules = false;
  let isFetchingSingleTeacher = false;

  async function loadSingleTeacherSchedule(teacherName) {
    const endpoint = (data.bookingEndpoint || "").trim();
    if (!endpoint || !teacherName || teacherName === "不指定" || isFetchingSingleTeacher) return;
    isFetchingSingleTeacher = true;
    try {
      const res = await fetch(
        `${endpoint}?action=teacher&name=${encodeURIComponent(teacherName)}&_t=${Date.now()}`,
        { cache: "no-store" }
      );
      const json = await res.json();
      if (json && json.ok && json.teacher) {
        const idx = remoteTeacherSchedules.findIndex((t) => t.name === teacherName);
        if (idx >= 0) {
          remoteTeacherSchedules[idx] = json.teacher;
        } else {
          remoteTeacherSchedules.push(json.teacher);
        }
        // 即時更新該老師在下拉選單的星期文字、下方提示列與彈窗
        const select = document.getElementById("teacher");
        if (select) {
          const opt = Array.from(select.options).find((o) => o.value === teacherName);
          if (opt) {
            const dayText =
              json.teacher.weekdays && json.teacher.weekdays.length > 0
                ? `（${formatWeekdays(json.teacher.weekdays)}）`
                : "";
            opt.textContent = `${json.teacher.name}${dayText}`;
          }
        }
        updateTeacherScheduleHint();
        if (currentModalTeacher && currentModalTeacher.name === teacherName) {
          updateTeacherModalSchedule(teacherName);
        }
      }
    } catch {
      // 忽略暫時性連線錯誤
    } finally {
      isFetchingSingleTeacher = false;
    }
  }

  function formatWeekdays(days) {
    if (!Array.isArray(days) || days.length === 0) return "暫無排班";
    return days.map((d) => WEEKDAY_NAMES[d] || "").filter(Boolean).join("、");
  }

  function updateTeacherScheduleHint() {
    const hintEl = document.getElementById("teacherScheduleHint");
    const teacherVal = document.getElementById("teacher")?.value || "不指定";
    if (!hintEl) return;

    if (!teacherVal || teacherVal === "不指定") {
      hintEl.dataset.tone = "";
      hintEl.textContent =
        remoteTeacherSchedules.length > 0 ? "已自動同步試算表最新課表" : "";
      return;
    }

    const sched = remoteTeacherSchedules.find((s) => s.name === teacherVal);
    if (!sched) {
      hintEl.dataset.tone = "";
      hintEl.textContent = "";
      return;
    }

    if (sched.scheduleSummary) {
      hintEl.dataset.tone = "";
      hintEl.textContent = `最新可約：${sched.scheduleSummary}`;
    } else if (sched.weekdays && sched.weekdays.length > 0) {
      hintEl.dataset.tone = "";
      hintEl.textContent = `最新可約：${formatWeekdays(sched.weekdays)}`;
    } else {
      hintEl.dataset.tone = "warn";
      hintEl.textContent = "目前此老師暫無開放時段";
    }
  }

  async function loadRemoteTeacherSchedules(forceFresh) {
    const endpoint = (data.bookingEndpoint || "").trim();
    if (!endpoint || isFetchingSchedules) return;
    isFetchingSchedules = true;
    try {
      const freshParam = forceFresh ? "&fresh=1" : "";
      const res = await fetch(`${endpoint}?action=schedule${freshParam}&_t=${Date.now()}`, {
        cache: "no-store"
      });
      const json = await res.json();
      if (json && json.ok && Array.isArray(json.teachers)) {
        remoteTeacherSchedules = json.teachers;
        populateTeacherSelect(document.getElementById("course")?.value || "");
        updateTeacherScheduleHint();
        // 若老師介紹彈窗正開著，立即更新裡面的「可預約時間」
        if (currentModalTeacher) {
          updateTeacherModalSchedule(currentModalTeacher.name);
        }
        // 若預約表單已選日期，同步刷新可預約時段，不需重選老師
        if (document.getElementById("bookingDate")?.value) {
          refreshAvailableSlots();
        }
      }
    } catch {
      // 尚未更新後端或離線時自動維持預設行為
    } finally {
      isFetchingSchedules = false;
    }
  }

  function updateTeacherModalSchedule(teacherName) {
    const schedRowEl = document.getElementById("teacherModalScheduleRow");
    const schedEl = document.getElementById("teacherModalSchedule");
    if (!schedRowEl || !schedEl) return;
    const liveSched = remoteTeacherSchedules.find((s) => s.name === teacherName);
    if (liveSched && (liveSched.scheduleSummary || liveSched.weekdays.length > 0)) {
      schedRowEl.hidden = false;
      if (liveSched.scheduleSummary) {
        schedEl.textContent = liveSched.scheduleSummary;
      } else {
        const daysStr = formatWeekdays(liveSched.weekdays);
        const timeStr = liveSched.slots.length > 0 ? liveSched.slots.join("、") : "依教室安排";
        schedEl.textContent = `${daysStr}｜${timeStr}`;
      }
    } else {
      schedRowEl.hidden = true;
    }
  }

  function populateTeacherSelect(selectedCourse, preferredTeacher) {
    const select = document.getElementById("teacher");
    if (!select) return;
    const prevValue = preferredTeacher !== undefined ? preferredTeacher : select.value;

    const sourceList =
      remoteTeacherSchedules.length > 0
        ? remoteTeacherSchedules.map((rt) => {
            const localMeta = data.teachers.find((t) => t.name === rt.name);
            // 合併試算表課程與本機完整課程對應，確保 22 門課皆能準確篩選出老師
            const mergedCourses = Array.from(
              new Set([
                ...(Array.isArray(rt.courses) ? rt.courses : []),
                ...(localMeta && Array.isArray(localMeta.courses) ? localMeta.courses : [])
              ])
            );
            return { ...rt, courses: mergedCourses };
          })
        : data.teachers.map((t) => ({
            name: t.name,
            courses: Array.isArray(t.courses) ? t.courses : t.bookCourse ? [t.bookCourse] : [],
            weekdays: [],
            slots: []
          }));

    const matching = selectedCourse
      ? sourceList.filter((t) => t.courses.includes(selectedCourse))
      : sourceList;
    const displayList = matching.length > 0 ? matching : sourceList;

    const desiredOptions = [
      { value: "不指定", text: "不指定（由教室安排）" },
      ...displayList.map((t) => {
        const dayText =
          t.weekdays && t.weekdays.length > 0 ? `（${formatWeekdays(t.weekdays)}）` : "";
        return { value: t.name, text: `${t.name}${dayText}` };
      })
    ];

    // 若選項結構相同則「原地更新文字」，避免重建 DOM 閃爍或收合下拉選單
    const existingOpts = Array.from(select.options);
    const sameOrder =
      existingOpts.length === desiredOptions.length &&
      existingOpts.every((opt, idx) => opt.value === desiredOptions[idx].value);

    if (sameOrder) {
      existingOpts.forEach((opt, idx) => {
        if (opt.textContent !== desiredOptions[idx].text) {
          opt.textContent = desiredOptions[idx].text;
        }
      });
    } else {
      select.innerHTML = "";
      desiredOptions.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.value;
        opt.textContent = item.text;
        select.appendChild(opt);
      });
    }

    if (prevValue && Array.from(select.options).some((o) => o.value === prevValue)) {
      select.value = prevValue;
    } else {
      select.value = "不指定";
    }
    updateTeacherScheduleHint();
  }

  function renderTimeSlotOptions(slots, selectedVal) {
    const timeSelect = document.getElementById("bookingTime");
    if (!timeSelect) return;
    const prev = selectedVal !== undefined ? selectedVal : timeSelect.value;
    timeSelect.innerHTML = `<option value="">請選擇時段</option>`;
    slots.forEach((slot) => {
      const opt = document.createElement("option");
      opt.value = slot.time;
      opt.disabled = !slot.available;
      opt.textContent = slot.available
        ? slot.time
        : `${slot.time}（${slot.reason || "已約滿"}）`;
      timeSelect.appendChild(opt);
    });
    if (prev && Array.from(timeSelect.options).some((o) => o.value === prev && !o.disabled)) {
      timeSelect.value = prev;
    }
  }

  async function refreshAvailableSlots() {
    const dateVal = document.getElementById("bookingDate")?.value || "";
    const teacherVal = document.getElementById("teacher")?.value || "不指定";
    const hintEl = document.getElementById("slotStatusHint");
    const defaultSlots = data.timeSlots.map((t) => ({ time: t, available: true, reason: "" }));

    if (!dateVal) {
      renderTimeSlotOptions(defaultSlots);
      if (hintEl) {
        hintEl.textContent = "";
        hintEl.dataset.tone = "";
      }
      return;
    }

    const endpoint = (data.bookingEndpoint || "").trim();
    if (!endpoint) {
      renderTimeSlotOptions(defaultSlots);
      return;
    }

    const seq = ++availabilityFetchSeq;
    if (hintEl) {
      hintEl.dataset.tone = "";
      hintEl.textContent = "正在查詢即時可預約時段…";
    }

    try {
      const url = `${endpoint}?action=availability&date=${encodeURIComponent(
        dateVal
      )}&teacher=${encodeURIComponent(teacherVal)}&_t=${Date.now()}`;
      const res = await fetch(url, { cache: "no-store" });
      const json = await res.json();
      if (seq !== availabilityFetchSeq) return;

      if (!json || !json.ok || !Array.isArray(json.slots)) {
        renderTimeSlotOptions(defaultSlots);
        if (hintEl) hintEl.textContent = "";
        return;
      }

      if (json.isWorkingDay === false) {
        renderTimeSlotOptions([]);
        if (hintEl) {
          hintEl.dataset.tone = "warn";
          hintEl.textContent = `${teacherVal} 這天沒有排課（可約：${formatWeekdays(
            json.teacherWeekdays
          )}），請換選其他日期。`;
        }
        return;
      }

      renderTimeSlotOptions(json.slots);
      const openCount = json.slots.filter((s) => s.available).length;
      if (hintEl) {
        if (openCount === 0) {
          hintEl.dataset.tone = "warn";
          hintEl.textContent = "這天時段皆已約滿，請改選其他日期或老師。";
        } else {
          hintEl.dataset.tone = "";
          hintEl.textContent =
            teacherVal !== "不指定"
              ? `${teacherVal} 此日尚有 ${openCount} 個可預約時段`
              : `此日共有 ${openCount} 個可預約時段`;
        }
      }
    } catch {
      if (seq !== availabilityFetchSeq) return;
      renderTimeSlotOptions(defaultSlots);
      if (hintEl) hintEl.textContent = "";
    }
  }

  function sanitizeSingleLine(value, maxLen) {
    // 移除控制字元與換行字元（防止標頭注入與異常字元），並限制最大長度
    const cleaned = String(value ?? "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return typeof maxLen === "number" ? cleaned.slice(0, maxLen) : cleaned;
  }

  function calculateAge(birthDateISO) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDateISO || "")) return null;
    const [y, m, d] = birthDateISO.split("-").map(Number);
    const today = new Date();
    let age = today.getFullYear() - y;
    const monthDiff = today.getMonth() + 1 - m;
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
      age -= 1;
    }
    return age >= 0 && age <= 120 ? age : null;
  }

  function getAgeStageLabel(age) {
    if (age === null) return "";
    const stages = BOOKING_RULES.ageStages || [
      { maxAge: 2, label: "嬰幼兒" },
      { maxAge: 5, label: "學齡前幼兒" },
      { maxAge: 11, label: "國小學童" },
      { maxAge: 17, label: "青少年" },
      { maxAge: 120, label: "成人" }
    ];
    const matched = stages.find((s) => age <= s.maxAge);
    return matched ? matched.label : "";
  }

  /**
   * 依出生日期即時計算年齡，並預留「依年齡篩選適合課程」擴充點
   * （待收到教室完整各課程年齡規範後，在 data.js 設定 minAge/maxAge 並開啟 enforceAgeFilter 即可生效）
   */
  function updateStudentAgeDisplay() {
    const birthVal = document.getElementById("birthDate")?.value || "";
    const hintEl = document.getElementById("studentAgeHint");
    const age = calculateAge(birthVal);

    if (hintEl) {
      if (age === null) {
        hintEl.dataset.tone = "";
        hintEl.textContent = "";
      } else {
        const stage = getAgeStageLabel(age);
        hintEl.dataset.tone = "";
        hintEl.textContent = `計算年齡：${age} 歲${stage ? `（${stage}）` : ""}`;
      }
    }

    if (BOOKING_RULES.enforceAgeFilter && age !== null) {
      populateCourseSelectForAge(age);
    }
  }

  function populateCourseSelectForAge(age) {
    const courseSelect = document.getElementById("course");
    if (!courseSelect) return;
    const prev = courseSelect.value;
    courseSelect.innerHTML = `<option value="">請選擇課程</option>`;
    const groups = data.courseCategories.filter((c) => c.id !== "all");
    groups.forEach((group) => {
      const matchingCourses = data.courses.filter((c) => {
        if (c.category !== group.id) return false;
        if (age !== null && BOOKING_RULES.enforceAgeFilter) {
          if (typeof c.minAge === "number" && age < c.minAge) return false;
          if (typeof c.maxAge === "number" && age > c.maxAge) return false;
        }
        return true;
      });
      if (matchingCourses.length === 0) return;
      const optgroup = document.createElement("optgroup");
      optgroup.label = group.label;
      matchingCourses.forEach((course) => {
        const opt = document.createElement("option");
        opt.value = course.name;
        opt.textContent = `${course.name}（${course.target}）`;
        optgroup.appendChild(opt);
      });
      courseSelect.appendChild(optgroup);
    });
    if (prev && Array.from(courseSelect.options).some((o) => o.value === prev)) {
      courseSelect.value = prev;
    }
  }

  function addDaysISO(baseISO, days) {
    const dt = new Date(`${baseISO}T00:00:00`);
    dt.setDate(dt.getDate() + days);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const SPACE_ICONS = {
    piano: "🎹",
    drum: "🥁",
    dance: "💃",
    blocks: "🧱"
  };

  /* ========== 工具函式 ========== */
  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function generateRefId() {
    const stamp = Date.now().toString(36).toUpperCase().slice(-5);
    const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
    return `LSY-${stamp}${rand}`;
  }

  function loadBookings() {
    return sessionBookings;
  }

  function saveBookings(list) {
    sessionBookings = Array.isArray(list) ? list : [];
  }

  /**
   * 預約提交函式
   * - 必定儲存一份紀錄至瀏覽器 localStorage
   * - 若已在 data.js 設定 bookingEndpoint（Google Apps Script 部署網址），
   *   會自動以 POST 送出，由後端寄送店家 Gmail 並標記於 Google 行事曆。
   */
  async function submitBooking(payload) {
    const record = {
      refId: generateRefId(),
      createdAt: new Date().toLocaleString("zh-TW", { hour12: false }),
      ...payload
    };

    const existing = loadBookings();
    existing.unshift(record);
    saveBookings(existing);

    const endpoint = (data.bookingEndpoint || "").trim();
    if (!endpoint) {
      return { record, remoteStatus: "demo", errorMessage: "" };
    }

    try {
      // 使用 text/plain 避免觸發 Google Apps Script 不支援的 CORS preflight OPTIONS 請求
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record)
      });

      const result = await res.json();
      if (result && result.ok) {
        // 以伺服器端安全產生的預約編號同步更新本機紀錄
        if (result.refId) {
          record.refId = result.refId;
          const updatedList = loadBookings();
          if (updatedList.length > 0) {
            updatedList[0].refId = result.refId;
            saveBookings(updatedList);
          }
        }
        return {
          record,
          remoteStatus: "sent",
          errorMessage: "",
          meta: {
            parentEmailSent: Boolean(result.parentEmailSent)
          }
        };
      }
      return {
        record,
        remoteStatus: "error",
        errorMessage: (result && result.error) || "後端回應異常",
        meta: {}
      };
    } catch (err) {
      return {
        record,
        remoteStatus: "error",
        errorMessage: err && err.message ? err.message : "無法連線至預約通知服務",
        meta: {}
      };
    }
  }

  /* ========== 渲染：教室環境 ========== */
  function renderSpaces() {
    const el = document.getElementById("spaceGrid");
    if (!el) return;
    el.innerHTML = data.spaces
      .map(
        (space) => `
        <article class="space-card">
          <div class="space-icon" aria-hidden="true">${SPACE_ICONS[space.icon] || "♪"}</div>
          <h4>${escapeHtml(space.title)}</h4>
          <p>${escapeHtml(space.desc)}</p>
        </article>`
      )
      .join("");
  }

  /* ========== 渲染：課程篩選與卡片 ========== */
  let activeCourseCategory = "all";

  function renderCourseFilters() {
    const bar = document.getElementById("courseFilters");
    if (!bar) return;
    bar.innerHTML = data.courseCategories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat.id === activeCourseCategory ? "active" : ""}"
          data-category="${escapeHtml(cat.id)}"
          role="tab"
          aria-selected="${cat.id === activeCourseCategory}"
        >
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCourseCategory = btn.dataset.category;
        renderCourseFilters();
        renderCourses();
      });
    });
  }

  function renderCourses() {
    const grid = document.getElementById("courseGrid");
    if (!grid) return;
    const filtered =
      activeCourseCategory === "all"
        ? data.courses
        : data.courses.filter((c) => c.category === activeCourseCategory);

    grid.innerHTML = filtered
      .map(
        (course) => `
        <article class="course-card">
          <div class="course-top">
            <span class="badge ${course.category === "music" ? "badge-teal" : "badge-gold"}">
              ${escapeHtml(course.categoryLabel)}
            </span>
            <span class="course-format">${escapeHtml(course.format)}</span>
          </div>
          <h3>${escapeHtml(course.name)}</h3>
          <div class="course-target">適合對象：${escapeHtml(course.target)}</div>
          <p class="course-desc">${escapeHtml(course.desc)}</p>
          <button
            type="button"
            class="btn btn-outline-teal btn-sm"
            data-book-course="${escapeHtml(course.name)}"
          >
            預約此課程
          </button>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-book-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const courseName = btn.dataset.bookCourse;
        const select = document.getElementById("course");
        showBookingFormView();
        if (select) {
          select.value = courseName;
          clearFieldError("course");
        }
        populateTeacherSelect(courseName);
        refreshAvailableSlots();
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => document.getElementById("bookingDate")?.focus(), 450);
      });
    });
  }

  /* ========== 渲染：師資篩選與卡片 ========== */
  let activeTeacherCategory = "all";

  function renderTeacherFilters() {
    const bar = document.getElementById("teacherFilters");
    if (!bar) return;
    bar.innerHTML = data.teacherCategories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat.id === activeTeacherCategory ? "active" : ""}"
          data-category="${escapeHtml(cat.id)}"
          role="tab"
          aria-selected="${cat.id === activeTeacherCategory}"
        >
          ${escapeHtml(cat.label)}
        </button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTeacherCategory = btn.dataset.category;
        renderTeacherFilters();
        renderTeachers();
      });
    });
  }

  const TEACHER_CATEGORY_LABELS = {
    music: { label: "音樂師資", badgeClass: "badge-teal" },
    dance: { label: "舞蹈師資", badgeClass: "badge-gold" },
    lego: { label: "積木樂高師資", badgeClass: "badge-gold" }
  };

  function buildAvatarContent(t) {
    if (t.avatar) {
      return `<img src="${escapeHtml(t.avatar)}" alt="${escapeHtml(t.name)}" loading="lazy" />`;
    }
    return escapeHtml(t.initials);
  }

  function wireAvatarFallbacks(root) {
    root.querySelectorAll(".teacher-avatar img, .modal-avatar img").forEach((img) => {
      img.addEventListener("error", () => {
        const parent = img.parentElement;
        if (!parent) return;
        const fallback = parent.dataset.initials || "";
        img.remove();
        parent.textContent = fallback;
      });
    });
  }

  function renderTeachers() {
    const grid = document.getElementById("teacherGrid");
    if (!grid) return;
    const filtered =
      activeTeacherCategory === "all"
        ? data.teachers
        : data.teachers.filter((t) => t.category === activeTeacherCategory);

    grid.innerHTML = filtered
      .map(
        (t) => `
        <button
          type="button"
          class="teacher-card"
          data-teacher-id="${escapeHtml(t.id)}"
          aria-label="查看 ${escapeHtml(t.name)} 的詳細介紹"
        >
          <div
            class="teacher-avatar"
            data-category="${escapeHtml(t.category)}"
            data-initials="${escapeHtml(t.initials)}"
          >
            ${buildAvatarContent(t)}
          </div>
          <h3>${escapeHtml(t.name)}</h3>
          <p>${escapeHtml(t.role)}</p>
          <span class="teacher-more">查看介紹 ›</span>
        </button>`
      )
      .join("");

    wireAvatarFallbacks(grid);

    grid.querySelectorAll("[data-teacher-id]").forEach((btn) => {
      btn.addEventListener("click", () => openTeacherModal(btn.dataset.teacherId));
    });
  }

  /* ========== 師資詳細介紹彈窗 ========== */
  let currentModalTeacher = null;

  function openTeacherModal(teacherId) {
    const teacher = data.teachers.find((t) => t.id === teacherId);
    const modal = document.getElementById("teacherModal");
    if (!teacher || !modal) return;

    currentModalTeacher = teacher;
    const avatarEl = document.getElementById("teacherModalAvatar");
    const catEl = document.getElementById("teacherModalCategory");
    const nameEl = document.getElementById("teacherModalName");
    const roleEl = document.getElementById("teacherModalRole");
    const eduEl = document.getElementById("teacherModalEducation");
    const subEl = document.getElementById("teacherModalSubjects");
    const schedRowEl = document.getElementById("teacherModalScheduleRow");
    const schedEl = document.getElementById("teacherModalSchedule");
    const bioEl = document.getElementById("teacherModalBio");
    const catMeta = TEACHER_CATEGORY_LABELS[teacher.category] || {
      label: "專業師資",
      badgeClass: "badge-teal"
    };

    if (avatarEl) {
      avatarEl.dataset.category = teacher.category;
      avatarEl.dataset.initials = teacher.initials;
      avatarEl.innerHTML = buildAvatarContent(teacher);
      wireAvatarFallbacks(modal);
    }
    if (catEl) {
      catEl.className = `badge ${catMeta.badgeClass}`;
      catEl.textContent = catMeta.label;
    }
    if (nameEl) nameEl.textContent = teacher.name;
    if (roleEl) roleEl.textContent = teacher.role;
    if (eduEl) eduEl.textContent = teacher.education || "專業師資背景";
    if (subEl) subEl.textContent = teacher.subjects || teacher.role;
    updateTeacherModalSchedule(teacher.name);
    loadSingleTeacherSchedule(teacher.name);
    if (bioEl) bioEl.textContent = teacher.bio || "詳細經歷歡迎洽詢教室。";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("teacherModalClose")?.focus();
  }

  function closeTeacherModal() {
    const modal = document.getElementById("teacherModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    currentModalTeacher = null;
  }

  function setupTeacherModal() {
    const modal = document.getElementById("teacherModal");
    if (!modal) return;

    document.getElementById("teacherModalClose")?.addEventListener("click", closeTeacherModal);
    document.getElementById("teacherModalCloseBtn")?.addEventListener("click", closeTeacherModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeTeacherModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeTeacherModal();
    });

    document.getElementById("teacherModalBookBtn")?.addEventListener("click", () => {
      const courseName = currentModalTeacher?.bookCourse || "";
      const teacherName = currentModalTeacher?.name || "不指定";
      closeTeacherModal();
      showBookingFormView();
      const select = document.getElementById("course");
      if (select && courseName) {
        select.value = courseName;
        clearFieldError("course");
      }
      populateTeacherSelect(courseName, teacherName);
      refreshAvailableSlots();
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("bookingDate")?.focus(), 450);
    });
  }

  /* ========== 渲染：最新消息、相簿與影片（全站內互動瀏覽，不跳回原站） ========== */
  function renderActivities() {
    const newsList = document.getElementById("newsList");
    if (newsList) {
      newsList.innerHTML = data.news
        .map(
          (item) => `
          <li class="news-item">
            <button type="button" class="news-btn" data-news-id="${escapeHtml(item.id)}">
              <div class="news-meta">
                <span class="news-tag">${escapeHtml(item.tag)}</span>
                <time>${escapeHtml(item.date)}</time>
              </div>
              <span class="news-title">${escapeHtml(item.title)}</span>
              <p>${escapeHtml(item.summary)}</p>
            </button>
          </li>`
        )
        .join("");

      newsList.querySelectorAll("[data-news-id]").forEach((btn) => {
        btn.addEventListener("click", () => openNewsModal(btn.dataset.newsId));
      });
    }

    const albumGrid = document.getElementById("albumGrid");
    if (albumGrid) {
      albumGrid.innerHTML = data.albums
        .map((album) => {
          const coverStyle = album.photos?.[0]
            ? `style="background-image:url('${escapeHtml(album.photos[0])}')"`
            : "";
          return `
          <button
            type="button"
            class="album-item"
            data-theme="${escapeHtml(album.theme)}"
            data-album-id="${escapeHtml(album.id)}"
            ${coverStyle}
          >
            <span>${escapeHtml(album.date)}・${escapeHtml(album.count)}</span>
            <strong>${escapeHtml(album.title)}</strong>
          </button>`;
        })
        .join("");

      albumGrid.querySelectorAll("[data-album-id]").forEach((btn) => {
        btn.addEventListener("click", () => openAlbumModal(btn.dataset.albumId));
      });
    }

    const videoGrid = document.getElementById("videoGrid");
    if (videoGrid) {
      videoGrid.innerHTML = data.videos
        .map(
          (video) => `
          <button
            type="button"
            class="video-item"
            data-video-id="${escapeHtml(video.id)}"
          >
            <span class="video-play" aria-hidden="true">▶</span>
            <div>
              <strong>${escapeHtml(video.title)}</strong>
              <span>${escapeHtml(video.label)}</span>
            </div>
          </button>`
        )
        .join("");

      videoGrid.querySelectorAll("[data-video-id]").forEach((btn) => {
        btn.addEventListener("click", () => openVideoModal(btn.dataset.videoId));
      });
    }
  }

  /* ========== 站內內容彈窗（最新消息／活動相簿／活動影片）與相片大圖 ========== */
  let lightboxState = { photos: [], index: 0, title: "" };

  function jumpToBookingWithCourse(courseName) {
    closeContentModal();
    showBookingFormView();
    const select = document.getElementById("course");
    if (select && courseName) {
      select.value = courseName;
      clearFieldError("course");
    }
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("bookingDate")?.focus(), 450);
  }

  function showContentModal({ badge, title, meta, bodyHtml, actionsHtml }) {
    const modal = document.getElementById("contentModal");
    if (!modal) return;
    const badgeEl = document.getElementById("contentModalBadge");
    const titleEl = document.getElementById("contentModalTitle");
    const metaEl = document.getElementById("contentModalMeta");
    const bodyEl = document.getElementById("contentModalBody");
    const actionsEl = document.getElementById("contentModalActions");

    if (badgeEl) badgeEl.textContent = badge || "";
    if (titleEl) titleEl.textContent = title || "";
    if (metaEl) metaEl.textContent = meta || "";
    if (bodyEl) bodyEl.innerHTML = bodyHtml || "";
    if (actionsEl) actionsEl.innerHTML = actionsHtml || "";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("contentModalClose")?.focus();
  }

  function closeContentModal() {
    const modal = document.getElementById("contentModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    // 清空 body 確保嵌入的 YouTube 影片立即停止播放
    const bodyEl = document.getElementById("contentModalBody");
    if (bodyEl) bodyEl.innerHTML = "";
    if (document.getElementById("teacherModal")?.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openNewsModal(newsId) {
    const item = data.news.find((n) => n.id === newsId);
    if (!item) return;

    const parts = [`<p class="news-detail-text">${escapeHtml(item.body || item.summary)}</p>`];
    if (item.youtubeId) {
      parts.push(`
        <div class="video-embed-wrap">
          <iframe
            src="https://www.youtube.com/embed/${escapeHtml(item.youtubeId)}"
            title="${escapeHtml(item.title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `);
    }
    if (item.image) {
      parts.push(
        `<img class="news-detail-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
      );
    }

    const actions = [];
    if (item.bookCourse) {
      actions.push(
        `<button type="button" class="btn btn-coral" data-modal-book="${escapeHtml(item.bookCourse)}">立即預約試聽「${escapeHtml(item.bookCourse)}」</button>`
      );
    }
    if (item.albumId) {
      actions.push(
        `<button type="button" class="btn btn-teal" data-modal-album="${escapeHtml(item.albumId)}">瀏覽活動相簿</button>`
      );
    }
    actions.push(`<button type="button" class="btn btn-ghost" data-modal-close>關閉</button>`);

    showContentModal({
      badge: item.tag,
      title: item.title,
      meta: `發布日期：${item.date}`,
      bodyHtml: parts.join(""),
      actionsHtml: actions.join("")
    });

    const actionsEl = document.getElementById("contentModalActions");
    actionsEl?.querySelector("[data-modal-book]")?.addEventListener("click", (e) => {
      jumpToBookingWithCourse(e.currentTarget.dataset.modalBook);
    });
    actionsEl?.querySelector("[data-modal-album]")?.addEventListener("click", (e) => {
      openAlbumModal(e.currentTarget.dataset.modalAlbum);
    });
    actionsEl?.querySelector("[data-modal-close]")?.addEventListener("click", closeContentModal);
  }

  function openAlbumModal(albumId) {
    const album = data.albums.find((a) => a.id === albumId);
    if (!album) return;

    const descHtml = album.desc
      ? `<p class="news-detail-text">${escapeHtml(album.desc)}</p>`
      : "";
    const gridHtml = `
      <div class="album-photo-grid">
        ${album.photos
          .map(
            (url, idx) => `
          <button type="button" class="album-photo-thumb" data-photo-idx="${idx}" aria-label="放大檢視第 ${idx + 1} 張照片">
            <img src="${escapeHtml(url)}" alt="${escapeHtml(album.title)} 照片 ${idx + 1}" loading="lazy" />
          </button>`
          )
          .join("")}
      </div>
    `;

    showContentModal({
      badge: "活動相簿",
      title: album.title,
      meta: `${album.date}・共 ${album.photos.length} 張精彩照片（點擊任一照片可放大檢視）`,
      bodyHtml: descHtml + gridHtml,
      actionsHtml: `<button type="button" class="btn btn-ghost" data-modal-close>關閉</button>`
    });

    const bodyEl = document.getElementById("contentModalBody");
    bodyEl?.querySelectorAll("[data-photo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(album.photos, Number(btn.dataset.photoIdx), album.title);
      });
    });
    document
      .getElementById("contentModalActions")
      ?.querySelector("[data-modal-close]")
      ?.addEventListener("click", closeContentModal);
  }

  function openVideoModal(videoId) {
    const video = data.videos.find((v) => v.id === videoId);
    if (!video) return;

    const embedHtml = `
      <div class="video-embed-wrap">
        <iframe
          src="https://www.youtube.com/embed/${escapeHtml(video.id)}?autoplay=1"
          title="${escapeHtml(video.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    `;

    showContentModal({
      badge: video.label,
      title: video.title,
      meta: "林欣怡音樂創藝・活動演出實況",
      bodyHtml: embedHtml,
      actionsHtml: `<button type="button" class="btn btn-ghost" data-modal-close>關閉</button>`
    });

    document
      .getElementById("contentModalActions")
      ?.querySelector("[data-modal-close]")
      ?.addEventListener("click", closeContentModal);
  }

  function updateLightboxView() {
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");
    const total = lightboxState.photos.length;
    if (!img || total === 0) return;
    img.src = lightboxState.photos[lightboxState.index];
    img.alt = `${lightboxState.title} 照片 ${lightboxState.index + 1}`;
    if (caption) {
      caption.textContent = `${lightboxState.title}（${lightboxState.index + 1} / ${total}）`;
    }
  }

  function openLightbox(photos, index, title) {
    const lb = document.getElementById("photoLightbox");
    if (!lb || !photos.length) return;
    lightboxState = { photos, index, title };
    updateLightboxView();
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("photoLightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
  }

  function setupContentModals() {
    const modal = document.getElementById("contentModal");
    if (modal) {
      document.getElementById("contentModalClose")?.addEventListener("click", closeContentModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeContentModal();
      });
    }

    const lb = document.getElementById("photoLightbox");
    if (lb) {
      document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
      document.getElementById("lightboxPrev")?.addEventListener("click", () => {
        const len = lightboxState.photos.length;
        if (!len) return;
        lightboxState.index = (lightboxState.index - 1 + len) % len;
        updateLightboxView();
      });
      document.getElementById("lightboxNext")?.addEventListener("click", () => {
        const len = lightboxState.photos.length;
        if (!len) return;
        lightboxState.index = (lightboxState.index + 1) % len;
        updateLightboxView();
      });
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      const lbOpen = lb && !lb.hidden;
      if (lbOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") document.getElementById("lightboxPrev")?.click();
        if (e.key === "ArrowRight") document.getElementById("lightboxNext")?.click();
        return;
      }
      if (e.key === "Escape") closeContentModal();
    });
  }

  /* ========== 初始化預約試聽表單 ========== */
  function populateBookingSelects() {
    const courseSelect = document.getElementById("course");
    if (courseSelect) {
      const groups = data.courseCategories.filter((c) => c.id !== "all");
      groups.forEach((group) => {
        const optgroup = document.createElement("optgroup");
        optgroup.label = group.label;
        data.courses
          .filter((c) => c.category === group.id)
          .forEach((course) => {
            const opt = document.createElement("option");
            opt.value = course.name;
            opt.textContent = `${course.name}（${course.target}）`;
            optgroup.appendChild(opt);
          });
        courseSelect.appendChild(optgroup);
      });
    }

    const timeSelect = document.getElementById("bookingTime");
    if (timeSelect) {
      data.timeSlots.forEach((slot) => {
        const opt = document.createElement("option");
        opt.value = slot;
        opt.textContent = slot;
        timeSelect.appendChild(opt);
      });
    }

    const today = getTodayISO();
    const maxBookingDate = addDaysISO(today, BOOKING_RULES.maxFutureBookingDays || 180);
    const bookingDate = document.getElementById("bookingDate");
    const birthDate = document.getElementById("birthDate");
    if (bookingDate) {
      bookingDate.min = today;
      bookingDate.max = maxBookingDate;
    }
    if (birthDate) {
      birthDate.min = `${BOOKING_RULES.minBirthYear || 1920}-01-01`;
      birthDate.max = today;
    }

    // 點擊日期欄位任一處即可直接彈出月曆供點選（不需瞄準右側小圖示）
    [bookingDate, birthDate].forEach((input) => {
      if (!input) return;
      input.addEventListener("click", () => {
        if (typeof input.showPicker === "function") {
          try {
            input.showPicker();
          } catch {
            // 部分瀏覽器限制時自動退回原生行為
          }
        }
      });
    });
  }

  function setFieldError(name, message) {
    const field = document.getElementById(name)?.closest(".field");
    const errEl = document.querySelector(`[data-error-for="${name}"]`);
    if (field) field.classList.add("has-error");
    if (errEl) errEl.textContent = message;
  }

  function clearFieldError(name) {
    const field = document.getElementById(name)?.closest(".field");
    const errEl = document.querySelector(`[data-error-for="${name}"]`);
    if (field) field.classList.remove("has-error");
    if (errEl) errEl.textContent = "";
  }

  function clearAllErrors() {
    document.querySelectorAll(".field.has-error").forEach((el) => el.classList.remove("has-error"));
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  }

  function validateForm(values) {
    const errors = {};
    const today = getTodayISO();
    const maxBookingDate = addDaysISO(today, BOOKING_RULES.maxFutureBookingDays || 180);
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const limits = BOOKING_RULES.maxLengths || {};

    // 白名單驗證：課程、預約時段、學生性別
    if (!values.course) {
      errors.course = "請選擇想要試聽的課程";
    } else if (!ALLOWED_COURSES.has(values.course)) {
      errors.course = "所選課程不在可預約課程清單中";
    }

    if (!values.bookingDate) {
      errors.bookingDate = "請選擇預約日期";
    } else if (!isoDateRegex.test(values.bookingDate)) {
      errors.bookingDate = "預約日期格式不正確";
    } else if (values.bookingDate < today) {
      errors.bookingDate = "預約日期不可早於今天";
    } else if (values.bookingDate > maxBookingDate) {
      errors.bookingDate = `預約日期請選擇 ${BOOKING_RULES.maxFutureBookingDays || 180} 天以內`;
    }

    if (!values.bookingTime) {
      errors.bookingTime = "請選擇預約時間";
    } else if (!ALLOWED_TIME_SLOTS.has(values.bookingTime)) {
      errors.bookingTime = "所選時段不在可預約時段清單中";
    }

    if (!values.parentName) {
      errors.parentName = "請填寫家長姓名";
    } else if (values.parentName.length > (limits.parentName || 40)) {
      errors.parentName = `家長姓名不可超過 ${limits.parentName || 40} 字`;
    }

    const phoneDigits = values.phone.replace(/[^\d]/g, "");
    if (!values.phone) {
      errors.phone = "請填寫連絡電話";
    } else if (!/^[0-9+\-\s()]+$/.test(values.phone) || phoneDigits.length < 8 || phoneDigits.length > 11) {
      errors.phone = "請輸入正確的台灣手機或市話號碼";
    }

    const emailRegex = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/;
    if (!values.email) {
      errors.email = "請填寫電子郵件";
    } else if (values.email.length > (limits.email || 100) || !emailRegex.test(values.email)) {
      errors.email = "電子郵件格式不正確";
    }

    if (!values.address) {
      errors.address = "請填寫聯絡地址";
    } else if (values.address.length > (limits.address || 150)) {
      errors.address = `聯絡地址不可超過 ${limits.address || 150} 字`;
    }

    if (!values.studentName) {
      errors.studentName = "請填寫學生姓名";
    } else if (values.studentName.length > (limits.studentName || 40)) {
      errors.studentName = `學生姓名不可超過 ${limits.studentName || 40} 字`;
    }

    if (!values.studentGender) {
      errors.studentGender = "請選擇學生性別";
    } else if (!ALLOWED_GENDERS.has(values.studentGender)) {
      errors.studentGender = "所選性別不在允許選項中";
    }

    const minBirthDate = `${BOOKING_RULES.minBirthYear || 1920}-01-01`;
    if (!values.birthDate) {
      errors.birthDate = "請選擇出生日期";
    } else if (!isoDateRegex.test(values.birthDate)) {
      errors.birthDate = "出生日期格式不正確";
    } else if (values.birthDate > today || values.birthDate < minBirthDate) {
      errors.birthDate = "請輸入合理的出生日期";
    }

    if (!values.schoolName) {
      errors.schoolName = "請填寫學校名稱（未就學請填「無」）";
    } else if (values.schoolName.length > (limits.schoolName || 60)) {
      errors.schoolName = `學校名稱不可超過 ${limits.schoolName || 60} 字`;
    }

    return errors;
  }

  function showBookingFormView() {
    const form = document.getElementById("bookingForm");
    const success = document.getElementById("bookingSuccess");
    if (form) form.hidden = false;
    if (success) success.hidden = true;
  }

  function showBookingSuccess(record, remoteStatus, errorMessage, meta = {}) {
    const form = document.getElementById("bookingForm");
    const success = document.getElementById("bookingSuccess");
    const refEl = document.getElementById("successRefId");
    const syncEl = document.getElementById("bookingSyncStatus");
    const summaryEl = document.getElementById("bookingSummary");

    if (refEl) refEl.textContent = record.refId;
    if (syncEl) {
      syncEl.hidden = false;
      syncEl.dataset.status = remoteStatus;
      if (remoteStatus === "sent") {
        const suffix = meta.parentEmailSent ? "，並已寄送家長確認信" : "";
        syncEl.textContent = `✓ 已同步寄送通知信至店家 Gmail、標記於 Google 行事曆${suffix}！`;
      } else if (remoteStatus === "error") {
        syncEl.textContent = `⚠ 本機已紀錄預約，但 Gmail／行事曆同步失敗（${errorMessage}）。請確認部署網址或直接來電 04-25221629。`;
      } else {
        syncEl.textContent =
          "ℹ 目前尚未填入 Google Apps Script 網址（展示模式）。完成 google-apps-script/README.md 設定後，送出即會自動寄信給店家 Gmail 並標記 Google 行事曆。";
      }
    }
    if (summaryEl) {
      const rows = [
        ["想要試聽課程", record.course],
        ["指定老師", record.teacher || "不指定（由教室安排）"],
        ["預約日期與時間", `${record.bookingDate} ${record.bookingTime}`],
        ["家長姓名", record.parentName],
        ["連絡電話", record.phone],
        ["電子郵件", record.email],
        ["地址", record.address],
        ["學生姓名", record.studentName],
        ["學生性別", record.studentGender],
        [
          "出生日期",
          (() => {
            const age = calculateAge(record.birthDate);
            return age !== null ? `${record.birthDate}（${age} 歲）` : record.birthDate;
          })()
        ],
        ["學校名稱", record.schoolName]
      ];
      summaryEl.innerHTML = rows
        .map(
          ([label, val]) => `
          <div class="summary-item">
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(val)}</dd>
          </div>`
        )
        .join("");
    }

    if (form) form.hidden = true;
    if (success) success.hidden = false;
    success?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function renderRecords() {
    const list = loadBookings();
    const countEl = document.getElementById("recordCount");
    const container = document.getElementById("recordsList");
    if (countEl) countEl.textContent = String(list.length);
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `<p class="records-empty">目前尚無本次瀏覽的預約紀錄。填寫上方表單送出後會暫時顯示於此，重新整理或關閉網頁即自動歸零。</p>`;
      return;
    }

    container.innerHTML = list
      .map(
        (r) => `
        <div class="record-item">
          <div><strong>${escapeHtml(r.refId)}</strong><br />${escapeHtml(r.createdAt)}</div>
          <div><strong>${escapeHtml(r.course)}</strong><br />${escapeHtml(r.bookingDate)} ${escapeHtml(r.bookingTime)}</div>
          <div>家長：${escapeHtml(r.parentName)}<br />電話：${escapeHtml(r.phone)}</div>
          <div>學生：${escapeHtml(r.studentName)}（${escapeHtml(r.studentGender)}）<br />學校：${escapeHtml(r.schoolName)}</div>
        </div>`
      )
      .join("");
  }

  function setupBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const fieldNames = [
      "studentName",
      "studentGender",
      "birthDate",
      "schoolName",
      "course",
      "teacher",
      "bookingDate",
      "bookingTime",
      "parentName",
      "phone",
      "email",
      "address"
    ];

    document.getElementById("birthDate")?.addEventListener("change", updateStudentAgeDisplay);
    document.getElementById("birthDate")?.addEventListener("input", updateStudentAgeDisplay);

    document.getElementById("course")?.addEventListener("change", (e) => {
      populateTeacherSelect(e.target.value);
      refreshAvailableSlots();
    });
    document.getElementById("teacher")?.addEventListener("change", () => {
      updateTeacherScheduleHint();
      refreshAvailableSlots();
    });
    document.getElementById("teacher")?.addEventListener("pointerdown", () => {
      loadRemoteTeacherSchedules(true);
    });
    document.getElementById("bookingDate")?.addEventListener("change", () => {
      refreshAvailableSlots();
    });

    fieldNames.forEach((name) => {
      const input = document.getElementById(name);
      if (!input) return;
      input.addEventListener("input", () => clearFieldError(name));
      input.addEventListener("change", () => clearFieldError(name));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearAllErrors();

      const limits = BOOKING_RULES.maxLengths || {};
      const values = {};
      fieldNames.forEach((name) => {
        const raw = document.getElementById(name)?.value || "";
        values[name] = sanitizeSingleLine(raw, limits[name]);
      });

      const errors = validateForm(values);
      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        errorKeys.forEach((key) => setFieldError(key, errors[key]));
        document.getElementById(errorKeys[0])?.focus();
        return;
      }

      const submitBtn = document.getElementById("submitBookingBtn");
      const originalLabel = submitBtn ? submitBtn.textContent : "送出預約試聽";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "傳送預約中…";
      }

      try {
        const { record, remoteStatus, errorMessage, meta } = await submitBooking(values);
        renderRecords();
        form.reset();
        showBookingSuccess(record, remoteStatus, errorMessage, meta);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });

    form.addEventListener("reset", () => {
      setTimeout(() => {
        clearAllErrors();
        updateStudentAgeDisplay();
      }, 0);
    });

    document.getElementById("newBookingBtn")?.addEventListener("click", () => {
      showBookingFormView();
      updateStudentAgeDisplay();
      document.getElementById("studentName")?.focus();
    });

    const recordsPanel = document.getElementById("recordsPanel");
    document.getElementById("toggleRecordsBtn")?.addEventListener("click", () => {
      if (!recordsPanel) return;
      recordsPanel.hidden = !recordsPanel.hidden;
      if (!recordsPanel.hidden) {
        recordsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    document.getElementById("openRecordsFromSuccessBtn")?.addEventListener("click", () => {
      if (!recordsPanel) return;
      recordsPanel.hidden = false;
      recordsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    document.getElementById("closeRecordsBtn")?.addEventListener("click", () => {
      if (recordsPanel) recordsPanel.hidden = true;
    });

    document.getElementById("clearRecordsBtn")?.addEventListener("click", () => {
      sessionBookings = [];
      renderRecords();
    });
  }

  /* ========== 導覽列手機選單 & 回到頂部 ========== */
  function setupNavigation() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      window.addEventListener(
        "scroll",
        () => {
          backToTop.classList.toggle("visible", window.scrollY > 420);
        },
        { passive: true }
      );
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ========== 啟動 ========== */
  renderSpaces();
  renderCourseFilters();
  renderCourses();
  renderTeacherFilters();
  renderTeachers();
  setupTeacherModal();
  renderActivities();
  setupContentModals();
  populateBookingSelects();
  populateTeacherSelect("");
  setupBookingForm();
  loadRemoteTeacherSchedules();
  renderRecords();
  setupNavigation();

  // 自動即時同步試算表：
  // 優化 1：若已選定特定老師（或開啟該老師彈窗），只讀取該老師單一分頁，速度快 3 倍！
  let lastSyncAt = 0;
  function syncLiveScheduleAndSlots(forceFresh) {
    if (document.hidden) return;
    const now = Date.now();
    if (now - lastSyncAt < 600) return;
    lastSyncAt = now;

    const selectedTeacher = document.getElementById("teacher")?.value || "不指定";
    if (currentModalTeacher) {
      loadSingleTeacherSchedule(currentModalTeacher.name);
    } else if (selectedTeacher !== "不指定") {
      loadSingleTeacherSchedule(selectedTeacher);
    } else {
      loadRemoteTeacherSchedules(Boolean(forceFresh));
    }

    if (document.getElementById("bookingDate")?.value) {
      refreshAvailableSlots();
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncLiveScheduleAndSlots(true);
  });
  window.addEventListener("focus", () => syncLiveScheduleAndSlots(true));
  window.addEventListener("pageshow", () => syncLiveScheduleAndSlots(true));
  setInterval(() => syncLiveScheduleAndSlots(true), 5000);
})();
