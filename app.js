"use strict";

/* ================================================================
   12 Years — memorize the Quran one ayah at a time
   Text: built in (Tanzil Arabic, Saheeh International English). Audio and tafsir: Quran.com.
   ================================================================ */

/* ---------- All 114 surahs: [id, english name, arabic name, ayah count, Meccan?] ---------- */
const SURAH_RAW = [
  [1, "Al-Fatihah", "الفاتحة", 7, true], [2, "Al-Baqarah", "البقرة", 286, false], [3, "Aal-E-Imran", "آل عمران", 200, false],
  [4, "An-Nisa", "النساء", 176, false], [5, "Al-Ma'idah", "المائدة", 120, false], [6, "Al-An'am", "الأنعام", 165, true],
  [7, "Al-A'raf", "الأعراف", 206, true], [8, "Al-Anfal", "الأنفال", 75, false], [9, "At-Tawbah", "التوبة", 129, false],
  [10, "Yunus", "يونس", 109, true], [11, "Hud", "هود", 123, true], [12, "Yusuf", "يوسف", 111, true],
  [13, "Ar-Ra'd", "الرعد", 43, true], [14, "Ibrahim", "إبراهيم", 52, true], [15, "Al-Hijr", "الحجر", 99, true],
  [16, "An-Nahl", "النحل", 128, true], [17, "Al-Isra", "الإسراء", 111, true], [18, "Al-Kahf", "الكهف", 110, true],
  [19, "Maryam", "مريم", 98, true], [20, "Ta-Ha", "طه", 135, true], [21, "Al-Anbiya", "الأنبياء", 112, true],
  [22, "Al-Hajj", "الحج", 78, false], [23, "Al-Mu'minun", "المؤمنون", 118, true], [24, "An-Nur", "النور", 64, false],
  [25, "Al-Furqan", "الفرقان", 77, true], [26, "Ash-Shu'ara", "الشعراء", 227, true], [27, "An-Naml", "النمل", 93, true],
  [28, "Al-Qasas", "القصص", 88, true], [29, "Al-Ankabut", "العنكبوت", 69, true], [30, "Ar-Rum", "الروم", 60, true],
  [31, "Luqman", "لقمان", 34, true], [32, "As-Sajdah", "السجدة", 30, true], [33, "Al-Ahzab", "الأحزاب", 73, false],
  [34, "Saba", "سبأ", 54, true], [35, "Fatir", "فاطر", 45, true], [36, "Ya-Sin", "يس", 83, true],
  [37, "As-Saffat", "الصافات", 182, true], [38, "Sad", "ص", 88, true], [39, "Az-Zumar", "الزمر", 75, true],
  [40, "Ghafir", "غافر", 85, true], [41, "Fussilat", "فصلت", 54, true], [42, "Ash-Shura", "الشورى", 53, true],
  [43, "Az-Zukhruf", "الزخرف", 89, true], [44, "Ad-Dukhan", "الدخان", 59, true], [45, "Al-Jathiyah", "الجاثية", 37, true],
  [46, "Al-Ahqaf", "الأحقاف", 35, true], [47, "Muhammad", "محمد", 38, false], [48, "Al-Fath", "الفتح", 29, false],
  [49, "Al-Hujurat", "الحجرات", 18, false], [50, "Qaf", "ق", 45, true], [51, "Adh-Dhariyat", "الذاريات", 60, true],
  [52, "At-Tur", "الطور", 49, true], [53, "An-Najm", "النجم", 62, true], [54, "Al-Qamar", "القمر", 55, true],
  [55, "Ar-Rahman", "الرحمن", 78, true], [56, "Al-Waqi'ah", "الواقعة", 96, true], [57, "Al-Hadid", "الحديد", 29, false]
];

const SURAHS = SURAH_RAW.map(([id, name, arabic, ayahCount, meccan]) => ({ id, name, arabic, ayahCount, meccan }));
const SURAH_RAW_2 = [
  [58, "Al-Mujadila", "المجادلة", 22, false], [59, "Al-Hashr", "الحشر", 24, false], [60, "Al-Mumtahanah", "الممتحنة", 13, false],
  [61, "As-Saff", "الصف", 14, false], [62, "Al-Jumu'ah", "الجمعة", 11, false], [63, "Al-Munafiqun", "المنافقون", 11, false],
  [64, "At-Taghabun", "التغابن", 18, false], [65, "At-Talaq", "الطلاق", 12, false], [66, "At-Tahrim", "التحريم", 12, false],
  [67, "Al-Mulk", "الملك", 30, true], [68, "Al-Qalam", "القلم", 52, true], [69, "Al-Haqqah", "الحاقة", 52, true],
  [70, "Al-Ma'arij", "المعارج", 44, true], [71, "Nuh", "نوح", 28, true], [72, "Al-Jinn", "الجن", 28, true],
  [73, "Al-Muzzammil", "المزمل", 20, true], [74, "Al-Muddaththir", "المدثر", 56, true], [75, "Al-Qiyamah", "القيامة", 40, true],
  [76, "Al-Insan", "الإنسان", 31, true], [77, "Al-Mursalat", "المرسلات", 50, true], [78, "An-Naba", "النبأ", 40, true],
  [79, "An-Nazi'at", "النازعات", 46, true], [80, "Abasa", "عبس", 42, true], [81, "At-Takwir", "التكوير", 29, true],
  [82, "Al-Infitar", "الانفطار", 19, true], [83, "Al-Mutaffifin", "المطففين", 36, true], [84, "Al-Inshiqaq", "الانشقاق", 25, true],
  [85, "Al-Buruj", "البروج", 22, true], [86, "At-Tariq", "الطارق", 17, true], [87, "Al-A'la", "الأعلى", 19, true],
  [88, "Al-Ghashiyah", "الغاشية", 26, true], [89, "Al-Fajr", "الفجر", 30, true], [90, "Al-Balad", "البلد", 20, true],
  [91, "Ash-Shams", "الشمس", 15, true], [92, "Al-Layl", "الليل", 21, true], [93, "Ad-Duhaa", "الضحى", 11, true],
  [94, "Ash-Sharh", "الشرح", 8, true], [95, "At-Tin", "التين", 8, true], [96, "Al-Alaq", "العلق", 19, true],
  [97, "Al-Qadr", "القدر", 5, true], [98, "Al-Bayyinah", "البينة", 8, false], [99, "Az-Zalzalah", "الزلزلة", 8, true],
  [100, "Al-Adiyat", "العاديات", 11, true], [101, "Al-Qari'ah", "القارعة", 11, true], [102, "At-Takathur", "التكاثر", 8, true],
  [103, "Al-Asr", "العصر", 3, true], [104, "Al-Humazah", "الهمزة", 9, true], [105, "Al-Fil", "الفيل", 5, true],
  [106, "Quraysh", "قريش", 4, true], [107, "Al-Ma'un", "الماعون", 7, true], [108, "Al-Kawthar", "الكوثر", 3, true],
  [109, "Al-Kafirun", "الكافرون", 6, true], [110, "An-Nasr", "النصر", 3, false], [111, "Al-Masad", "المسد", 5, true],
  [112, "Al-Ikhlas", "الإخلاص", 4, true], [113, "Al-Falaq", "الفلق", 5, true], [114, "An-Nas", "الناس", 6, true]
];
SURAHS.push(...SURAH_RAW_2.map(([id, name, arabic, ayahCount, meccan]) => ({ id, name, arabic, ayahCount, meccan })));
/* ================================================================
   Logic
   ================================================================ */

/* ---------- Constants ---------- */
const API_BASE = "https://api.quran.com/api/v4";
// True inside the iPhone app, false on the website.
const IS_APP = typeof location !== "undefined" && location.protocol === "capacitor:";
const LS_MEMORIZED = "ayah.memorized.v1";
const LS_LAST = "ayah.lastVerse.v1";
const LS_CHECK_PAGE = "ayah.checkPage.v1";
const TOTAL_PAGES = 604; // standard Madani Mushaf pagination
const AUDIO_BASE = "https://verses.quran.com/";
const LS_RECITER = "ayah.reciter.v1";
const LS_AUDIOCACHE = "ayah.audioCache.v3"; // v3: links carry the time they were saved
const AUDIO_LINK_TTL = 7 * 24 * 60 * 60 * 1000; // Quran Foundation terms: keep for a week at most
const QDC_BASE = "https://api.qurancdn.com/api/qdc"; // quran.com site API — per-word segment timings
const LS_AUTO = "ayah.auto.v1";
const LS_REPEAT = "ayah.repeat.v1";
const LS_LOOP = "ayah.loop.v1"; // multi-ayah loop range { on, from, to }
const LS_SPEED = "ayah.speed.v1";
const LS_VERSION = "ayah.version.v1";
const LS_NAV_AT = "ayah.lastNavAt.v1";
const APP_VERSION = "v57"; // keep in sync with sw.js VERSION
const LS_DISPLAY = "ayah.display.v1";
// Declared here, not in the sync section: `state` reads them at line ~224,
// long before the sync section at the bottom would execute (TDZ crash otherwise).
const LS_SYNC_META = "ayah.syncMeta.v1";
const LS_SYNC_ON = "ayah.syncOn.v1";
const LS_SESSION = "ayah.session.v1";
const LS_LAST_USER = "ayah.lastUser.v1";
const LS_ACCT_WAIT = "ayah.acctWait.v1"; // the code we are waiting for, in case the app closes while you read the email
const LS_MARKS = "ayah.marks.v1"; // the checklist: { act: { "2:5": when } }, minus = taken off
const LS_UNSAVED = "ayah.unsaved.v1"; // true while a change has not reached the account yet
const LS_PEN = "ayah.pen.v1";
const LS_TEXT_SIZE = "ayah.textSize.v1";
const LS_FOCUS = "ayah.focus.v1";
// The old GitHub-token sync is gone; don't leave a personal access token sitting in storage.
try { localStorage.removeItem("ayah.syncToken.v1"); } catch { /* ignore */ }
// Older versions saved text, tafsir and audio details from Quran.com with no expiry.
try {
  ["verseCache.v1", "pageCache.v1", "tafsirCache.v1", "wordTiming.v1", "audioCache.v2"].forEach((k) => localStorage.removeItem("ayah." + k));
} catch { /* ignore */ }
const TAFSIR_ID = 169; // Ibn Kathir (Abridged) — English

/* ---------- Recitations (Quran.com audio reciters) ---------- */
const RECITERS = [
  { id: 7,  name: "Mishari Rashid al-`Afasy" },
  { id: 2,  name: "AbdulBaset AbdulSamad (Murattal)" },
  { id: 1,  name: "AbdulBaset AbdulSamad (Mujawwad)" },
  { id: 3,  name: "Abdur-Rahman as-Sudais" },
  { id: 4,  name: "Abu Bakr al-Shatri" },
  { id: 6,  name: "Mahmoud Khalil Al-Husary" },
  { id: 12, name: "Mahmoud Khalil Al-Husary (Muallim)" },
  { id: 9,  name: "Mohamed Siddiq al-Minshawi (Murattal)" },
  { id: 8,  name: "Mohamed Siddiq al-Minshawi (Mujawwad)" },
  { id: 10, name: "Sa`ud ash-Shuraym" },
  { id: 5,  name: "Hani ar-Rifai" },
  { id: 11, name: "Mohamed al-Tablawi" }
];

/* ---------- Global verse index across the whole Qur'an (1..6236) ---------- */
const OFFSETS = [];
{
  let acc = 0;
  for (const s of SURAHS) {
    OFFSETS.push(acc);
    acc += s.ayahCount;
  }
}
const TOTAL_VERSES = accChecker();

function accChecker() {
  let total = 0;
  for (const s of SURAHS) total += s.ayahCount;
  return total;
}

/* ---------- Verse key <-> global index ---------- */
function parseKey(key) {
  const [c, a] = key.split(":").map(Number);
  return { chapter: c, ayah: a };
}
function keyFromIndex(index) {
  const i = Math.max(0, Math.min(TOTAL_VERSES - 1, index));
  let chapter = 0;
  while (chapter < 113 && OFFSETS[chapter + 1] <= i) chapter++;
  return { key: `${chapter + 1}:${i - OFFSETS[chapter] + 1}`, index: i };
}
function indexFromKey(key) {
  const { chapter, ayah } = parseKey(key);
  return OFFSETS[chapter - 1] + ayah - 1;
}

function surahById(id) {
  return SURAHS.find((s) => s.id === id) || SURAHS[0];
}
function surahNameFor(key) {
  return surahById(parseKey(key).chapter).name;
}

/* ---------- Local storage helpers ---------- */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* full disk etc. */ }
}

/* ---------- The checklist: three small acts, each with its own colour, picture and word ---------- */
const icon = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ACTS = [
  { id: "tajwid", label: "Tajwid", icon: icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>') },
  // "memorized" is what saved data has always called it; people see Hifdh
  { id: "memorized", label: "Hifdh", icon: icon('<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>') },
  { id: "tafsir", label: "Tafsir", icon: icon('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>') }
];
const actById = (id) => ACTS.find((a) => a.id === id);

// When something was ticked, in seconds since 2026. 1 = ticked before times were kept.
const MARK_EPOCH = 1767225600;
const MARK_OLD = 1;
function validKey(key) {
  if (typeof key !== "string" || !/^\d{1,3}:\d{1,3}$/.test(key)) return false;
  const s = SURAHS[parseKey(key).chapter - 1], a = parseKey(key).ayah;
  return !!s && a >= 1 && a <= s.ayahCount;
}
// Pure: keep only real acts, real ayahs and real times.
function cleanMarks(raw) {
  const out = {};
  for (const { id } of ACTS) {
    out[id] = {};
    const from = raw && typeof raw === "object" ? raw[id] : null;
    if (!from || typeof from !== "object") continue;
    for (const [k, t] of Object.entries(from)) if (validKey(k) && Number.isInteger(t) && t !== 0) out[id][k] = t;
  }
  return out;
}
// Pure: the short form an account stores: "ayah.when ayah.when" in base 36.
function packMarks(marks) {
  const out = {};
  for (const { id } of ACTS) {
    out[id] = Object.entries(marks[id] || {}).map(([k, t]) => indexFromKey(k).toString(36) + "." + t.toString(36)).join(" ");
  }
  return out;
}
function unpackMarks(packed) {
  const raw = {};
  for (const { id } of ACTS) {
    raw[id] = {};
    const text = packed && typeof packed[id] === "string" ? packed[id] : "";
    for (const part of text.split(" ")) {
      const [i, t] = part.split(".").map((x) => parseInt(x, 36));
      if (Number.isInteger(i) && i >= 0 && i < TOTAL_VERSES && Number.isInteger(t)) raw[id][keyFromIndex(i).key] = t;
    }
  }
  return cleanMarks(raw);
}
// Pure: for each ayah the latest tap wins, on whichever device it was made. So
// a tick is never lost, and one you took off does not come back.
function mergeMarks(mine, theirs) {
  const out = cleanMarks(mine);
  for (const { id } of ACTS) {
    for (const [k, t] of Object.entries((theirs && theirs[id]) || {})) {
      if (Math.abs(t) > Math.abs(out[id][k] || 0)) out[id][k] = t;
    }
  }
  return out;
}
// Pure: ayahs on an old memorized list that were never taken off since.
function addOldMemorized(marks, keys) {
  for (const k of keys || []) if (validKey(k) && !marks.memorized[k]) marks.memorized[k] = MARK_OLD;
  return marks;
}
const memorizedFrom = (marks) => new Set(Object.keys(marks.memorized).filter((k) => marks.memorized[k] > 0));
const startMarks = addOldMemorized(cleanMarks(loadJSON(LS_MARKS, {})), loadJSON(LS_MEMORIZED, []));

/* ---------- State ---------- */
const state = {
  view: "read",
  currentKey: "1:1",
  marks: startMarks,
  memorized: memorizedFrom(startMarks), // the memorized ticks again, as a Set
  listMode: "surah", // Checklist: "surah" (one surah) or "mine" (everything ticked)
  listSurah: null,
  listAct: null, // show only one act, or null for all
  listMax: 200,
  pageMode: "tick", // Page View: "tick" or "recite"
  pen: actById(loadJSON(LS_PEN, "")) ? loadJSON(LS_PEN, "") : "memorized",
  textSize: Math.max(0, Math.min(2, Number(loadJSON(LS_TEXT_SIZE, 0)) || 0)),
  focus: loadJSON(LS_FOCUS, false) === true,
  unsaved: loadJSON(LS_UNSAVED, false) === true,
  installed: false,
  deferredPrompt: null,
  reciterId: Number(loadJSON(LS_RECITER, 7)),
  audioCache: loadJSON(LS_AUDIOCACHE, {}),
  wordTimingCache: {}, // this session only
  wordTiming: null, // { key, reciterId, segs, prop } — active word-highlight timing
  wordCountFor: 0, // word count of the currently rendered ayah (for fallback timing)
  loadedAudioId: null, // "reciter:verseKey" currently loaded in the <audio> element
  checkRefWords: [], // display-form words of the page shown for reciting
  checkAyahOf: [],   // the ayah number of each of those words (same indexing)
  checkKeyOf: [],    // and its full key, "2:5"
  checkPage: Math.max(1, Math.min(TOTAL_PAGES, Number(loadJSON(LS_CHECK_PAGE, 1)) || 1)),
  autoPlay: loadJSON(LS_AUTO, false),
  repeat: Number(loadJSON(LS_REPEAT, 1)),
  loop: normalizeLoop(loadJSON(LS_LOOP, null)),
  repeatCount: 0,
  wantPlaying: false, // user/setting intent to be playing — the single source
                       // of truth for Play/Pause, so a Pause click always wins
                       // even mid repeat-restart or while the next verse loads
  speed: Number(loadJSON(LS_SPEED, 1)),
  display: loadJSON(LS_DISPLAY, ["en", "ar"]),
  tafsirCache: {}, // this session only
  syncOn: loadJSON(LS_SYNC_ON, true),
  syncMeta: loadJSON(LS_SYNC_META, { savedAt: 0, deviceId: null }),
  session: (() => { const x = loadJSON(LS_SESSION, null); return x && typeof x.token === "string" && typeof x.username === "string" ? x : null; })(),
  lastNavAt: Number(loadJSON(LS_NAV_AT, 0)),
  syncBusy: false
};

/* ---------- DOM refs ---------- */
const $ = (sel) => document.querySelector(sel);
const dom = {
  tabs: document.querySelectorAll(".tab"),
  views: document.querySelectorAll(".view"),
  memCount: $("#memCount"),
  memHeadline: $("#memHeadline"),
  memSub: $("#memSub"),
  memList: $("#memList"),
  memPageReader: $("#memPageReader"),
  memPageSurah: $("#memPageSurah"),
  memPageKey: $("#memPageKey"),
  memPageStatus: $("#memPageStatus"),
  memPageArabic: $("#memPageArabic"),
  listTabs: document.querySelectorAll("[data-listmode]"),
  pageTabs: document.querySelectorAll("[data-pagemode]"),
  pageRecite: $("#pageRecite"),
  penRow: $("#penRow"),
  actFilter: $("#actFilter"),
  listSurah: $("#listSurah"),
  listMore: $("#listMore"),
  ayahTicks: $("#ayahTicks"),
  stepTitle: $("#stepTitle"),
  stepText: $("#stepText"),
  stepGo: $("#stepGo"),
  btnSize: $("#btnSize"),
  btnFocus: $("#btnFocus"),
  readCard: $("#readCard"),
  readSurah: $("#readSurah"),
  readKey: $("#readKey"),
  readArabic: $("#readArabic"),
  readTranslation: $("#readTranslation"),
  readNotes: $("#readNotes"),
  readNotesText: $("#readNotesText"),
  readMeta: $("#readMeta"),
  btnPrev: $("#btnPrev"),
  btnNext: $("#btnNext"),
  btnShuffle: $("#btnShuffle"),
  btnQuranCom: $("#btnQuranCom"),
  installBtn: $("#installBtn"),
  toast: $("#toast"),
  refreshBtn: $("#refreshBtn"),
  readSurahSelect: $("#readSurahSelect"),
  readAyahSelect: $("#readAyahSelect"),
  reciterSelect: $("#reciterSelect"),
  btnPlay: $("#btnPlay"),
  playIcon: $("#playIcon"),
  pauseIcon: $("#pauseIcon"),
  audioFill: $("#audioFill"),
  audioEl: $("#audioEl"),
  btnAuto: $("#btnAuto"),
  btnLoop: $("#btnLoop"),
  loopRow: $("#loopRow"),
  loopFromSurah: $("#loopFromSurah"),
  loopFromAyah: $("#loopFromAyah"),
  loopToSurah: $("#loopToSurah"),
  loopToAyah: $("#loopToAyah"),
  repeatSelect: $("#repeatSelect"),
  speedSelect: $("#speedSelect"),
  dispEn: $("#dispEn"),
  dispAr: $("#dispAr"),
  dispTafsir: $("#dispTafsir"),
  readTafsir: $("#readTafsir"),
  syncSetup: $("#syncSetup"),
  syncPanel: $("#syncPanel"),
  acctOut: $("#acctOut"),
  acctIn: $("#acctIn"),
  acctName: $("#acctName"),
  acctUser: $("#acctUser"),
  acctPin: $("#acctPin"),
  acctLogin: $("#acctLogin"),
  acctSignup: $("#acctSignup"),
  acctLogout: $("#acctLogout"),
  acctDelPin: $("#acctDelPin"),
  acctDelete: $("#acctDelete"),
  acctForgot: $("#acctForgot"),
  acctReset: $("#acctReset"),
  acctResetText: $("#acctResetText"),
  acctCode: $("#acctCode"),
  acctNewPin: $("#acctNewPin"),
  acctSetPin: $("#acctSetPin"),
  acctResetBack: $("#acctResetBack"),
  acctVerify: $("#acctVerify"),
  acctVerifyText: $("#acctVerifyText"),
  acctVerifyCode: $("#acctVerifyCode"),
  acctVerifySend: $("#acctVerifySend"),
  acctVerifyBack: $("#acctVerifyBack"),
  acctContactBox: $("#acctContactBox"),
  acctContactTitle: $("#acctContactTitle"),
  acctContactText: $("#acctContactText"),
  acctContact: $("#acctContact"),
  acctContactPin: $("#acctContactPin"),
  acctContactSave: $("#acctContactSave"),
  acctMsg: $("#acctMsg"),
  syncStatus: $("#syncStatus"),
  appVersion: $("#appVersion"),
  diagLog: $("#diagLog"),
  checkSurah: $("#checkSurah"),
  checkKey: $("#checkKey"),
  checkArabic: $("#checkArabic"),
  checkRecordBtn: $("#checkRecordBtn"),
  checkRestartBtn: $("#checkRestartBtn"),
  checkReport: $("#checkReport"),
  checkLevel: $("#checkLevel"),
  checkLevelFill: $("#checkLevelFill"),
  checkStatus: $("#checkStatus"),
  checkResult: $("#checkResult"),
  checkPageInput: $("#checkPageInput"),
  checkWholePage: $("#checkWholePage"),
  checkPagePrev: $("#checkPagePrev"),
  checkPageNext: $("#checkPageNext"),
  checkCard: $("#checkCard")
};

/* ---------- Toast helper ---------- */
let toastTimer = null;
let navPending = false; // true only when a REAL user action changed the verse
function toast(msg) {
  dom.toast && (dom.toast.textContent = msg);
  dom.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2200);
}

function toggleDisplay(key) {
  // backwards-compat: older saved strings like "translation" / "all"
  let arr = Array.isArray(state.display) ? state.display.slice() : ["en", "ar", "tafsir"];
  if (arr.includes(key)) {
    arr = arr.filter((k) => k !== key);
  } else {
    arr.push(key);
  }
  state.display = arr;
  saveJSON(LS_DISPLAY, state.display);
  queuePush();
  renderRead();
}

function refreshDisplayCheckboxes() {
  const v = state.display || [];
  dom.dispEn.checked = v.includes("en");
  dom.dispAr.checked = v.includes("ar");
  dom.dispTafsir.checked = v.includes("tafsir");
}

function trimCache(obj, max) {
  const keys = Object.keys(obj);
  if (keys.length > max) delete obj[keys[0]];
}

/* Strip footnote markers (e.g. <sup foot_note=…>1</sup>) and flatten
   HTML into readable paragraphs. Returns plain text (safe for textContent). */
function htmlToText(html, cap) {
  if (!html) return "";
  const t = html
    .replace(/<sup[^>]*>.*?<\/sup>/gi, "")                 // footnote superscripts
    .replace(/<(h[1-6]|p|li|br|div|tr)[^>]*>/gi, "\n")     // block elements -> newlines
    .replace(/<[^>]+>/g, "");                                // any remaining tags
  const d = document.createElement("div");
  d.innerHTML = t; // decode HTML entities safely
  const lines = (d.textContent || "")
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  let out = lines.join("\n\n");
  if (cap && out.length > cap) out = out.slice(0, cap).trimEnd() + "…";
  return out;
}
/* ================================================================
   Quran text — built into the app, so reading never needs a connection
   Arabic: Tanzil Project (tanzil.net), CC BY 3.0, used unchanged.
   English: Saheeh International via QuranEnc.com, used unchanged with its
   footnotes. See tools/build_quran_data.py.
   ================================================================ */
let quranData = null;
let quranLoading = null;

async function fetchData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("data " + res.status);
  return res.json();
}

function loadQuran() {
  if (quranData) return Promise.resolve(quranData);
  if (!quranLoading) {
    quranLoading = Promise.all([fetchData("./data/quran-ar.json"), fetchData("./data/quran-en.json")])
      .then(([ar, en]) => (quranData = { ar: ar.ayahs, en: en.ayahs, notes: en.notes, enVersion: en.version, pages: ar.pages }))
      .catch((err) => { quranLoading = null; throw err; });
  }
  return quranLoading;
}

// Pure: split an ayah into the words the recitation timings count. A pause or
// sajdah mark stays with the word before it, and the few phrases that are
// timed as a single word (the calling "ya", for one) stay together. The text
// itself is never changed.
const PAUSE_MARK = /^[\u0615-\u061a\u06d6-\u06ed]+$/;
const JOINED_PAIRS = ["بَعْدَ مَا", "إِلْ يَاسِينَ", "وَأَن لَّوِ", "ابْنَ أُمَّ"];

// Two ayahs the timings cut differently: "ya" stands alone and the last two
// words are counted as one.
const ODD_TIMING = new Set(["60:1", "71:2"]);
const sameMarks = (t) => t.normalize("NFC"); // same vowels, whatever order they were typed in

function splitWords(text, key) {
  const odd = ODD_TIMING.has(key);
  // (7:150 has "ibna umma" as two words; 20:94 counts it as one)
  const pairs = JOINED_PAIRS.filter((p) => !(key === "7:150" && p.startsWith("ابْنَ"))).map(sameMarks);
  const parts = [];
  for (const t of String(text || "").split(/\s+/).filter(Boolean)) {
    if (parts.length && PAUSE_MARK.test(t)) parts[parts.length - 1] += " " + t;
    else parts.push(t);
  }
  const words = [];
  for (let i = 0; i < parts.length; i++) {
    let w = parts[i];
    const bare = w.replace(/[^\u0621-\u064a]/g, "");
    if (!odd && (bare === "يا" || bare === "ويا" || bare === "ها") && i + 1 < parts.length) w += " " + parts[++i];
    while (i + 1 < parts.length && pairs.includes(sameMarks(`${w.split(" ").pop()} ${parts[i + 1]}`))) w += " " + parts[++i];
    if (odd && i === parts.length - 2) w += " " + parts[++i];
    words.push({ position: words.length + 1, text: w });
  }
  return words;
}

async function loadVerse(key) {
  const q = await loadQuran();
  const ar = q.ar[key];
  if (!ar) throw new Error("unknown ayah " + key);
  return { ar, en: q.en[key] || "", notes: q.notes[key] || "", enVersion: q.enVersion, words: splitWords(ar, key), meta: `${surahNameFor(key)} • ${key}` };
}

/* ================================================================
   Word-by-word highlight timing (quran.com qdc segment data)
   ================================================================ */
const surahTimingMemo = new Map(); // session cache: `${reciterId}:${surah}` -> verse_timings[]

// Pure: qdc segments are [[wordPos, fromMs, toMs], ...] measured against the
// WHOLE-surah audio file. The app plays per-ayah mp3s cut from the same
// recitation, so subtracting the ayah's timestamp_from rebases them onto the
// per-ayah file. Quirks found in real data: a segment may be a 2-element
// continuation [pos, from] meaning "runs to the ayah end", and a single word
// can be split across two segments (same position, consecutive spans).
function ayahSegmentsFromSurahTimings(verseTimings, key) {
  if (!Array.isArray(verseTimings)) return null;
  const entry = verseTimings.find((vt) => vt && vt.verse_key === key);
  if (!entry || !Array.isArray(entry.segments) || !entry.segments.length) return null;
  const base = Number(entry.timestamp_from) || 0;
  const ayahEndRaw = Number(entry.timestamp_to);
  const segs = [];
  for (const s of entry.segments) {
    if (!Array.isArray(s) || s.length < 2) continue;
    const pos = Number(s[0]);
    const fromRaw = Number(s[1]);
    let toRaw = s.length >= 3 ? Number(s[2]) : ayahEndRaw;
    if (!isFinite(toRaw) || toRaw <= fromRaw) toRaw = isFinite(ayahEndRaw) ? ayahEndRaw : fromRaw + 1;
    const from = Math.max(0, fromRaw - base);
    const to = toRaw - base;
    if (!isFinite(pos) || !isFinite(from) || !isFinite(to) || to <= from) continue;
    segs.push([pos, from, to]);
  }
  return segs.length ? segs : null;
}

// Pure: even distribution fallback for reciters with no segment data.
function proportionalSegments(wordCount, durationMs) {
  const n = Number(wordCount) | 0;
  const dur = Number(durationMs);
  if (n <= 0 || !isFinite(dur) || dur <= 0) return null;
  const segs = [];
  for (let i = 0; i < n; i++) segs.push([i + 1, (i / n) * dur, ((i + 1) / n) * dur]);
  return segs;
}

// Pure: which word position is active at time ms (binary search; a gap in the
// segments keeps the previous word lit rather than going dark).
function pickActiveWord(segs, ms) {
  if (!Array.isArray(segs) || !segs.length) return 0;
  const t = Number(ms);
  if (!isFinite(t) || t < segs[0][1]) return 0;
  let lo = 0, hi = segs.length - 1, ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (segs[mid][1] <= t) { ans = mid; lo = mid + 1; } else { hi = mid - 1; }
  }
  return segs[ans][0] || 0;
}

async function loadWordTiming(key) {
  const reciterId = state.reciterId;
  const { chapter: surah } = parseKey(key);
  const memoKey = `${reciterId}:${surah}`;
  let timings = surahTimingMemo.get(memoKey);
  if (!timings) {
    // Instant path: a per-ayah slice saved from an earlier session.
    const saved = state.wordTimingCache[`${reciterId}:${key}`];
    if (saved && Array.isArray(saved.segs) && saved.segs.length) {
      state.wordTiming = { key, reciterId, segs: saved.segs, prop: !!saved.prop };
      return state.wordTiming;
    }
    try {
      const url = `${QDC_BASE}/audio/reciters/${reciterId}/audio_files?chapter=${surah}&segments=true`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("qdc " + res.status);
      const json = await res.json();
      const files = (json && json.audio_files) || [];
      timings = files[0] && files[0].verse_timings ? files[0].verse_timings : [];
    } catch {
      timings = [];
    }
    surahTimingMemo.set(memoKey, timings);
  }
  let segs = ayahSegmentsFromSurahTimings(timings, key);
  const prop = !segs;
  if (!segs) {
    // No real data for this reciter: the even-distribution fallback is built
    // lazily by updateWordHighlight once the audio duration is known.
    segs = null;
  }
  if (!segs) { state.wordTiming = { key, reciterId, segs: null, prop }; return null; }
  state.wordTiming = { key, reciterId, segs, prop: false };
  state.wordTimingCache[`${reciterId}:${key}`] = { segs };
  trimCache(state.wordTimingCache, 120);
  return state.wordTiming;
}

function updateWordHighlight() {
  const wt = state.wordTiming;
  if (!wt || wt.key !== state.currentKey || wt.reciterId !== state.reciterId) return;
  let segs = wt.segs;
  if (!segs && wt.prop) {
    // Proportional fallback: needs the real duration, which arrives with metadata.
    const durMs = dom.audioEl.duration * 1000;
    segs = proportionalSegments(state.wordCountFor, durMs);
    if (segs) wt.segs = segs; // build once, reuse every frame after
  }
  if (!segs) return;
  const pos = pickActiveWord(segs, dom.audioEl.currentTime * 1000);
  dom.readArabic.querySelectorAll(".qword-active").forEach((n) => n.classList.remove("qword-active"));
  if (!pos) return;
  const node = dom.readArabic.querySelector(`[data-wpos="${pos}"]`);
  if (node) node.classList.add("qword-active");
}

/* ---------- Tafsir (Ibn Kathir) ---------- */
async function loadTafsir(key) {
  if (state.tafsirCache[key]) return state.tafsirCache[key];
  try {
    const url = `${API_BASE}/tafsirs/${TAFSIR_ID}/by_ayah/${key}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("tafsir " + res.status);
    const json = await res.json();
    const txt = htmlToText(json.tafsir && json.tafsir.text, 7000);
    if (!txt) throw new Error("empty tafsir");
    state.tafsirCache[key] = txt;
    trimCache(state.tafsirCache, 60);
    return txt;
  } catch {
    return null;
  }
}

/* ================================================================
   Read view
   ================================================================ */
let readToken = 0;

/* ---------- Ticking ---------- */
function isDone(act, key) {
  return act === "memorized" ? state.memorized.has(key) : state.marks[act][key] > 0;
}
function saveMarks() {
  saveJSON(LS_MARKS, state.marks);
  saveJSON(LS_MEMORIZED, [...state.memorized]);
}
function setMark(act, key, on) {
  const now = Math.floor(Date.now() / 1000) - MARK_EPOCH;
  const t = Math.max(2, now, Math.abs(state.marks[act][key] || 0) + 1); // always later than the last tap
  state.marks[act][key] = on ? t : -t;
  if (act === "memorized") { if (on) state.memorized.add(key); else state.memorized.delete(key); }
  saveMarks();
  queuePush();
}
const TICK_WORDS = {
  tajwid: "Said out loud, with care ✓",
  memorized: "Masha'Allah, that one is yours now ★",
  tafsir: "You sat with its meaning ✓"
};
function toggleMark(act, key) {
  const on = !isDone(act, key);
  setMark(act, key, on);
  toast(on ? TICK_WORDS[act] : "Tick taken off. Come back to it whenever you like.");
  return on;
}
// A tick button: colour, picture and word together, so it never relies on colour alone.
function makeTick(act, key, withLabel) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `tick act-${act.id}${withLabel ? "" : " tick-small"}`;
  b.dataset.act = act.id;
  b.dataset.key = key;
  b.innerHTML = act.icon + (withLabel ? `<span>${act.label}</span>` : "");
  paintTick(b);
  return b;
}
function paintTick(b) {
  const act = actById(b.dataset.act), on = isDone(act.id, b.dataset.key);
  b.classList.toggle("is-on", on);
  b.setAttribute("aria-pressed", String(on));
  b.setAttribute("aria-label", `${act.label}, ${surahNameFor(b.dataset.key)} ${b.dataset.key}`);
}
function updateAyahTicks() {
  dom.ayahTicks.textContent = "";
  for (const act of ACTS) dom.ayahTicks.appendChild(makeTick(act, state.currentKey, true));
}

async function renderRead() {
  const key = state.currentKey;
  const token = ++readToken;
  dom.readCard.classList.add("is-loading");
  dom.readArabic.textContent = "…";
  dom.readTranslation.textContent = "Opening the ayah…";
  dom.readNotes.hidden = true;
  dom.readNotes.open = false;
  dom.readMeta.textContent = "";
  dom.readSurah.textContent = surahNameFor(key);
  dom.readKey.textContent = key;
  dom.btnQuranCom.href = `https://quran.com/${key}`;
  const chap = parseKey(key).chapter;
  if (String(dom.readSurahSelect.value) !== String(chap)) {
    dom.readSurahSelect.value = String(chap);
    populateAyahSelect(chap);
  }
  dom.readAyahSelect.value = String(parseKey(key).ayah);
  updateAyahTicks();

  const wantTrans = state.display.includes("en");
  const wantTafsir = state.display.includes("tafsir");
  const wantAr = state.display.includes("ar");
  dom.readArabic.hidden = !wantAr;
  dom.readTranslation.hidden = !wantTrans;
  dom.readTafsir.hidden = !wantTafsir;
  if (!wantAr && !wantTrans && !wantTafsir) {
    dom.readMeta.textContent = "Choose Arabic, English or Tafsir above to see the ayah.";
  }

  try {
    const data = await loadVerse(key);
    if (token !== readToken) return; // stale response
    if (data.ar) {
      const words = Array.isArray(data.words) ? data.words : null;
      state.wordCountFor = words ? words.length : 0;
      if (words && words.length) {
        // Word-per-span render so the recitation can light up each word
        dom.readArabic.textContent = "";
        words.forEach((w, i) => {
          const span = document.createElement("span");
          span.className = "qword";
          span.dataset.wpos = String(w.position);
          span.textContent = w.text;
          if (i < words.length - 1) {
            dom.readArabic.appendChild(span);
            dom.readArabic.appendChild(document.createTextNode(" "));
          } else {
            // The last word and the ayah number travel together, so the number
            // can never end up alone on a line of its own.
            const tail = document.createElement("span");
            tail.className = "nowrap";
            tail.appendChild(span);
            tail.appendChild(document.createTextNode(" "));
            dom.readArabic.appendChild(tail);
          }
        });
      } else {
        dom.readArabic.textContent = data.ar + "\u00A0";
      }
      const badge = document.createElement("span");
      badge.className = "ayah-badge";
      badge.textContent = String(parseKey(key).ayah); // Western numerals
      (dom.readArabic.lastElementChild && dom.readArabic.lastElementChild.classList.contains("nowrap")
        ? dom.readArabic.lastElementChild
        : dom.readArabic).appendChild(badge);
    } else {
      dom.readArabic.textContent = "—";
    }
    if (wantTrans) {
      dom.readTranslation.textContent = data.en;
      dom.readNotesText.textContent = data.notes;
      dom.readNotes.hidden = !data.notes;
      dom.readMeta.textContent = data.en
        ? `Translation: Saheeh International · QuranEnc.com v${data.enVersion}`
        : "";
    } else if (!wantAr && !wantTafsir) {
      dom.readMeta.textContent = "Choose Arabic, English or Tafsir above to see the ayah.";
    } else {
      dom.readMeta.textContent = "";
    }

    // Tafsir (only when asked for) — loaded separately so it never blocks the verse
    if (wantTafsir) {
      dom.readTafsir.hidden = false;
      dom.readTafsir.innerHTML = '<div class="tf-head">Tafsir · Ibn Kathir</div><p>Loading…</p>';
      loadTafsir(key).then((txt) => {
        if (token !== readToken) return;
        dom.readTafsir.innerHTML = "";
        const head = document.createElement("div");
        head.className = "tf-head";
        head.textContent = "Tafsir · Ibn Kathir";
        const body = document.createElement("p");
        body.textContent = txt || "Tafsir needs a connection.";
        dom.readTafsir.appendChild(head);
        dom.readTafsir.appendChild(body);
      });
    }
  } catch (err) {
    if (token !== readToken) return;
    dom.readArabic.textContent = "—";
    if (wantTrans) dom.readTranslation.textContent = "This ayah didn't open. Close the app and open it again.";
  } finally {
    if (token === readToken) dom.readCard.classList.remove("is-loading");
  }
  // Only a REAL user navigation counts as "last read". The daily verse and
  // restored positions are never pushed, so an idle/fresh device can never
  // clobber the position of the device you're actually reading on.
  if (navPending) {
    navPending = false;
    saveJSON(LS_LAST, key);
    state.lastNavAt = Date.now();
    saveJSON(LS_NAV_AT, state.lastNavAt);
    queuePush(); // last-read position follows you across devices
  }
  if (state.view === "read") updateAyahTicks();
  refreshAudio(key); // fire-and-forget; doesn't block the verse display
}

function populateSurahSelect(sel) {
  sel = sel || dom.readSurahSelect;
  sel.innerHTML = "";
  for (const s of SURAHS) {
    const opt = document.createElement("option");
    opt.value = String(s.id);
    opt.textContent = `${s.id}. ${s.name}`;
    sel.appendChild(opt);
  }
}

function populateAyahSelect(chapterId, sel) {
  const s = surahById(chapterId);
  sel = sel || dom.readAyahSelect;
  sel.innerHTML = "";
  for (let a = 1; a <= s.ayahCount; a++) {
    const opt = document.createElement("option");
    opt.value = String(a);
    opt.textContent = String(a);
    sel.appendChild(opt);
  }
}

function populateReciterSelect() {
  const sel = dom.reciterSelect;
  sel.innerHTML = "";
  for (const r of RECITERS) {
    const opt = document.createElement("option");
    opt.value = String(r.id);
    opt.textContent = r.name;
    sel.appendChild(opt);
  }
  sel.value = String(state.reciterId);
}

/* ---------- Recitation audio (like Quran.com) ---------- */
async function loadAudioUrl(key, reciterId) {
  const ck = `${reciterId}:${key}`;
  const saved = state.audioCache[ck];
  if (saved && saved.url && Date.now() - saved.at < AUDIO_LINK_TTL) return saved.url;
  const url = `${API_BASE}/verses/by_key/${key}?audio=${reciterId}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("audio api " + res.status);
  const json = await res.json();
  const rel = json.verse && json.verse.audio && json.verse.audio.url;
  if (!rel) throw new Error("no audio url");
  // The API returns three shapes: plain CDN paths ("Alafasy/mp3/…"),
  // protocol-relative mirrors ("//mirrors.quranicaudio.com/…") and
  // occasionally absolute URLs. Handle all three or playback breaks.
  const relStr = String(rel).trim();
  let full;
  if (relStr.startsWith("//")) full = "https:" + relStr;
  else if (/^https?:\/\//i.test(relStr)) full = relStr;
  else full = AUDIO_BASE + relStr;
  state.audioCache[ck] = { url: full, at: Date.now() };
  saveJSON(LS_AUDIOCACHE, state.audioCache);
  trimCache(state.audioCache, 400);
  return full;
}

function setBuffering(on) {
  if (!dom.btnPlay) return;
  dom.btnPlay.classList.toggle("is-loading", !!on);
}

let audioToken = 0;
async function refreshAudio(key) {
  const btn = dom.btnPlay;
  const el = dom.audioEl;
  const token = ++audioToken;
  const audioId = `${state.reciterId}:${key}`;
  // This verse is already loaded AND actively playing: renderRead() runs on
  // plenty of things that have nothing to do with the audio (returning to the
  // Ayah View, toggling English/Arabic, every cloud-sync tick, the app coming
  // back to the foreground) and every one of them used to land here and
  // reassign src + play(), snapping the recitation back to 0:00 mid-verse —
  // the "random cut-offs". Leave live playback completely alone.
  const playingThis = () => state.loadedAudioId === audioId && !el.paused && !el.ended;
  loadWordTiming(key).catch(() => {}); // fire-and-forget; highlight data for this verse
  if (!playingThis()) {
    // Only a real verse change resets the progress bar / briefly disables
    // Play — doing it on every re-render made the button flicker disabled,
    // swallowing a tap in the car.
    btn.disabled = true;
    dom.audioFill.style.width = "0%";
    setBuffering(state.wantPlaying);
  }
  try {
    const url = await loadAudioUrl(key, state.reciterId);
    if (token !== audioToken) return; // a newer verse was requested meanwhile
    btn.dataset.url = url;
    btn.disabled = false;
    btn.title = "Play verse recitation";
    if (playingThis()) return;
    // Only CONTINUE an already-playing session (state.wantPlaying already
    // true from an actual Play tap) — Auto-play/Loop must never spontaneously
    // start audio on their own, or opening/reconnecting to the app with
    // either toggle left on from a previous session would blast audio with
    // no user action at all. Re-checked live (not a snapshot from before
    // this await) so a Pause click during the fetch always wins too.
    if (state.wantPlaying) {
      state.loadedAudioId = audioId;
      dom.audioEl.src = url;
      dom.audioEl.playbackRate = state.speed;
      dom.audioEl.play().then(() => {
        dom.playIcon.style.display = "none";
        dom.pauseIcon.style.display = "";
      }).catch(() => {
        state.wantPlaying = false;
        setBuffering(false);
        dom.playIcon.style.display = "";
        dom.pauseIcon.style.display = "none";
      });
    }
  } catch {
    btn.dataset.url = "";
    btn.title = "Audio unavailable offline";
    setBuffering(false);
  }
}

function applySpeed() {
  if (dom.audioEl) dom.audioEl.playbackRate = state.speed;
}
function togglePlay() {
  const el = dom.audioEl;
  const url = dom.btnPlay.dataset.url;
  if (!url) { toast("No recitation for this one while offline — it will play once you're back online."); return; }
  // Decide on app-level intent, not el.paused — the element is briefly
  // "paused" mid repeat-restart and mid verse-change, and a Pause click
  // landing in that gap must still stop playback, not restart it.
  if (state.wantPlaying) {
    state.wantPlaying = false;
    state.repeatCount = 0;
    el.pause();
    setBuffering(false);
    dom.playIcon.style.display = "";
    dom.pauseIcon.style.display = "none";
  } else {
    state.wantPlaying = true;
    state.loadedAudioId = `${state.reciterId}:${state.currentKey}`;
    if (el.src !== url) el.src = url;
    el.playbackRate = state.speed;
    state.repeatCount = 0;
    setBuffering(true);
    el.play().then(() => {
      dom.playIcon.style.display = "none";
      dom.pauseIcon.style.display = "";
    }).catch(() => {
      state.wantPlaying = false;
      setBuffering(false);
      toast("The recitation couldn't start. Check your connection and try again.");
    });
  }
}

function goPrev() {
  navPending = true;
  const { index } = keyFromIndex(indexFromKey(state.currentKey));
  state.currentKey = keyFromIndex(index - 1).key;
  renderRead();
}
function goNext() {
  navPending = true;
  const { index } = keyFromIndex(indexFromKey(state.currentKey));
  state.currentKey = keyFromIndex(index + 1).key;
  renderRead();
}
function goShuffle() {
  navPending = true;
  state.currentKey = keyFromIndex(Math.floor(Math.random() * TOTAL_VERSES)).key;
  renderRead();
}

// Swipe left/right on a card to navigate without reaching for the buttons —
// mainly for one-handed phone use. A horizontal-enough, far-enough drag
// counts as a swipe; anything more vertical (scrolling) or short (a tap on
// a button/dropdown inside the card) is ignored.
function addSwipeNav(el, onSwipeLeft, onSwipeRight) {
  if (!el) return;
  let startX = 0, startY = 0, tracking = false;
  el.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { tracking = false; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) onSwipeLeft(); else onSwipeRight();
  }, { passive: true });
}

/* ---------- Loop a range of ayahs (multi-ayah repeat) ---------- */
function normalizeLoop(raw) {
  // Always returns a safe { on, from, to } — invalid/unknown endpoints are
  // dropped so a bad cloud payload or old storage can never break playback.
  const l = { on: false, from: null, to: null };
  if (raw && typeof raw === "object") {
    l.on = raw.on === true;
    for (const k of ["from", "to"]) {
      const v = typeof raw[k] === "string" ? raw[k] : null;
      if (v && /^\d+:\d+$/.test(v) && indexFromKey(v) >= 0 && indexFromKey(v) < TOTAL_VERSES) {
        l[k] = v;
      }
    }
  }
  return l;
}
function loopActive() {
  return !!(state.loop && state.loop.on && state.loop.from && state.loop.to);
}
// What should happen when the current ayah's audio ends? Pure helper (unit-
// tested): "wrap" = jump back to the start of the selection, "next" = play on,
// "off" = loop disabled (fall back to the autoPlay logic).
function loopAdvance() {
  if (!loopActive()) return "off";
  const cur = indexFromKey(state.currentKey);
  const to = indexFromKey(state.loop.to);
  return cur === to ? "wrap" : "next";
}
function syncLoopUI() {
  if (!dom.btnLoop || !dom.loopRow) return;
  populateSurahSelect(dom.loopFromSurah);
  populateSurahSelect(dom.loopToSurah);
  const fromChap = state.loop.from ? parseKey(state.loop.from).chapter : null;
  const toChap = state.loop.to ? parseKey(state.loop.to).chapter : null;
  if (fromChap) {
    dom.loopFromSurah.value = String(fromChap);
    populateAyahSelect(fromChap, dom.loopFromAyah);
    dom.loopFromAyah.value = String(parseKey(state.loop.from).ayah);
  }
  if (toChap) {
    dom.loopToSurah.value = String(toChap);
    populateAyahSelect(toChap, dom.loopToAyah);
    dom.loopToAyah.value = String(parseKey(state.loop.to).ayah);
  }
  dom.loopRow.hidden = !state.loop.on;
  dom.btnLoop.classList.toggle("is-on", state.loop.on);
  dom.btnLoop.setAttribute("aria-pressed", String(state.loop.on));
}
function setLoopEndpoint(which, chap, ayah) {
  // Changing a surah resets that endpoint's ayah to 1 (same as the read
  // selector). Keeps from ≤ to by moving the OTHER endpoint when out of order.
  const key = `${chap}:${ayah}`;
  state.loop[which] = key;
  if (state.loop.from && state.loop.to &&
      indexFromKey(state.loop.from) > indexFromKey(state.loop.to)) {
    state.loop[which === "from" ? "to" : "from"] = key;
  }
  saveJSON(LS_LOOP, state.loop);
  queuePush();
  syncLoopUI();
}
/* ================================================================
   Checklist
   ================================================================ */
// Pure: the next small thing to do, starting from an ayah: the first act not
// ticked yet (tajwid, hifdh, tafsir), then on to the next ayah.
function nextStep(fromKey, done) {
  const start = indexFromKey(fromKey);
  for (let i = 0; i < TOTAL_VERSES; i++) {
    const key = keyFromIndex((start + i) % TOTAL_VERSES).key;
    const act = ACTS.find((a) => !done(a.id, key));
    if (act) return { act: act.id, key };
  }
  return null;
}
// Pure: how many ticks were made since the start of a day.
function stepsSince(marks, dayStart) {
  let n = 0;
  for (const { id } of ACTS) for (const t of Object.values(marks[id])) if (t >= dayStart) n++;
  return n;
}
function startOfToday() {
  return Math.max(2, Math.floor(new Date().setHours(0, 0, 0, 0) / 1000) - MARK_EPOCH);
}

let shownStep = null;
function renderStep() {
  const today = stepsSince(state.marks, startOfToday());
  shownStep = nextStep(state.currentKey, isDone);
  dom.stepTitle.textContent = today ? `${today} small step${today === 1 ? "" : "s"} today, masha'Allah` : "One small step for today";
  if (!shownStep) { dom.stepText.textContent = "Every ayah, every step. Allahumma barik."; dom.stepGo.hidden = true; return; }
  const where = `${surahNameFor(shownStep.key)} ${shownStep.key}`;
  const what = {
    tajwid: `Listen to ${where}, then say it slowly, once.`,
    memorized: `Spend a minute memorizing ${where}.`,
    tafsir: `Read what ${where} means.`
  }[shownStep.act];
  dom.stepText.textContent = today ? `That is enough for today. If you'd like more: ${what.charAt(0).toLowerCase() + what.slice(1)}` : what;
  dom.stepGo.hidden = false;
}
function doStep() {
  if (!shownStep) return;
  const { act, key } = shownStep;
  if (key !== state.currentKey) { state.currentKey = key; navPending = true; }
  if (act === "tafsir" && !state.display.includes("tafsir")) {
    state.display = [...state.display, "tafsir"];
    saveJSON(LS_DISPLAY, state.display);
    refreshDisplayCheckboxes();
  }
  setView("read");
}

// Pure: the ayahs the list shows, in Quran order.
function checklistKeys(mode, surahId, act, marks) {
  const done = (id, k) => marks[id][k] > 0;
  if (mode === "surah") {
    const keys = Array.from({ length: surahById(surahId).ayahCount }, (_, i) => `${surahId}:${i + 1}`);
    return act ? keys.filter((k) => done(act, k)) : keys;
  }
  const mine = new Set();
  for (const { id } of ACTS) if (!act || act === id) for (const k of Object.keys(marks[id])) if (done(id, k)) mine.add(k);
  return [...mine].sort((a, b) => indexFromKey(a) - indexFromKey(b));
}

function renderChecklistHead() {
  const all = checklistKeys("mine", null, null, state.marks).length;
  dom.memCount.textContent = all;
  dom.memHeadline.textContent = all === 0 ? "Small steps count" : `You've spent time with ${all} ayah${all === 1 ? "" : "s"}`;
  dom.memSub.textContent = "Tick whatever you did. One tick is enough for a day.";
  const surah = state.listSurah || parseKey(state.currentKey).chapter;
  dom.actFilter.textContent = "";
  const chip = (id, html, on) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `act-chip${id ? " act-" + id : ""}${on ? " is-on" : ""}`;
    b.dataset.act = id || "";
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = html;
    dom.actFilter.appendChild(b);
  };
  chip(null, "<span>All</span>", !state.listAct);
  for (const a of ACTS) {
    const n = checklistKeys(state.listMode, surah, a.id, state.marks).length;
    chip(a.id, `${a.icon}<span>${a.label}</span><b>${n}</b>`, state.listAct === a.id);
  }
}

// Opens at the ayah you're on, not at the top of a long surah.
function openChecklist() {
  if (state.listMode === "surah") state.listMax = Math.max(state.listMax, parseKey(state.currentKey).ayah + 20);
  renderChecklist();
  const row = [...dom.memList.children].find((li) => li.firstChild.dataset && li.firstChild.dataset.open === state.currentKey);
  dom.memList.scrollTop = row ? row.offsetTop : 0;
}

function renderChecklist() {
  renderChecklistHead();
  if (state.view !== "checklist") return; // the list itself is only drawn when you can see it
  renderStep();
  const surah = state.listSurah || parseKey(state.currentKey).chapter;
  dom.listTabs.forEach((t) => {
    const on = t.dataset.listmode === state.listMode;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  dom.listSurah.hidden = state.listMode !== "surah";
  dom.listSurah.value = String(surah);
  const keys = checklistKeys(state.listMode, surah, state.listAct, state.marks);
  // the list can draw before the text has loaded: fill in the Arabic once it has
  if (keys.length && !quranData) loadQuran().then(renderChecklist).catch(() => {});
  dom.memList.textContent = "";
  if (!keys.length) {
    const li = document.createElement("li");
    li.className = "empty-state";
    li.textContent = state.listAct
      ? `No ${actById(state.listAct).label} ticks here yet. There's no rush.`
      : "Nothing ticked yet. Say one ayah out loud, tick it, and that's a step.";
    dom.memList.appendChild(li);
  }
  for (const key of keys.slice(0, state.listMax)) {
    const li = document.createElement("li");
    li.className = "mem-item";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "mem-open";
    open.dataset.open = key;
    open.setAttribute("aria-label", `Open ${surahNameFor(key)} ${key}`);
    const name = document.createElement("span");
    name.className = "mem-key";
    name.textContent = key;
    const text = document.createElement("span");
    text.className = "mem-meaning";
    text.lang = "ar"; text.dir = "rtl";
    text.textContent = (quranData && quranData.ar[key]) || "";
    open.appendChild(name);
    open.appendChild(text);
    li.appendChild(open);
    for (const act of ACTS) li.appendChild(makeTick(act, key, false));
    dom.memList.appendChild(li);
  }
  dom.listMore.hidden = keys.length <= state.listMax;
}

/* ================================================================
   Page View: one Mushaf page, to tick or to recite
   ================================================================ */
// Pure: the Mushaf page an ayah is on, from the first ayah of every page.
function pageOfKey(pageStarts, key) {
  const at = indexFromKey(key);
  let page = 1;
  for (let i = 0; i < pageStarts.length && indexFromKey(pageStarts[i]) <= at; i++) page = i + 1;
  return page;
}

function showPage(page) {
  state.checkPage = page;
  saveJSON(LS_CHECK_PAGE, page);
  if (dom.checkPageInput) dom.checkPageInput.value = String(page);
}
let drawnRecite = null; // what the recite page holds now, so a result stays put when you come back to it
function renderPageView() {
  const tick = state.pageMode === "tick";
  dom.pageTabs.forEach((t) => {
    const on = t.dataset.pagemode === state.pageMode;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  dom.memPageReader.hidden = !tick;
  dom.pageRecite.hidden = tick;
  if (tick) return renderMemPage(state.checkPage);
  const want = `${state.checkPage}|${state.checkOnly || ""}`;
  if (want === drawnRecite) return Promise.resolve();
  drawnRecite = want;
  return renderCheckPage(state.checkPage);
}
function setPageMode(mode) {
  if (state.pageMode === mode) return;
  if (checkRec.active || checkRec.starting) resetCheckState(); // never leave the mic on behind another screen
  state.checkOnly = null;
  state.pageMode = mode;
  renderPageView();
}

// After you move in Ayah View, Page View follows you there once. Pages you
// turn yourself afterwards stay where you left them.
let followedKey = null;
async function followReading() {
  const q = await loadQuran();
  const key = state.currentKey;
  if (followedKey !== key && !checkRec.active) {
    followedKey = key;
    state.checkOnly = null;
    showPage(pageOfKey(q.pages, key));
  }
  await renderPageView();
}

// Links from the iPhone widget. #check=1:6 (its Recite button) opens that one
// ayah ready to recite; #ayah=1:6 (a tap on the ayah) shows it in Ayah View.
// Neither moves your saved place.
function linkTarget(hash) {
  const m = /^#(check|ayah)=(\d{1,3}:\d{1,3})$/.exec(hash || "");
  return m && validKey(m[2]) ? { to: m[1], key: m[2] } : null;
}
async function openLink() {
  const link = linkTarget(location.hash);
  if (!link) return;
  history.replaceState(null, "", location.pathname + location.search); // so the same link works again
  if (link.to === "check") { await openCheckKey(link.key); return; }
  state.currentKey = link.key;
  if (state.view === "read") await renderRead(); else setView("read");
}
async function openCheckKey(key) {
  const page = pageOfKey((await loadQuran()).pages, key);
  resetCheckState();
  followedKey = state.currentKey;
  state.checkOnly = key;
  state.pageMode = "recite";
  showPage(page);
  setView("page");
}

let memPageToken = 0;
async function renderMemPage(pageNumber) {
  if (!dom.memPageArabic) return;
  const token = ++memPageToken;
  renderPens();
  dom.memPageStatus.textContent = "Opening the page…";
  dom.memPageArabic.textContent = "";
  try {
    const data = await loadPage(pageNumber);
    if (token !== memPageToken) return;
    dom.memPageKey.textContent = `Page ${pageNumber}`;
    dom.memPageSurah.textContent = pageSurahs(data.verses);
    buildMushafRows(dom.memPageArabic, data.verses, () => "ayah-neutral");
    dom.memPageArabic.querySelectorAll(".ayah-group").forEach((g) => {
      g.setAttribute("role", "button");
      g.tabIndex = 0;
    });
    paintPageTicks();
    dom.memPageStatus.textContent = "";
  } catch (err) {
    if (token !== memPageToken) return;
    dom.memPageArabic.textContent = "—";
    dom.memPageStatus.textContent = "This page didn't open. Close the app and open it again.";
  }
}
function pageSurahs(verses) {
  const first = verses.length ? surahNameFor(verses[0].key) : "";
  const last = verses.length ? surahNameFor(verses[verses.length - 1].key) : "";
  return first === last ? first : `${first} – ${last}`;
}
function paintPageTicks() {
  dom.memPageArabic.querySelectorAll(".ayah-group").forEach((g) => {
    const on = isDone(state.pen, g.dataset.key);
    g.className = `ayah-group ${on ? "ayah-mem act-" + state.pen : "ayah-neutral"}`;
    g.setAttribute("aria-pressed", String(on));
  });
}
function renderPens() {
  dom.penRow.textContent = "";
  for (const a of ACTS) {
    const b = document.createElement("button");
    b.type = "button";
    const on = a.id === state.pen;
    b.className = `act-chip act-${a.id}${on ? " is-on" : ""}`;
    b.dataset.act = a.id;
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = `${a.icon}<span>${a.label}</span>`;
    dom.penRow.appendChild(b);
  }
}

/* ---------- Comfort: bigger text, and a focus mode with only the essentials ---------- */
function applyComfort() {
  const root = document.documentElement;
  if (!root) return;
  root.dataset.size = String(state.textSize);
  root.classList.toggle("focus", state.focus);
  dom.btnFocus.classList.toggle("is-on", state.focus);
  dom.btnFocus.setAttribute("aria-pressed", String(state.focus));
}

/* ================================================================
   View switching + events
   ================================================================ */
function setView(name) {
  // Leaving Page View must never leave the mic listening in the
  // background with no visible recording UI — stop and discard silently.
  if (state.view === "page" && name !== "page" && (checkRec.active || checkRec.starting)) {
    resetCheckState();
  }
  state.view = name;
  dom.tabs.forEach((t) => {
    const on = t.dataset.view === name;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  dom.views.forEach((v) => v.classList.toggle("is-active", v.dataset.view === name));

  if (name === "read") renderRead();
  if (name === "checklist") openChecklist();
  if (name === "page") followReading().catch(() => {});
}

function wireEvents() {
  dom.tabs.forEach((t) =>
    t.addEventListener("click", () => setView(t.dataset.view))
  );
  dom.listTabs.forEach((t) =>
    t.addEventListener("click", () => {
      state.listMode = t.dataset.listmode;
      state.listMax = 200;
      renderChecklist();
    })
  );
  dom.pageTabs.forEach((t) => t.addEventListener("click", () => setPageMode(t.dataset.pagemode)));
  dom.listSurah.addEventListener("change", () => {
    state.listSurah = Number(dom.listSurah.value);
    state.listMax = 200;
    renderChecklist();
  });
  dom.listMore.addEventListener("click", () => { state.listMax += 200; renderChecklist(); });
  dom.actFilter.addEventListener("click", (e) => {
    const b = e.target.closest(".act-chip");
    if (!b) return;
    state.listAct = b.dataset.act || null;
    state.listMax = 200;
    renderChecklist();
  });
  dom.memList.addEventListener("click", (e) => {
    const tick = e.target.closest(".tick"), open = e.target.closest(".mem-open");
    if (tick) {
      // the row stays where it is, so a second tap undoes the first
      toggleMark(tick.dataset.act, tick.dataset.key);
      paintTick(tick);
      renderChecklistHead();
      renderStep();
    } else if (open) {
      state.currentKey = open.dataset.open;
      navPending = true;
      setView("read");
    }
  });
  dom.stepGo.addEventListener("click", doStep);
  dom.ayahTicks.addEventListener("click", (e) => {
    const tick = e.target.closest(".tick");
    if (!tick) return;
    toggleMark(tick.dataset.act, tick.dataset.key);
    paintTick(tick);
    renderChecklist();
  });
  dom.btnSize.addEventListener("click", () => {
    state.textSize = (state.textSize + 1) % 3;
    saveJSON(LS_TEXT_SIZE, state.textSize);
    applyComfort();
    toast(["Text size: normal", "Text size: large", "Text size: largest"][state.textSize]);
  });
  dom.btnFocus.addEventListener("click", () => {
    state.focus = !state.focus;
    saveJSON(LS_FOCUS, state.focus);
    applyComfort();
    toast(state.focus ? "Focus on. Just the ayah." : "Focus off");
  });

  dom.btnPrev.addEventListener("click", goPrev);
  dom.btnNext.addEventListener("click", goNext);
  dom.btnShuffle.addEventListener("click", goShuffle);
  dom.btnQuranCom.addEventListener("click", () => {
    window.open(`https://quran.com/${state.currentKey}`, "_blank", "noopener");
  });
  if (dom.checkRecordBtn) dom.checkRecordBtn.addEventListener("click", toggleCheckRecording);
  if (dom.checkRestartBtn) dom.checkRestartBtn.addEventListener("click", resetCheckState);
  if (dom.checkReport) dom.checkReport.addEventListener("click", (e) => {
    const li = e.target.closest && e.target.closest(".cr-item");
    if (!li) return;
    const w = dom.checkArabic.querySelectorAll(".qword")[Number(li.dataset.idx)];
    if (!w) return;
    w.scrollIntoView({ block: "center", behavior: "smooth" });
    w.classList.remove("qword-flash"); void w.offsetWidth; w.classList.add("qword-flash");
  });
  if (dom.checkPagePrev) dom.checkPagePrev.addEventListener("click", () => goCheckPage(-1));
  if (dom.checkPageNext) dom.checkPageNext.addEventListener("click", () => goCheckPage(1));
  if (dom.checkPageInput) {
    dom.checkPageInput.value = String(state.checkPage);
    dom.checkPageInput.addEventListener("change", () => {
      let n = parseInt(dom.checkPageInput.value, 10);
      if (!isFinite(n) || n < 1) n = 1;
      if (n > TOTAL_PAGES) n = TOTAL_PAGES;
      dom.checkPageInput.value = String(n);
      state.checkOnly = null;
      showPage(n);
      renderPageView();
    });
    if (dom.checkWholePage) dom.checkWholePage.addEventListener("click", () => {
      state.checkOnly = null;
      resetCheckState();
      renderPageView();
    });
  }
  dom.penRow.addEventListener("click", (e) => {
    const b = e.target.closest(".act-chip");
    if (!b) return;
    state.pen = b.dataset.act;
    saveJSON(LS_PEN, state.pen);
    renderPens();
    paintPageTicks();
  });
  const tickFromPage = (e) => {
    const group = e.target.closest(".ayah-group");
    if (!group || !group.dataset.key) return;
    toggleMark(state.pen, group.dataset.key);
    paintPageTicks();
    renderChecklist();
  };
  dom.memPageArabic.addEventListener("click", tickFromPage);
  dom.memPageArabic.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tickFromPage(e); }
  });

  addSwipeNav(dom.readCard, goNext, goPrev);
  addSwipeNav(dom.checkCard, () => { if (!checkRec.active) goCheckPage(1); }, () => { if (!checkRec.active) goCheckPage(-1); });

  // Keyboard arrows for quick reading
  document.addEventListener("keydown", (e) => {
    if (state.view !== "read") return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
  });

  // Surah / ayah selector on Read
  dom.readSurahSelect.addEventListener("change", () => {
    const chap = Number(dom.readSurahSelect.value);
    populateAyahSelect(chap);
    navPending = true;
    state.currentKey = `${chap}:1`;
    renderRead();
  });
  dom.readAyahSelect.addEventListener("change", () => {
    navPending = true;
    state.currentKey = `${dom.readSurahSelect.value}:${dom.readAyahSelect.value}`;
    renderRead();
  });

  // Audio — playback continues / repeat / auto-advance
  dom.btnPlay.addEventListener("click", togglePlay);
  dom.audioEl.addEventListener("waiting", () => setBuffering(state.wantPlaying));
  ["playing", "pause", "error", "ended"].forEach((ev) => dom.audioEl.addEventListener(ev, () => setBuffering(false)));
  dom.reciterSelect.addEventListener("change", () => {
    state.reciterId = Number(dom.reciterSelect.value);
    saveJSON(LS_RECITER, state.reciterId);
    state.audioCache = {};
    saveJSON(LS_AUDIOCACHE, state.audioCache);
    queuePush();
    renderRead();
  });
  dom.btnAuto.addEventListener("click", () => {
    state.autoPlay = !state.autoPlay;
    saveJSON(LS_AUTO, state.autoPlay);
    queuePush();
    dom.btnAuto.classList.toggle("is-on", state.autoPlay);
    dom.btnAuto.setAttribute("aria-pressed", String(state.autoPlay));
    toast(state.autoPlay ? "Auto-play on — the next ayah will follow" : "Auto-play off");
  });
  dom.btnLoop.addEventListener("click", () => {
    state.loop.on = !state.loop.on;
    if (state.loop.on && (!state.loop.from || !state.loop.to)) {
      // First enable: seed the selection with the ayah you're on.
      state.loop.from = state.currentKey;
      state.loop.to = state.currentKey;
    }
    saveJSON(LS_LOOP, state.loop);
    queuePush();
    syncLoopUI();
    toast(state.loop.on
      ? `Looping ${state.loop.from} → ${state.loop.to} until you pause`
      : "Loop off");
  });
  dom.refreshBtn.addEventListener("click", () => checkForUpdates(true));
  dom.repeatSelect.addEventListener("change", () => {
    state.repeat = Number(dom.repeatSelect.value);
    state.repeatCount = 0;
    saveJSON(LS_REPEAT, state.repeat);
    queuePush();
    toast(`Repeat: ${state.repeat}×`);
  });
  dom.loopFromSurah.addEventListener("change", () => setLoopEndpoint("from", Number(dom.loopFromSurah.value), 1));
  dom.loopFromAyah.addEventListener("change", () => setLoopEndpoint("from", Number(dom.loopFromSurah.value), Number(dom.loopFromAyah.value)));
  dom.loopToSurah.addEventListener("change", () => setLoopEndpoint("to", Number(dom.loopToSurah.value), 1));
  dom.loopToAyah.addEventListener("change", () => setLoopEndpoint("to", Number(dom.loopToSurah.value), Number(dom.loopToAyah.value)));
  dom.speedSelect.addEventListener("change", () => {
    state.speed = Number(dom.speedSelect.value);
    saveJSON(LS_SPEED, state.speed);
    applySpeed();
    queuePush();
    toast(`Playback speed: ${state.speed}×`);
  });
  dom.dispEn.addEventListener("change", () => toggleDisplay("en"));
  dom.dispAr.addEventListener("change", () => toggleDisplay("ar"));
  dom.dispTafsir.addEventListener("change", () => toggleDisplay("tafsir"));

  dom.audioEl.addEventListener("ended", () => {
    if (state.repeat > 1) {
      // Repeat this ayah the chosen number of times first.
      // Restart cleanly: pause, rewind to 0, reset the fill bar, then give the
      // element one animation-frame before play() so Chrome/iOS WebKit actually
      // re-triggers from the beginning instead of stalling at the end marker.
      state.repeatCount++;
      if (state.repeatCount < state.repeat) {
        const el = dom.audioEl;
        el.pause();
        el.currentTime = 0;
        dom.audioFill.style.width = "0%";
        updateWordHighlight(); // rewind resets the lit word too
        // Guard for any environment without rAF (tests, older engines): fall
        // back to playing on the next macrotask instead.
        const raf = (typeof requestAnimationFrame === "function")
          ? requestAnimationFrame
          : (cb) => setTimeout(cb, 0);
        raf(() => {
          if (!state.wantPlaying) return; // user paused during the restart gap
          el.play()
            .then(() => {
              dom.playIcon.style.display = "none";
              dom.pauseIcon.style.display = "";
            })
            .catch(() => {});
        });
        return;
      }
    }
    state.repeatCount = 0; // reset for the next verse
    const loopStep = loopAdvance();
    if (loopStep === "wrap") {
      // Finished the last ayah of the selection: jump back to its first ayah
      // and keep playing. (From === To means one ayah loops until paused.)
      navPending = true;
      state.currentKey = state.loop.from;
      renderRead();
      return;
    }
    if (loopStep === "next") {
      goNext(); // still inside the selection — play on
      return;
    }
    if (state.autoPlay) {
      goNext(); // continue to the next ayah (#2)
    } else {
      state.wantPlaying = false;
      dom.playIcon.style.display = "";
      dom.pauseIcon.style.display = "none";
      dom.audioFill.style.width = "0%";
    }
  });
  dom.audioEl.addEventListener("timeupdate", () => {
    const d = dom.audioEl.duration;
    if (d && isFinite(d)) {
      dom.audioFill.style.width = `${(dom.audioEl.currentTime / d) * 100}%`;
    }
    updateWordHighlight();
  });

  // Install button for Android / desktop Chrome-style prompts
  dom.installBtn.addEventListener("click", async () => {
    if (state.deferredPrompt) {
      state.deferredPrompt.prompt();
      const choice = await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      dom.installBtn.hidden = true;
      if (choice.outcome === "accepted") toast("Added to your home screen. Welcome.");
    } else {
      toast("On iPhone: Safari → Share → “Add to Home Screen”");
    }
  });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    dom.installBtn.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    state.installed = true;
    dom.installBtn.hidden = true;
  });
}

/* ================================================================
   Reconnect (back online): update the app itself, then sync data
   ================================================================ */
// Pure: what should the page do when the reported remote version differs
// from the one this tab is running?
function updateDecision(remote, current) {
  return remote && current && remote !== current ? "reload" : "none";
}

async function onBackOnline() {
  try {
    refreshSW(); // ask the SW to check for a newer worker (fire-and-forget)
    const remote = await fetchRemoteVersion();
    if (remote) saveJSON(LS_VERSION, remote);
    if (updateDecision(remote, APP_VERSION) === "reload") {
      toast("A fresh version is ready — updating…");
      setTimeout(() => location.reload(), 1200);
      return;
    }
    // Data refresh over the fresh connection: push this device's real state,
    // then adopt the cloud position.
    if (state.syncOn && state.session) {
      const pushed = await pushSync();
      await pullSync(true);
      refreshSyncStatus();
      toast(pushed ? "Back online. Your progress is saved ✓" : "Back online");
    }
  } catch { /* reconnect bookkeeping must never break the app */ }
}

function onWentOffline() {
  toast("You're offline, and that's fine. Reading and memorizing still work.");
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => { onBackOnline(); });
  window.addEventListener("offline", () => { onWentOffline(); });
}

/* ================================================================
   Service worker (progressive enhancement — safe to fail)
   ================================================================ */
function registerSW() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* ignore — still works without offline */
    });
  });
}

/* ---------- Update / refresh ---------- */
async function fetchRemoteVersion() {
  try {
    const res = await fetch("./sw.js?t=" + Date.now(), { cache: "no-store" });
    if (!res.ok) return null;
    const text = await res.text();
    const m = text.match(/VERSION\s*=\s*"([^"]+)"/);
    return m ? m[1] : null;
  } catch {
    return null; // offline or blocked
  }
}

async function refreshSW() {
  try {
    if (!("serviceWorker" in navigator)) return;
    await navigator.serviceWorker.ready;
    await navigator.serviceWorker.getRegistration().then((reg) => reg && reg.update());
  } catch { /* ignore */ }
}

async function checkForUpdates(manual) {
  const remote = await fetchRemoteVersion();
  const local = loadJSON(LS_VERSION, "");
  if (remote) saveJSON(LS_VERSION, remote);

  if (!manual) {
    // Quiet auto-check on launch: keep the service worker pointed at the latest.
    if (remote && remote !== local) refreshSW();
    return;
  }

  const btn = dom.refreshBtn;
  btn.disabled = true;
  btn.classList.add("is-spinning");
  try {
    if (!remote) {
      toast("You're offline, so no update check for now");
      return;
    }
    await refreshSW();
    toast(remote !== local ? "A fresh version is ready — refreshing…" : "You're on the latest — refreshing…");
    setTimeout(() => location.reload(), 650);
  } finally {
    btn.disabled = false;
    btn.classList.remove("is-spinning");
  }
}

/* ================================================================
   Accounts + saving (iPhone <-> Mac). Make an account (email and PIN,
   confirmed with a code sent to the inbox) and your ticks, your place and your settings follow
   you between devices. The app is a static site, so accounts live on a
   small server of their own (accounts-api/, a Cloudflare Worker); a login
   gives each device a session token kept in localStorage.
   Rules: last-write-wins for settings; for each tick the latest tap wins, so
   none is ever lost. Saves by itself after every change; fails silent, always.
   ================================================================ */
const ACCOUNTS_API =
  typeof location !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    ? "http://localhost:8787"
    : "https://ayah-accounts.lujane.workers.dev";
let syncVersion = 0; // version of the account's cloud copy we last saw — compare-and-swap for writes
/* The UNION baseline that stops any device from erasing another device's
   stars. We PERSIST the last set we saw in the cloud and only treat an empty
   pull as "cloud is empty" after we ACTUALLY read it — so a push that races
   ahead of a read can never write [] over real stars. */
const LS_REMOTE_MEM = "ayah.remoteMemorized.v1";
let lastRemoteMemorized = new Set(loadJSON(LS_REMOTE_MEM, []).filter((k) => typeof k === "string"));
/* Position baseline: the last REAL reading position we saw in the cloud.
   Unlike stars (a union), position is a single value — so a device with no
   real spot of its own must CARRY THIS FORWARD on push, never erase it.
   Persisted so a booting device still knows the cloud position. */
const LS_REMOTE_POS = "ayah.remotePos.v1";
let lastRemotePos = loadJSON(LS_REMOTE_POS, null);
let baselineKnown = false; // true only once we've read the cloud this session
// LS_SYNC_META / LS_SYNC_ON / LS_SESSION live in the top constants block.

function syncReady() { return !!(state.syncOn && state.session); }

async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth && state.session) headers.Authorization = "Bearer " + state.session.token;
  const res = await fetch(ACCOUNTS_API + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store"
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty or non-JSON body */ }
  return { status: res.status, ok: res.ok, data };
}

function setSession(session) {
  state.session = session;
  if (session) saveJSON(LS_SESSION, session);
  else { try { localStorage.removeItem(LS_SESSION); } catch { /* ignore */ } }
  if (!session && acctWait && acctWait.kind === "contact") setAcctWait(null);
  renderAccountPanel();
}
function sessionExpired() {
  baselineKnown = false;
  setSession(null);
  syncStatusMsg("You're logged out. Tap Account to log back in.");
}

function deviceId() {
  if (!state.syncMeta.deviceId) {
    state.syncMeta.deviceId = "dev-" + Math.random().toString(36).slice(2, 10);
    saveJSON(LS_SYNC_META, state.syncMeta);
  }
  return state.syncMeta.deviceId;
}
function syncStatusMsg(msg) {
  if (dom.syncStatus) dom.syncStatus.textContent = msg;
}
// This device's ticks, including any memorized ayah that has no time yet.
function currentMarks() {
  return addOldMemorized(cleanMarks(state.marks), state.memorized);
}
function collectSyncPayload() {
  // Union local stars with the last set we saw in the cloud so a push from one
  // device can never erase a star another device added. (lastRemoteMemorized
  // is refreshed right before every push — see pushSync.)
  // Ayahs that were ticked and later taken off stay off.
  const marks = currentMarks();
  const merged = [...new Set([...state.memorized, ...lastRemoteMemorized])].filter((k) => !(marks.memorized[k] < 0));
  const spot = loadJSON(LS_LAST, null);
  // Real local reading spot? Use it (local "last read" wins).
  // Otherwise CARRY FORWARD the last real position we saw in the cloud, so an
  // idle/empty device can never erase your other device's position.
  let lastVerse;
  if (spot && !isDailySeed(spot)) {
    lastVerse = spot;
  } else if (lastRemotePos && lastRemotePos.verse && !isDailySeed(lastRemotePos.verse)) {
    lastVerse = lastRemotePos.verse;
  }
  return {
    memorized: merged, // also read by the first App Store version
    marks: packMarks(marks),
    lastVerse: lastVerse, // undefined only when the cloud itself has none
    reciterId: state.reciterId,
    repeat: state.repeat,
    speed: state.speed,
    autoPlay: state.autoPlay,
    loop: { on: state.loop.on, from: state.loop.from, to: state.loop.to },
    display: state.display,
    savedAt: Date.now(),
    device: deviceId()
  };
}
/* ---- Diagnostics: triple-tap the footer to dump local/cloud/will-push ---- */
async function debugDump() {
  if (!dom.diagLog) { toast("diag: element missing"); return; }
  let remote = null;
  try {
    const r = await api("/data");
    remote = r.ok ? r.data : { http: r.status, body: r.data };
  } catch (e) {
    remote = { error: String(e && e.message ? e.message : e) };
  }
  const local = {
    thisDevice: deviceId(),
    signedInAs: state.session ? state.session.username : null,
    syncReady: syncReady(),
    syncVersion: syncVersion,
    baselineKnown: baselineKnown,
    localLastVerse: loadJSON(LS_LAST, null),
    localLastNavAt: state.lastNavAt,
    localMemorized: [...state.memorized],
    cachedCloudMemorized: [...lastRemoteMemorized],
    cachedCloudPosition: lastRemotePos ? lastRemotePos.verse : null
  };
  const willPush = collectSyncPayload();
  const report =
    "LOCAL:\n" + JSON.stringify(local, null, 2) + "\n" +
    "\nCLOUD (your account's current copy):\n" + JSON.stringify(remote, null, 2) + "\n" +
    "\nWILL-PUSH (next payload):\n" + JSON.stringify(willPush, null, 2);
  dom.diagLog.textContent = report;
  dom.diagLog.hidden = false;
  console.log("[ayah diagnostics]", report);
  toast("diagnostics shown ↓");
}
let pushTimer = null;
let changeCount = 0;
function setUnsaved(on) {
  if (state.unsaved === on) return;
  state.unsaved = on;
  saveJSON(LS_UNSAVED, on);
}
// Every change saves itself. Until the account has it, the change is
// remembered as unsaved and tried again (see syncCycle).
function queuePush() {
  changeCount++;
  setUnsaved(true);
  if (!state.syncOn) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushSync().catch(() => {}), 1500);
}
async function pushSync() {
  if (!syncReady() || state.syncBusy) return false;
  if (typeof fetch !== "function") return false;
  state.syncBusy = true;
  syncStatusMsg("Saving…");
  let ok = false;
  try {
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      // CORE ANTI-CLOBBER GUARD: before writing, always read the cloud first
      // and union against it. A device that cannot READ must not WRITE — its
      // view of the world is unknowably stale, and writing would erase stars
      // another device made. applyPosition=false, so a stale cloud position can
      // never yank this device's real spot either.
      const baseline = await pullSync(false);
      if (baseline) applyRemote(baseline, false);
      if (!state.session) break; // the session ended during the read
      if (!baselineKnown) {
        syncStatusMsg(NOT_SAVED);
        break;
      }
      const payload = collectSyncPayload();
      const sent = changeCount;
      // Visible proof of what this device is writing to the cloud.
      console.log("[ayah sync] pushing", JSON.stringify(payload));
      const r = await api("/data", { method: "PUT", body: { baseVersion: syncVersion, data: payload } });
      if (r.status === 409 && attempt < 2) continue; // your other device wrote first: re-read, merge, retry
      if (r.status === 401) { sessionExpired(); break; }
      if (!r.ok) { syncStatusMsg(NOT_SAVED); break; }
      syncVersion = r.data.version;
      state.syncMeta.savedAt = Date.now();
      saveJSON(LS_SYNC_META, state.syncMeta);
      syncStatusMsg(SAVED);
      ok = true;
      if (changeCount === sent) setUnsaved(false);
    }
  } catch (e) {
    syncStatusMsg(NOT_SAVED);
  } finally {
    state.syncBusy = false;
    if (ok && state.unsaved) queuePush(); // something changed while this was on its way
  }
  return ok;
}
async function pullSync(applyPosition) {
  if (!syncReady() || typeof fetch !== "function") return null;
  try {
    const r = await api("/data");
    if (r.status === 401) { sessionExpired(); return null; }
    if (!r.ok || !r.data) { baselineKnown = false; if (state.unsaved) syncStatusMsg(NOT_SAVED); return null; }
    syncVersion = r.data.version || 0;
    baselineKnown = true; // we really read the cloud (an empty account counts: it is KNOWN empty)
    const remote = r.data.data;
    if (remote && typeof remote === "object") {
      applyRemote(remote, applyPosition);
      if (!state.unsaved) syncStatusMsg(SAVED);
      return remote;
    }
    return null;
  } catch (e) {
    baselineKnown = false;
    if (state.unsaved) syncStatusMsg(NOT_SAVED);
    return null;
  }
}

function applyRemote(remote, applyPosition) {
  let touched = false;
  // Keep the union baseline in sync with the cloud AND persisted to disk, so a
  // later push unions against what the cloud actually holds.
  if (Array.isArray(remote.memorized)) {
    lastRemoteMemorized = new Set(remote.memorized.filter((k) => typeof k === "string"));
    saveJSON(LS_REMOTE_MEM, [...lastRemoteMemorized]);
  }
  // Ticks: for each ayah the latest tap wins (see mergeMarks), so nothing is
  // lost and a tick taken off stays off. An older app only sends a memorized list.
  const before = JSON.stringify(state.marks) + state.memorized.size;
  state.marks = addOldMemorized(mergeMarks(currentMarks(), unpackMarks(remote.marks)), remote.memorized);
  state.memorized = memorizedFrom(state.marks);
  if (JSON.stringify(state.marks) + state.memorized.size !== before) {
    saveMarks();
    renderChecklist();
    if (state.view === "page" && state.pageMode === "tick") paintPageTicks();
    touched = true;
  }
  // Settings + position: only trust a remote that is newer than our last push
  if (remote.savedAt && remote.savedAt > (state.syncMeta.savedAt || 0)) {
    const rRec = Number(remote.reciterId);
    if (rRec && RECITERS.some((r) => r.id === rRec) && rRec !== state.reciterId) {
      state.reciterId = rRec;
      saveJSON(LS_RECITER, state.reciterId);
      populateReciterSelect();
      state.audioCache = {};
      saveJSON(LS_AUDIOCACHE, state.audioCache);
      touched = true;
    }
    const rRep = Number(remote.repeat);
    if (rRep >= 1 && rRep !== state.repeat) {
      state.repeat = rRep;
      saveJSON(LS_REPEAT, state.repeat);
      if (dom.repeatSelect) dom.repeatSelect.value = String(state.repeat);
      touched = true;
    }
    const rSpeed = Number(remote.speed);
    if (rSpeed >= 0.25 && rSpeed <= 3 && rSpeed !== state.speed) {
      state.speed = rSpeed;
      saveJSON(LS_SPEED, state.speed);
      if (dom.speedSelect) dom.speedSelect.value = String(state.speed);
      applySpeed();
      touched = true;
    }
    if (typeof remote.autoPlay === "boolean" && remote.autoPlay !== state.autoPlay) {
      state.autoPlay = remote.autoPlay;
      saveJSON(LS_AUTO, state.autoPlay);
      if (dom.btnAuto) {
        dom.btnAuto.classList.toggle("is-on", state.autoPlay);
        dom.btnAuto.setAttribute("aria-pressed", String(state.autoPlay));
      }
      touched = true;
    }
    const rLoop = normalizeLoop(remote.loop);
    if ((rLoop.on || rLoop.from || rLoop.to) &&
        JSON.stringify(rLoop) !== JSON.stringify(state.loop)) {
      state.loop = rLoop;
      saveJSON(LS_LOOP, state.loop);
      syncLoopUI();
      touched = true;
    }
    if (Array.isArray(remote.display) && remote.display.length &&
        JSON.stringify(remote.display) !== JSON.stringify(state.display)) {
      state.display = remote.display;
      saveJSON(LS_DISPLAY, state.display);
      refreshDisplayCheckboxes();
      touched = true;
    }
    // Update the position baseline whenever the cloud holds a REAL position,
    // whether or not this device adopts it right now. An empty device's next
    // push will then carry this verse forward instead of erasing it.
    if (typeof remote.lastVerse === "string" && !isDailySeed(remote.lastVerse) &&
        indexFromKey(remote.lastVerse) >= 0 && indexFromKey(remote.lastVerse) < TOTAL_VERSES) {
      lastRemotePos = { verse: remote.lastVerse, savedAt: remote.savedAt || 0 };
      saveJSON(LS_REMOTE_POS, lastRemotePos);
    }
    if (applyPosition && typeof remote.lastVerse === "string" &&
        remote.savedAt > state.lastNavAt &&
        !isDailySeed(remote.lastVerse) &&
        indexFromKey(remote.lastVerse) >= 0 && indexFromKey(remote.lastVerse) < TOTAL_VERSES &&
        remote.lastVerse !== state.currentKey) {
      state.currentKey = remote.lastVerse;
      state.lastNavAt = Math.max(state.lastNavAt, remote.savedAt);
      saveJSON(LS_NAV_AT, state.lastNavAt);
      saveJSON(LS_LAST, remote.lastVerse);
      touched = true;
    }
  }
  if (touched) renderRead();
}
const SAVED = "Saved to your account ✓";
const NOT_SAVED = "Not in your account yet. It's safe on this device and will try again by itself.";
function refreshSyncStatus() {
  if (!state.session) syncStatusMsg("Saved on this device. An account keeps it safe if you change phones.");
  else if (state.unsaved) syncStatusMsg(NOT_SAVED);
  else syncStatusMsg(SAVED);
}

/* ---- Account panel (log in / create account / log out / delete) ---- */
function acctMsg(text) {
  if (dom.acctMsg) dom.acctMsg.textContent = text || "";
}
// Waiting for a code from an email: { step: "verify" (new account or new email)
// or "reset" (forgot PIN), kind, email, ticket, until }. Kept on the device,
// because going to read the email can close the app.
let acctWait = null;
function setAcctWait(wait) {
  acctWait = wait;
  if (wait) saveJSON(LS_ACCT_WAIT, wait);
  else { try { localStorage.removeItem(LS_ACCT_WAIT); } catch { /* ignore */ } }
  for (const box of [dom.acctCode, dom.acctNewPin, dom.acctVerifyCode]) if (box) box.value = "";
  renderAccountPanel();
}
function restoreAcctWait() {
  const w = loadJSON(LS_ACCT_WAIT, null);
  if (!w) return;
  // An email being added belongs to the login that asked for it.
  if (!(w.until > Date.now()) || (w.kind === "contact") !== !!state.session) { setAcctWait(null); return; }
  acctWait = w;
  if (dom.syncPanel) dom.syncPanel.classList.add("is-open");
  // The boxes are at the bottom of the page: go back to where the person was.
  setTimeout(() => { if (acctWait === w && dom.syncSetup && dom.syncSetup.scrollIntoView) dom.syncSetup.scrollIntoView({ block: "start" }); }, 400);
}
const codeUntil = () => Date.now() + 15 * 60 * 1000;
const accountName = () => (state.session ? state.session.contact || state.session.username : "");
function renderAccountPanel() {
  const on = !!state.session, s = state.session || {};
  if (dom.acctOut) dom.acctOut.hidden = on || !!acctWait;
  if (dom.acctReset) dom.acctReset.hidden = !acctWait || acctWait.step !== "reset";
  if (dom.acctVerify) dom.acctVerify.hidden = !acctWait || acctWait.step !== "verify";
  if (dom.acctIn) dom.acctIn.hidden = !on || !!acctWait;
  if (acctWait && dom.acctVerifyText) {
    dom.acctVerifyText.textContent = `We sent an email to ${acctWait.email}. Type the 6-digit code from it here. It works for 15 minutes. Nothing there? Check your junk mail.`;
    dom.acctResetText.textContent = `If ${acctWait.email} has an account, a 6-digit code is on its way. It works for 15 minutes. Check your junk mail too.`;
  }
  if (dom.acctName) dom.acctName.textContent = accountName();
  if (dom.syncSetup) dom.syncSetup.textContent = on ? "👤 " + accountName() : "👤 Account";
  if (on && dom.acctContactTitle) {
    dom.acctContactTitle.textContent = s.hasEmail ? "Change your email" : "Add an email";
    dom.acctContactText.textContent = s.hasEmail
      ? "If you forget your PIN, we email you a code."
      : "With an email, we can send you a code if you ever forget your PIN.";
  }
}
// What the server says about the account, kept with the login.
function sessionFrom(data, token) {
  return { token, username: data.username, contact: data.contact || null, hasEmail: !!data.hasEmail };
}
// Logins from before emails don't know about them yet.
async function refreshAccount() {
  if (!state.session || state.session.hasEmail !== undefined) return;
  const token = state.session.token;
  const r = await api("/me");
  if (r.ok && r.data && "hasEmail" in r.data && state.session && state.session.token === token) setSession(sessionFrom(r.data, token));
}
// Another person's account on this device must never inherit the previous
// person's stars or place, so switching accounts starts from a clean slate.
function wipeLocalSyncedData() {
  state.marks = cleanMarks(null);
  state.memorized = new Set();
  state.lastNavAt = 0;
  state.syncMeta.savedAt = 0;
  lastRemoteMemorized = new Set();
  lastRemotePos = null;
  baselineKnown = false;
  syncVersion = 0;
  for (const k of [LS_MARKS, LS_MEMORIZED, LS_LAST, LS_NAV_AT, LS_REMOTE_MEM, LS_REMOTE_POS]) {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  }
  saveJSON(LS_SYNC_META, state.syncMeta);
  renderChecklist();
}
async function enterAccount(data, kind) {
  acctMsg("");
  const previous = loadJSON(LS_LAST_USER, null);
  if (previous && previous !== data.username) wipeLocalSyncedData();
  saveJSON(LS_LAST_USER, data.username);
  setAcctWait(null);
  setSession(sessionFrom(data, data.token));
  toast(kind === "signup" ? "Welcome. Saving your progress…" : "Welcome back. Bringing your progress over…");
  // If this device has a real spot it has read before, keep it — don't let
  // another device's position teleport it. A brand-new device (no saved
  // spot) still adopts the account's position so it starts where you left off.
  const hasLocalSpot = !!loadJSON(LS_LAST, null);
  await pullSync(!hasLocalSpot);
  await pushSync(); // then write this device's state (always)
  refreshSyncStatus();
  if (dom.syncPanel) dom.syncPanel.classList.remove("is-open");
}
const NO_SERVER = "Can't reach the server. Check your connection and try again.";
// Runs one account request with its button off, and shows what went wrong.
async function acctRequest(button, busy, path, body, auth) {
  if (button) button.disabled = true;
  acctMsg(busy);
  try {
    const r = await api(path, { method: "POST", auth: !!auth, body });
    if (r.ok && r.data) { acctMsg(""); return r.data; }
    acctMsg((r.data && r.data.error) || `That didn't work (${r.status}). Try again.`);
  } catch {
    acctMsg(NO_SERVER);
  } finally {
    if (button) button.disabled = false;
  }
  return null;
}
async function authenticate(kind) {
  const contact = (dom.acctUser.value || "").trim();
  const pin = (dom.acctPin.value || "").trim();
  if (!contact || !pin) { acctMsg("Enter your email and a PIN."); return; }
  const signup = kind === "signup";
  const data = await acctRequest(signup ? dom.acctSignup : dom.acctLogin, signup ? "Sending you a code…" : "Logging in…", "/" + kind, { contact, pin });
  if (!data || !(data.token || data.ticket)) return;
  dom.acctPin.value = "";
  if (data.ticket) setAcctWait({ step: "verify", kind: "signup", email: contact, ticket: data.ticket, until: codeUntil() });
  else await enterAccount(data, kind).catch(() => {});
}
// The code from the email: finishes a new account, or an added email.
async function confirmEmail() {
  const code = (dom.acctVerifyCode.value || "").trim(), wait = acctWait;
  if (!wait || !code) { acctMsg("Type the code from the email."); return; }
  const adding = wait.kind === "contact";
  const data = await acctRequest(dom.acctVerifySend, "Checking…", "/verify", { ticket: wait.ticket, code }, adding);
  if (!data) return;
  if (!adding) { if (data.token) await enterAccount(data, "signup").catch(() => {}); return; }
  setAcctWait(null);
  if (!state.session) return;
  setSession(sessionFrom(data, state.session.token));
  toast("Your email is confirmed");
}
async function forgotPin() {
  const contact = (dom.acctUser.value || "").trim();
  if (!contact) { acctMsg("Type your email in the first box, then tap Forgot your PIN."); return; }
  if (await acctRequest(dom.acctForgot, "One moment…", "/forgot", { contact })) setAcctWait({ step: "reset", kind: "reset", email: contact, until: codeUntil() });
}
async function setNewPin() {
  const code = (dom.acctCode.value || "").trim(), pin = (dom.acctNewPin.value || "").trim();
  if (!acctWait || !code || !pin) { acctMsg("Enter the code and a new PIN."); return; }
  const data = await acctRequest(dom.acctSetPin, "Saving your new PIN…", "/reset", { contact: acctWait.email, code, pin });
  if (data && data.token) await enterAccount(data, "login").catch(() => {});
}
async function saveContact() {
  const contact = (dom.acctContact.value || "").trim(), pin = (dom.acctContactPin.value || "").trim();
  if (!contact || !pin) { acctMsg("Enter your email and your PIN."); return; }
  const data = await acctRequest(dom.acctContactSave, "Sending you a code…", "/contact", { contact, pin }, true);
  if (!data || !data.ticket || !state.session) return;
  dom.acctContact.value = "";
  dom.acctContactPin.value = "";
  dom.acctContactBox.open = false;
  setAcctWait({ step: "verify", kind: "contact", email: contact, ticket: data.ticket, until: codeUntil() });
}
async function logOut() {
  if (!state.session) return;
  try { await pushSync(); } catch { /* best effort: one last save before leaving */ }
  api("/logout", { method: "POST" }).catch(() => {});
  baselineKnown = false;
  setSession(null);
  refreshSyncStatus();
  toast("Logged out. Your progress stays on this device.");
}
async function deleteAccount() {
  const pin = (dom.acctDelPin.value || "").trim();
  if (!pin) { acctMsg("Enter your PIN to confirm."); return; }
  if (!confirm("Delete this account and everything saved in it for good? This device keeps what it has locally.")) return;
  try {
    const r = await api("/delete-account", { method: "POST", body: { pin } });
    if (!r.ok) { acctMsg((r.data && r.data.error) || `Couldn't delete (${r.status}).`); return; }
    dom.acctDelPin.value = "";
    acctMsg("");
    saveJSON(LS_LAST_USER, null);
    baselineKnown = false;
    setSession(null);
    refreshSyncStatus();
    toast("Your account has been deleted");
  } catch {
    acctMsg(NO_SERVER);
  }
}
function wireSync() {
  restoreAcctWait();
  renderAccountPanel();
  if (dom.syncSetup) {
    dom.syncSetup.addEventListener("click", () => {
      dom.syncPanel.classList.toggle("is-open");
    });
  }
  if (dom.acctLogin) dom.acctLogin.addEventListener("click", () => authenticate("login"));
  if (dom.acctSignup) dom.acctSignup.addEventListener("click", () => authenticate("signup"));
  if (dom.acctPin) dom.acctPin.addEventListener("keydown", (e) => { if (e.key === "Enter") authenticate("login"); });
  if (dom.acctForgot) dom.acctForgot.addEventListener("click", forgotPin);
  if (dom.acctSetPin) dom.acctSetPin.addEventListener("click", setNewPin);
  for (const back of [dom.acctResetBack, dom.acctVerifyBack]) if (back) back.addEventListener("click", () => { acctMsg(""); setAcctWait(null); });
  if (dom.acctVerifySend) dom.acctVerifySend.addEventListener("click", confirmEmail);
  if (dom.acctContactSave) dom.acctContactSave.addEventListener("click", saveContact);
  refreshAccount().catch(() => {});
  if (dom.acctLogout) dom.acctLogout.addEventListener("click", logOut);
  if (dom.acctDelete) dom.acctDelete.addEventListener("click", deleteAccount);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncCycle();
    else if (state.unsaved) pushSync().catch(() => {}); // leaving the app: save now, not in a second
  });
  setInterval(() => {
    if (!document.hidden) syncCycle();
  }, 90000);
  refreshSyncStatus();

  // Triple-tap the footer (version span) to reveal a diagnostics dump:
  // local state, your account's current cloud copy, and the exact payload this
  // device is about to push. Non-intrusive — single/double taps still do nothing.
  let footClicks = 0;
  let footTimer = null;
  const foot = dom.appVersion || $("#appVersion") || document.querySelector(".foot");
  if (foot) {
    foot.addEventListener("click", (e) => {
      e.stopPropagation();
      footClicks++;
      clearTimeout(footTimer);
      footTimer = setTimeout(() => {
        if (footClicks >= 3) { footClicks = 0; debugDump(); }
        else { footClicks = 0; }
      }, 300);
    });
  }
}

/* Background cycle: pull the cloud — adopting a newer position (so devices
   converge on "last read wins") and unioning memorized — then only re-push if
   the remote was actually newer (otherwise we'd clobber it with stale data). */
function syncCycle() {
  if (!syncReady()) return;
  if (state.unsaved) { pushSync().catch(() => {}); return; }
  const prevSaved = state.syncMeta.savedAt || 0;
  pullSync(true).then((remote) => {
    if (remote && remote.savedAt && remote.savedAt > prevSaved) queuePush();
  }).catch(() => {});
}

/* ================================================================
   Memorization check — recite out loud, compare against the verse.
   Runs a Quran-tuned Whisper model (tarteel-ai/whisper-base-ar-quran,
   quantized to ONNX) entirely in the browser via transformers.js — no
   audio ever leaves the device. ~130MB total (model + WASM runtime):
   part of the iPhone app; on the website, fetched once from our own site and
   cached by the service worker.
   ================================================================ */
const ASR_MODEL_ID = "tarteel-whisper-quran";
// transformers.js and its WebAssembly engine ship with the app (built by
// tools/build_asr_vendor.sh), so no code is ever downloaded from anywhere else.
const ASR_LIB_DIR = "./vendor/asr-4.2.0/";
// In the iPhone app all of it is already on the phone; the website downloads it once.
const ASR_BUNDLED = IS_APP;

// Pure: strip tashkeel/diacritics, tatweel, and fold letter variants that
// Whisper's output and Quran.com's script don't always agree on (hamza
// seats, alef maksura, teh marbuta) so a transcription and the reference
// verse compare on the letters that actually matter for "did you say the
// right word", not on marks.
function normalizeArabicWord(w) {
  return String(w || "")
    .replace(/[ً-ْٖ-ٰٟۖ-ࣰۭ-ࣿ]/g, "") // tashkeel/marks
    .replace(/ـ/g, "") // tatweel
    .replace(/[آأإٱ]/g, "ا") // alef variants -> bare alef
    .replace(/ة/g, "ه") // teh marbuta -> heh
    .replace(/ى/g, "ي") // alef maksura -> yeh
    .replace(/ؤ/g, "و") // waw with hamza -> waw
    .replace(/ئ/g, "ي") // yeh with hamza -> yeh
    .replace(/[^ؠ-ي٠-٩]/g, "") // drop punctuation/other
    .trim();
}
// Like tokenizeArabic, but keeps each word's original (diacritized) form next
// to its normalized one — the normalized form is what gets compared, the
// original is what gets shown ("you said X").
function tokenizeArabicWithRaw(text) {
  return String(text || "")
    .split(/\s+/)
    .map((raw) => ({ norm: normalizeArabicWord(raw), raw: raw.replace(/[^\u0600-\u06FF]/g, "") }))
    .filter((t) => t.norm);
}
function tokenizeArabic(text) {
  return String(text || "").split(/\s+/).map(normalizeArabicWord).filter(Boolean);
}

// Pure: similarity of two already-normalized words, 0..1 (1 = identical).
// Words shorter than 3 letters only ever match exactly — one wrong letter in a
// two-letter word is a different word, not a near miss.
function wordSimilarity(a, b) {
  if (a === b) return 1;
  const n = a.length, m = b.length;
  if (Math.min(n, m) < 3) return 0;
  let prev = new Array(m + 1);
  for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    const cur = [i];
    for (let j = 1; j <= m; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return 1 - prev[m] / Math.max(n, m);
}
const CLOSE_MIN_SIM = 0.75; // "heard something very like it" — flagged, not counted as right
const CLOSE_WEIGHT = 0.6;
const SUBST_WEIGHT = 0.001;
function matchWeight(sim) { return sim === 1 ? 1 : sim >= CLOSE_MIN_SIM ? CLOSE_WEIGHT : 0; }

// Pure: word-level alignment between the reference text and what the mic
// heard. Beyond plain word-for-word matching it tolerates what a speech
// model really does to Quranic text: a one-letter slip scores as "close"
// rather than flat wrong, and a compound the Quran.com word list writes as one
// word but the model splits in two (يَا أَيُّهَا) — or the reverse — still
// matches. Returns per reference word "said" | "close" | "missed"
// (index-aligned with refWords, so callers zip it against the display words),
// how far into the text the reciter got (`reached`: words past it are simply
// not recited yet, not mistakes) and how many heard words matched nothing.
function alignRecitation(refWords, saidWords, saidRaw) {
  const raw = saidRaw && saidRaw.length === saidWords.length ? saidRaw : saidWords; // what to show for a heard word
  const n = refWords.length, m = saidWords.length;
  const W = m + 2;
  // dp[i][j] = best score aligning refWords[i..] with saidWords[j..]. Solved
  // from the END backwards and then read from the FRONT, so that when two
  // alignments score the same (a phrase repeated on the page, or only a few
  // words heard so far) the EARLIEST one wins — a reciter works through the
  // page from the top, so a heard "الرحمن الرحيم" belongs to the Bismillah
  // they just recited, not to an ayah further down.
  const dp = new Float64Array((n + 2) * W); // 64-bit on purpose: 32-bit rounding turns equal scores into unequal ones and breaks the tie-breaking below
  const mv = new Uint8Array((n + 2) * W); // 1 skip-ref, 2 skip-said, 3 one:one, 4 one ref:two said, 5 two ref:one said, 6 substitution
  const at = (i, j) => i * W + j;
  for (let i = n; i >= 0; i--) {
    for (let j = m; j >= 0; j--) {
      if (i === n && j === m) continue;
      let best = -1, move = 0;
      // candidates in tie-break priority order (strict > keeps the earlier one)
      if (i < n && j < m) {
        const w = matchWeight(wordSimilarity(refWords[i], saidWords[j]));
        if (w > 0 && dp[at(i + 1, j + 1)] + w > best) { best = dp[at(i + 1, j + 1)] + w; move = 3; }
      }
      if (i < n && j + 1 < m) {
        const w4 = matchWeight(wordSimilarity(refWords[i], saidWords[j] + saidWords[j + 1]));
        if (w4 > 0 && dp[at(i + 1, j + 2)] + w4 > best) { best = dp[at(i + 1, j + 2)] + w4; move = 4; }
      }
      if (i + 1 < n && j < m) {
        const w5 = matchWeight(wordSimilarity(refWords[i] + refWords[i + 1], saidWords[j]));
        if (w5 > 0 && dp[at(i + 2, j + 1)] + 2 * w5 > best) { best = dp[at(i + 2, j + 1)] + 2 * w5; move = 5; }
      }
      // Substitution: pair a reference word with a heard word that doesn't match
      // it, so a wrong word can be reported as "said X instead of Y". Worth a
      // hair more than skipping both, and far less than any real match, so it
      // never costs a match.
      if (i < n && j < m && dp[at(i + 1, j + 1)] + SUBST_WEIGHT > best) { best = dp[at(i + 1, j + 1)] + SUBST_WEIGHT; move = 6; }
      if (j < m && dp[at(i, j + 1)] > best) { best = dp[at(i, j + 1)]; move = 2; }
      if (i < n && dp[at(i + 1, j)] > best) { best = dp[at(i + 1, j)]; move = 1; }
      dp[at(i, j)] = best;
      mv[at(i, j)] = move;
    }
  }
  const perWord = refWords.map(() => "missed");
  const heard = refWords.map(() => null); // what was heard for this word (null = nothing lined up with it)
  const saidRef = saidWords.map(() => -1); // for each heard word: the reference word it lined up with (-1 = none)
  const grade = (sim) => (sim === 1 ? "said" : "close");
  let i = 0, j = 0, extraWords = 0;
  while (i < n || j < m) {
    const move = mv[at(i, j)];
    if (move === 3) {
      perWord[i] = grade(wordSimilarity(refWords[i], saidWords[j]));
      heard[i] = raw[j]; saidRef[j] = i;
      i++; j++;
    } else if (move === 4) {
      perWord[i] = grade(wordSimilarity(refWords[i], saidWords[j] + saidWords[j + 1]));
      heard[i] = raw[j] + " " + raw[j + 1]; saidRef[j] = i; saidRef[j + 1] = i;
      i++; j += 2;
    } else if (move === 5) {
      const g = grade(wordSimilarity(refWords[i] + refWords[i + 1], saidWords[j]));
      perWord[i] = g; perWord[i + 1] = g;
      heard[i] = raw[j]; heard[i + 1] = raw[j]; saidRef[j] = i;
      i += 2; j++;
    } else if (move === 6) {
      heard[i] = raw[j]; saidRef[j] = i; // stays "missed": something else was said here
      i++; j++;
    } else if (move === 2 || i >= n) {
      extraWords++; j++;
    } else {
      i++;
    }
  }
  const correct = perWord.filter((x) => x === "said").length;
  const close = perWord.filter((x) => x === "close").length;
  let reached = 0;
  perWord.forEach((x, idx) => { if (x !== "missed") reached = idx + 1; });
  return {
    perWord,
    heard,
    saidRef,
    correct,
    close,
    total: n,
    reached,
    accuracy: n ? (correct + close * CLOSE_WEIGHT) / n : 0,
    // accuracy over just the part recited — stopping half way through a page
    // and getting that half right is a good recitation, not a bad one
    reachedAccuracy: reached ? (correct + close * CLOSE_WEIGHT) / reached : 0,
    extraWords
  };
}
// Pure: turn an accuracy score into the short verdict shown under the result.
function recitationVerdict(accuracy) {
  if (accuracy >= 0.9) return "Beautiful, masha'Allah ✅";
  if (accuracy >= 0.6) return "So close. Have a gentle look at the highlighted words.";
  return "That's okay, this is how it settles in. Try again whenever you're ready.";
}

let asrPipelinePromise = null;
async function getAsrPipeline(onProgress) {
  if (!asrPipelinePromise) {
    asrPipelinePromise = (async () => {
      const { pipeline, env } = await import(ASR_LIB_DIR + "transformers.js");
      // The library defaults its engine files to a public CDN; use our copies.
      // It has already picked the right build for this browser, so keep the names.
      const wasm = env.backends.onnx.wasm;
      const local = (url) => new URL(ASR_LIB_DIR + url.split("/").pop(), location.href).href;
      wasm.wasmPaths = { mjs: local(wasm.wasmPaths.mjs), wasm: local(wasm.wasmPaths.wasm) };
      env.useWasmCache = false; // same files either way, and the app's own URL scheme can't be cached by it
      env.allowRemoteModels = false; // only ever fetch our own hosted model — never HF Hub
      env.allowLocalModels = true; // browser default is false; "local" here just means "our own URL"
      env.localModelPath = "./models/";
      env.useBrowserCache = false; // the SW's own ASR_CACHE already persists these — skip transformers.js's separate cache so a ~130MB download isn't stored twice
      return pipeline("automatic-speech-recognition", ASR_MODEL_ID, {
        dtype: "q8",
        progress_callback: onProgress
      });
    })().catch((err) => { asrPipelinePromise = null; throw err; });
  }
  return asrPipelinePromise;
}

// Resample a captured Float32 PCM buffer to the 16kHz mono Whisper expects.
async function resampleTo16k(float32, fromRate) {
  if (fromRate === 16000) return float32;
  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const targetLen = Math.ceil((float32.length * 16000) / fromRate);
  const offline = new OfflineCtx(1, targetLen, 16000);
  const buf = offline.createBuffer(1, float32.length, fromRate);
  buf.copyToChannel(float32, 0);
  const src = offline.createBufferSource();
  src.buffer = buf;
  src.connect(offline.destination);
  src.start();
  const rendered = await offline.startRendering();
  return rendered.getChannelData(0);
}

// Pure: boost a quiet recording up to a healthy peak level before it goes
// to the model. A phone mic (especially held at a distance, e.g. propped up
// in a car) often captures noticeably quieter audio than the studio
// recitations everything else in the app plays back — a small model reading
// that quiet signal makes more mistakes than it needs to. Leaves
// already-loud audio and silence alone.
function normalizeGain(pcm) {
  let peak = 0;
  for (let i = 0; i < pcm.length; i++) {
    const abs = Math.abs(pcm[i]);
    if (abs > peak) peak = abs;
  }
  if (peak < 1e-4 || peak >= 0.85) return pcm;
  const gain = 0.85 / peak;
  const out = new Float32Array(pcm.length);
  for (let i = 0; i < pcm.length; i++) out[i] = pcm[i] * gain;
  return out;
}

const CHECK_MAX_SECONDS = 600; // 10 min safety cap — a full page is a few minutes; keeps a forgotten recording from growing forever
const CHECK_PERIODIC_MS = 5000; // how often the in-progress check refreshes while reciting
// Segmenting (see planAsrSegments): cut on real pauses, at most ~18s apart.
const ASR_MIN_SEGMENT_SECONDS = 2;
const ASR_MAX_SEGMENT_SECONDS = 18;
const ASR_PAUSE_MS = 250; // a quiet stretch at least this long counts as a pause

// One recording attempt. Everything async that belongs to an attempt checks
// `cancelled` after every await, so a Restart (or starting a new take, or
// leaving the tab) can never have a stale result from the previous attempt
// paint itself back onto the page afterwards.
let checkSessionSeq = 0;
const checkRec = {
  ctx: null, stream: null, node: null, wake: null,
  active: false, starting: false, abortStart: false,
  level: 0, heardSound: false, session: null, autoStopTimer: null, silenceTimer: null
};
let checkPeriodicTimer = null;

function newCheckSession(sampleRate) {
  return {
    id: ++checkSessionSeq,
    cancelled: false,
    sampleRate,
    raw: [],            // captured chunks at the device rate, not yet converted
    rawSamples: 0,
    pcm: new Float32Array(16000 * 30), // everything so far at 16kHz (grows)
    len: 0,
    doneEnd: 0,         // audio before this is finished: its transcript is cached below
    doneTexts: [],
    doneSegs: [],       // [start, end) of each finished segment, parallel to doneTexts
    refWords: (state.checkRefWords || []).map(normalizeArabicWord), // frozen at start
    refDisp: (state.checkRefWords || []).slice(),
    ayahOf: (state.checkAyahOf || []).slice(),
    keyOf: (state.checkKeyOf || []).slice(),
    page: state.checkPage,
    chain: Promise.resolve(),
    tickQueued: false
  };
}

// Pure-ish: concatenate Float32 chunks.
function mergeAudioChunks(chunks) {
  const total = chunks.reduce((a, c) => a + c.length, 0);
  const merged = new Float32Array(total);
  let off = 0;
  for (const c of chunks) { merged.set(c, off); off += c.length; }
  return merged;
}

// Seconds of audio in a session, counting both what's been converted to 16kHz
// and what's still waiting at the device rate.
function sessionSeconds(sess) {
  return sess.len / 16000 + sess.rawSamples / sess.sampleRate;
}

function sessionAppendPcm(sess, arr) {
  if (sess.len + arr.length > sess.pcm.length) {
    const bigger = new Float32Array(Math.max(sess.pcm.length * 2, sess.len + arr.length));
    bigger.set(sess.pcm.subarray(0, sess.len));
    sess.pcm = bigger;
  }
  sess.pcm.set(arr, sess.len);
  sess.len += arr.length;
}

// Everything that touches a session's audio/transcript runs one at a time.
function sessionRun(sess, fn) {
  const p = sess.chain.then(fn, fn);
  sess.chain = p.catch(() => {});
  return p;
}

function setCheckPageNavDisabled(disabled) {
  if (dom.checkPagePrev) dom.checkPagePrev.disabled = disabled;
  if (dom.checkPageNext) dom.checkPageNext.disabled = disabled;
  if (dom.checkPageInput) dom.checkPageInput.disabled = disabled;
  if (dom.checkWholePage) dom.checkWholePage.disabled = disabled;
}

async function acquireCheckWakeLock() {
  // A phone propped up in the car will dim and lock its screen mid-recitation,
  // and a locked screen silently stops the microphone.
  try {
    if (navigator.wakeLock) checkRec.wake = await navigator.wakeLock.request("screen");
  } catch { /* not allowed / not supported — recording still works while the screen stays on */ }
}

// Records on the AUDIO thread. The speech model runs on the main thread for
// seconds at a time, and a main-thread ScriptProcessorNode starves during
// that: its callbacks are late, audio is dropped and the recording ends up
// with holes in it (measured: a continuous recitation captured as blocks of
// speech separated by dead silence) — the recognizer then "hears" half the
// words. A worklet keeps recording regardless and just posts finished blocks;
// if the page is busy they queue up and none are lost.
const CAPTURE_WORKLET_SRC = `
class AyahRecorder extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Float32Array(4096); this.n = 0; }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (ch) {
      for (let i = 0; i < ch.length; i++) {
        this.buf[this.n++] = ch[i];
        if (this.n === this.buf.length) {
          const out = this.buf;
          this.port.postMessage(out, [out.buffer]);
          this.buf = new Float32Array(4096);
          this.n = 0;
        }
      }
    }
    return true;
  }
}
registerProcessor("ayah-recorder", AyahRecorder);
`;

// Connect a capture node to `source` that calls onChunk(Float32Array) with
// every block of audio. Prefers the worklet; falls back to the deprecated
// (main-thread) ScriptProcessorNode only where worklets don't exist.
async function createCaptureNode(ctx, source, sink, onChunk) {
  if (ctx.audioWorklet && typeof AudioWorkletNode !== "undefined") {
    try {
      const url = URL.createObjectURL(new Blob([CAPTURE_WORKLET_SRC], { type: "application/javascript" }));
      await ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      const node = new AudioWorkletNode(ctx, "ayah-recorder", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
      node.port.onmessage = (e) => onChunk(new Float32Array(e.data));
      source.connect(node);
      node.connect(sink);
      return node;
    } catch { /* fall through to ScriptProcessor */ }
  }
  const node = ctx.createScriptProcessor(4096, 1, 1);
  node.onaudioprocess = (e) => onChunk(new Float32Array(e.inputBuffer.getChannelData(0)));
  source.connect(node);
  node.connect(sink);
  return node;
}

async function startCheckRecording() {
  // Guards against a double-tap starting two overlapping recordings (two live
  // mic streams) before the first getUserMedia await even resolves.
  if (checkRec.active || checkRec.starting) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    toast("This browser can't use the microphone, so the check isn't available here");
    return;
  }
  checkRec.starting = true;
  checkRec.abortStart = false;
  let stream;
  try {
    // Noise suppression + auto gain are the browser's own, and are exactly
    // what a car / room needs; asked for explicitly so they're never left off.
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }
    });
  } catch {
    toast("The microphone is off for this app. Turn it on in your settings and try again.");
    checkRec.starting = false;
    return;
  }
  if (checkRec.abortStart) { // Restart was pressed while the permission prompt was up
    stream.getTracks().forEach((t) => t.stop());
    checkRec.starting = false;
    return;
  }
  checkRec.stream = stream;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  checkRec.ctx = new Ctx();
  // iOS/strict browsers can create a context "suspended" (the permission
  // prompt's delay eats the user-gesture window) — left suspended,
  // onaudioprocess never fires and nothing is captured, silently.
  await checkRec.ctx.resume().catch(() => {});
  const sess = newCheckSession(checkRec.ctx.sampleRate);
  checkRec.session = sess;
  checkRec.level = 0;
  checkRec.heardSound = false;
  const source = checkRec.ctx.createMediaStreamSource(stream);
  const silence = checkRec.ctx.createGain(); // keeps the capture node pulled without any feedback to the speakers
  silence.gain.value = 0;
  silence.connect(checkRec.ctx.destination);
  checkRec.node = await createCaptureNode(checkRec.ctx, source, silence, (data) => {
    if (sess.cancelled) return;
    sess.raw.push(data);
    sess.rawSamples += data.length;
    let peak = 0;
    for (let i = 0; i < data.length; i++) { const v = Math.abs(data[i]); if (v > peak) peak = v; }
    checkRec.level = Math.max(peak, checkRec.level * 0.85);
    if (peak > 0.01 && !checkRec.heardSound) {
      checkRec.heardSound = true;
      if (dom.checkStatus.textContent.startsWith("Waiting to hear you")) dom.checkStatus.textContent = "Listening…";
    }
    if (dom.checkLevelFill) dom.checkLevelFill.style.width = Math.min(100, checkRec.level * 300) + "%";
  });
  if (checkRec.abortStart || sess.cancelled) { // Restart / leaving the tab happened while the recorder was starting up
    try { checkRec.node.disconnect(); } catch { /* ignore */ }
    checkRec.ctx.close().catch(() => {});
    stream.getTracks().forEach((t) => t.stop());
    checkRec.starting = false;
    return;
  }
  checkRec.active = true;
  checkRec.starting = false;
  setCheckPageNavDisabled(true); // the page being checked can't change mid-recording
  if (dom.checkLevel) dom.checkLevel.hidden = false;
  acquireCheckWakeLock();
  checkRec.autoStopTimer = setTimeout(() => {
    if (checkRec.active) runMemorizationCheck();
  }, CHECK_MAX_SECONDS * 1000);
  // "Why isn't it hearing me" is the most common failure — say so instead of
  // sitting there looking like it's listening.
  checkRec.silenceTimer = setTimeout(() => {
    if (checkRec.active && !checkRec.heardSound) {
      dom.checkStatus.textContent = "Waiting to hear you… (check the microphone isn't muted or blocked)";
    }
  }, 6000);
  // Warm up the model the moment recording starts, so it's likely ready by
  // the first periodic check instead of only starting the ~130MB download
  // once the user taps Stop.
  getAsrPipeline((p) => {
    if (p.status === "progress" && p.file) {
      dom.checkStatus.textContent = ASR_BUNDLED ? "Getting ready… (first time only)" : "Getting ready… (first time only, about 130MB)";
    }
  }).catch(() => {});
}

// Stop the microphone and timers. Leaves the session (its audio + cached
// transcripts) intact so the final check can still use it.
function stopCheckCapture() {
  clearTimeout(checkRec.autoStopTimer);
  clearTimeout(checkRec.silenceTimer);
  clearInterval(checkPeriodicTimer);
  if (checkRec.wake) { checkRec.wake.release().catch(() => {}); checkRec.wake = null; }
  if (dom.checkLevel) dom.checkLevel.hidden = true;
  if (!checkRec.active) return;
  checkRec.active = false;
  try {
    if (checkRec.node.port) { checkRec.node.port.onmessage = null; checkRec.node.port.close(); }
    else checkRec.node.onaudioprocess = null;
    checkRec.node.disconnect();
  } catch { /* already gone */ }
  checkRec.ctx.close().catch(() => {});
  checkRec.stream.getTracks().forEach((t) => t.stop());
}

let checkPageToken = 0;

// Every ayah on a Mushaf page (same word shape loadVerse uses) —
// memorization is naturally page-by-page, not ayah-by-ayah.
async function loadPage(pageNumber) {
  const q = await loadQuran();
  const start = q.pages[pageNumber - 1];
  if (!start) throw new Error("no page " + pageNumber);
  const next = q.pages[pageNumber];
  const end = next ? indexFromKey(next) : TOTAL_VERSES;
  const verses = [];
  for (let i = indexFromKey(start); i < end; i++) {
    const key = keyFromIndex(i).key;
    verses.push({ key, words: splitWords(q.ar[key], key) });
  }
  return { pageNumber, verses };
}

// Renders a Mushaf page's ayahs as one continuous block of text (like a
// printed page): no boxes or gaps between ayahs, each ayah only a soft
// inline highlight (class decided per-ayah by ayahClassFn). Every ayah
// BEGINS on a new line (a long one still wraps naturally across lines inside
// its own row). The END of each ayah is locked together with its number
// (nowrap) so neither the number nor a single last word can end up alone on
// a row. Shared by both halves of Page View. Returns
// the flat word list + which ayah each word belongs to.
function buildMushafRows(container, verses, ayahClassFn) {
  container.textContent = "";
  const allWords = [];
  const ayahOf = [];
  const keyOf = [];
  verses.forEach((v, ayahIdx) => {
    const row = document.createElement("div");
    row.className = "ayah-row";
    const group = document.createElement("span");
    group.className = `ayah-group ${ayahClassFn(v, ayahIdx)}`;
    group.dataset.key = v.key;
    const badge = document.createElement("span");
    badge.className = "ayah-badge";
    badge.textContent = String(parseKey(v.key).ayah);
    // Keep the END of the ayah together with its number: at least the last
    // two words (three when they're short), so an ayah never ends with one
    // lonely word on a row of its own.
    const n = v.words.length;
    const letters = (i) => normalizeArabicWord(v.words[i].text).length;
    let keep = n >= 2 ? 2 : 1;
    if (n >= 2 && letters(n - 1) + letters(n - 2) > 18) keep = 1;      // two very long words: don't force them onto one line
    else if (n >= 3 && letters(n - 1) + letters(n - 2) + letters(n - 3) <= 10) keep = 3;
    const tailStart = n - keep;
    let tail = null;
    v.words.forEach((w, wi) => {
      const span = document.createElement("span");
      span.className = "qword";
      span.textContent = w.text;
      allWords.push(w.text);
      ayahOf.push(parseKey(v.key).ayah);
      keyOf.push(v.key);
      if (wi < tailStart) {
        group.appendChild(span);
        group.appendChild(document.createTextNode(" "));
      } else {
        if (!tail) { tail = document.createElement("span"); tail.className = "nowrap"; group.appendChild(tail); }
        if (wi > tailStart) tail.appendChild(document.createTextNode(" "));
        tail.appendChild(span);
      }
    });
    if (tail) tail.appendChild(badge);
    if (!v.words.length) group.appendChild(badge);
    row.appendChild(group);
    container.appendChild(row);
  });
  return { allWords, ayahOf, keyOf };
}

async function renderCheckPage(pageNumber) {
  if (!dom.checkArabic) return;
  const token = ++checkPageToken;
  dom.checkStatus.textContent = "Opening the page…";
  dom.checkResult.hidden = true;
  dom.checkArabic.textContent = "";
  state.checkRefWords = [];
  state.checkAyahOf = [];
  state.checkKeyOf = [];
  clearCheckReport();
  try {
    const data = await loadPage(pageNumber);
    if (token !== checkPageToken) return; // stale response — user flipped pages again
    const one = state.checkOnly && data.verses.find((v) => v.key === state.checkOnly);
    if (one) data.verses = [one];
    if (dom.checkWholePage) dom.checkWholePage.hidden = !one;
    dom.checkKey.textContent = one ? one.key : `Page ${pageNumber}`;
    dom.checkSurah.textContent = pageSurahs(data.verses);
    const TINT_COUNT = 6;
    const { allWords, ayahOf, keyOf } = buildMushafRows(dom.checkArabic, data.verses, (v, ayahIdx) => `ayah-tint-${ayahIdx % TINT_COUNT}`);
    state.checkRefWords = allWords;
    state.checkAyahOf = ayahOf;
    state.checkKeyOf = keyOf;
    dom.checkStatus.textContent = "";
  } catch (err) {
    if (token !== checkPageToken) return;
    dom.checkArabic.textContent = "—";
    drawnRecite = null; // so coming back tries again
    dom.checkStatus.textContent = "This page didn't open. Close the app and open it again.";
  }
}

function goCheckPage(delta) {
  const next = Math.max(1, Math.min(TOTAL_PAGES, state.checkPage + delta));
  if (next === state.checkPage) return;
  state.checkOnly = null;
  showPage(next);
  renderPageView();
}

// Paint a result. Words beyond `reached` are simply not recited yet — left
// neutral, never red — so live checking doesn't paint the whole unread page
// as mistakes.
function renderCheckResultWords(alignment) {
  const spans = dom.checkArabic.querySelectorAll(".qword");
  spans.forEach((span, i) => {
    span.classList.remove("qword-correct", "qword-close", "qword-missed");
    if (i >= alignment.reached) return;
    const st = alignment.perWord[i];
    span.classList.add(st === "said" ? "qword-correct" : st === "close" ? "qword-close" : "qword-missed");
  });
}

function clearCheckHighlighting() {
  dom.checkArabic.querySelectorAll(".qword").forEach((s) => s.classList.remove("qword-correct", "qword-close", "qword-missed"));
}

// Pure: the pauses in pcm[from, to) — runs of quiet 50ms windows at least
// minPauseMs long — as [{a, b}] sample indices. "Quiet" is relative to the
// audio itself (a phone mic in a car and a studio recording sit at very
// different levels): near the noise floor, and well below the loud parts.
function findPauses(pcm, from, to, minPauseMs) {
  const win = 800; // 50ms at 16kHz
  const env = [];
  for (let i = from; i + win <= to; i += win) {
    let sum = 0;
    for (let j = i; j < i + win; j++) sum += pcm[j] * pcm[j];
    env.push(Math.sqrt(sum / win));
  }
  if (!env.length) return [];
  const sorted = env.slice().sort((x, y) => x - y);
  const hi = sorted[Math.floor(sorted.length * 0.9)];    // loud (speech) level
  const floor = sorted[Math.floor(sorted.length * 0.03)]; // noise floor
  // Quiet = near the noise floor, but never allowed above 25% of the loud
  // level (steady noise or unbroken speech must not read as one giant pause)
  // nor below 6% of it (digital silence still counts).
  const thresh = Math.min(hi * 0.25, Math.max(hi * 0.06, floor * 2.5));
  const minWins = Math.ceil(minPauseMs / 50);
  const pauses = [];
  let run = -1;
  for (let k = 0; k <= env.length; k++) {
    const quiet = k < env.length && env[k] < thresh;
    if (quiet && run < 0) run = k;
    if (!quiet && run >= 0) {
      if (k - run >= minWins) pauses.push({ a: from + run * win, b: from + k * win });
      run = -1;
    }
  }
  return pauses;
}

// Pure: index of the quietest short window near targetIdx, within
// +/-searchRadius samples. Fallback cut when a stretch of audio has no real
// pause in it at all.
function findQuietCutIndex(pcm, targetIdx, searchRadius) {
  const winSize = 800; // 50ms at 16kHz
  const start = Math.max(0, targetIdx - searchRadius);
  const end = Math.min(pcm.length - winSize, targetIdx + searchRadius);
  let bestIdx = targetIdx, bestEnergy = Infinity;
  for (let i = start; i <= end; i += 400) {
    let sum = 0;
    for (let j = i; j < i + winSize; j++) sum += pcm[j] * pcm[j];
    const energy = sum / winSize;
    if (energy < bestEnergy) { bestEnergy = energy; bestIdx = i + (winSize >> 1); }
  }
  return bestIdx;
}

// Pure: plan how to cut audio (from fromIdx on) into segments for the model.
//
// THIS IS WHERE MOST OF THE ACCURACY IS WON OR LOST. Measured on real
// recitation of real Mushaf pages (Tarteel's model, the deployed int8
// build): when every segment is exactly one whole ayah the model gets 100% of
// the words right with nothing invented; cut the same audio blindly every 7s
// and it drops to ~92% with ~6 invented words per 100 — a word cut in half or
// a phrase severed from its context is what the model gets wrong, not the
// recitation. So cuts go on real pauses (ayahs end on the longest ones), not
// at fixed times:
//   - look at the next `maxSec` of audio; among its pauses (>= pauseMs, past
//     `minSec`) cut on the LONGEST one; with no pause at all, cut on the
//     quietest spot near the end of the window;
//   - never more than ~18s per segment: a couple of ayahs at most (longer
//     drifts on repeated phrases, e.g. "الرحمن الرحيم" or Ar-Rahman's refrain,
//     and skips words), and each segment is one fixed-cost model call so fewer
//     is also faster (about half the calls of the old blind 7s cutting).
// Measured with this rule: 98.6-99.4% right across 7 reciters, 97.5% on a
// quiet noisy phone-mic simulation (blind cutting: 87.9%).
//
// A cut can only be *decided* once the whole `maxSec` window after `start` is
// available (a longer pause might still be coming), so while recording is
// still going the segments before that are `final` (safe to cache forever,
// and identical to what a final pass would choose) and the last one is
// provisional and gets re-done as more audio arrives. When recording has
// ended (isFinal), everything is final.
//
// (Whisper's own long-form chunking, chunk_length_s/stride_length_s, isn't an
// option: it merges windows using timestamp tokens this Quran fine-tune
// doesn't generate reliably — return_timestamps mode produces garbage.)
function planAsrSegments(pcm, sampleRate, opts, fromIdx, isFinal) {
  const o = Object.assign({ minSec: ASR_MIN_SEGMENT_SECONDS, maxSec: ASR_MAX_SEGMENT_SECONDS, pauseMs: ASR_PAUSE_MS }, opts || {});
  const minLen = Math.round(o.minSec * sampleRate);
  const maxLen = Math.round(o.maxSec * sampleRate);
  const out = [];
  let start = fromIdx || 0;
  while (start < pcm.length) {
    const windowEnd = start + maxLen;
    if (windowEnd > pcm.length) { // not enough audio yet to decide a cut (or, at the end, the last piece)
      out.push({ start, end: pcm.length, final: !!isFinal });
      break;
    }
    const pauses = findPauses(pcm, start, windowEnd, o.pauseMs).filter((p) => (p.a + p.b) / 2 > start + minLen);
    let end;
    if (pauses.length) {
      let best = pauses[0];
      for (const p of pauses) if (p.b - p.a >= best.b - best.a) best = p; // longest; on a tie, the later one
      end = Math.round((best.a + best.b) / 2);
    } else {
      end = findQuietCutIndex(pcm, windowEnd - sampleRate, sampleRate); // no pause: quietest spot in the last 2s
    }
    if (end <= start) end = windowEnd; // safety: never stall
    out.push({ start, end, final: true });
    start = end;
  }
  return out;
}

// Pure: does this stretch of audio look like someone speaking, as opposed to
// silence or steady hiss / room noise? Feeding non-speech to the model makes
// it invent words, and an invented word can match the text by accident and be
// marked "said" when nothing was said — the worst failure a memorization
// checker can have. Speech (even sustained recitation, which has few real
// gaps) has loud stretches well above its quietest windows: measured on real
// recitation, the loudest 5% of 50ms windows sit 5-10x above the quietest 5%,
// against ~1.05x for steady noise. The threshold is set far below real speech
// (1.6x, so speech only ~4 dB above a noisy car still passes) because
// dropping real recitation is worse than letting some noise through: only
// clearly non-speech audio is skipped. (An earlier version compared the
// loud windows to the 25th-percentile window instead and threw out a clean
// recording of the Bismillah.)
function segmentLooksLikeSpeech(seg) {
  const win = 800; // 50ms at 16kHz
  if (seg.length < win * 5) return false;
  let peak = 0;
  const rms = [];
  for (let i = 0; i + win <= seg.length; i += win) {
    let sum = 0;
    for (let j = i; j < i + win; j++) {
      const v = seg[j];
      sum += v * v;
      const a = Math.abs(v);
      if (a > peak) peak = a;
    }
    rms.push(Math.sqrt(sum / win));
  }
  if (peak < 0.012) return false; // digital near-silence
  rms.sort((x, y) => x - y);
  const low = rms[Math.floor(rms.length * 0.05)];
  const high = rms[Math.floor(rms.length * 0.95)];
  return high >= 1.6 * Math.max(low, 1e-6);
}

// Pure: seconds of actual sound in a stretch of audio (everything that isn't a
// pause of 150ms or more).
function speechSeconds(seg, sampleRate) {
  const sr = sampleRate || 16000;
  let quiet = 0;
  for (const p of findPauses(seg, 0, seg.length, 150)) quiet += p.b - p.a;
  return Math.max(0, (seg.length - quiet) / sr);
}

// Pure: the model occasionally gets stuck in a loop and repeats one phrase
// dozens of times ("رَبِّ الْعَمْدُ لِلَّهِ رَبِّ الْعَمْدُ لِلَّهِ ..."), which would
// flood a result with invented words. A phrase (1-4 words) repeated 4+ times
// in a row is a loop — the Quran doesn't do that back to back — so keep one
// copy of it.
function collapseRepeatedPhrases(text) {
  const toks = String(text || "").split(/\s+/).filter(Boolean);
  const key = toks.map(normalizeArabicWord);
  const out = [];
  let i = 0;
  while (i < toks.length) {
    let collapsed = false;
    for (let n = 1; n <= 4 && !collapsed; n++) {
      if (i + n * 4 > toks.length) break;
      let reps = 1;
      while (i + (reps + 1) * n <= toks.length) {
        let same = true;
        for (let k = 0; k < n; k++) if (key[i + k] !== key[i + reps * n + k]) { same = false; break; }
        if (!same) break;
        reps++;
      }
      if (reps >= 4) { for (let k = 0; k < n; k++) out.push(toks[i + k]); i += reps * n; collapsed = true; }
    }
    if (!collapsed) { out.push(toks[i]); i++; }
  }
  return out.join(" ");
}

async function transcribeSegment(seg) {
  if (!segmentLooksLikeSpeech(seg)) return "";
  const asr = await getAsrPipeline(() => {});
  // Each segment is levelled on its own (a phone mic is often much quieter
  // than the studio audio the model is used to) and copied so the model gets
  // a plain standalone array.
  const out = await asr(normalizeGain(seg.slice()));
  return collapseRepeatedPhrases((out && out.text) || "");
}

// Re-transcribe a stretch in finer pieces, cut on every pause (>=150ms) into
// pieces of at most ~8s — used by the second look when the normal pass seems
// to have dropped a phrase.
async function transcribeSegmentFine(seg) {
  const pieces = planAsrSegments(seg, 16000, { minSec: 1.2, maxSec: 8, pauseMs: 150 }, 0, true);
  const texts = [];
  for (const p of pieces) texts.push(await transcribeSegment(seg.subarray(p.start, p.end)));
  return texts.join(" ");
}

// Turn any not-yet-converted captured audio into the session's 16kHz buffer,
// then transcribe only what hasn't been transcribed for good yet: segments
// already finished come from the cache, so each refresh costs only the newest
// few seconds however long the recitation has run (it used to redo the WHOLE
// recording every time — on a phone, a page-long recitation soon took longer
// than the gap between updates).
async function sessionTranscribe(sess, isFinal) {
  const raw = sess.raw.splice(0);
  sess.rawSamples = 0;
  if (raw.length) {
    const r = await resampleTo16k(mergeAudioChunks(raw), sess.sampleRate);
    if (sess.cancelled) return null;
    sessionAppendPcm(sess, r);
  }
  const view = sess.pcm.subarray(0, sess.len);
  const plan = planAsrSegments(view, 16000, null, sess.doneEnd, isFinal);
  let tail = "";
  for (const seg of plan) {
    const text = await transcribeSegment(view.subarray(seg.start, seg.end));
    if (sess.cancelled) return null;
    if (seg.final) { sess.doneTexts.push(text); sess.doneSegs.push({ start: seg.start, end: seg.end }); sess.doneEnd = seg.end; } else { tail = text; }
  }
  return tokenizeArabicWithRaw([...sess.doneTexts, tail].join(" "));
}

async function sessionCheck(sess, isFinal) {
  const said = await sessionRun(sess, () => sessionTranscribe(sess, isFinal));
  if (!said || sess.cancelled) return null;
  const first = alignRecitation(sess.refWords, said.map((w) => w.norm), said.map((w) => w.raw));
  if (!isFinal || !sess.doneTexts.length) return first;
  // Final check only: look again at any stretch where a run of words went
  // missing, in case the model dropped a phrase (see refineWithSecondLook).
  const view = sess.pcm.subarray(0, sess.len);
  const r = await sessionRun(sess, () => refineWithSecondLook(
    sess.doneTexts, sess.refWords,
    (k) => transcribeSegmentFine(view.subarray(sess.doneSegs[k].start, sess.doneSegs[k].end)),
    () => sess.cancelled
  ));
  if (sess.cancelled) return null;
  return r && r.refined ? r.alignment : first;
}

// While reciting, refresh the highlighting every few seconds — the closest a
// non-streaming model gets to "live". A refresh already queued/running just
// causes the next tick to skip, so slow devices fall behind gracefully
// instead of piling work up.
function startPeriodicChecks(sess) {
  clearInterval(checkPeriodicTimer);
  checkPeriodicTimer = setInterval(async () => {
    if (sess.cancelled || !checkRec.active || checkRec.session !== sess || sess.tickQueued) return;
    if (sessionSeconds(sess) < 2) return; // wait for ~2s of audio first
    sess.tickQueued = true;
    try {
      const a = await sessionCheck(sess, false);
      if (!a || sess.cancelled || !checkRec.active) return;
      renderCheckResultWords(a);
      if (checkRec.heardSound) {
        dom.checkStatus.textContent = a.reached
          ? `Listening… ${a.correct}/${a.reached} right so far`
          : "Listening…";
      }
    } catch { /* transient — the next tick just tries again */ }
    finally { sess.tickQueued = false; }
  }, CHECK_PERIODIC_MS);
}

// ---- Second look ----------------------------------------------------------
// On a long stretch the model occasionally drops a whole phrase (typically the
// first ayah of a multi-ayah segment — seen on Al-Fatihah: Bismillah vanished
// from "Bismillah + Alhamdulillah"). We know exactly what should have been
// said, so a run of consecutive missed words INSIDE the recited part is the
// signature. Then only the segments that gap must live in are re-transcribed
// in finer pieces (cut on every pause), and the result is kept only if it
// lines up with the text better than before.

// Pure: runs of >= minRun consecutive missed words within the recited part.
function findSuspectGaps(alignment, minRun) {
  const gaps = [];
  let i = 0;
  while (i < alignment.reached) {
    if (alignment.perWord[i] === "missed") {
      let j = i;
      while (j + 1 < alignment.reached && alignment.perWord[j + 1] === "missed") j++;
      if (j - i + 1 >= minRun) gaps.push({ from: i, to: j });
      i = j + 1;
    } else i++;
  }
  return gaps;
}

// Pure: which segments could the audio for this gap be in? Those from the
// segment of the last heard word before it to the segment of the first heard
// word after it (a gap at the very start begins at segment 0). tokSeg[j] is
// the segment that heard word j came from.
function segmentsForGap(gap, alignment, tokSeg, maxSegs) {
  const sr = alignment.saidRef;
  let prev = -1, next = -1;
  for (let j = 0; j < sr.length; j++) {
    if (sr[j] >= 0 && sr[j] < gap.from) prev = j;
    if (sr[j] > gap.to && next < 0) next = j;
  }
  const lastSeg = tokSeg.length ? tokSeg[tokSeg.length - 1] : 0;
  const a = prev >= 0 ? tokSeg[prev] : 0;
  const b = next >= 0 ? tokSeg[next] : lastSeg;
  const out = [];
  for (let k = a; k <= Math.max(a, b) && out.length < (maxSegs || 3); k++) out.push(k);
  return out;
}

// Re-transcribe suspect segments and keep the result only if it matches the
// reference better. `texts` is one transcript per segment (in order);
// `transcribeFine(segIndex)` returns a finer re-transcription of that segment.
// Injected, so this can be tested offline with no model.
async function refineWithSecondLook(texts, refWords, transcribeFine, isCancelled) {
  const build = (tx) => {
    const tokens = [], tokSeg = [];
    tx.forEach((t, k) => { for (const w of tokenizeArabicWithRaw(t)) { tokens.push(w); tokSeg.push(k); } });
    return { tokens, tokSeg, alignment: alignRecitation(refWords, tokens.map((w) => w.norm), tokens.map((w) => w.raw)) };
  };
  const quality = (a) => a.correct + CLOSE_WEIGHT * a.close;
  let cur = build(texts), cur_texts = texts.slice(), refined = 0;
  const tried = new Set();
  for (let pass = 0; pass < 2; pass++) {
    const want = new Set();
    for (const g of findSuspectGaps(cur.alignment, 3)) for (const k of segmentsForGap(g, cur.alignment, cur.tokSeg)) if (!tried.has(k)) want.add(k);
    if (!want.size) break;
    const trial = cur_texts.slice();
    let changed = false;
    for (const k of want) {
      tried.add(k);
      const nt = await transcribeFine(k);
      if (isCancelled && isCancelled()) return { texts: cur_texts, tokens: cur.tokens, alignment: cur.alignment, refined };
      if (tokenizeArabic(nt).length > tokenizeArabic(trial[k]).length) { trial[k] = nt; changed = true; }
    }
    if (!changed) break;
    const next = build(trial);
    if (quality(next.alignment) > quality(cur.alignment)) { cur = next; cur_texts = trial; refined++; }
  }
  return { texts: cur_texts, tokens: cur.tokens, alignment: cur.alignment, refined };
}

// Pure: turn an alignment into an exact account of what went wrong, grouped by
// ayah, in reading order. Only words inside the part actually recited count as
// mistakes — words past where the reciter stopped are "not reached", not wrong.
//   kind: "skipped" (nothing was heard for it), "wrong" (something else was
//         heard instead), "close" (heard something very like it)
function buildCheckReport(alignment, refDisp, ayahOf) {
  const groups = [];
  let mistakes = 0, close = 0;
  for (let i = 0; i < alignment.reached; i++) {
    const st = alignment.perWord[i];
    if (st === "said") continue;
    const kind = st === "close" ? "close" : (alignment.heard && alignment.heard[i] ? "wrong" : "skipped");
    if (kind === "close") close++; else mistakes++;
    const ayah = ayahOf ? ayahOf[i] : null;
    let g = groups[groups.length - 1];
    if (!g || g.ayah !== ayah) { g = { ayah, items: [] }; groups.push(g); }
    g.items.push({ idx: i, expected: refDisp ? refDisp[i] : "", heard: alignment.heard ? alignment.heard[i] : null, kind });
  }
  const notReached = alignment.reached < alignment.total
    ? { words: alignment.total - alignment.reached, fromAyah: ayahOf ? ayahOf[alignment.reached] : null }
    : null;
  return { mistakes, close, groups, notReached, extraWords: alignment.extraWords, reached: alignment.reached, total: alignment.total };
}

// Pure: ayahs recited from start to end with every word heard right.
function ayahsRecitedWell(alignment, keyOf) {
  const ok = new Map();
  keyOf.forEach((k, i) => ok.set(k, ok.get(k) !== false && i < alignment.reached && alignment.perWord[i] === "said"));
  return [...ok].filter(([, good]) => good).map(([k]) => k);
}
// Offer a Tajwid tick for what went well. The checker hears words, not tajwid
// rules, so it says so and leaves the choice to you.
function offerTajwidTicks(keys) {
  const todo = keys.filter((k) => !isDone("tajwid", k));
  if (!todo.length) return;
  const box = document.createElement("div");
  box.className = "cr-offer";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn act-tajwid cr-tickall";
  b.innerHTML = `${actById("tajwid").icon}<span>Tick Tajwid for ${todo.length === 1 ? "this ayah" : `these ${todo.length} ayahs`}</span>`;
  b.addEventListener("click", () => {
    todo.forEach((k) => setMark("tajwid", k, true));
    box.remove();
    renderChecklist();
    toast(TICK_WORDS.tajwid);
  });
  const note = document.createElement("p");
  note.className = "mem-sub";
  note.textContent = "Every word was heard. This checks words, not tajwid rules, so tick it if you're happy with how you said it.";
  box.appendChild(b);
  box.appendChild(note);
  dom.checkReport.insertBefore(box, dom.checkReport.children[1] || null);
}

function clearCheckReport() {
  if (dom.checkReport) { dom.checkReport.hidden = true; dom.checkReport.textContent = ""; }
}

function renderCheckReport(rep) {
  const box = dom.checkReport;
  if (!box) return;
  box.textContent = "";
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  if (!rep.reached) { box.hidden = true; return; }
  const head = el("div", "cr-head");
  if (!rep.mistakes && !rep.close) {
    head.textContent = `No mistakes found — all ${rep.reached} words right ✅`;
  } else {
    const parts = [];
    if (rep.mistakes) parts.push(`${rep.mistakes} mistake${rep.mistakes === 1 ? "" : "s"}`);
    if (rep.close) parts.push(`${rep.close} close`);
    head.textContent = parts.join(" · ") + " — tap one to find it in the page";
  }
  box.appendChild(head);
  for (const g of rep.groups) {
    const sec = el("div", "cr-ayah");
    sec.appendChild(el("div", "cr-ayah-num", g.ayah ? `Ayah ${g.ayah}` : "Ayah"));
    const ul = el("ul", "cr-list");
    for (const it of g.items) {
      const li = el("li", `cr-item cr-${it.kind}`);
      li.dataset.idx = String(it.idx);
      li.appendChild(el("span", "cr-tag", it.kind === "skipped" ? "Missed" : it.kind === "wrong" ? "Said differently" : "Close"));
      const exp = el("span", "cr-exp", it.expected); exp.lang = "ar"; exp.dir = "rtl";
      li.appendChild(exp);
      if (it.heard) {
        li.appendChild(el("span", "cr-arrow", it.kind === "close" ? "heard" : "heard instead"));
        const hd = el("span", "cr-heard", it.heard); hd.lang = "ar"; hd.dir = "rtl";
        li.appendChild(hd);
      }
      ul.appendChild(li);
    }
    sec.appendChild(ul);
    box.appendChild(sec);
  }
  if (rep.notReached) {
    box.appendChild(el("p", "cr-note", `You stopped ${rep.notReached.fromAyah ? `before ayah ${rep.notReached.fromAyah}` : "early"} — ${rep.notReached.words} word${rep.notReached.words === 1 ? "" : "s"} not reached.`));
  }
  if (rep.extraWords >= 3) {
    box.appendChild(el("p", "cr-note", `${rep.extraWords} extra words were heard that aren't on this page (could be background noise).`));
  }
  box.appendChild(el("p", "cr-note", "This is what the on-device checker heard — it can occasionally mishear, so a flagged word is worth a second listen, not a verdict."));
  box.hidden = false;
}

function checkSummaryText(a) {
  if (!a.reached) return "Couldn't pick up any words. Try again a little closer to the mic.";
  const pct = Math.round(a.reachedAccuracy * 100);
  let t = `${a.correct}/${a.reached} words right`;
  if (a.close) t += `, ${a.close} close`;
  t += ` (${pct}%) — ${recitationVerdict(a.reachedAccuracy)}`;
  if (a.reached < a.total) t += ` You paused ${a.total - a.reached} words before the end of the page.`;
  return t;
}

async function runMemorizationCheck() {
  const sess = checkRec.session;
  stopCheckCapture();
  dom.checkRecordBtn.textContent = "🎙 Start Reciting";
  dom.checkRecordBtn.classList.remove("is-recording");
  if (!sess || sess.cancelled || sessionSeconds(sess) < 0.1) { // nothing captured
    dom.checkStatus.textContent = "Didn't catch anything that time. Whenever you're ready, try again.";
    dom.checkRecordBtn.disabled = false;
    setCheckPageNavDisabled(false);
    return;
  }
  dom.checkRecordBtn.disabled = true;
  dom.checkStatus.textContent = "Checking your recitation…";
  try {
    const a = await sessionCheck(sess, true);
    if (!a || sess.cancelled) return; // Restart was pressed meanwhile — drop this result
    renderCheckResultWords(a);
    dom.checkResult.hidden = false;
    dom.checkResult.textContent = checkSummaryText(a);
    renderCheckReport(buildCheckReport(a, sess.refDisp, sess.ayahOf));
    offerTajwidTicks(ayahsRecitedWell(a, sess.keyOf));
    dom.checkStatus.textContent = "";
  } catch (err) {
    if (!sess.cancelled) dom.checkStatus.textContent = ASR_BUNDLED
      ? "The checker couldn't start. Close the app and open it again, then try once more."
      : "The checker couldn't start. It needs a connection the first time, to download.";
  } finally {
    if (!sess.cancelled) {
      dom.checkRecordBtn.disabled = false;
      setCheckPageNavDisabled(false);
    }
  }
}

function toggleCheckRecording() {
  if (checkRec.active) {
    dom.checkRecordBtn.disabled = true;
    dom.checkStatus.textContent = "Checking your recitation…";
    runMemorizationCheck();
  } else {
    // A previous attempt's marks must not linger into a new one, and any
    // still-running work from it must not paint over this one.
    if (checkRec.session) checkRec.session.cancelled = true;
    clearCheckHighlighting();
    clearCheckReport();
    dom.checkResult.hidden = true;
    dom.checkRecordBtn.disabled = true;
    startCheckRecording().then(() => {
      dom.checkRecordBtn.disabled = false;
      if (checkRec.active) {
        dom.checkRecordBtn.textContent = "⏹ Stop & Check";
        dom.checkRecordBtn.classList.add("is-recording");
        dom.checkStatus.textContent = "Listening…";
        dom.checkResult.hidden = true;
        startPeriodicChecks(checkRec.session);
      }
    });
  }
}

// Explicit "start over" — stop the mic, cancel anything still running from the
// last attempt (so its result can't come back and repaint the page), clear
// every trace of it, and land on a clean page. Separate from the Start/Stop
// toggle so it always works even if that got stuck.
function resetCheckState() {
  if (checkRec.session) checkRec.session.cancelled = true;
  checkRec.session = null;
  checkRec.abortStart = checkRec.starting;
  stopCheckCapture();
  dom.checkRecordBtn.textContent = "🎙 Start Reciting";
  dom.checkRecordBtn.classList.remove("is-recording");
  dom.checkRecordBtn.disabled = false;
  dom.checkResult.hidden = true;
  dom.checkResult.textContent = "";
  dom.checkStatus.textContent = "";
  setCheckPageNavDisabled(false);
  clearCheckHighlighting();
  clearCheckReport();
}

/* ================================================================
   Init
   ================================================================ */
function dailyVerseKey(offsetDays = 0) {
  const now = new Date();
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + offsetDays);
  const start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const dayIndex = Math.floor(start / 86400000);
  return keyFromIndex(dayIndex % TOTAL_VERSES).key;
}
// A verse that matches ANY of the last 7 days' auto-daily seeds is not a real
// user read — never adopt or push it, so idle daily seeds (even a few days
// stale, e.g. a seed left in the cloud by an old version) can never win.
function isDailySeed(key) {
  if (!key) return true;
  for (let off = 0; off >= -6; off--) {
    if (key === dailyVerseKey(off)) return true;
  }
  return false;
}

/* ---------- Daily reminder (iPhone app only) ---------- */
const LS_REMIND = "ayah.reminder.v1";
const REMINDER_ID = 1;

// Returns false when the person hasn't allowed notifications.
async function scheduleReminder(plugin, on, time) {
  await plugin.cancel({ notifications: [{ id: REMINDER_ID }] });
  if (!on) return true;
  let perm = await plugin.checkPermissions();
  if (perm.display !== "granted") perm = await plugin.requestPermissions();
  if (perm.display !== "granted") return false;
  const [hour, minute] = String(time).split(":").map(Number);
  await plugin.schedule({
    notifications: [{
      id: REMINDER_ID,
      title: "12 Years",
      body: "A quiet moment for one ayah, whenever you're ready.",
      schedule: { on: { hour, minute } } // every day at this time
    }]
  });
  return true;
}

function wireReminder() {
  const plugin = typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins
    ? window.Capacitor.Plugins.LocalNotifications
    : null;
  const row = document.querySelector("#reminderRow");
  if (!plugin || !row) return;
  const box = document.querySelector("#remindOn");
  const time = document.querySelector("#remindTime");
  const saved = loadJSON(LS_REMIND, { on: false, time: "20:00" });
  box.checked = !!saved.on;
  time.value = saved.time;
  row.hidden = false;
  const apply = async (announce) => {
    const want = box.checked;
    try {
      if (!(await scheduleReminder(plugin, want, time.value || "20:00"))) {
        box.checked = false;
        toast("Notifications are off for 12 Years. You can allow them in Settings.");
      } else if (announce) {
        toast(want ? "Daily reminder set" : "Reminder off");
      }
    } catch {
      box.checked = false;
      toast("The reminder couldn't be set. Please try again.");
    }
    saveJSON(LS_REMIND, { on: box.checked, time: time.value || "20:00" });
  };
  box.addEventListener("change", () => apply(true));
  time.addEventListener("change", () => apply(box.checked));
}

function init() {
  if (dom.appVersion) dom.appVersion.textContent = APP_VERSION;
  // The App Store updates the iPhone app, so there is nothing to check for here.
  if (IS_APP) dom.refreshBtn.hidden = true;
  // Restore last-viewed verse, or show today's daily verse on first run
  const last = loadJSON(LS_LAST, null);
  const daily = dailyVerseKey();
  // A saved spot that is today's OR yesterday's auto-daily verse is almost
  // certainly an idle seed (not a real read) — drop it so this device behaves
  // as fresh and follows wherever you actually last read on any device.
  if (isDailySeed(last)) {
    saveJSON(LS_LAST, null);
    state.currentKey = daily;
  } else if (last && indexFromKey(last) >= 0 && indexFromKey(last) < TOTAL_VERSES) {
    state.currentKey = last;
  } else {
    state.currentKey = daily;
  }

  populateSurahSelect();
  populateReciterSelect();

  // Restore audio settings
  dom.btnAuto.classList.toggle("is-on", state.autoPlay);
  dom.btnAuto.setAttribute("aria-pressed", String(state.autoPlay));
  dom.repeatSelect.value = String(state.repeat);
  dom.speedSelect.value = String(state.speed);
  applySpeed();
  syncLoopUI();
  refreshDisplayCheckboxes();

  const initChap = parseKey(state.currentKey).chapter;
  populateAyahSelect(initChap);
  dom.readSurahSelect.value = String(initChap);
  dom.readAyahSelect.value = String(parseKey(state.currentKey).ayah);

  populateSurahSelect(dom.listSurah);
  applyComfort();

  setView("read");
  renderChecklist();
  wireEvents();
  openLink().catch(() => {});
  window.addEventListener("hashchange", () => openLink().catch(() => {}));
  wireSync();
  if (!IS_APP) {
    registerSW();
    checkForUpdates(false); // quiet: keep the SW on the latest build
  }
  wireReminder();

  // Sync flow. pushSync ALWAYS reads the cloud first (see its baseline guard),
  // so this is safe regardless of order:
  //  - Device with a real spot (e.g. your Mac at Al-Baqarah): push to claim it
  //    (the read-first guard also re-uses the cloud's star set, so nothing can
  //    be erased). No adopting pull — a stale daily seed can't yank you away.
  //  - Fresh / daily-seeded device: pull FIRST to adopt wherever you actually
  //    last read (real spots only — daily seeds are ignored), then push the
  //    union back (a fresh device pushes no daily-seed position either).
  if (syncReady()) {
    const spot = loadJSON(LS_LAST, null);
    const hasRealSpot = spot && !isDailySeed(spot);
    if (hasRealSpot) {
      pushSync().catch(() => {});
    } else {
      pullSync(true).then(() => pushSync()).catch(() => {});
    }
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}