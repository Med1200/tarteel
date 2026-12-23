(() => {
  const { SURAHS, RECITERS, QUICK_SURAHS, JUZ_START, FALLBACK_SURAHS } = window.TARTEEL_DATA;

  const STORAGE_KEY = "tarteel_quran_state_v1";
  const THEMES = ["parchment", "light", "dark"];
  const THEME_LABELS = {
    parchment: "المظهر الدافئ",
    light: "المظهر النقي",
    dark: "المظهر الليلي"
  };
  const REPEAT_OPTIONS = [1, 3, 5, Infinity];
  const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

  // حالة التطبيق
  const state = {
    surahNumber: 1,
    verses: [],
    loading: false,
    offlineFallback: false,
    viewMode: "verses", // 'verses' | 'mushaf'
    theme: "parchment",
    fontSize: 2.0,
    showTafsirAll: false,
    showTranslationAll: false,
    openTafsirAyahs: new Set(),
    hifzMode: false,
    revealedAyahs: new Set(),
    filterType: "all",
    searchSurahQuery: "",
    reciterId: RECITERS[0].id,
    repeatIndex: 0,
    repeatCounter: 0,
    speedIndex: 1,
    playingAyahIndex: -1,
    isPlaying: false,
    selectedMushafAyahIndex: -1,
    bookmarks: [],
    completedSurahs: [],
    lastRead: null
  };

  const surahCache = new Map();
  const audio = new Audio();
  audio.preload = "auto";

  // عناصر الواجهة
  const el = {
    html: document.documentElement,
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    surahSidebar: document.getElementById("surahSidebar"),
    brandHomeLink: document.getElementById("brandHomeLink"),
    surahFilterInput: document.getElementById("surahFilterInput"),
    filterChips: Array.from(document.querySelectorAll(".filter-chip")),
    juzJumpSelect: document.getElementById("juzJumpSelect"),
    surahList: document.getElementById("surahList"),
    quickSurahsRow: document.getElementById("quickSurahsRow"),
    continueReadingBtn: document.getElementById("continueReadingBtn"),
    continueReadingText: document.getElementById("continueReadingText"),
    khatmahMiniText: document.getElementById("khatmahMiniText"),
    khatmahMiniFill: document.getElementById("khatmahMiniFill"),

    surahOrnament: document.getElementById("surahOrnament"),
    surahHeading: document.getElementById("surahHeading"),
    surahMetaLine: document.getElementById("surahMetaLine"),
    playSurahBtn: document.getElementById("playSurahBtn"),
    playSurahBtnLabel: document.getElementById("playSurahBtnLabel"),
    modeVersesBtn: document.getElementById("modeVersesBtn"),
    modeMushafBtn: document.getElementById("modeMushafBtn"),
    toggleTafsirBtn: document.getElementById("toggleTafsirBtn"),
    toggleTranslationBtn: document.getElementById("toggleTranslationBtn"),
    markSurahDoneBtn: document.getElementById("markSurahDoneBtn"),
    markSurahDoneLabel: document.getElementById("markSurahDoneLabel"),
    fontDecreaseBtn: document.getElementById("fontDecreaseBtn"),
    fontIncreaseBtn: document.getElementById("fontIncreaseBtn"),

    hifzToggleBtn: document.getElementById("hifzToggleBtn"),
    hifzBanner: document.getElementById("hifzBanner"),
    hifzRevealAllBtn: document.getElementById("hifzRevealAllBtn"),
    hifzHideAllBtn: document.getElementById("hifzHideAllBtn"),

    versesSurface: document.getElementById("versesSurface"),
    basmalahBlock: document.getElementById("basmalahBlock"),
    versesContainer: document.getElementById("versesContainer"),
    mushafInspector: document.getElementById("mushafInspector"),
    mushafInspectorTitle: document.getElementById("mushafInspectorTitle"),
    mushafInspectorTafsir: document.getElementById("mushafInspectorTafsir"),
    mushafPlayAyahBtn: document.getElementById("mushafPlayAyahBtn"),
    mushafBookmarkAyahBtn: document.getElementById("mushafBookmarkAyahBtn"),
    mushafCopyAyahBtn: document.getElementById("mushafCopyAyahBtn"),
    mushafCloseInspectorBtn: document.getElementById("mushafCloseInspectorBtn"),

    prevSurahBtn: document.getElementById("prevSurahBtn"),
    nextSurahBtn: document.getElementById("nextSurahBtn"),
    prevSurahName: document.getElementById("prevSurahName"),
    nextSurahName: document.getElementById("nextSurahName"),

    audioDock: document.getElementById("audioDock"),
    playerTitle: document.getElementById("playerTitle"),
    playerSub: document.getElementById("playerSub"),
    prevAyahBtn: document.getElementById("prevAyahBtn"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    playPauseIcon: document.getElementById("playPauseIcon"),
    nextAyahBtn: document.getElementById("nextAyahBtn"),
    reciterSelect: document.getElementById("reciterSelect"),
    repeatModeBtn: document.getElementById("repeatModeBtn"),
    speedModeBtn: document.getElementById("speedModeBtn"),
    closePlayerBtn: document.getElementById("closePlayerBtn"),
    currentTimeLabel: document.getElementById("currentTimeLabel"),
    durationTimeLabel: document.getElementById("durationTimeLabel"),
    audioProgressRange: document.getElementById("audioProgressRange"),

    backdrop: document.getElementById("backdrop"),
    openSearchModalBtn: document.getElementById("openSearchModalBtn"),
    closeSearchModalBtn: document.getElementById("closeSearchModalBtn"),
    searchModal: document.getElementById("searchModal"),
    quranSearchForm: document.getElementById("quranSearchForm"),
    quranSearchInput: document.getElementById("quranSearchInput"),
    searchResultsContainer: document.getElementById("searchResultsContainer"),

    openBookmarksBtn: document.getElementById("openBookmarksBtn"),
    closeBookmarksBtn: document.getElementById("closeBookmarksBtn"),
    bookmarksDrawer: document.getElementById("bookmarksDrawer"),
    bookmarksCountBadge: document.getElementById("bookmarksCountBadge"),
    bookmarksList: document.getElementById("bookmarksList"),
    khatmahDrawerPercent: document.getElementById("khatmahDrawerPercent"),
    khatmahDrawerFill: document.getElementById("khatmahDrawerFill"),
    khatmahDrawerSummary: document.getElementById("khatmahDrawerSummary"),

    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    toast: document.getElementById("toast")
  };

  // =========================================================
  // أدوات مساعدة (Helpers)
  // =========================================================
  const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

  function toArabicDigits(value) {
    return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
  }

  function formatAyahCount(count) {
    const n = Number(count);
    const label = n >= 3 && n <= 10 ? "آيات" : "آية";
    return `${toArabicDigits(n)} ${label}`;
  }

  function normalizeArabic(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function getSurahMeta(num) {
    return SURAHS.find((s) => s.number === Number(num)) || SURAHS[0];
  }

  function getReciter() {
    return RECITERS.find((r) => r.id === state.reciterId) || RECITERS[0];
  }

  function stripBasmalahPrefix(text, surahNumber, ayahNumberInSurah) {
    if (surahNumber === 1 || surahNumber === 9 || ayahNumberInSurah !== 1) {
      return text;
    }
    const cleanText = text.trim();
    const patterns = [
      /^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/,
      /^بِسْمِ\s+اللَّهِ\s+الرَّحْمَٰنِ\s+الرَّحِيمِ\s*/,
      /^بسم\s+الله\s+الرحمن\s+الرحيم\s*/
    ];
    for (const pattern of patterns) {
      if (pattern.test(cleanText)) {
        const stripped = cleanText.replace(pattern, "").trim();
        return stripped || cleanText;
      }
    }
    return cleanText;
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove("is-visible");
    }, 2400);
  }

  // =========================================================
  // الحفظ المحلي (LocalStorage)
  // =========================================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (THEMES.includes(saved.theme)) state.theme = saved.theme;
      if (typeof saved.fontSize === "number") {
        state.fontSize = Math.min(2.8, Math.max(1.4, saved.fontSize));
      }
      if (saved.viewMode === "verses" || saved.viewMode === "mushaf") {
        state.viewMode = saved.viewMode;
      }
      if (typeof saved.showTafsirAll === "boolean") state.showTafsirAll = saved.showTafsirAll;
      if (typeof saved.showTranslationAll === "boolean") state.showTranslationAll = saved.showTranslationAll;
      if (RECITERS.some((r) => r.id === saved.reciterId)) state.reciterId = saved.reciterId;
      if (Array.isArray(saved.bookmarks)) state.bookmarks = saved.bookmarks;
      if (Array.isArray(saved.completedSurahs)) state.completedSurahs = saved.completedSurahs;
      if (saved.lastRead && saved.lastRead.surah) state.lastRead = saved.lastRead;
    } catch {
      // تجاهل أخطاء التخزين في التصفح الخاص
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: state.theme,
          fontSize: state.fontSize,
          viewMode: state.viewMode,
          showTafsirAll: state.showTafsirAll,
          showTranslationAll: state.showTranslationAll,
          reciterId: state.reciterId,
          bookmarks: state.bookmarks,
          completedSurahs: state.completedSurahs,
          lastRead: state.lastRead
        })
      );
    } catch {
      // تجاهل أخطاء الحفظ
    }
  }

  // =========================================================
  // المظهر وحجم الخط
  // =========================================================
  function applyTheme() {
    el.html.setAttribute("data-theme", state.theme);
    el.themeToggleBtn.title = `المظهر الحالي: ${THEME_LABELS[state.theme]} (اضغط للتبديل)`;
    if (state.theme === "dark") {
      el.themeIcon.innerHTML =
        '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    } else if (state.theme === "light") {
      el.themeIcon.innerHTML =
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    } else {
      el.themeIcon.innerHTML =
        '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>';
    }
  }

  function applyFontSize() {
    document.documentElement.style.setProperty("--quran-size", `${state.fontSize.toFixed(2)}rem`);
  }

  // =========================================================
  // رسم فهرس السور والوصول السريع والختمة
  // =========================================================
  function renderJuzSelect() {
    const frag = document.createDocumentFragment();
    JUZ_START.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = String(item.surah);
      opt.textContent = item.label;
      frag.appendChild(opt);
    });
    el.juzJumpSelect.appendChild(frag);
  }

  function renderRecitersSelect() {
    el.reciterSelect.innerHTML = RECITERS.map(
      (r) => `<option value="${r.id}">${escapeHtml(r.name)}</option>`
    ).join("");
    el.reciterSelect.value = state.reciterId;
  }

  function renderQuickSurahs() {
    el.quickSurahsRow.innerHTML = QUICK_SURAHS.map((num) => {
      const s = getSurahMeta(num);
      const isCurrent = num === state.surahNumber ? "is-current" : "";
      return `<button type="button" class="quick-chip ${isCurrent}" data-quick-surah="${num}">سورة ${escapeHtml(s.name)}</button>`;
    }).join("");
  }

  function renderContinueAndKhatmah() {
    // زر تابع القراءة
    if (state.lastRead && state.lastRead.surah) {
      const s = getSurahMeta(state.lastRead.surah);
      const ayahSuffix = state.lastRead.ayah ? ` — آية ${toArabicDigits(state.lastRead.ayah)}` : "";
      el.continueReadingText.textContent = `تابع: سورة ${s.name}${ayahSuffix}`;
      el.continueReadingBtn.hidden = false;
    } else {
      el.continueReadingBtn.hidden = true;
    }

    // تقدم الختمة
    const doneCount = state.completedSurahs.length;
    const pct = Math.round((doneCount / SURAHS.length) * 100);
    el.khatmahMiniText.textContent = `الختمة: ${toArabicDigits(doneCount)} / ١١٤`;
    el.khatmahMiniFill.style.width = `${pct}%`;
    el.khatmahDrawerPercent.textContent = `${toArabicDigits(pct)}٪`;
    el.khatmahDrawerFill.style.width = `${pct}%`;
    el.khatmahDrawerSummary.textContent = `أكملت ${toArabicDigits(doneCount)} من ١١٤ سورة في رحلة الختمة`;

    // حالة زر تمت القراءة للسورة الحالية
    const isCurrentDone = state.completedSurahs.includes(state.surahNumber);
    el.markSurahDoneBtn.classList.toggle("is-active", isCurrentDone);
    el.markSurahDoneBtn.setAttribute("aria-pressed", String(isCurrentDone));
    el.markSurahDoneLabel.textContent = isCurrentDone ? "مقروءة ✓" : "تمت القراءة";
  }

  function renderSurahList() {
    const query = normalizeArabic(state.searchSurahQuery);
    const filtered = SURAHS.filter((surah) => {
      if (state.filterType === "meccan" && surah.type !== "meccan") return false;
      if (state.filterType === "medinan" && surah.type !== "medinan") return false;
      if (state.filterType === "completed" && !state.completedSurahs.includes(surah.number)) return false;

      if (!query) return true;
      const arName = normalizeArabic(surah.name);
      const enName = surah.englishName.toLowerCase();
      return (
        arName.includes(query) ||
        `سوره ${arName}`.includes(query) ||
        enName.includes(query) ||
        String(surah.number) === query ||
        toArabicDigits(surah.number) === state.searchSurahQuery.trim()
      );
    });

    if (filtered.length === 0) {
      el.surahList.innerHTML = `<div class="empty-state">لا توجد سورة مطابقة للبحث الحالي.</div>`;
      return;
    }

    el.surahList.innerHTML = filtered
      .map((surah) => {
        const isActive = surah.number === state.surahNumber;
        const isDone = state.completedSurahs.includes(surah.number);
        return `
          <button type="button" class="surah-item ${isActive ? "is-active" : ""}" data-surah-num="${surah.number}">
            <div class="surah-item-start">
              <span class="surah-num-badge">${toArabicDigits(surah.number)}</span>
              <div class="surah-item-info">
                <span class="surah-item-name">
                  <span>سورة ${escapeHtml(surah.name)}</span>
                  ${isDone ? '<span class="surah-done-dot" title="مكتملة"></span>' : ""}
                </span>
                <span class="surah-item-meta">${escapeHtml(surah.englishName)} • الجزء ${toArabicDigits(surah.juz)}</span>
              </div>
            </div>
            <div class="surah-item-end">
              <span class="surah-item-ayahs">${formatAyahCount(surah.ayahsCount)}</span>
              <span class="surah-item-type">${surah.typeAr}</span>
            </div>
          </button>
        `;
      })
      .join("");

    const activeItem = el.surahList.querySelector(".surah-item.is-active");
    if (activeItem) {
      activeItem.scrollIntoView({ block: "nearest" });
    }
  }

  // =========================================================
  // جلب بيانات السورة (مع التخزين المؤقت والبيانات الاحتياطية)
  // =========================================================
  async function fetchSurahVerses(surahNumber) {
    if (surahCache.has(surahNumber)) {
      return { verses: surahCache.get(surahNumber), offline: false };
    }

    const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,ar.muyassar,en.sahih`;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) {
        throw new Error("Invalid API payload");
      }

      const uthmaniAyahs = json.data[0].ayahs || [];
      const tafsirAyahs = json.data[1].ayahs || [];
      const translationAyahs = (json.data[2] && json.data[2].ayahs) || [];

      const verses = uthmaniAyahs.map((ayah, idx) => ({
        numberInSurah: ayah.numberInSurah,
        number: ayah.number,
        juz: ayah.juz,
        page: ayah.page,
        text: stripBasmalahPrefix(ayah.text, surahNumber, ayah.numberInSurah),
        tafsir: tafsirAyahs[idx] ? tafsirAyahs[idx].text : "",
        translation: translationAyahs[idx] ? translationAyahs[idx].text : ""
      }));

      surahCache.set(surahNumber, verses);
      return { verses, offline: false };
    } catch {
      if (FALLBACK_SURAHS[surahNumber]) {
        return { verses: FALLBACK_SURAHS[surahNumber], offline: true };
      }
      throw new Error("تعذر الاتصال بخادم المصحف. تحقق من الاتصال بالإنترنت وحاول مرة أخرى.");
    }
  }

  async function selectSurah(surahNumber, targetAyah = null, autoScrollTop = true) {
    const num = Math.min(114, Math.max(1, Number(surahNumber) || 1));
    const meta = getSurahMeta(num);

    // إيقاف الصوت عند الانتقال لسورة أخرى
    if (num !== state.surahNumber && state.isPlaying) {
      stopAudio(false);
    }

    state.surahNumber = num;
    state.loading = true;
    state.offlineFallback = false;
    state.openTafsirAyahs.clear();
    state.revealedAyahs.clear();
    state.selectedMushafAyahIndex = -1;
    el.mushafInspector.hidden = true;

    // تحديث ترويسة السورة فوراً
    el.surahOrnament.textContent = `السورة رقم ${toArabicDigits(meta.number)}`;
    el.surahHeading.textContent = `سورة ${meta.name}`;
    el.surahMetaLine.innerHTML = `
      <span>${meta.typeAr}</span>
      <span class="meta-sep">•</span>
      <span>${formatAyahCount(meta.ayahsCount)}</span>
      <span class="meta-sep">•</span>
      <span>الجزء ${toArabicDigits(meta.juz)}</span>
    `;
    document.title = `سورة ${meta.name} — ترتيل`;

    // أزرار السورة السابقة والتالية
    const prevMeta = num > 1 ? getSurahMeta(num - 1) : null;
    const nextMeta = num < 114 ? getSurahMeta(num + 1) : null;
    el.prevSurahBtn.disabled = !prevMeta;
    el.nextSurahBtn.disabled = !nextMeta;
    el.prevSurahName.textContent = prevMeta ? `سورة ${prevMeta.name}` : "بداية المصحف";
    el.nextSurahName.textContent = nextMeta ? `سورة ${nextMeta.name}` : "خاتمة المصحف";

    // البسملة (لا تظهر مكررة في الفاتحة ولا تظهر في التوبة)
    el.basmalahBlock.hidden = num === 1 || num === 9;

    // تحديث رابط الصفحة وحالة آخر قراءة
    state.lastRead = { surah: num, ayah: targetAyah || 1 };
    saveState();

    renderSurahList();
    renderQuickSurahs();
    renderContinueAndKhatmah();
    closeMobileSidebar();

    if (autoScrollTop && !targetAyah) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    el.versesContainer.innerHTML = `
      <div class="loading-state">
        <div class="spinner" aria-hidden="true"></div>
        <div>جاري تحميل آيات سورة ${escapeHtml(meta.name)} والتفسير الميسر...</div>
      </div>
    `;

    try {
      const result = await fetchSurahVerses(num);
      // التأكد من أن المستخدم لم ينتقل لسورة أخرى أثناء التحميل
      if (state.surahNumber !== num) return;
      state.verses = result.verses;
      state.offlineFallback = result.offline;
      state.loading = false;
      renderVerses();

      if (targetAyah) {
        setTimeout(() => scrollToAyah(targetAyah, true), 120);
      }
    } catch (err) {
      if (state.surahNumber !== num) return;
      state.loading = false;
      state.verses = [];
      el.versesContainer.innerHTML = `
        <div class="loading-state">
          <div style="font-weight:700; color:var(--ink-primary)">تعذر تحميل سورة ${escapeHtml(meta.name)}</div>
          <div style="max-width:420px; font-size:0.88rem">${escapeHtml(err.message)}</div>
          <button id="retryLoadSurahBtn" class="btn-primary" type="button">إعادة المحاولة</button>
        </div>
      `;
      const retryBtn = document.getElementById("retryLoadSurahBtn");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => selectSurah(num, targetAyah, false));
      }
    }
  }

  // =========================================================
  // رسم الآيات (آية بآية + وضع المصحف المتصل)
  // =========================================================
  function isBookmarked(surahNum, ayahNum) {
    return state.bookmarks.some((b) => b.surah === surahNum && b.ayah === ayahNum);
  }

  function renderVerses() {
    el.versesSurface.classList.toggle("is-hifz-mode", state.hifzMode);
    el.hifzBanner.hidden = !state.hifzMode;
    el.hifzToggleBtn.classList.toggle("is-active", state.hifzMode);
    el.hifzToggleBtn.setAttribute("aria-pressed", String(state.hifzMode));

    el.modeVersesBtn.classList.toggle("is-active", state.viewMode === "verses");
    el.modeMushafBtn.classList.toggle("is-active", state.viewMode === "mushaf");
    el.toggleTafsirBtn.classList.toggle("is-active", state.showTafsirAll);
    el.toggleTafsirBtn.setAttribute("aria-pressed", String(state.showTafsirAll));
    el.toggleTranslationBtn.classList.toggle("is-active", state.showTranslationAll);
    el.toggleTranslationBtn.setAttribute("aria-pressed", String(state.showTranslationAll));

    if (!state.verses.length) return;

    const offlineHtml = state.offlineFallback
      ? `<div class="offline-notice">
           <span>يتم عرض النسخة المدمجة حالياً لعدم توفر اتصال بخادم المصحف.</span>
           <button type="button" class="mini-pill-btn" id="reloadOnlineBtn">تحديث من الخادم</button>
         </div>`
      : "";

    if (state.viewMode === "mushaf") {
      renderMushafMode(offlineHtml);
    } else {
      renderVersesListMode(offlineHtml);
    }

    const reloadBtn = document.getElementById("reloadOnlineBtn");
    if (reloadBtn) {
      reloadBtn.addEventListener("click", () => {
        surahCache.delete(state.surahNumber);
        selectSurah(state.surahNumber, null, false);
      });
    }
  }

  function renderVersesListMode(offlineHtml) {
    el.mushafInspector.hidden = true;
    const surahNum = state.surahNumber;

    const itemsHtml = state.verses
      .map((v, idx) => {
        const playing = idx === state.playingAyahIndex && state.isPlaying;
        const bookmarked = isBookmarked(surahNum, v.numberInSurah);
        const showTafsir = state.showTafsirAll || state.openTafsirAyahs.has(v.numberInSurah);
        const isMasked = state.hifzMode && !state.revealedAyahs.has(v.numberInSurah);

        return `
          <article class="ayah-row ${playing ? "is-playing" : ""} ${isMasked ? "is-masked-row" : ""}" id="ayah-${v.numberInSurah}" data-ayah-index="${idx}">
            <div class="ayah-top">
              <div class="ayah-ref">
                <span class="ayah-badge">${toArabicDigits(surahNum)}:${toArabicDigits(v.numberInSurah)}</span>
              </div>
              <div class="ayah-actions">
                <button type="button" class="ayah-action-btn ${playing ? "is-active" : ""}" data-action="play" data-index="${idx}" title="الاستماع لهذه الآية" aria-label="الاستماع للآية ${v.numberInSurah}">
                  ${
                    playing
                      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
                      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>'
                  }
                </button>
                <button type="button" class="ayah-action-btn ${showTafsir ? "is-active" : ""}" data-action="tafsir" data-ayah="${v.numberInSurah}" title="التفسير الميسر" aria-label="عرض تفسير الآية ${v.numberInSurah}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </button>
                <button type="button" class="ayah-action-btn ${bookmarked ? "is-bookmarked" : ""}" data-action="bookmark" data-index="${idx}" title="${bookmarked ? "إزالة العلامة" : "حفظ علامة مرجعية"}" aria-label="حفظ علامة للآية ${v.numberInSurah}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="${bookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                </button>
                <button type="button" class="ayah-action-btn" data-action="copy" data-index="${idx}" title="نسخ الآية" aria-label="نسخ الآية ${v.numberInSurah}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
              </div>
            </div>

            <div class="ayah-arabic ${isMasked ? "is-masked" : ""}" data-action="reveal" data-ayah="${v.numberInSurah}">
              ${escapeHtml(v.text)}<span class="ayah-end-mark">﴿${toArabicDigits(v.numberInSurah)}﴾</span>
            </div>

            <div class="hifz-peek-hint">اضغط على النص لكشف الآية ومراجعة الحفظ</div>

            ${
              showTafsir && v.tafsir
                ? `<div class="ayah-tafsir">
                     <span class="ayah-tafsir-label">التفسير الميسر</span>
                     ${escapeHtml(v.tafsir)}
                   </div>`
                : ""
            }

            ${
              state.showTranslationAll && v.translation
                ? `<div class="ayah-translation">${escapeHtml(v.translation)}</div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    el.versesContainer.innerHTML = `${offlineHtml}<div class="verses-list">${itemsHtml}</div>`;
  }

  function renderMushafMode(offlineHtml) {
    const flowHtml = state.verses
      .map((v, idx) => {
        const playing = idx === state.playingAyahIndex && state.isPlaying;
        const isMasked = state.hifzMode && !state.revealedAyahs.has(v.numberInSurah);
        return `<span class="mushaf-ayah ${playing ? "is-playing" : ""}" id="ayah-${v.numberInSurah}" data-mushaf-index="${idx}"><span class="mushaf-ayah-text ${isMasked ? "is-masked" : ""}">${escapeHtml(v.text)}</span><span class="mushaf-ayah-marker">﴿${toArabicDigits(v.numberInSurah)}﴾</span></span> `;
      })
      .join("");

    el.versesContainer.innerHTML = `${offlineHtml}<div class="mushaf-flow">${flowHtml}</div>`;
    updateMushafInspector();
  }

  function updateMushafInspector() {
    if (state.viewMode !== "mushaf" || state.selectedMushafAyahIndex < 0) {
      el.mushafInspector.hidden = true;
      return;
    }
    const verse = state.verses[state.selectedMushafAyahIndex];
    if (!verse) {
      el.mushafInspector.hidden = true;
      return;
    }
    const meta = getSurahMeta(state.surahNumber);
    el.mushafInspectorTitle.textContent = `سورة ${meta.name} — الآية ${toArabicDigits(verse.numberInSurah)}`;
    el.mushafInspectorTafsir.innerHTML = `
      <span class="ayah-tafsir-label">التفسير الميسر</span>
      ${escapeHtml(verse.tafsir || "التفسير غير متوفر لهذه الآية حالياً.")}
    `;
    const bookmarked = isBookmarked(state.surahNumber, verse.numberInSurah);
    el.mushafBookmarkAyahBtn.textContent = bookmarked ? "إزالة العلامة" : "حفظ علامة";
    el.mushafBookmarkAyahBtn.classList.toggle("is-active", bookmarked);
    el.mushafInspector.hidden = false;
    el.mushafInspector.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function scrollToAyah(ayahNumberInSurah, flashHighlight = false) {
    const node = document.getElementById(`ayah-${ayahNumberInSurah}`);
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "center" });
    if (flashHighlight) {
      node.classList.add("is-highlighted");
      setTimeout(() => node.classList.remove("is-highlighted"), 2000);
    }
  }

  // =========================================================
  // المشغل الصوتي (تلاوة آية بآية مع التكرار والسرعة)
  // =========================================================
  function getAudioUrl(globalAyahNumber, reciter = getReciter(), bitrateOverride = null) {
    const bitrate = bitrateOverride || reciter.bitrate || 128;
    return `https://cdn.islamic.network/quran/audio/${bitrate}/${reciter.id}/${globalAyahNumber}.mp3`;
  }

  function updatePlayerUI() {
    const meta = getSurahMeta(state.surahNumber);
    const reciter = getReciter();
    const verse = state.verses[state.playingAyahIndex];

    if (verse) {
      el.playerTitle.textContent = `سورة ${meta.name} — آية ${toArabicDigits(verse.numberInSurah)}`;
    } else {
      el.playerTitle.textContent = `سورة ${meta.name}`;
    }
    el.playerSub.textContent = `${reciter.name} (${reciter.style})`;

    el.playPauseIcon.innerHTML = state.isPlaying
      ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
      : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';

    el.playSurahBtnLabel.textContent = state.isPlaying ? "إيقاف التلاوة" : "استماع للسورة";

    const repeatVal = REPEAT_OPTIONS[state.repeatIndex];
    el.repeatModeBtn.textContent =
      repeatVal === Infinity ? "تكرار ∞" : `تكرار ${toArabicDigits(repeatVal)}×`;
    el.repeatModeBtn.classList.toggle("is-active", repeatVal !== 1);

    const speedVal = SPEED_OPTIONS[state.speedIndex];
    el.speedModeBtn.textContent = `${toArabicDigits(speedVal)}×`;
    el.speedModeBtn.classList.toggle("is-active", speedVal !== 1);
  }

  function playAyahAtIndex(index) {
    if (!state.verses.length) return;
    if (index < 0 || index >= state.verses.length) {
      stopAudio(false);
      return;
    }

    const verse = state.verses[index];
    const meta = getSurahMeta(state.surahNumber);
    const globalNum = verse.number || meta.startGlobalAyah + index;

    state.playingAyahIndex = index;
    state.repeatCounter = 0;
    state.isPlaying = true;
    state.lastRead = { surah: state.surahNumber, ayah: verse.numberInSurah };
    saveState();

    el.audioDock.classList.remove("is-hidden");
    document.body.classList.add("has-audio-dock");
    audio.src = getAudioUrl(globalNum);
    audio.playbackRate = SPEED_OPTIONS[state.speedIndex];
    audio.play().catch(() => {
      // محاولة احتياطية بجودة 128 أو بقارئ العفاسي عند فشل الرابط الأول
      const fallbackUrl = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalNum}.mp3`;
      if (audio.src !== fallbackUrl) {
        audio.src = fallbackUrl;
        audio.play().catch(() => {
          state.isPlaying = false;
          updatePlayerUI();
          renderVerses();
          showToast("تعذر تشغيل الصوت حالياً، تحقق من اتصال الإنترنت.");
        });
      }
    });

    updatePlayerUI();
    renderContinueAndKhatmah();
    renderVerses();
    scrollToAyah(verse.numberInSurah, false);
  }

  function togglePlayPause() {
    if (state.playingAyahIndex < 0) {
      playAyahAtIndex(0);
      return;
    }
    if (state.isPlaying) {
      audio.pause();
      state.isPlaying = false;
    } else {
      audio.play().catch(() => {});
      state.isPlaying = true;
    }
    updatePlayerUI();
    renderVerses();
  }

  function stopAudio(hideDock = true) {
    audio.pause();
    audio.currentTime = 0;
    state.isPlaying = false;
    state.playingAyahIndex = -1;
    if (hideDock) {
      el.audioDock.classList.add("is-hidden");
      document.body.classList.remove("has-audio-dock");
    }
    updatePlayerUI();
    renderVerses();
  }

  audio.addEventListener("timeupdate", () => {
    const dur = audio.duration || 0;
    const cur = audio.currentTime || 0;
    el.currentTimeLabel.textContent = formatTime(cur);
    el.durationTimeLabel.textContent = formatTime(dur);
    if (dur > 0) {
      el.audioProgressRange.value = String((cur / dur) * 100);
    }
  });

  audio.addEventListener("ended", () => {
    const repeatGoal = REPEAT_OPTIONS[state.repeatIndex];
    state.repeatCounter += 1;
    if (state.repeatCounter < repeatGoal) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }
    const nextIdx = state.playingAyahIndex + 1;
    if (nextIdx < state.verses.length) {
      playAyahAtIndex(nextIdx);
    } else {
      state.isPlaying = false;
      updatePlayerUI();
      renderVerses();
      showToast("تمت تلاوة السورة بحمد الله");
    }
  });

  // =========================================================
  // العلامات المرجعية والنسخ والختمة
  // =========================================================
  function toggleBookmark(verse) {
    const surahMeta = getSurahMeta(state.surahNumber);
    const existingIdx = state.bookmarks.findIndex(
      (b) => b.surah === state.surahNumber && b.ayah === verse.numberInSurah
    );
    if (existingIdx >= 0) {
      state.bookmarks.splice(existingIdx, 1);
      showToast("تمت إزالة العلامة المرجعية");
    } else {
      state.bookmarks.unshift({
        surah: state.surahNumber,
        ayah: verse.numberInSurah,
        surahName: surahMeta.name,
        text: verse.text
      });
      showToast(`تم حفظ علامة: سورة ${surahMeta.name} — آية ${toArabicDigits(verse.numberInSurah)}`);
    }
    saveState();
    renderBookmarksDrawer();
    renderVerses();
  }

  function renderBookmarksDrawer() {
    const count = state.bookmarks.length;
    el.bookmarksCountBadge.textContent = count > 0 ? toArabicDigits(count) : "";
    el.bookmarksCountBadge.setAttribute("data-count", String(count));

    if (count === 0) {
      el.bookmarksList.innerHTML =
        '<div class="empty-state">لا توجد علامات مرجعية محفوظة بعد. اضغط على أيقونة العلامة بجانب أي آية لحفظها هنا.</div>';
      return;
    }

    el.bookmarksList.innerHTML = state.bookmarks
      .map(
        (b, idx) => `
          <div class="bookmark-card">
            <div class="bookmark-card-top">
              <button type="button" class="bookmark-jump-btn" data-bm-surah="${b.surah}" data-bm-ayah="${b.ayah}">
                سورة ${escapeHtml(b.surahName)} — آية ${toArabicDigits(b.ayah)}
              </button>
              <button type="button" class="icon-btn" data-bm-remove="${idx}" aria-label="حذف العلامة" title="حذف">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div class="bookmark-excerpt">${escapeHtml(b.text)}</div>
          </div>
        `
      )
      .join("");
  }

  async function copyAyah(verse) {
    const meta = getSurahMeta(state.surahNumber);
    const payload = `﴿${verse.text}﴾ [سورة ${meta.name}: ${toArabicDigits(verse.numberInSurah)}]`;
    try {
      await navigator.clipboard.writeText(payload);
      showToast("تم نسخ الآية الكريمة");
    } catch {
      showToast("تعذر النسخ التلقائي");
    }
  }

  function toggleSurahCompleted() {
    const idx = state.completedSurahs.indexOf(state.surahNumber);
    const meta = getSurahMeta(state.surahNumber);
    if (idx >= 0) {
      state.completedSurahs.splice(idx, 1);
      showToast(`تم إلغاء تحديد سورة ${meta.name} من سجل الختمة`);
    } else {
      state.completedSurahs.push(state.surahNumber);
      showToast(`أحسنت! تم تسجيل سورة ${meta.name} في سجل الختمة`);
    }
    saveState();
    renderContinueAndKhatmah();
    renderSurahList();
  }

  // =========================================================
  // البحث الشامل في السور وآيات القرآن الكريم
  // =========================================================
  function renderInstantSurahSearch(rawQuery) {
    const q = normalizeArabic(rawQuery);
    if (!q) {
      el.searchResultsContainer.innerHTML =
        '<div class="empty-state">اكتب اسم سورة للوصول الفوري، أو اكتب كلمة من آية واضغط «بحث» للبحث في القرآن الكريم كاملاً.</div>';
      return;
    }

    const matchedSurahs = SURAHS.filter(
      (s) =>
        normalizeArabic(s.name).includes(q) ||
        s.englishName.toLowerCase().includes(q) ||
        String(s.number) === q
    ).slice(0, 6);

    if (matchedSurahs.length === 0) {
      el.searchResultsContainer.innerHTML =
        '<div class="empty-state">اضغط زر «بحث» للبحث عن هذه العبارة داخل جميع آيات القرآن الكريم.</div>';
      return;
    }

    el.searchResultsContainer.innerHTML = matchedSurahs
      .map(
        (s) => `
          <button type="button" class="result-item" data-jump-surah="${s.number}">
            <div class="result-meta">سورة رقم ${toArabicDigits(s.number)} • ${s.typeAr} • ${toArabicDigits(s.ayahsCount)} آية</div>
            <div class="result-text">سورة ${escapeHtml(s.name)}</div>
          </button>
        `
      )
      .join("");
  }

  async function runFullQuranSearch(rawQuery) {
    const trimmed = rawQuery.trim();
    if (trimmed.length < 2) {
      showToast("اكتب كلمتين أو حرفين على الأقل للبحث");
      return;
    }

    el.searchResultsContainer.innerHTML = `
      <div class="loading-state" style="padding:26px 10px">
        <div class="spinner" aria-hidden="true"></div>
        <div>جاري البحث في آيات القرآن الكريم...</div>
      </div>
    `;

    try {
      const url = `https://api.alquran.cloud/v1/search/${encodeURIComponent(trimmed)}/all/quran-simple-clean`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Search failed");
      const json = await res.json();
      const matches = (json.data && json.data.matches) || [];

      if (matches.length === 0) {
        el.searchResultsContainer.innerHTML =
          '<div class="empty-state">لم يُعثر على آيات مطابقة لهذه الكلمة. جرّب كتابتها بدون تشكيل.</div>';
        return;
      }

      const topMatches = matches.slice(0, 30);
      el.searchResultsContainer.innerHTML =
        `<div style="font-size:0.8rem; color:var(--ink-muted)">عُثر على ${toArabicDigits(matches.length)} نتيجة (عرض أول ${toArabicDigits(topMatches.length)})</div>` +
        topMatches
          .map(
            (m) => `
              <button type="button" class="result-item" data-jump-surah="${m.surah.number}" data-jump-ayah="${m.numberInSurah}">
                <div class="result-meta">${escapeHtml(m.surah.name)} — آية ${toArabicDigits(m.numberInSurah)}</div>
                <div class="result-text">${escapeHtml(m.text)}</div>
              </button>
            `
          )
          .join("");
    } catch {
      el.searchResultsContainer.innerHTML =
        '<div class="empty-state">تعذر الاتصال بخدمة البحث النصي حالياً. يمكنك البحث مباشرة في أسماء السور.</div>';
    }
  }

  // =========================================================
  // إدارة النوافذ والأدراج (Modals / Drawers)
  // =========================================================
  function closeAllOverlays() {
    el.backdrop.classList.remove("is-open");
    el.searchModal.classList.remove("is-open");
    el.bookmarksDrawer.classList.remove("is-open");
    closeMobileSidebar();
  }

  function closeMobileSidebar() {
    el.surahSidebar.classList.remove("is-open");
    el.mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function openSearchModal() {
    closeAllOverlays();
    el.backdrop.classList.add("is-open");
    el.searchModal.classList.add("is-open");
    setTimeout(() => el.quranSearchInput.focus(), 60);
  }

  function openBookmarksDrawer() {
    closeAllOverlays();
    renderBookmarksDrawer();
    el.backdrop.classList.add("is-open");
    el.bookmarksDrawer.classList.add("is-open");
  }

  // =========================================================
  // ربط الأحداث (Event Listeners)
  // =========================================================
  function bindEvents() {
    // القائمة الجانبية على الجوال
    el.mobileMenuBtn.addEventListener("click", () => {
      const opening = !el.surahSidebar.classList.contains("is-open");
      closeAllOverlays();
      if (opening) {
        el.surahSidebar.classList.add("is-open");
        el.backdrop.classList.add("is-open");
        el.mobileMenuBtn.setAttribute("aria-expanded", "true");
      }
    });
    el.closeSidebarBtn.addEventListener("click", closeAllOverlays);

    // تصفية وبحث فهرس السور
    el.surahFilterInput.addEventListener("input", (e) => {
      state.searchSurahQuery = e.target.value;
      renderSurahList();
    });

    el.filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        el.filterChips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        state.filterType = chip.dataset.filter;
        renderSurahList();
      });
    });

    el.juzJumpSelect.addEventListener("change", (e) => {
      if (e.target.value) {
        selectSurah(Number(e.target.value));
        e.target.value = "";
      }
    });

    // اختيار سورة من الفهرس
    el.surahList.addEventListener("click", (e) => {
      const item = e.target.closest("[data-surah-num]");
      if (item) selectSurah(Number(item.dataset.surahNum));
    });

    // الاختصارات السريعة
    el.quickSurahsRow.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-surah]");
      if (btn) selectSurah(Number(btn.dataset.quickSurah));
    });

    el.continueReadingBtn.addEventListener("click", () => {
      if (state.lastRead) {
        selectSurah(state.lastRead.surah, state.lastRead.ayah);
      }
    });

    el.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // أدوات القراءة
    el.playSurahBtn.addEventListener("click", () => {
      if (state.isPlaying) {
        togglePlayPause();
      } else {
        playAyahAtIndex(state.playingAyahIndex >= 0 ? state.playingAyahIndex : 0);
      }
    });

    el.modeVersesBtn.addEventListener("click", () => {
      state.viewMode = "verses";
      saveState();
      renderVerses();
    });

    el.modeMushafBtn.addEventListener("click", () => {
      state.viewMode = "mushaf";
      saveState();
      renderVerses();
    });

    el.toggleTafsirBtn.addEventListener("click", () => {
      state.showTafsirAll = !state.showTafsirAll;
      saveState();
      renderVerses();
    });

    el.toggleTranslationBtn.addEventListener("click", () => {
      state.showTranslationAll = !state.showTranslationAll;
      saveState();
      renderVerses();
    });

    el.markSurahDoneBtn.addEventListener("click", toggleSurahCompleted);

    el.fontIncreaseBtn.addEventListener("click", () => {
      state.fontSize = Math.min(2.8, state.fontSize + 0.15);
      applyFontSize();
      saveState();
    });

    el.fontDecreaseBtn.addEventListener("click", () => {
      state.fontSize = Math.max(1.4, state.fontSize - 0.15);
      applyFontSize();
      saveState();
    });

    // وضع التسميع والحفظ
    el.hifzToggleBtn.addEventListener("click", () => {
      state.hifzMode = !state.hifzMode;
      state.revealedAyahs.clear();
      renderVerses();
      showToast(state.hifzMode ? "تم تفعيل وضع التسميع والحفظ" : "تم إيقاف وضع الحفظ");
    });

    el.hifzRevealAllBtn.addEventListener("click", () => {
      state.verses.forEach((v) => state.revealedAyahs.add(v.numberInSurah));
      renderVerses();
    });

    el.hifzHideAllBtn.addEventListener("click", () => {
      state.revealedAyahs.clear();
      renderVerses();
    });

    // تفاعلات الآيات داخل الحاوية
    el.versesContainer.addEventListener("click", (e) => {
      // وضع المصحف المتصل
      const mushafAyah = e.target.closest("[data-mushaf-index]");
      if (mushafAyah) {
        const idx = Number(mushafAyah.dataset.mushafIndex);
        const verse = state.verses[idx];
        if (!verse) return;

        if (state.hifzMode && !state.revealedAyahs.has(verse.numberInSurah)) {
          state.revealedAyahs.add(verse.numberInSurah);
          renderVerses();
          return;
        }
        state.selectedMushafAyahIndex = idx;
        updateMushafInspector();
        return;
      }

      // أزرار الإجراءات في وضع آية بآية
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;

      const action = actionBtn.dataset.action;
      if (action === "play") {
        const idx = Number(actionBtn.dataset.index);
        if (state.playingAyahIndex === idx && state.isPlaying) {
          togglePlayPause();
        } else {
          playAyahAtIndex(idx);
        }
      } else if (action === "tafsir") {
        const ayahNum = Number(actionBtn.dataset.ayah);
        if (state.openTafsirAyahs.has(ayahNum)) {
          state.openTafsirAyahs.delete(ayahNum);
        } else {
          state.openTafsirAyahs.add(ayahNum);
        }
        renderVerses();
      } else if (action === "bookmark") {
        const verse = state.verses[Number(actionBtn.dataset.index)];
        if (verse) toggleBookmark(verse);
      } else if (action === "copy") {
        const verse = state.verses[Number(actionBtn.dataset.index)];
        if (verse) copyAyah(verse);
      } else if (action === "reveal" && state.hifzMode) {
        const ayahNum = Number(actionBtn.dataset.ayah);
        if (state.revealedAyahs.has(ayahNum)) {
          state.revealedAyahs.delete(ayahNum);
        } else {
          state.revealedAyahs.add(ayahNum);
        }
        renderVerses();
      }
    });

    // معاين وضع المصحف
    el.mushafPlayAyahBtn.addEventListener("click", () => {
      if (state.selectedMushafAyahIndex >= 0) playAyahAtIndex(state.selectedMushafAyahIndex);
    });
    el.mushafBookmarkAyahBtn.addEventListener("click", () => {
      const verse = state.verses[state.selectedMushafAyahIndex];
      if (verse) {
        toggleBookmark(verse);
        updateMushafInspector();
      }
    });
    el.mushafCopyAyahBtn.addEventListener("click", () => {
      const verse = state.verses[state.selectedMushafAyahIndex];
      if (verse) copyAyah(verse);
    });
    el.mushafCloseInspectorBtn.addEventListener("click", () => {
      state.selectedMushafAyahIndex = -1;
      el.mushafInspector.hidden = true;
    });

    // السورة السابقة والتالية
    el.prevSurahBtn.addEventListener("click", () => {
      if (state.surahNumber > 1) selectSurah(state.surahNumber - 1);
    });
    el.nextSurahBtn.addEventListener("click", () => {
      if (state.surahNumber < 114) selectSurah(state.surahNumber + 1);
    });

    // أدوات المشغل الصوتي
    el.playPauseBtn.addEventListener("click", togglePlayPause);
    el.prevAyahBtn.addEventListener("click", () => {
      if (state.playingAyahIndex > 0) playAyahAtIndex(state.playingAyahIndex - 1);
    });
    el.nextAyahBtn.addEventListener("click", () => {
      if (state.playingAyahIndex < state.verses.length - 1) {
        playAyahAtIndex(state.playingAyahIndex + 1);
      }
    });
    el.reciterSelect.addEventListener("change", (e) => {
      state.reciterId = e.target.value;
      saveState();
      if (state.playingAyahIndex >= 0) {
        playAyahAtIndex(state.playingAyahIndex);
      } else {
        updatePlayerUI();
      }
      showToast(`تم اختيار القارئ: ${getReciter().name}`);
    });
    el.repeatModeBtn.addEventListener("click", () => {
      state.repeatIndex = (state.repeatIndex + 1) % REPEAT_OPTIONS.length;
      state.repeatCounter = 0;
      updatePlayerUI();
    });
    el.speedModeBtn.addEventListener("click", () => {
      state.speedIndex = (state.speedIndex + 1) % SPEED_OPTIONS.length;
      audio.playbackRate = SPEED_OPTIONS[state.speedIndex];
      updatePlayerUI();
    });
    el.closePlayerBtn.addEventListener("click", () => stopAudio(true));
    el.audioProgressRange.addEventListener("input", (e) => {
      if (audio.duration > 0) {
        audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
      }
    });

    // تبديل المظهر
    el.themeToggleBtn.addEventListener("click", () => {
      const idx = THEMES.indexOf(state.theme);
      state.theme = THEMES[(idx + 1) % THEMES.length];
      applyTheme();
      saveState();
      showToast(THEME_LABELS[state.theme]);
    });

    // نافذة البحث الشامل
    el.openSearchModalBtn.addEventListener("click", openSearchModal);
    el.closeSearchModalBtn.addEventListener("click", closeAllOverlays);
    el.quranSearchInput.addEventListener("input", (e) => renderInstantSurahSearch(e.target.value));
    el.quranSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runFullQuranSearch(el.quranSearchInput.value);
    });
    el.searchResultsContainer.addEventListener("click", (e) => {
      const item = e.target.closest("[data-jump-surah]");
      if (!item) return;
      const sNum = Number(item.dataset.jumpSurah);
      const aNum = item.dataset.jumpAyah ? Number(item.dataset.jumpAyah) : null;
      closeAllOverlays();
      selectSurah(sNum, aNum);
    });

    // درج العلامات المرجعية
    el.openBookmarksBtn.addEventListener("click", openBookmarksDrawer);
    el.closeBookmarksBtn.addEventListener("click", closeAllOverlays);
    el.bookmarksList.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-bm-remove]");
      if (removeBtn) {
        state.bookmarks.splice(Number(removeBtn.dataset.bmRemove), 1);
        saveState();
        renderBookmarksDrawer();
        renderVerses();
        return;
      }
      const jumpBtn = e.target.closest("[data-bm-surah]");
      if (jumpBtn) {
        const sNum = Number(jumpBtn.dataset.bmSurah);
        const aNum = Number(jumpBtn.dataset.bmAyah);
        closeAllOverlays();
        selectSurah(sNum, aNum);
      }
    });

    el.backdrop.addEventListener("click", closeAllOverlays);

    // اختصارات لوحة المفاتيح
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        closeAllOverlays();
      } else if ((e.key === "/" && !isInput) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        openSearchModal();
      } else if (e.code === "Space" && !isInput && !el.audioDock.classList.contains("is-hidden")) {
        e.preventDefault();
        togglePlayPause();
      }
    });
  }

  // =========================================================
  // التهيئة الأولية
  // =========================================================
  function init() {
    loadState();
    applyTheme();
    applyFontSize();
    renderJuzSelect();
    renderRecitersSelect();
    renderBookmarksDrawer();
    updatePlayerUI();
    bindEvents();

    const initialSurah = (state.lastRead && state.lastRead.surah) || 1;
    selectSurah(initialSurah, null, false);
  }

  init();
})();
