const STORAGE_KEYS = {
  language: "eldeep-point-language",
  unlocked: "eldeep-point-unlocked-level",
  current: "eldeep-point-current-level",
  inventory: "eldeep-point-power-inventory",
  milestones: "eldeep-point-claimed-milestones",
  music: "eldeep-point-music-enabled",
  musicVolume: "eldeep-point-music-volume",
  effects: "eldeep-point-effects-enabled",
  theme: "eldeep-point-card-theme",
  bestStreak: "eldeep-point-best-streak",
  totalWins: "eldeep-point-total-wins",
  dailyStreak: "eldeep-point-daily-streak",
  dailyCompleted: "eldeep-point-daily-completed",
  dailyLastPlayed: "eldeep-point-daily-last-played"
};

const MAX_LEVEL = 200;
const SYMBOLS = ["🐠", "🐙", "🐢", "🪼", "🐬", "🦈", "🐳", "🦀", "🦑", "🐚", "🪸", "🦭", "⭐", "🌊", "⚓", "🐡", "🦞", "🪷"];
const CARD_THEMES = {
  heritage: ["🏺", "🐪", "🧿", "🐈", "🪲", "🪷", "🦅", "👑", "🔱", "🐍", "🌴", "📜", "🪬", "🦁", "🪔", "🌞", "🏜️", "𓂀", "🐫", "🦎", "🪶", "🐊", "🌵", "🛕"],
  space: ["🚀", "💎", "🪐", "👾", "🤖", "🛰️", "🌙", "⭐", "☄️", "🔭", "🛸", "⚡", "🌌", "🧑‍🚀", "💫", "🪨", "🌠", "🌑", "🧬", "🛠️", "🔋", "🧪", "🌍", "🔒"],
  classic: ["🎮", "⚡", "🎲", "🎯", "🧩", "🎨", "🎵", "🏆", "🎈", "🎁", "🍀", "🔥", "💡", "🔔", "❤️", "🌈", "🪄", "🎭", "🃏", "🎸", "🎹", "🚗", "🍄", "🛡️"]
};
const IMPOSSIBLE_SYMBOLS = [
  "🐈", "🐈‍⬛", "🐆", "🐅", "🐯", "🦁",
  "🐕", "🦮", "🐺", "🦊", "🐻", "🐻‍❄️",
  "🐼", "🐨", "🐸", "🐢", "🐊", "🦎"
];

const ORIENTAL_SCALE = [0, 1, 3, 4, 5, 7, 8, 10, 12, 13, 15, 16, 17, 19, 20, 22, 24];
const MUSIC_PATTERNS = [
  [5, 4, 2, 1, 0, 2, 4, 5],
  [4, 5, 7, 5, 4, 2, 1, 0],
  [2, 4, 5, 4, 2, 1, 0, 1],
  [5, 7, 8, 7, 5, 4, 2, 0]
];
const CHILL_LEVELS = {
  easy: { columns: 4, rows: 3, pairs: 6 },
  medium: { columns: 4, rows: 4, pairs: 8 },
  hard: { columns: 6, rows: 4, pairs: 12 },
  impossible: { columns: 6, rows: 6, pairs: 18, timeLimit: 150, moveLimit: 27, peekSeconds: 1 }
};

const COPY = {
  en: {
    menuEyebrow: "A DEEPER KIND OF PLAY", signature: "Egyptian Made",
    menuDescription: "Dive into a calmer kind of challenge. Find the pairs, follow the current, and see how far your memory takes you.",
    chillMode: "Chill Mode", chillDescription: "Play at your own pace. No countdown, no pressure.",
    gameModes: "Game modes", gameStats: "Game statistics",
    menuStats: "Player records",
    bestStreak: "BEST STREAK", totalWins: "TOTAL WINS",
    cardTheme: "CARD THEME",
    themeHeritage: "Egyptian Heritage 🏺🐪🧿",
    themeSpace: "Space & Tech 🚀💎",
    themeClassic: "Classic Icons 🎮⚡",
    chooseDifficulty: "Choose your depth",
    campaignMode: "200 Levels Challenge", campaignDescription: "A deep-sea journey with 200 stages that test your focus.",
    onlineMode: "Online Mode (1v1)", onlineDescription: "Challenge a friend in a live memory battle.",
    onlinePreview: "Preview mode", comingSoon: "COMING SOON",
    onlinePreviewTitle: "Live 1v1 battles are coming soon!",
    onlinePreviewCopy: "Challenge friends, race to find pairs, and prove your memory in real time.",
    close: "Close",
    howToPlay: "How to Play", guideKicker: "YOUR QUICK-DIVE GUIDE",
    guideIntro: "A quick guide to every part of your dive.",
    guideGoalTitle: "The Goal",
    guideGoalText: "Memorize card positions during the brief peek, then match identical pairs before time or moves run out.",
    guideModesTitle: "Game Modes",
    guideChillTitle: "Chill Mode",
    guideChillText: "Practice at your own pace on Easy, Medium, Hard, or Impossible.",
    guideCampaignTitle: "200 Levels Challenge",
    guideCampaignText: "Advance through 200 increasingly difficult levels. Every 5 levels, earn +1 Radar and +1 Auto-Match.",
    guideDailyTitle: "Daily Brain Challenge",
    guideDailyText: "Solve today's puzzle to keep your daily streak alive—and Cure Brain Rot.",
    guideOnlineTitle: "Online Mode (1v1)",
    guideOnlineText: "Live 1v1 memory battles are coming soon.",
    guidePowerTitle: "Power-Ups & Combos",
    guideRadarTitle: "Radar Hint",
    guideRadarText: "Briefly reveals every unmatched card so you can study their positions.",
    guideAutoTitle: "Auto-Match",
    guideAutoText: "Finds and matches one available pair automatically.",
    guideComboTitle: "Combo Streak",
    guideComboText: "Match pairs back-to-back without a mistake to build your combo and earn +3 seconds in timed games.",
    guideControlsTitle: "Controls",
    guideLanguageTitle: "Language",
    guideLanguageText: "Use the top-bar switcher to change between English and Arabic.",
    guideThemeTitle: "Card Themes",
    guideThemeText: "Choose Egyptian Heritage, Space & Tech, or Classic Icons from the Main Menu.",
    guideMusicTitle: "Egyptian Background Music",
    guideMusicText: "Toggle the Egyptian-inspired melody or adjust its volume with the slider beside the music button.",
    guideDone: "Got it",
    brainTagline: "Cure Brain Rot",
    dailyTitle: "Daily Brain Challenge", dailyDescription: "A new seeded memory puzzle every day.",
    dailyStreak: "DAILY STREAK", dailyReady: "Ready for today's challenge",
    dailyComplete: "Completed today · come back tomorrow",
    dailyStat: "Daily Brain Challenge",
    viewCampaign: "View campaign", menuFootnote: "Take a breath. Trust your memory.",
    backToMenu: "Main menu", chillSetupCopy: "No clock. No pressure. Just you and the cards.",
    easy: "Easy", medium: "Medium", hard: "Hard", impossible: "Impossible",
    easyHint: "A gentle warm-up", mediumHint: "Find your rhythm", hardHint: "For sharp minds",
    impossibleHint: "One-second peek · strict move limit",
    yourJourney: "Your journey awaits.",
    campaignSetupCopy: "Clear a level to unlock the next. Your progress is saved on this device.",
    selectLevel: "SELECT A LEVEL", startLevel: "Start level",
    unlocked: "{count} / 200 UNLOCKED", levelOption: "Level {level}",
    levelAvailable: "unlocked", levelLocked: "locked",
    brainFocusLabel: "BRAIN FOCUS RATING", brainFocusScore: "{score} / 100",
    brainSharp: "Sharp", brainGenius: "Genius", brainLegendary: "Legendary",
    levelSummary: "{rows} × {columns} grid · {pairs} pairs · {time} seconds",
    campaignInventory: "Saved hints · Radar {radar}  /  Auto-Match {auto}",
    nowPlaying: "NOW PLAYING", findPairs: "Find the pairs",
    modeLabel: "MODE", timeLabel: "TIME", countdownLabel: "COUNTDOWN", movesLabel: "MOVES", movesLeftLabel: "MOVES LEFT",
    chillStat: "Chill · {difficulty}",     campaignStat: "Level {level} / 200",
    impossibleStat: "Impossible", dailyGameStat: "Daily Challenge",
    helperTools: "HELPER TOOLS",
    radar: "Radar reveal", autoMatch: "Auto-match",
    gameFooter: "Every pair brings you closer to the surface.",
    footerNote: "MADE FOR CURIOUS MINDS", menuTitle: "Main menu",
    languageName: "العربية",
    musicOn: "Music on", musicOff: "Music off",
    effectsOn: "Effects on", effectsOff: "Effects off",
    chooseLanguage: "Switch language",
    musicMute: "Mute background music", musicUnmute: "Unmute background music",
    musicVolume: "Music volume", musicVolumePercent: "{percent}%",
    effectsToggle: "Toggle sound effects",
    statusReady: "Find the matching pairs.", statusPeek: "Memorize the cards…",
    statusFind: "Find the matching pairs.", statusRadar: "Radar sweep — remember these places!",
    statusMatched: "A match! Keep going.", statusLost: "The current got away from you.",
    statusWon: "All pairs found. Beautifully done.",
    hiddenCard: "Card {number}, face down", revealedCard: "Card revealed: {symbol}",
    matchedCard: "Matched {symbol}", boardLabel: "Memory card board",
    gameModeAria: "Current game mode", campaignProgressAria: "Campaign progress",
    resultWinEyebrow: "LEVEL COMPLETE", resultLoseEyebrow: "DIVE OVER",
    resultWinTitle: "Well played.", resultLoseTitle: "The deep wins this round.",
    resultCampaignWinCopy: "Level {level} cleared in {moves} moves and {time}.",
    resultLoseCopy: "Try again and see if you can go a little deeper.",
    resultTimeCopy: "The countdown reached zero. Retry and try a new strategy.",
    resultMovesCopy: "No moves left. Retry and try a new strategy.",
    resultChillWin: "Every pair found. Your memory is looking sharp.",
    comboTimed: "Combo ×{streak}! +3 seconds",
    comboChill: "Combo ×{streak}!",
    nextLevel: "Next level", retry: "Retry", mainMenu: "Main menu",
    ratingLabel: "{count} out of 3 stars", ratingThree: "MEMORY MASTER",
    ratingTwo: "GREAT CURRENT", ratingOne: "NICE DIVE",
    campaignComplete: "You conquered all 200 levels. The deep is yours!",
    dailyWinCopy: "Today's puzzle is complete. Your daily streak is now {streak} days!",
    dailyAlreadyComplete: "You have already completed today's puzzle.",
    milestoneTitle: "MILESTONE BONUS!",
    milestoneReward: "Level {level}: +1 Radar & +1 Auto-Match.",
    radarAria: "Use radar reveal. {count} uses left",
    autoAria: "Use auto-match. {count} uses left"
  },
  ar: {
    menuEyebrow: "مغامرة أعمق من المعتاد", signature: "صناعة مصرية",
    menuDescription: "اغُص في تحدٍ هادئ. اعثر على الأزواج، واتبع التيار، واكتشف إلى أي مدى ستصل ذاكرتك.",
    chillMode: "اللعب الهادي", chillDescription: "العب براحتك. بدون عدّ تنازلي أو ضغط.",
    gameModes: "أنماط اللعب", gameStats: "إحصائيات اللعبة",
    menuStats: "إحصائيات اللاعب",
    bestStreak: "أفضل سلسلة", totalWins: "إجمالي مرات الفوز",
    cardTheme: "مظهر البطاقات",
    themeHeritage: "التراث المصري 🏺🐪🧿",
    themeSpace: "الفضاء والتقنية 🚀💎",
    themeClassic: "رموز كلاسيكية 🎮⚡",
    chooseDifficulty: "اختر عمقك",
    campaignMode: "تحدي الـ 200 مرحلة", campaignDescription: "رحلة في أعماق البحر عبر 200 مرحلة تختبر تركيزك.",
    onlineMode: "طور الأونلاين (1 ضد 1)", onlineDescription: "تحدَّ صديقًا في معركة ذاكرة مباشرة.",
    onlinePreview: "معاينة النمط", comingSoon: "قريبًا",
    onlinePreviewTitle: "معارك 1 ضد 1 مباشرة، قريبًا!",
    onlinePreviewCopy: "تحدَّ أصدقاءك، وتسابق للعثور على الأزواج، وأثبت قوة ذاكرتك مباشرة.",
    close: "إغلاق",
    howToPlay: "طريقة اللعب", guideKicker: "دليلك السريع للغوص",
    guideIntro: "شرح سريع لكل ما تحتاج معرفته قبل بدء اللعب.",
    guideGoalTitle: "هدف اللعبة",
    guideGoalText: "احفظ أماكن البطاقات خلال مرحلة الكشف القصيرة، ثم طابق الأزواج المتشابهة قبل انتهاء الوقت أو الحركات.",
    guideModesTitle: "أطوار اللعب",
    guideChillTitle: "اللعب الهادي",
    guideChillText: "تدرّب براحتك عبر مستويات سهل ومتوسط وصعب ومستحيل.",
    guideCampaignTitle: "تحدي الـ 200 مرحلة",
    guideCampaignText: "تقدّم عبر 200 مرحلة تزداد صعوبة. كل 5 مراحل تكسب +1 رادار و+1 حل تلقائي.",
    guideDailyTitle: "تحدي اليوم الذهني",
    guideDailyText: "حل لغز اليوم للحفاظ على سلسلة أيامك ومواصلة علاج التعفن الدماغي.",
    guideOnlineTitle: "طور الأونلاين (1 ضد 1)",
    guideOnlineText: "قريبًا: معارك ذاكرة مباشرة بنظام 1 ضد 1.",
    guidePowerTitle: "أدوات المساعدة والكومبو",
    guideRadarTitle: "تلميح الرادار",
    guideRadarText: "يكشف مؤقتًا كل البطاقات غير المتطابقة لتتذكر أماكنها.",
    guideAutoTitle: "الحل التلقائي",
    guideAutoText: "يعثر تلقائيًا على زوج متاح ويطابقه لك.",
    guideComboTitle: "سلسلة الكومبو",
    guideComboText: "طابق الأزواج تباعًا دون خطأ لبناء سلسلة وكسب +3 ثوانٍ في المراحل المحددة بوقت.",
    guideControlsTitle: "التحكم",
    guideLanguageTitle: "اللغة",
    guideLanguageText: "استخدم زر اللغة في الشريط العلوي للتبديل بين العربية والإنجليزية.",
    guideThemeTitle: "مظاهر البطاقات",
    guideThemeText: "اختر التراث المصري أو الفضاء والتقنية أو الرموز الكلاسيكية من القائمة الرئيسية.",
    guideMusicTitle: "الموسيقى المصرية",
    guideMusicText: "شغّل أو أوقف اللحن المستوحى من الموسيقى المصرية، أو اضبط صوته من شريط التحكم بجوار زر الموسيقى.",
    guideDone: "فهمت",
    brainTagline: "عالج التعفن الدماغي",
    dailyTitle: "تحدي اليوم الذهني", dailyDescription: "لغز ذاكرة جديد ومتطابق للجميع كل يوم.",
    dailyStreak: "سلسلة الأيام", dailyReady: "تحدي اليوم جاهز",
    dailyComplete: "اكتمل تحدي اليوم · عُد غدًا",
    dailyStat: "تحدي اليوم الذهني",
    viewCampaign: "استكشف التحدي", menuFootnote: "خد نفس. وثق في ذاكرتك.",
    backToMenu: "القائمة الرئيسية", chillSetupCopy: "بدون وقت أو ضغط. أنت والبطاقات فقط.",
    easy: "سهل", medium: "متوسط", hard: "صعب", impossible: "مستحيل",
    easyHint: "بداية هادئة", mediumHint: "اعثر على إيقاعك", hardHint: "لأصحاب التركيز العالي",
    impossibleHint: "كشف لثانية واحدة · حركات محدودة",
    yourJourney: "رحلتك في انتظارك.",
    campaignSetupCopy: "اجتز المرحلة لفتح التالية. تقدمك محفوظ على هذا الجهاز.",
    selectLevel: "اختر مرحلة", startLevel: "ابدأ المرحلة",
    unlocked: "مفتوح {count} / 200", levelOption: "المرحلة {level}",
    levelAvailable: "مفتوحة", levelLocked: "مغلقة",
    brainFocusLabel: "تقييم التركيز الذهني", brainFocusScore: "{score} / 100",
    brainSharp: "يقظ", brainGenius: "عبقري", brainLegendary: "أسطوري",
    levelSummary: "شبكة {rows} × {columns} · {pairs} أزواج · {time} ثانية",
    campaignInventory: "التلميحات المحفوظة · رادار {radar} / حل تلقائي {auto}",
    nowPlaying: "تلعب الآن", findPairs: "اعثر على الأزواج",
    modeLabel: "النمط", timeLabel: "الوقت", countdownLabel: "العد التنازلي", movesLabel: "الحركات", movesLeftLabel: "الحركات المتبقية",
    chillStat: "هادئ · {difficulty}",     campaignStat: "المرحلة {level} / 200",
    impossibleStat: "مستحيل", dailyGameStat: "تحدي اليوم",
    helperTools: "أدوات المساعدة",
    radar: "كشف بالرادار", autoMatch: "مطابقة تلقائية",
    gameFooter: "كل زوج يعيدك خطوة أقرب إلى السطح.",
    footerNote: "صُنعت للعقول الفضولية", menuTitle: "القائمة الرئيسية",
    languageName: "English",
    musicOn: "الموسيقى تعمل", musicOff: "الموسيقى مغلقة",
    effectsOn: "المؤثرات تعمل", effectsOff: "المؤثرات مغلقة",
    chooseLanguage: "تغيير اللغة",
    musicMute: "كتم موسيقى الخلفية", musicUnmute: "تشغيل موسيقى الخلفية",
    musicVolume: "مستوى الموسيقى", musicVolumePercent: "{percent}٪",
    effectsToggle: "تبديل المؤثرات الصوتية",
    statusReady: "اعثر على الأزواج المتطابقة.", statusPeek: "احفظ أماكن البطاقات…",
    statusFind: "اعثر على الأزواج المتطابقة.", statusRadar: "مسح بالرادار — تذكّر الأماكن!",
    statusMatched: "وجدت تطابقًا! أكمل.", statusLost: "أفلت منك التيار.",
    statusWon: "وجدت كل الأزواج. أحسنت!",
    hiddenCard: "البطاقة {number}، مقلوبة", revealedCard: "بطاقة مكشوفة: {symbol}",
    matchedCard: "تمت مطابقة {symbol}", boardLabel: "بطاقات الذاكرة",
    gameModeAria: "نمط اللعب الحالي", campaignProgressAria: "تقدم التحدي",
    resultWinEyebrow: "اكتملت المرحلة", resultLoseEyebrow: "انتهت الغطسة",
    resultWinTitle: "أحسنت اللعب.", resultLoseTitle: "الأعماق تفوز هذه المرة.",
    resultCampaignWinCopy: "اجتزت المرحلة {level} في {moves} حركة و{time}.",
    resultLoseCopy: "حاول مرة أخرى واكتشف إن كنت ستصل إلى عمق أكبر.",
    resultTimeCopy: "انتهى الوقت. أعد المحاولة بخطة جديدة.",
    resultMovesCopy: "لم تعد لديك حركات. أعد المحاولة بخطة جديدة.",
    resultChillWin: "وجدت كل الأزواج. ذاكرتك قوية!",
    comboTimed: "سلسلة ×{streak}! +3 ثوانٍ",
    comboChill: "سلسلة ×{streak}!",
    nextLevel: "المرحلة التالية", retry: "أعد المحاولة", mainMenu: "القائمة الرئيسية",
    ratingLabel: "{count} من 3 نجوم", ratingThree: "خبير الذاكرة",
    ratingTwo: "تركيز رائع", ratingOne: "غطسة موفقة",
    campaignComplete: "اجتزت المراحل المئتين كلها. الأعماق أصبحت لك!",
    dailyWinCopy: "اكتمل تحدي اليوم. أصبحت سلسلتك {streak} يومًا!",
    dailyAlreadyComplete: "لقد أكملت تحدي اليوم بالفعل.",
    milestoneTitle: "مكافأة إنجاز!",
    milestoneReward: "المرحلة {level}: +1 رادار و +1 حل تلقائي.",
    radarAria: "استخدم كشف الرادار. متبقي {count} استخدام",
    autoAria: "استخدم المطابقة التلقائية. متبقي {count} استخدام"
  }
};

const $ = (selector) => document.querySelector(selector);
const board = $("#board");
const resultModal = $("#result-modal");
let language = "en";
let activeScreen = "menu-screen";
let guideReturnFocus = null;
let guidePausedGame = false;
let mode = "chill";
let chillDifficulty = "medium";
let campaignUnlocked = 1;
let campaignCurrent = 1;
let dailyStreak = 0;
let dailyCompleted = "";
let dailyLastPlayed = "";
let dailySeed = "";
let runLevel = 1;
let config = null;
let gameActive = false;
let boardLocked = false;
let firstCard = null;
let moves = 0;
let matchedPairs = 0;
let elapsedSeconds = 0;
let timeRemaining = 0;
let timerId = null;
let flipTimeoutId = null;
let peekTimeoutId = null;
let radarTimeoutId = null;
let radarUses = 2;
let autoUses = 2;
let powerInventory = { radar: 2, auto: 2 };
let claimedMilestones = new Set();
let soundEnabled = true;
let musicEnabled = true;
let musicVolume = 0.78;
let audioContext = null;
let musicBus = null;
let musicCompressor = null;
let musicTimerId = null;
let musicPhraseIndex = 0;
let firstGestureHandled = false;
let audioWarningShown = false;
let cardTheme = "heritage";
let comboStreak = 0;
let gameBestCombo = 0;
let bestStreak = 0;
let totalWins = 0;
let gameResult = null;
let hintKey = "statusReady";
let hintParams = {};
let confettiTimeoutId = null;

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    console.warn(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage.`, error);
  }
}

function numberFromStorage(key, fallback) {
  const parsed = Number.parseInt(readStored(key, String(fallback)), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readPowerInventory() {
  const saved = readStored(STORAGE_KEYS.inventory, "");
  if (!saved) return { radar: 2, auto: 2 };

  try {
    const inventory = JSON.parse(saved);
    if (!inventory || typeof inventory !== "object") {
      return { radar: 2, auto: 2 };
    }
    return {
      radar: Number.isSafeInteger(inventory.radar) && inventory.radar >= 0 ? inventory.radar : 2,
      auto: Number.isSafeInteger(inventory.auto) && inventory.auto >= 0 ? inventory.auto : 2
    };
  } catch (error) {
    console.warn("Could not parse the saved power-up inventory.", error);
    return { radar: 2, auto: 2 };
  }
}

function readClaimedMilestones() {
  const saved = readStored(STORAGE_KEYS.milestones, "");
  if (!saved) return new Set();

  try {
    const milestones = JSON.parse(saved);
    if (!Array.isArray(milestones)) return new Set();
    return new Set(milestones.filter((level) => (
      Number.isInteger(level) && level >= 5 && level <= MAX_LEVEL && level % 5 === 0
    )));
  } catch (error) {
    console.warn("Could not parse the saved milestone rewards.", error);
    return new Set();
  }
}

function savePowerInventory() {
  writeStored(STORAGE_KEYS.inventory, JSON.stringify(powerInventory));
}

function saveClaimedMilestones() {
  writeStored(STORAGE_KEYS.milestones, JSON.stringify([...claimedMilestones]));
}

function t(key, params = {}) {
  let text = COPY[language][key] || COPY.en[key] || key;
  Object.keys(params).forEach((name) => {
    text = text.replaceAll(`{${name}}`, String(params[name]));
  });
  return text;
}

function numberText(value) {
  return new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(value);
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${numberText(minutes).padStart(2, "0")}:${numberText(remainder).padStart(2, "0")}`;
}

function refreshStaticText() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  $("#language-toggle").textContent = t("languageName");
  $("#language-toggle").setAttribute("aria-label", t("chooseLanguage"));
  $("#close-how-to-play").setAttribute("aria-label", t("close"));
  $("#music-label").textContent = t(musicEnabled ? "musicOn" : "musicOff");
  $("#music-toggle").setAttribute("aria-label", t(musicEnabled ? "musicMute" : "musicUnmute"));
  $("#music-toggle").setAttribute("aria-pressed", String(musicEnabled));
  $("#music-volume").setAttribute("aria-label", t("musicVolume"));
  updateMusicVolumeControl();
  $("#sound-label").textContent = t(soundEnabled ? "effectsOn" : "effectsOff");
  $("#sound-toggle").setAttribute("aria-label", t("effectsToggle"));
  $("#sound-toggle").setAttribute("aria-pressed", String(soundEnabled));
  $("#brand-home").setAttribute("aria-label", "Eldeep Point");
  $("#theme-select").setAttribute("aria-label", t("cardTheme"));
  $("#menu-records").setAttribute("aria-label", t("menuStats"));
  $("#theme-select").value = cardTheme;
  document.documentElement.dataset.theme = cardTheme;
  $("#campaign-progress").setAttribute("aria-label", t("campaignProgressAria"));
  $("#level-grid").setAttribute("aria-label", t("selectLevel"));
  $("#game-menu").setAttribute("aria-label", t("menuTitle"));
  $("#mode-grid").setAttribute("aria-label", t("gameModes"));
  $("#stats-bar").setAttribute("aria-label", t("gameStats"));
  $("#board").setAttribute("aria-label", t("boardLabel"));
  renderMenuProgress();
  renderMenuStats();
  renderDailyChallenge();
  renderCampaignPicker();
  if (activeScreen === "game-screen") renderGame();
  if (gameResult) renderResult();
}

function showScreen(id) {
  activeScreen = id;
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.hidden = screen.id !== id;
  });
  const heading = $(`#${id} h1, #${id} h2`);
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

function renderMenuProgress() {
  $("#menu-progress").textContent = t("unlocked", { count: numberText(campaignUnlocked) });
}

function renderMenuStats() {
  $("#best-streak").textContent = numberText(bestStreak);
  $("#total-wins").textContent = numberText(totalWins);
  $("#daily-streak-record").textContent = numberText(dailyStreak);
}

function getLocalDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getYesterdayKey(today) {
  const yesterday = new Date(`${today}T12:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  return getLocalDateKey(yesterday);
}

function renderDailyChallenge() {
  const completedToday = dailyCompleted === getLocalDateKey();
  $("#daily-streak").textContent = numberText(dailyStreak);
  $("#daily-status").textContent = t(completedToday ? "dailyComplete" : "dailyReady");
  $("#daily-button").disabled = completedToday;
  $("#daily-button").setAttribute("aria-label", `${t("dailyTitle")}. ${t(completedToday ? "dailyComplete" : "dailyReady")}. ${t("dailyStreak")}: ${numberText(dailyStreak)}`);
}

function getCampaignConfig(level) {
  let columns;
  let rows;
  let timeLimit;
  let moveFactor;
  let peekSeconds;

  if (level <= 5) {
    columns = 3; rows = 2; timeLimit = 120; moveFactor = 3.5; peekSeconds = 2;
  } else if (level <= 10) {
    columns = 4; rows = 3; timeLimit = 120; moveFactor = 3.3; peekSeconds = 2;
  } else if (level <= 35) {
    columns = 4; rows = 4;
    timeLimit = 115 - Math.floor((level - 11) / 5) * 2;
    moveFactor = 2.85; peekSeconds = 1.8;
  } else if (level <= 50) {
    columns = 5; rows = 4;
    timeLimit = 100 - Math.floor((level - 36) / 5) * 2;
    moveFactor = 2.7; peekSeconds = 1.6;
  } else if (level <= 70) {
    columns = 6; rows = 4;
    timeLimit = 90 - Math.floor((level - 51) / 5) * 2;
    moveFactor = 2.55; peekSeconds = 1.5;
  } else if (level <= 100) {
    columns = 6; rows = 5;
    timeLimit = 79 - Math.floor((level - 71) / 5);
    moveFactor = 2.4; peekSeconds = 1.3;
  } else if (level <= 140) {
    columns = 6; rows = 6;
    timeLimit = 70 - Math.floor((level - 101) / 5);
    moveFactor = 2.25; peekSeconds = 1.1;
  } else {
    columns = 7; rows = 6;
    timeLimit = 60 - Math.floor((level - 141) / 10);
    moveFactor = 2.05; peekSeconds = 0.9;
  }

  const pairs = columns * rows / 2;
  return {
    columns, rows, pairs, timeLimit,
    moveLimit: Math.ceil(pairs * moveFactor),
    peekSeconds
  };
}

function renderCampaignPicker() {
  const grid = $("#level-grid");
  if (!grid) return;
  const selected = Math.min(campaignCurrent, campaignUnlocked, MAX_LEVEL);
  const buttons = [];
  for (let level = 1; level <= MAX_LEVEL; level += 1) {
    const button = document.createElement("button");
    const unlocked = level <= campaignUnlocked;
    button.type = "button";
    button.className = `level-button${level === selected ? " is-current" : ""}${unlocked ? "" : " is-locked"}`;
    button.dataset.level = String(level);
    button.textContent = numberText(level);
    button.disabled = !unlocked;
    button.setAttribute("aria-pressed", String(level === selected));
    button.setAttribute("aria-label", `${t("levelOption", { level: numberText(level) })} · ${t(unlocked ? "levelAvailable" : "levelLocked")}`);
    buttons.push(button);
  }
  grid.replaceChildren(...buttons);
  $("#unlocked-label").textContent = t("unlocked", { count: numberText(campaignUnlocked) });
  $("#campaign-progress").setAttribute("aria-valuemax", String(MAX_LEVEL));
  $("#campaign-progress").setAttribute("aria-valuenow", String(campaignUnlocked));
  $("#campaign-progress-fill").style.width = `${campaignUnlocked / MAX_LEVEL * 100}%`;
  $("#campaign-inventory").textContent = t("campaignInventory", {
    radar: numberText(powerInventory.radar),
    auto: numberText(powerInventory.auto)
  });
  renderLevelSummary(selected);
}

function renderLevelSummary(level) {
  const levelConfig = getCampaignConfig(level);
  $("#level-summary").textContent = t("levelSummary", {
    rows: numberText(levelConfig.rows),
    columns: numberText(levelConfig.columns),
    pairs: numberText(levelConfig.pairs),
    time: numberText(levelConfig.timeLimit)
  });
}

function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createSeededRandom(seedText) {
  let seed = 2166136261;
  for (let index = 0; index < seedText.length; index += 1) {
    seed ^= seedText.charCodeAt(index);
    seed = Math.imul(seed, 16777619);
  }

  return () => {
    seed += 0x6D2B79F5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function isTimedMode() {
  return mode === "campaign" || mode === "daily" || mode === "impossible";
}

function createCard(symbol, index) {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.dataset.symbol = symbol;
  card.setAttribute("aria-label", t("hiddenCard", { number: numberText(index + 1) }));
  card.innerHTML = `<span class="card-inner"><span class="card-face card-back" aria-hidden="true"></span><span class="card-face card-front" aria-hidden="true"><span class="card-emoji">${symbol}</span></span></span>`;
  card.addEventListener("click", () => flipCard(card));
  return card;
}

function updateCardLabel(card, matched = false) {
  const key = matched ? "matchedCard" : card.classList.contains("is-flipped") ? "revealedCard" : "hiddenCard";
  const params = matched || card.classList.contains("is-flipped")
    ? { symbol: card.dataset.symbol }
    : { number: numberText(Array.from(board.children).indexOf(card) + 1) };
  card.setAttribute("aria-label", t(key, params));
}

function launchChill(difficulty) {
  mode = difficulty === "impossible" ? "impossible" : "chill";
  chillDifficulty = difficulty;
  runLevel = 0;
  launchGame(CHILL_LEVELS[difficulty]);
}

function launchDaily(allowReplay = false) {
  if (!allowReplay && dailyCompleted === getLocalDateKey()) return;
  mode = "daily";
  chillDifficulty = "medium";
  runLevel = 0;
  dailySeed = getLocalDateKey();
  launchGame({
    columns: 4,
    rows: 4,
    pairs: 8,
    timeLimit: 100,
    moveLimit: 30,
    peekSeconds: 1.5
  }, dailySeed);
}

function launchCampaign(level) {
  mode = "campaign";
  runLevel = level;
  campaignCurrent = level;
  writeStored(STORAGE_KEYS.current, campaignCurrent);
  launchGame(getCampaignConfig(level));
}

function launchGame(nextConfig, seed = "") {
  stopTimers();
  clearConfetti();
  config = nextConfig;
  moves = 0;
  matchedPairs = 0;
  comboStreak = 0;
  gameBestCombo = 0;
  elapsedSeconds = 0;
  timeRemaining = isTimedMode() ? config.timeLimit : 0;
  // Chill runs reset their hints; campaign runs restore the saved inventory.
  radarUses = mode === "campaign" ? powerInventory.radar : 2;
  autoUses = mode === "campaign" ? powerInventory.auto : 2;
  firstCard = null;
  boardLocked = false;
  gameResult = null;
  gameActive = true;
  $("#result-modal").hidden = true;
  $("#combo-badge").hidden = true;
  board.style.setProperty("--columns", String(config.columns));
  const themeSymbols = mode === "impossible" ? IMPOSSIBLE_SYMBOLS : (CARD_THEMES[cardTheme] || SYMBOLS);
  const random = seed ? createSeededRandom(seed) : Math.random;
  const deck = shuffle([...themeSymbols.slice(0, config.pairs), ...themeSymbols.slice(0, config.pairs)], random);
  const cards = deck.map(createCard);

  if (config.peekSeconds > 0) {
    cards.forEach((card) => {
      card.classList.add("is-flipped");
      updateCardLabel(card);
    });
    boardLocked = true;
  }
  board.replaceChildren(...cards);
  hintKey = config.peekSeconds > 0 ? "statusPeek" : "statusReady";
  hintParams = {};
  showScreen("game-screen");
  renderGame();

  if (config.peekSeconds > 0) {
    peekTimeoutId = window.setTimeout(() => {
      board.querySelectorAll(".card").forEach((card) => {
        card.classList.remove("is-flipped");
        updateCardLabel(card);
      });
      boardLocked = false;
      peekTimeoutId = null;
      hintKey = "statusFind";
      renderGame();
      startTimer();
    }, config.peekSeconds * 1000);
  } else {
    startTimer();
  }
}

function stopTimers() {
  window.clearInterval(timerId);
  window.clearTimeout(flipTimeoutId);
  window.clearTimeout(peekTimeoutId);
  window.clearTimeout(radarTimeoutId);
  timerId = null;
  flipTimeoutId = null;
  peekTimeoutId = null;
  radarTimeoutId = null;
}

function startTimer() {
  window.clearInterval(timerId);
  timerId = window.setInterval(() => {
    if (!gameActive) return;
    if (isTimedMode()) {
      timeRemaining -= 1;
      if (timeRemaining <= 0) {
        timeRemaining = 0;
        renderGame();
        endGame(false, "time");
        return;
      }
    } else {
      elapsedSeconds += 1;
    }
    renderGame();
  }, 1000);
}

function renderGame() {
  if (!config) return;
  if (mode === "campaign") {
    $("#stat-mode").textContent = t("campaignStat", { level: numberText(runLevel) });
  } else if (mode === "daily") {
    $("#stat-mode").textContent = t("dailyGameStat");
  } else if (mode === "impossible") {
    $("#stat-mode").textContent = t("impossibleStat");
  } else {
    $("#stat-mode").textContent = t("chillStat", { difficulty: t(chillDifficulty) });
  }
  $("#stat-mode").setAttribute("aria-label", t("gameModeAria"));
  $("#timer-label").textContent = t(isTimedMode() ? "countdownLabel" : "timeLabel");
  $("#timer-value").textContent = formatTime(isTimedMode() ? timeRemaining : elapsedSeconds);
  $("#moves-label").textContent = isTimedMode() ? t("movesLeftLabel") : t("movesLabel");
  $("#moves-value").textContent = isTimedMode()
    ? numberText(Math.max(0, config.moveLimit - moves))
    : numberText(moves);
  $("#game-message").textContent = t(hintKey, hintParams);
  $("#combo-badge").hidden = comboStreak < 2;
  if (comboStreak >= 2) {
    $("#combo-message").textContent = t(isTimedMode() ? "comboTimed" : "comboChill", {
      streak: numberText(comboStreak)
    });
  }
  $("#radar-count").textContent = numberText(radarUses);
  $("#auto-count").textContent = numberText(autoUses);
  $("#radar-button").disabled = !gameActive || boardLocked || firstCard !== null || radarUses <= 0;
  $("#auto-button").disabled = !gameActive || boardLocked || firstCard !== null || autoUses <= 0
    || (isTimedMode() && moves >= config.moveLimit);
  $("#radar-button").setAttribute("aria-label", t("radarAria", { count: numberText(radarUses) }));
  $("#auto-button").setAttribute("aria-label", t("autoAria", { count: numberText(autoUses) }));
  board.setAttribute("aria-label", t("boardLabel"));
}

function ensureAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    if (!audioWarningShown) {
      console.warn("Web Audio API is unavailable; generated audio is disabled.");
      audioWarningShown = true;
    }
    return null;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
    musicBus = audioContext.createGain();
    musicBus.gain.value = 0;
    musicCompressor = audioContext.createDynamicsCompressor();
    musicCompressor.threshold.value = -18;
    musicCompressor.knee.value = 20;
    musicCompressor.ratio.value = 4;
    musicCompressor.attack.value = 0.012;
    musicCompressor.release.value = 0.28;
    musicCompressor.connect(musicBus);
    musicBus.connect(audioContext.destination);
  }

  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency, duration, wave = "sine", volume = 0.04, delay = 0) {
  if (!soundEnabled) return;
  const context = ensureAudioContext();
  if (!context) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const startAt = context.currentTime + delay;
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(volume, startAt);
  gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration);
}

function createOudPluck(frequency, startAt, duration, volume) {
  const context = audioContext;
  const fundamental = context.createOscillator();
  const overtone = context.createOscillator();
  const overtoneGain = context.createGain();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  fundamental.type = "triangle";
  fundamental.frequency.setValueAtTime(frequency, startAt);
  overtone.type = "sine";
  overtone.frequency.setValueAtTime(frequency * 2.01, startAt);
  overtoneGain.gain.value = 0.28;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2100, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  fundamental.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(envelope);
  envelope.connect(musicCompressor);
  fundamental.start(startAt);
  overtone.start(startAt);
  fundamental.stop(startAt + duration + 0.02);
  overtone.stop(startAt + duration + 0.02);
}

function createWarmPad(frequency, startAt, duration) {
  const context = audioContext;
  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startAt);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(650, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(0.018, startAt + 0.8);
  envelope.gain.setValueAtTime(0.018, startAt + duration - 0.75);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(musicCompressor);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.02);
}

function orientalFrequency(scaleDegree) {
  const scaleIndex = scaleDegree % ORIENTAL_SCALE.length;
  const octave = Math.floor(scaleDegree / ORIENTAL_SCALE.length) + 1;
  const semitones = ORIENTAL_SCALE[scaleIndex] + octave * 12;
  return 146.83 * (2 ** (semitones / 12));
}

function scheduleMusicPhrase() {
  if (!musicEnabled || !audioContext || !musicBus) return;

  // The palette blends Hijaz's raised third with Bayati's softer minor-third color.
  const pattern = MUSIC_PATTERNS[musicPhraseIndex % MUSIC_PATTERNS.length];
  const beatSeconds = 0.72;
  const phraseStart = audioContext.currentTime + 0.12;
  const phraseLength = pattern.length * beatSeconds;
  const bassRoots = [73.42, 82.41, 110, 98];
  const bass = bassRoots[musicPhraseIndex % bassRoots.length];

  createWarmPad(bass, phraseStart, phraseLength + 0.35);
  createWarmPad(bass * 1.5, phraseStart, phraseLength + 0.35);
  createWarmPad(bass * 2, phraseStart, phraseLength + 0.35);

  pattern.forEach((degree, index) => {
    const noteStart = phraseStart + index * beatSeconds + (index % 2 ? 0.06 : 0);
    const noteDuration = index === pattern.length - 1 ? 0.62 : 0.48;
    const frequency = orientalFrequency(degree);
    createOudPluck(frequency, noteStart, noteDuration, 0.042);

    if (index === 2 || index === 6) {
      createOudPluck(frequency * 2, noteStart + 0.2, 0.28, 0.014);
    }
  });

  musicPhraseIndex += 1;
  musicTimerId = window.setTimeout(
    scheduleMusicPhrase,
    phraseLength * 1000 - 250
  );
}

function startBackgroundMusic() {
  if (!musicEnabled) return;
  const context = ensureAudioContext();
  if (!context) return;

  const now = context.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setValueAtTime(musicBus.gain.value, now);
  musicBus.gain.linearRampToValueAtTime(musicVolume, now + 2.6);

  window.clearTimeout(musicTimerId);
  scheduleMusicPhrase();
}

function stopBackgroundMusic() {
  window.clearTimeout(musicTimerId);
  musicTimerId = null;
  if (!audioContext || !musicBus) return;

  const now = audioContext.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setValueAtTime(musicBus.gain.value, now);
  musicBus.gain.linearRampToValueAtTime(0, now + 0.65);
}

function updateMusicVolumeControl() {
  const slider = $("#music-volume");
  const percent = numberText(Math.round(musicVolume * 100));
  slider.value = String(musicVolume);
  slider.setAttribute("aria-valuetext", t("musicVolumePercent", { percent }));
  $("#music-volume-value").textContent = `${percent}%`;
}

function setMusicVolume(value) {
  if (!Number.isFinite(value)) return;
  musicVolume = Math.min(1, Math.max(0, value));
  writeStored(STORAGE_KEYS.musicVolume, musicVolume);
  updateMusicVolumeControl();

  if (!audioContext || !musicBus) return;
  const now = audioContext.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setTargetAtTime(musicEnabled ? musicVolume : 0, now, 0.07);
}

function beginMusicAfterFirstInteraction() {
  if (firstGestureHandled) return;
  firstGestureHandled = true;
  if (musicEnabled) startBackgroundMusic();
}

function playSound(kind) {
  const sounds = {
    flip: [[380, .08, "triangle", .022]],
    match: [[590, .13, "sine", .045], [790, .18, "sine", .04, .1]],
    combo: [[659, .13, "sine", .045], [880, .14, "sine", .045, .1], [1047, .2, "sine", .04, .2]],
    power: [[480, .12, "triangle", .035], [720, .2, "sine", .035, .08]],
    milestone: [[698, .16, "sine", .04], [880, .16, "sine", .04, .12], [1175, .24, "sine", .04, .24]],
    win: [[523, .22, "sine", .04], [659, .22, "sine", .04, .12], [784, .25, "sine", .04, .24], [1047, .36, "sine", .04, .38]],
    lose: [[390, .18, "triangle", .035], [310, .25, "triangle", .035, .14], [220, .32, "sine", .03, .3]]
  };
  (sounds[kind] || []).forEach(([frequency, duration, wave, volume, delay = 0]) => {
    playTone(frequency, duration, wave, volume, delay);
  });
}

function resetCombo() {
  comboStreak = 0;
  $("#combo-badge").hidden = true;
  $("#combo-badge").classList.remove("combo-active");
}

function registerSuccessfulPair() {
  comboStreak += 1;
  gameBestCombo = Math.max(gameBestCombo, comboStreak);
  if (comboStreak > bestStreak) {
    bestStreak = comboStreak;
    writeStored(STORAGE_KEYS.bestStreak, bestStreak);
    renderMenuStats();
  }

  if (comboStreak >= 2) {
    if (isTimedMode()) {
      timeRemaining += 3;
    }
    $("#combo-badge").classList.remove("combo-active");
    void $("#combo-badge").offsetWidth;
    $("#combo-badge").classList.add("combo-active");
    playSound("combo");
  } else {
    playSound("match");
  }
}

function flipCard(card) {
  if (!gameActive || boardLocked || card === firstCard || card.classList.contains("is-matched") || card.classList.contains("is-flipped")) return;
  card.classList.add("is-flipped");
  updateCardLabel(card);
  playSound("flip");

  if (!firstCard) {
    firstCard = card;
    renderGame();
    return;
  }

  moves += 1;
  const pair = [firstCard, card];
  firstCard = null;
  if (pair[0].dataset.symbol === pair[1].dataset.symbol) {
    markMatched(pair);
    matchedPairs += 1;
    registerSuccessfulPair();
    hintKey = "statusMatched";
    renderGame();
    if (matchedPairs === config.pairs) {
      endGame(true);
    } else if (isTimedMode() && moves >= config.moveLimit) {
      endGame(false, "moves");
    }
    return;
  }

  resetCombo();
  boardLocked = true;
  hintKey = "statusFind";
  const noMovesLeft = isTimedMode() && moves >= config.moveLimit;
  flipTimeoutId = window.setTimeout(() => {
    pair.forEach((unmatched) => {
      unmatched.classList.remove("is-flipped");
      updateCardLabel(unmatched);
    });
    flipTimeoutId = null;
    boardLocked = false;
    if (noMovesLeft) {
      endGame(false, "moves");
      return;
    }
    hintKey = "statusFind";
    renderGame();
  }, 650);
  renderGame();
}

function markMatched(cards) {
  cards.forEach((card) => {
    card.classList.add("is-matched");
    card.disabled = true;
    updateCardLabel(card, true);
  });
}

function spendPowerUp(type) {
  if (type === "radar") {
    radarUses -= 1;
  } else {
    autoUses -= 1;
  }

  if (mode === "campaign") {
    powerInventory[type] -= 1;
    savePowerInventory();
  }
}

function useRadar() {
  if (!gameActive || boardLocked || firstCard !== null || radarUses <= 0) return;
  spendPowerUp("radar");
  boardLocked = true;
  hintKey = "statusRadar";
  const unmatched = [...board.querySelectorAll(".card:not(.is-matched)")];
  unmatched.forEach((card) => {
    card.classList.add("is-flipped");
    updateCardLabel(card);
  });
  playSound("power");
  renderGame();
  radarTimeoutId = window.setTimeout(() => {
    unmatched.forEach((card) => {
      card.classList.remove("is-flipped");
      updateCardLabel(card);
    });
    radarTimeoutId = null;
    boardLocked = false;
    hintKey = "statusFind";
    renderGame();
  }, 1500);
}

function useAutoMatch() {
  if (!gameActive || boardLocked || firstCard !== null || autoUses <= 0 || (isTimedMode() && moves >= config.moveLimit)) return;
  const pairs = new Map();
  board.querySelectorAll(".card:not(.is-matched)").forEach((card) => {
    if (!pairs.has(card.dataset.symbol)) pairs.set(card.dataset.symbol, []);
    pairs.get(card.dataset.symbol).push(card);
  });
  const availablePairs = [...pairs.values()].filter((cards) => cards.length === 2);
  if (!availablePairs.length) return;

  spendPowerUp("auto");
  // An automatic pair still costs one move, just like a hand-played pair.
  moves += 1;
  const pair = availablePairs[Math.floor(Math.random() * availablePairs.length)];
  pair.forEach((card) => {
    card.classList.add("is-flipped");
    updateCardLabel(card);
  });
  markMatched(pair);
  matchedPairs += 1;
  playSound("power");
  registerSuccessfulPair();
  hintKey = "statusMatched";
  renderGame();
  if (matchedPairs === config.pairs) {
    endGame(true);
  } else if (isTimedMode() && moves >= config.moveLimit) {
    endGame(false, "moves");
  }
}

function calculateStars() {
  if (mode === "chill") {
    if (moves <= config.pairs * 1.5) return 3;
    if (moves <= config.pairs * 2.4) return 2;
    return 1;
  }
  const efficiency = moves / config.pairs;
  if (efficiency <= 1.6 && timeRemaining >= config.timeLimit * .4) return 3;
  if (efficiency <= 2.35 && timeRemaining > 0) return 2;
  return 1;
}

function calculateBrainFocus() {
  const accuracy = Math.min(1, config.pairs / Math.max(config.pairs, moves));
  const duration = isTimedMode()
    ? Math.max(0, config.timeLimit - timeRemaining)
    : elapsedSeconds;
  const targetDuration = isTimedMode() ? config.timeLimit : Math.max(config.pairs * 6, 1);
  const speed = Math.max(0, Math.min(1, 1 - duration / targetDuration));
  const combo = Math.min(1, gameBestCombo / config.pairs);
  const score = Math.round(accuracy * 50 + speed * 30 + combo * 20);
  const rank = score >= 90 ? "brainLegendary" : score >= 72 ? "brainGenius" : "brainSharp";
  return { score, rank };
}

function clearConfetti() {
  window.clearTimeout(confettiTimeoutId);
  confettiTimeoutId = null;
  $("#confetti-layer").replaceChildren();
}

function launchConfetti() {
  clearConfetti();
  const layer = $("#confetti-layer");

  for (let index = 0; index < 52; index += 1) {
    const piece = document.createElement("span");
    const drift = Math.round(Math.random() * 240 - 120);
    const duration = (3.2 + Math.random() * 2.1).toFixed(2);
    const delay = (Math.random() * 1.1).toFixed(2);

    piece.className = `confetti-piece confetti-piece-${index % 5}`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--drift", `${drift}px`);
    piece.style.setProperty("--duration", `${duration}s`);
    piece.style.setProperty("--delay", `${delay}s`);
    layer.append(piece);
  }

  confettiTimeoutId = window.setTimeout(clearConfetti, 6200);
}

function endGame(won, reason = "") {
  if (!gameActive) return;
  gameActive = false;
  boardLocked = true;
  stopTimers();
  let milestoneReward = false;

  if (won) {
    hintKey = "statusWon";
    totalWins += 1;
    writeStored(STORAGE_KEYS.totalWins, totalWins);
    renderMenuStats();
    if (mode === "campaign") {
      campaignUnlocked = Math.max(campaignUnlocked, Math.min(MAX_LEVEL, runLevel + 1));
      campaignCurrent = Math.min(MAX_LEVEL, runLevel + 1);
      writeStored(STORAGE_KEYS.unlocked, campaignUnlocked);
      writeStored(STORAGE_KEYS.current, campaignCurrent);

      // Claim each five-level reward once, so replaying a stage cannot farm inventory.
      if (runLevel % 5 === 0 && !claimedMilestones.has(runLevel)) {
        claimedMilestones.add(runLevel);
        powerInventory.radar += 1;
        powerInventory.auto += 1;
        radarUses = powerInventory.radar;
        autoUses = powerInventory.auto;
        savePowerInventory();
        saveClaimedMilestones();
        milestoneReward = true;
        playSound("milestone");
      }
    } else if (mode === "daily") {
      const today = getLocalDateKey();
      if (dailyCompleted !== today) {
        dailyStreak = dailyLastPlayed === getYesterdayKey(today) ? dailyStreak + 1 : 1;
        dailyCompleted = today;
        dailyLastPlayed = today;
        writeStored(STORAGE_KEYS.dailyStreak, dailyStreak);
        writeStored(STORAGE_KEYS.dailyCompleted, dailyCompleted);
        writeStored(STORAGE_KEYS.dailyLastPlayed, dailyLastPlayed);
        renderMenuStats();
        renderDailyChallenge();
      }
    }
    playSound("win");
  } else {
    hintKey = "statusLost";
    playSound("lose");
  }
  renderGame();
  gameResult = {
    won,
    reason,
    stars: won ? calculateStars() : 0,
    brainFocus: won ? calculateBrainFocus() : null,
    milestoneReward
  };
  renderResult();
  resultModal.hidden = false;
  if (won) launchConfetti();
  $("#retry-button").focus();
}

function renderResult() {
  if (!gameResult) return;
  const { won, stars } = gameResult;
  $("#result-eyebrow").textContent = t(won ? "resultWinEyebrow" : "resultLoseEyebrow");
  $("#result-title").textContent = won ? t("resultWinTitle") : t("resultLoseTitle");

  let description;
  if (won && mode === "campaign" && runLevel === MAX_LEVEL) {
    description = t("campaignComplete");
  } else if (won && mode === "daily") {
    description = t("dailyWinCopy", { streak: numberText(dailyStreak) });
  } else if (won && mode === "chill") {
    description = t("resultChillWin");
  } else if (won && mode === "impossible") {
    description = t("resultChillWin");
  } else if (won) {
    description = t("resultCampaignWinCopy", {
      level: numberText(runLevel),
      moves: numberText(moves),
      time: formatTime(config.timeLimit - timeRemaining)
    });
  } else if (gameResult.reason === "time" || gameResult.reason === "moves") {
    description = t(gameResult.reason === "time" ? "resultTimeCopy" : "resultMovesCopy");
  } else {
    description = t("resultLoseCopy");
  }
  $("#result-copy").textContent = description;
  $("#result-time").textContent = formatTime(isTimedMode() ? Math.max(0, config.timeLimit - timeRemaining) : elapsedSeconds);
  $("#result-moves").textContent = numberText(moves);
  $("#result-rating").hidden = !won;
  $("#rating-caption").hidden = !won;
  $("#result-rating").setAttribute("aria-label", t("ratingLabel", { count: numberText(stars) }));
  $("#result-rating").querySelectorAll("span").forEach((star, index) => {
    star.classList.toggle("earned", index < stars);
  });
  $("#rating-caption").textContent = won ? t(["", "ratingOne", "ratingTwo", "ratingThree"][stars]) : "";
  $("#brain-focus-result").hidden = !won;
  if (won && gameResult.brainFocus) {
    $("#brain-focus-label").textContent = t("brainFocusLabel");
    $("#brain-focus-rank").textContent = t(gameResult.brainFocus.rank);
    $("#brain-focus-score").textContent = t("brainFocusScore", { score: numberText(gameResult.brainFocus.score) });
  }
  $("#milestone-banner").hidden = !gameResult.milestoneReward;
  if (gameResult.milestoneReward) {
    $("#milestone-title").textContent = t("milestoneTitle");
    $("#milestone-message").textContent = t("milestoneReward", { level: numberText(runLevel) });
  }
  $("#next-level-button").hidden = !(won && mode === "campaign" && runLevel < MAX_LEVEL);
  $("#retry-button").textContent = t("retry");
  $("#modal-menu-button").textContent = t("mainMenu");
}

function returnToMenu() {
  gameActive = false;
  stopTimers();
  clearConfetti();
  boardLocked = false;
  resultModal.hidden = true;
  gameResult = null;
  renderMenuProgress();
  showScreen("menu-screen");
}

function openHowToPlay(trigger) {
  const modal = $("#how-to-play-modal");
  if (!modal.hidden) return;

  guideReturnFocus = trigger;
  guidePausedGame = activeScreen === "game-screen" && gameActive;
  if (guidePausedGame) {
    gameActive = false;
    renderGame();
  }
  modal.hidden = false;
  $("#close-how-to-play").focus();
}

function closeHowToPlay() {
  const modal = $("#how-to-play-modal");
  if (modal.hidden) return;

  modal.hidden = true;
  if (guidePausedGame && activeScreen === "game-screen" && !gameResult) {
    gameActive = true;
    renderGame();
  }
  guidePausedGame = false;

  const trigger = guideReturnFocus;
  guideReturnFocus = null;
  if (trigger && trigger.isConnected) trigger.focus();
}

function changeLanguage() {
  language = language === "en" ? "ar" : "en";
  writeStored(STORAGE_KEYS.language, language);
  refreshStaticText();
}

function initialize() {
  const savedLanguage = readStored(STORAGE_KEYS.language, "en");
  language = savedLanguage === "ar" ? "ar" : "en";
  musicEnabled = readStored(STORAGE_KEYS.music, "true") !== "false";
  const savedMusicVolume = readStored(STORAGE_KEYS.musicVolume, "0.78");
  const parsedMusicVolume = savedMusicVolume.trim() === "" ? Number.NaN : Number(savedMusicVolume);
  musicVolume = Number.isFinite(parsedMusicVolume)
    ? Math.min(1, Math.max(0, parsedMusicVolume))
    : 0.78;
  writeStored(STORAGE_KEYS.musicVolume, musicVolume);
  soundEnabled = readStored(STORAGE_KEYS.effects, "true") !== "false";
  const savedTheme = readStored(STORAGE_KEYS.theme, "heritage");
  cardTheme = Object.prototype.hasOwnProperty.call(CARD_THEMES, savedTheme) ? savedTheme : "heritage";
  bestStreak = Math.max(0, numberFromStorage(STORAGE_KEYS.bestStreak, 0));
  totalWins = Math.max(0, numberFromStorage(STORAGE_KEYS.totalWins, 0));
  dailyStreak = Math.max(0, numberFromStorage(STORAGE_KEYS.dailyStreak, 0));
  dailyCompleted = readStored(STORAGE_KEYS.dailyCompleted, "");
  dailyLastPlayed = readStored(STORAGE_KEYS.dailyLastPlayed, "");
  const today = getLocalDateKey();
  if (dailyLastPlayed && dailyLastPlayed !== today && dailyLastPlayed !== getYesterdayKey(today)) {
    dailyStreak = 0;
    writeStored(STORAGE_KEYS.dailyStreak, 0);
  }
  campaignUnlocked = Math.min(MAX_LEVEL, Math.max(1, numberFromStorage(STORAGE_KEYS.unlocked, 1)));
  campaignCurrent = Math.min(campaignUnlocked, Math.max(1, numberFromStorage(STORAGE_KEYS.current, campaignUnlocked)));
  powerInventory = readPowerInventory();
  claimedMilestones = readClaimedMilestones();
  radarUses = powerInventory.radar;
  autoUses = powerInventory.auto;
  refreshStaticText();
  showScreen("menu-screen");

  $("#brand-home").addEventListener("click", returnToMenu);
  $("#language-toggle").addEventListener("click", changeLanguage);
  $("#music-toggle").addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    writeStored(STORAGE_KEYS.music, musicEnabled);
    if (musicEnabled) startBackgroundMusic();
    else stopBackgroundMusic();
    refreshStaticText();
  });
  $("#music-volume").addEventListener("input", (event) => {
    setMusicVolume(Number(event.currentTarget.value));
  });
  $("#sound-toggle").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    writeStored(STORAGE_KEYS.effects, soundEnabled);
    refreshStaticText();
  });
  $("#theme-select").addEventListener("change", (event) => {
    if (!Object.prototype.hasOwnProperty.call(CARD_THEMES, event.target.value)) return;
    cardTheme = event.target.value;
    writeStored(STORAGE_KEYS.theme, cardTheme);
    document.documentElement.dataset.theme = cardTheme;
  });
  $("#open-chill").addEventListener("click", () => showScreen("chill-screen"));
  $("#open-campaign").addEventListener("click", () => {
    renderCampaignPicker();
    showScreen("campaign-screen");
  });
  $("#open-online").addEventListener("click", () => {
    $("#online-modal").hidden = false;
    $("#close-online").focus();
  });
  [$("#open-how-to-play"), $("#menu-how-to-play")].forEach((button) => {
    button.addEventListener("click", () => openHowToPlay(button));
  });
  $("#close-how-to-play").addEventListener("click", closeHowToPlay);
  $("#guide-done").addEventListener("click", closeHowToPlay);
  $("#how-to-play-modal").addEventListener("click", (event) => {
    if (event.target === $("#how-to-play-modal")) closeHowToPlay();
  });
  $("#close-online").addEventListener("click", () => {
    $("#online-modal").hidden = true;
    $("#open-online").focus();
  });
  $("#daily-button").addEventListener("click", () => launchDaily());
  document.querySelectorAll("[data-action='menu']").forEach((button) => button.addEventListener("click", returnToMenu));
  document.querySelectorAll("[data-chill-level]").forEach((button) => {
    button.addEventListener("click", () => launchChill(button.dataset.chillLevel));
  });
  $("#level-grid").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level]");
    if (!button || button.disabled) return;
    campaignCurrent = Math.min(campaignUnlocked, Number.parseInt(button.dataset.level, 10) || 1);
    writeStored(STORAGE_KEYS.current, campaignCurrent);
    $("#level-grid").querySelectorAll(".level-button.is-current").forEach((current) => {
      current.classList.remove("is-current");
      current.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-current");
    button.setAttribute("aria-pressed", "true");
    renderLevelSummary(campaignCurrent);
  });
  $("#start-campaign").addEventListener("click", () => launchCampaign(campaignCurrent));
  $("#radar-button").addEventListener("click", useRadar);
  $("#auto-button").addEventListener("click", useAutoMatch);
  $("#game-menu").addEventListener("click", returnToMenu);
  $("#next-level-button").addEventListener("click", () => launchCampaign(Math.min(MAX_LEVEL, runLevel + 1)));
  $("#retry-button").addEventListener("click", () => {
    if (mode === "campaign") launchCampaign(runLevel);
    else if (mode === "daily") launchDaily(true);
    else launchChill(chillDifficulty);
  });
  $("#modal-menu-button").addEventListener("click", returnToMenu);
  $("#online-modal").addEventListener("click", (event) => {
    if (event.target === $("#online-modal")) {
      $("#online-modal").hidden = true;
      $("#open-online").focus();
    }
  });
  document.addEventListener("pointerdown", beginMusicAfterFirstInteraction);
  document.addEventListener("keydown", beginMusicAfterFirstInteraction);
  document.addEventListener("click", beginMusicAfterFirstInteraction);
  document.addEventListener("keydown", (event) => {
    const dialog = document.querySelector(".modal-backdrop:not([hidden]) [role='dialog']");
    if (event.key === "Tab" && dialog) {
      const focusable = [...dialog.querySelectorAll(
        "button:not(:disabled):not([hidden]), a[href], input:not(:disabled), [tabindex]:not([tabindex='-1'])"
      )].filter((element) => element.getClientRects().length > 0);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    if (event.key === "Escape" && !$("#online-modal").hidden) {
      $("#online-modal").hidden = true;
      $("#open-online").focus();
      return;
    }
    if (event.key === "Escape" && !$("#how-to-play-modal").hidden) {
      closeHowToPlay();
      return;
    }
    if (event.key === "Escape" && !resultModal.hidden) {
      returnToMenu();
    }
  });
}

initialize();
