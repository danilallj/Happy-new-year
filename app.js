// =========================================
// 1. ГОЛОВНІ НАЛАШТУВАННЯ (змінювати тут)
// =========================================

// Коли захочеш відкрити квест для Даші — заміни false на true:
const DASHA_QUEST_OPEN = false;

const TOTAL_LEVELS = 5;
const REQUIRED_KEYS_FOR_GIFT = 3;

const QUEST_ACCOUNTS = {
  admin: { password: "admin", role: "admin" },
  dasha: { password: "Dasha", role: "dasha" },
};

const TRACKS = [
  {
    title: "Трек 1 — Новорічний настрій",
    subtitle: "Перша мелодія для нашої казки",
    src: "music/first-track.mp3",
  },
  {
    title: "Трек 2 — Зимова магія",
    subtitle: "Друга мелодія вечора",
    src: "music/second-track.mp3",
  },
];

const NEW_YEAR_TARGET = new Date(2027, 0, 1, 0, 0, 0).getTime();

const WISHES = [
  { icon: "🎄", label: "Кулька 1", text: "Щоб кожен твій ранок у 2027 починався з усмішки та теплої кави." },
  { icon: "💖", label: "Кулька 2", text: "Щоб у нашому житті було ще більше обіймів, сміху й поїздок разом." },
  { icon: "✨", label: "Кулька 3", text: "Щоб найсміливіші твої мрії збувалися легко і навіть краще, ніж у планах." },
  { icon: "🎁", label: "Кулька 4", text: "Щоб поруч завжди були тільки щирі люди та приємні сюрпризи." },
  { icon: "🥂", label: "Кулька 5", text: "Щоб приводів святкувати й підіймати келихи було безліч цілий рік." },
  { icon: "🌟", label: "Кулька 6", text: "Дякую, що ти є. Ти — найкраще, що сталося зі мною!" },
];

const BG_EMOJIS = ["❄️", "🎄", "✨", "🎁", "⭐", "🔔", "💖", "🥂"];

// Опис 5 рівнів квесту
const LEVELS_CONFIG = [
  {
    id: 1,
    icon: "💕",
    title: "Скільки днів ми разом?",
    description:
      "Перше випробування — про нашу історію! Порахуй, скільки днів ми разом. Варіанти дуже близькі, тож подумай уважно.",
    meta: ["⏳ 10 хвилин", "🧠 Вибір відповіді", "🔑 +1 ключ"],
  },
  {
    id: 2,
    icon: "🧮",
    title: "Новорічна математика (Лайт)",
    description:
      "Легкий і швидкий бліц із 5 святкових задачок! На кожне питання є 1 хвилина. Дай хоча б 3 правильні відповіді — і ключ твій.",
    meta: ["⏱ 1 хв / питання", "5 міні-питань", "🔑 +1 ключ"],
  },
  {
    id: 3,
    icon: "🔥",
    title: "Випробування Діда Мороза (Важко)",
    description:
      "3 складні раунди: знайди літеру «Щ» серед «Ш», відрізни відтінок кульки та встеж за ключем у швидких новорічних наперстках!",
    meta: ["⏱ 1 хв 30 сек", "❤️ 3 спроби", "🔑 +1 ключ"],
  },
  {
    id: 4,
    icon: "🃏",
    title: "Пам’ять Діда Мороза",
    description:
      "На 2 секунди відкриються всі 12 карток — запам’ятай їх і знайди всі 6 святкових пар до закінчення хвилини!",
    meta: ["⏱ 1 хвилина", "6 пар карток", "🔑 +1 ключ"],
  },
  {
    id: 5,
    icon: "🎁",
    title: "Спіймай подарунки",
    description:
      "Фінальна аркада! Натискай на подарунки (+1) та сердечка (+2), але не зачепи бомби. Збери 12 очок за 30 секунд!",
    meta: ["⏱ 30 секунд", "🎯 Ціль: 12 очок", "🔑 +1 ключ"],
  },
];

// Дані для 1-го рівня
const LEVEL1_CORRECT_ANSWER = "1546 днів";
const LEVEL1_OPTIONS = ["1541 день", "1546 днів", "1552 дні", "1558 днів"];
const LEVEL1_TIME_SECONDS = 10 * 60;

// Дані для 2-го рівня
const LEVEL2_QUESTIONS = [
  {
    question: "У Діда Мороза було 12 подарунків. 5 він уже залишив під ялинкою. Скільки залишилось у мішку?",
    options: ["6", "7", "8", "5"],
    correctIndex: 1,
  },
  {
    question: "На ялинці висить 3 гірлянди. На кожній — по 10 лампочок. Скільки всього лампочок світиться?",
    options: ["13", "20", "30", "33"],
    correctIndex: 2,
  },
  {
    question: "Ми купили 2 кг мандаринів. В одному кілограмі рівно 8 мандаринів. Скільки всього штук?",
    options: ["10", "14", "16", "18"],
    correctIndex: 2,
  },
  {
    question: "На годиннику 23:45. Скільки хвилин залишилось до Нового року (00:00)?",
    options: ["10 хв", "15 хв", "20 хв", "25 хв"],
    correctIndex: 1,
  },
  {
    question: "Під ялинкою стоять 4 коробки, у кожній по 3 цукерки. Скільки всього цукерок?",
    options: ["7", "9", "12", "15"],
    correctIndex: 2,
  },
];

// Палітри для Раунду 2 (відтінок кульки) на 3-му рівні
const LEVEL3_BAUBLE_PALETTES = [
  { base: "hsl(352, 72%, 44%)", diff: "hsl(352, 72%, 53%)" },
  { base: "hsl(152, 58%, 35%)", diff: "hsl(162, 62%, 43%)" },
  { base: "hsl(214, 70%, 42%)", diff: "hsl(214, 70%, 51%)" },
];

// 3 подарунки у скриньках від Діда Мороза
const GIFT_DEFINITIONS = [
  {
    id: "dollars",
    title: "100 доларів ($100)",
    subtitle: "На що завгодно, що зробить тебе щасливою!",
    svg: `
      <svg class="gift-svg" viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Купюра 100 доларів">
        <defs>
          <linearGradient id="billGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2e6f4f"/>
            <stop offset="50%" stop-color="#439669"/>
            <stop offset="100%" stop-color="#1f543b"/>
          </linearGradient>
        </defs>
        <rect x="3" y="4" width="174" height="88" rx="12" fill="url(#billGrad)" stroke="#ffe28a" stroke-width="3"/>
        <rect x="11" y="12" width="158" height="72" rx="7" fill="none" stroke="#c8f2d8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="90" cy="48" r="27" fill="#18422e" stroke="#ffe28a" stroke-width="2"/>
        <text x="90" y="56" text-anchor="middle" fill="#ffe28a" font-family="Montserrat, Arial, sans-serif" font-size="23" font-weight="800">$100</text>
        <text x="27" y="30" text-anchor="middle" fill="#d9fae5" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="700">100</text>
        <text x="153" y="30" text-anchor="middle" fill="#d9fae5" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="700">100</text>
        <text x="27" y="75" text-anchor="middle" fill="#d9fae5" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="700">100</text>
        <text x="153" y="75" text-anchor="middle" fill="#d9fae5" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="700">100</text>
      </svg>
    `,
  },
  {
    id: "jewelry",
    title: "Ювелірна прикраса",
    subtitle: "Особливий блискучий подарунок саме для тебе ✨",
    svg: `
      <svg class="gift-svg" viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ювелірна прикраса з діамантом">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fff0a6"/>
            <stop offset="50%" stop-color="#f6c453"/>
            <stop offset="100%" stop-color="#b87e1b"/>
          </linearGradient>
          <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e8fbff"/>
            <stop offset="55%" stop-color="#7ce3ff"/>
            <stop offset="100%" stop-color="#2ea3d6"/>
          </linearGradient>
        </defs>
        <ellipse cx="70" cy="70" rx="30" ry="26" fill="none" stroke="url(#ringGrad)" stroke-width="10"/>
        <ellipse cx="70" cy="70" rx="25" ry="21" fill="none" stroke="#fff7d1" stroke-width="1.4" opacity="0.7"/>
        <polygon points="70,12 91,27 79,45 61,45 49,27" fill="url(#gemGrad)" stroke="#ffffff" stroke-width="1.8"/>
        <polygon points="70,12 79,27 70,45 61,27" fill="#ffffff" opacity="0.35"/>
        <path d="M27 26 L30 18 L33 26 L41 29 L33 32 L30 40 L27 32 L19 29 Z" fill="#ffe28a"/>
        <path d="M107 19 L109 14 L111 19 L116 21 L111 23 L109 28 L107 23 L102 21 Z" fill="#e8fbff"/>
      </svg>
    `,
  },
  {
    id: "yesday",
    title: "Цілий день кажу Даші «Да»",
    subtitle: "Офіційний новорічний сертифікат на всі твої бажання! 💖",
    svg: `
      <svg class="gift-svg" viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Сертифікат цілий день кажу Даші Да">
        <defs>
          <linearGradient id="vipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d63858"/>
            <stop offset="50%" stop-color="#b52348"/>
            <stop offset="100%" stop-color="#691c3a"/>
          </linearGradient>
        </defs>
        <path d="M14 6 H166 A8 8 0 0 1 174 14 V36 A12 12 0 0 0 174 60 V82 A8 8 0 0 1 166 90 H14 A8 8 0 0 1 6 82 V60 A12 12 0 0 0 6 36 V14 A8 8 0 0 1 14 6 Z" fill="url(#vipGrad)" stroke="#ffe28a" stroke-width="3"/>
        <text x="90" y="34" text-anchor="middle" fill="#ffe28a" font-family="Montserrat, Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="1.4">VIP СЕРТИФІКАТ</text>
        <text x="90" y="61" text-anchor="middle" fill="#fff8eb" font-family="Montserrat, Arial, sans-serif" font-size="23" font-weight="800">ДА! 💖</text>
        <text x="90" y="79" text-anchor="middle" fill="#ffd9e2" font-family="Montserrat, Arial, sans-serif" font-size="10.5" font-weight="600">ЦІЛИЙ ДЕНЬ НА ВСЕ</text>
      </svg>
    `,
  },
];

// =========================================
// 2. ЕЛЕМЕНТИ СТОРІНКИ
// =========================================
const splashOverlay = document.getElementById("splash-overlay");
const startBtn = document.getElementById("start-btn");
const startMutedBtn = document.getElementById("start-muted-btn");

const garland = document.getElementById("garland");
const emojiLayer = document.getElementById("emoji-layer");
const snowCanvas = document.getElementById("snow-canvas");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const countdownGrid = document.getElementById("countdown-grid");
const countdownMessage = document.getElementById("countdown-message");

const audio = document.getElementById("audio-player");
const playerDisc = document.getElementById("player-disc");
const trackTitle = document.getElementById("track-title");
const trackSubtitle = document.getElementById("track-subtitle");
const trackButtons = document.getElementById("track-buttons");
const playerStatus = document.getElementById("player-status");

const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");
const seekBar = document.getElementById("seek-bar");

const prevBtn = document.getElementById("prev-btn");
const playPauseBtn = document.getElementById("play-pause-btn");
const nextBtn = document.getElementById("next-btn");

const muteBtn = document.getElementById("mute-btn");
const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");

const miniPlayer = document.getElementById("mini-player");
const miniPlayBtn = document.getElementById("mini-play-btn");
const miniTrackName = document.getElementById("mini-track-name");
const miniMuteBtn = document.getElementById("mini-mute-btn");
const miniVolumeSlider = document.getElementById("mini-volume-slider");

const wishesGrid = document.getElementById("wishes-grid");

// Елементи квесту
const questHomeKeys = document.getElementById("quest-home-keys");
const questHomeKeysCount = document.getElementById("quest-home-keys-count");
const openQuestBtn = document.getElementById("open-quest-btn");
const questModal = document.getElementById("quest-modal");
const closeQuestBtn = document.getElementById("close-quest-btn");

const questLoginView = document.getElementById("quest-login-view");
const questWaitView = document.getElementById("quest-wait-view");
const questAppView = document.getElementById("quest-app-view");

const questLoginForm = document.getElementById("quest-login-form");
const questLoginInput = document.getElementById("quest-login-input");
const questPasswordInput = document.getElementById("quest-password-input");
const questTogglePassBtn = document.getElementById("quest-toggle-pass");
const questAuthError = document.getElementById("quest-auth-error");

const questWaitOkBtn = document.getElementById("quest-wait-ok-btn");
const questWaitLogoutBtn = document.getElementById("quest-wait-logout-btn");

const questHudBackBtn = document.getElementById("quest-hud-back-btn");
const questHudKeys = document.getElementById("quest-hud-keys");
const questHudCloseBtn = document.getElementById("quest-hud-close-btn");
const questHudRole = document.getElementById("quest-hud-role");
const questHudLogoutBtn = document.getElementById("quest-hud-logout-btn");

const questHubScreen = document.getElementById("quest-hub-screen");
const questGiftCard = document.getElementById("quest-gift-card");
const questGiftIcon = document.getElementById("quest-gift-icon");
const questGiftTitle = document.getElementById("quest-gift-title");
const questGiftDesc = document.getElementById("quest-gift-desc");
const questGiftBar = document.getElementById("quest-gift-bar");
const questGiftProgressText = document.getElementById("quest-gift-progress-text");
const questOpenGiftBtn = document.getElementById("quest-open-gift-btn");
const questLevelsList = document.getElementById("quest-levels-list");
const questResetBtn = document.getElementById("quest-reset-btn");

const questStageScreen = document.getElementById("quest-stage-screen");
const questStageContent = document.getElementById("quest-stage-content");

const questGiftScreen = document.getElementById("quest-gift-screen");
const questGiftStatusText = document.getElementById("quest-gift-status-text");
const questChestsGrid = document.getElementById("quest-chests-grid");
const questPeekBtn = document.getElementById("quest-peek-btn");
const questGiftBackBtn = document.getElementById("quest-gift-back-btn");

const questAlertOverlay = document.getElementById("quest-alert-overlay");
const questAlertIcon = document.getElementById("quest-alert-icon");
const questAlertTitle = document.getElementById("quest-alert-title");
const questAlertText = document.getElementById("quest-alert-text");
const questAlertConfirmBtn = document.getElementById("quest-alert-confirm-btn");

// =========================================
// 3. ДОПОМІЖНІ ФУНКЦІЇ
// =========================================
function updateScrollLock() {
  const locked =
    !splashOverlay.classList.contains("is-hidden") ||
    !questModal.hidden ||
    !questAlertOverlay.hidden;
  document.documentElement.classList.toggle("no-scroll", locked);
  document.body.classList.toggle("no-scroll", locked);
}

function detectIOSVolumeLock() {
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!isIOS) return false;

  const probe = document.createElement("audio");
  probe.volume = 0.5;
  return probe.volume === 1;
}

const iosVolumeLocked = detectIOSVolumeLock();
if (iosVolumeLocked) {
  document.documentElement.classList.add("ios-volume-locked");
}

function setSliderProgress(el, percent) {
  const safe = Math.max(0, Math.min(100, percent));
  el.style.setProperty("--progress", `${safe}%`);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function pluralKeys(n) {
  if (n === 1) return "ключ";
  if (n >= 2 && n <= 4) return "ключі";
  return "ключів";
}

function spawnSparkles(x, y, count = 10) {
  const icons = ["✨", "💖", "❄️", "⭐", "🔑"];
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = icons[i % icons.length];
    const angle = (Math.PI * 2 * i) / count;
    const distance = 36 + Math.random() * 44;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

// =========================================
// 4. ГІРЛЯНДА, СМАЙЛИКИ ТА СНІГ
// =========================================
let lastGarlandWidth = 0;

function buildGarland(force = false) {
  const width = window.innerWidth;
  if (!force && Math.abs(width - lastGarlandWidth) < 12) return;
  lastGarlandWidth = width;

  const colors = ["#ff595e", "#ffca3a", "#2ec4b6", "#8ecae6", "#f6c453"];
  const count = Math.max(10, Math.floor(width / 34));
  garland.innerHTML = "";

  for (let i = 0; i < count; i += 1) {
    const bulb = document.createElement("span");
    bulb.className = "bulb";
    const color = colors[i % colors.length];
    bulb.style.backgroundColor = color;
    bulb.style.color = color;
    bulb.style.animationDelay = `${(i * 0.23) % 2.2}s`;
    garland.appendChild(bulb);
  }
}

function buildFloatingEmojis() {
  const count = window.innerWidth < 640 ? 10 : 16;
  emojiLayer.innerHTML = "";

  for (let i = 0; i < count; i += 1) {
    const span = document.createElement("span");
    span.className = "floating-emoji";
    span.textContent = BG_EMOJIS[i % BG_EMOJIS.length];
    span.style.left = `${Math.random() * 92}%`;
    span.style.fontSize = `${18 + Math.random() * 16}px`;
    span.style.animationDuration = `${13 + Math.random() * 13}s`;
    span.style.animationDelay = `${-Math.random() * 20}s`;
    emojiLayer.appendChild(span);
  }
}

function startSnowfall() {
  const ctx = snowCanvas.getContext("2d");
  if (!ctx) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let width = 0;
  let height = 0;
  let lastInitWidth = 0;
  let flakes = [];
  let rafId = null;

  function createFlakes() {
    const count = width < 640 ? 48 : 90;
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 1.1,
      drift: (Math.random() - 0.5) * 0.6,
      opacity: 0.35 + Math.random() * 0.55,
    }));
  }

  function resize() {
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = newWidth;
    height = newHeight;
    snowCanvas.width = Math.floor(width * dpr);
    snowCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (Math.abs(newWidth - lastInitWidth) > 20 || flakes.length === 0) {
      lastInitWidth = newWidth;
      createFlakes();
    }
  }

  function animate() {
    if (document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 240, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.y * 0.015) * 0.22;

      if (f.y > height + 6) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -6;
      if (f.x < -8) f.x = width + 6;
    }

    rafId = requestAnimationFrame(animate);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && rafId === null) {
      rafId = requestAnimationFrame(animate);
    }
  });

  resize();
  window.addEventListener("resize", resize);
  rafId = requestAnimationFrame(animate);
}

// =========================================
// 5. ТАЙМЕР ДО 2027 РОКУ
// =========================================
function pad(n) {
  return String(Math.floor(n)).padStart(2, "0");
}

function updateCountdown() {
  const diff = NEW_YEAR_TARGET - Date.now();

  if (diff <= 0) {
    countdownGrid.hidden = true;
    countdownMessage.hidden = false;
    return;
  }

  daysEl.textContent = pad(diff / (1000 * 60 * 60 * 24));
  hoursEl.textContent = pad((diff / (1000 * 60 * 60)) % 24);
  minutesEl.textContent = pad((diff / (1000 * 60)) % 60);
  secondsEl.textContent = pad((diff / 1000) % 60);
}

// =========================================
// 6. МУЗИЧНИЙ ПЛЕЄР (MP3)
// =========================================
let currentTrackIndex = 0;
let lastVolume = 0.7;
let isSeeking = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function getVolumeIcon(vol, muted) {
  if (muted || (!iosVolumeLocked && vol === 0)) return "🔇";
  if (!iosVolumeLocked && vol < 0.45) return "🔉";
  return "🔊";
}

function renderTrackButtons() {
  trackButtons.innerHTML = "";
  TRACKS.forEach((track, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track-chip";
    btn.textContent = `🎵 ${track.title.split("—")[0].trim()}`;
    if (index === currentTrackIndex) {
      btn.classList.add("is-active");
    }
    btn.addEventListener("click", () => {
      const shouldAutoPlay = !audio.paused || index !== currentTrackIndex;
      loadTrack(index, shouldAutoPlay);
    });
    trackButtons.appendChild(btn);
  });
}

function updatePlayUI(isPlaying) {
  playPauseBtn.classList.toggle("is-playing", isPlaying);
  playPauseBtn.textContent = isPlaying ? "⏸ Зупинити" : "▶ Увімкнути";
  playPauseBtn.setAttribute("aria-pressed", String(isPlaying));

  miniPlayBtn.classList.toggle("is-playing", isPlaying);
  miniPlayBtn.textContent = isPlaying ? "⏸" : "▶";
  miniPlayBtn.setAttribute("aria-pressed", String(isPlaying));

  playerDisc.classList.toggle("is-playing", isPlaying);
}

function syncVolumeUI() {
  const icon = getVolumeIcon(audio.volume, audio.muted);
  muteBtn.textContent = icon;
  miniMuteBtn.textContent = icon;

  if (iosVolumeLocked) {
    volumeValue.textContent = audio.muted ? "Тиша" : "Увімк";
    return;
  }

  const effectiveVol = audio.muted ? 0 : audio.volume;
  const percent = Math.round(effectiveVol * 100);

  volumeSlider.value = String(effectiveVol);
  miniVolumeSlider.value = String(effectiveVol);
  setSliderProgress(volumeSlider, percent);
  setSliderProgress(miniVolumeSlider, percent);
  volumeValue.textContent = `${percent}%`;
}

function setVolume(value) {
  if (iosVolumeLocked) return;
  const clamped = Math.max(0, Math.min(1, Number(value)));
  audio.volume = clamped;
  audio.muted = clamped === 0;
  if (clamped > 0) {
    lastVolume = clamped;
  }
  syncVolumeUI();
}

function toggleMute() {
  if (iosVolumeLocked) {
    audio.muted = !audio.muted;
    syncVolumeUI();
    return;
  }

  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    audio.volume = lastVolume > 0 ? lastVolume : 0.7;
  } else {
    lastVolume = audio.volume;
    audio.muted = true;
  }
  syncVolumeUI();
}

function loadTrack(index, autoPlay = false) {
  currentTrackIndex = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[currentTrackIndex];

  audio.src = track.src;
  audio.load();

  trackTitle.textContent = track.title;
  trackSubtitle.textContent = track.subtitle;
  miniTrackName.textContent = track.title;
  playerStatus.textContent = "";
  currentTimeEl.textContent = "0:00";
  durationTimeEl.textContent = "0:00";
  seekBar.value = "0";
  setSliderProgress(seekBar, 0);

  renderTrackButtons();

  if (autoPlay) {
    playAudio();
  } else {
    updatePlayUI(false);
  }
}

function playAudio() {
  const promise = audio.play();
  if (promise && typeof promise.catch === "function") {
    promise.catch(() => {
      playerStatus.textContent =
        "Натисни «Увімкнути» ще раз — браузер зупинив автозапуск або трек ще вантажиться.";
      updatePlayUI(false);
    });
  }
}

function togglePlayPause() {
  if (audio.paused) {
    playAudio();
  } else {
    audio.pause();
  }
}

audio.addEventListener("play", () => {
  playerStatus.textContent = "";
  updatePlayUI(true);
});

audio.addEventListener("pause", () => {
  updatePlayUI(false);
});

audio.addEventListener("loadedmetadata", () => {
  durationTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (isSeeking || !Number.isFinite(audio.duration) || audio.duration === 0) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  seekBar.value = String(pct);
  setSliderProgress(seekBar, pct);
});

audio.addEventListener("ended", () => {
  loadTrack(currentTrackIndex + 1, true);
});

audio.addEventListener("error", () => {
  const track = TRACKS[currentTrackIndex];
  playerStatus.textContent = `Не вдалося знайти «${track.src}». Перевір папку music/ і розширення .mp3.`;
  updatePlayUI(false);
});

playPauseBtn.addEventListener("click", togglePlayPause);
miniPlayBtn.addEventListener("click", togglePlayPause);
prevBtn.addEventListener("click", () => loadTrack(currentTrackIndex - 1, true));
nextBtn.addEventListener("click", () => loadTrack(currentTrackIndex + 1, true));

muteBtn.addEventListener("click", toggleMute);
miniMuteBtn.addEventListener("click", toggleMute);

volumeSlider.addEventListener("input", (e) => setVolume(e.target.value));
miniVolumeSlider.addEventListener("input", (e) => setVolume(e.target.value));

seekBar.addEventListener("input", (e) => {
  isSeeking = true;
  const pct = Number(e.target.value);
  setSliderProgress(seekBar, pct);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    currentTimeEl.textContent = formatTime((pct / 100) * audio.duration);
  }
});

seekBar.addEventListener("change", (e) => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
  }
  isSeeking = false;
});

seekBar.addEventListener("pointercancel", () => {
  isSeeking = false;
});

seekBar.addEventListener("blur", () => {
  isSeeking = false;
});

function closeSplash(withMusic) {
  splashOverlay.classList.add("is-hidden");
  miniPlayer.classList.add("is-visible");
  updateScrollLock();

  if (withMusic) {
    playAudio();
  }
}

startBtn.addEventListener("click", () => closeSplash(true));
startMutedBtn.addEventListener("click", () => closeSplash(false));

// =========================================
// 7. КУЛЬКИ-ПОБАЖАННЯ
// =========================================
function renderWishes() {
  wishesGrid.innerHTML = "";
  WISHES.forEach((wish) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "wish-card";
    card.innerHTML = `
      <span class="wish-inner">
        <span class="wish-face wish-front">
          <span class="wish-front-icon">${wish.icon}</span>
          <span class="wish-front-label">${wish.label}</span>
        </span>
        <span class="wish-face wish-back">${wish.text}</span>
      </span>
    `;
    card.addEventListener("click", (e) => {
      const opening = !card.classList.contains("is-open");
      card.classList.toggle("is-open");
      if (opening) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX || rect.left + rect.width / 2;
        const y = e.clientY || rect.top + rect.height / 2;
        spawnSparkles(x, y, 8);
      }
    });
    wishesGrid.appendChild(card);
  });
}

// =========================================
// 8. ВХІД, КВЕСТ НА 5 РІВНІВ ТА 3 СКРИНЬКИ
// =========================================
let currentUser = null;
let currentQuestView = "login";
let alertConfirmHandler = null;

const activeIntervals = [];
const activeTimeouts = [];

function trackInterval(fn, ms) {
  const id = setInterval(fn, ms);
  activeIntervals.push(id);
  return id;
}

function trackTimeout(fn, ms) {
  const id = setTimeout(fn, ms);
  activeTimeouts.push(id);
  return id;
}

function clearAllQuestTimers() {
  while (activeIntervals.length > 0) {
    clearInterval(activeIntervals.pop());
  }
  while (activeTimeouts.length > 0) {
    clearTimeout(activeTimeouts.pop());
  }
}

function getStorageKey(user) {
  return `ny2027_quest_v2_${user}`;
}

function createDefaultProgress() {
  return {
    levelStatus: {},
    giftOrder: shuffleArray(GIFT_DEFINITIONS.map((g) => g.id)),
    chosenChestIndex: null,
    peekAllChests: false,
  };
}

let questState = createDefaultProgress();

function loadQuestProgress(user) {
  const fallback = createDefaultProgress();
  try {
    const raw = localStorage.getItem(getStorageKey(user));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validIds = GIFT_DEFINITIONS.map((g) => g.id);
    const hasValidOrder =
      Array.isArray(parsed.giftOrder) &&
      parsed.giftOrder.length === validIds.length &&
      validIds.every((id) => parsed.giftOrder.includes(id));

    return {
      levelStatus:
        parsed.levelStatus && typeof parsed.levelStatus === "object"
          ? parsed.levelStatus
          : {},
      giftOrder: hasValidOrder ? parsed.giftOrder : fallback.giftOrder,
      chosenChestIndex:
        Number.isInteger(parsed.chosenChestIndex) &&
        parsed.chosenChestIndex >= 0 &&
        parsed.chosenChestIndex < 3
          ? parsed.chosenChestIndex
          : null,
      peekAllChests: Boolean(parsed.peekAllChests),
    };
  } catch {
    return fallback;
  }
}

function saveQuestProgress() {
  if (!currentUser) return;
  try {
    localStorage.setItem(getStorageKey(currentUser), JSON.stringify(questState));
  } catch {
    // Ігноруємо обмеження приватного режиму браузера
  }
}

function getKeysCount() {
  let count = 0;
  for (let id = 1; id <= TOTAL_LEVELS; id += 1) {
    if (questState.levelStatus[id] === "won") count += 1;
  }
  return count;
}

function updateKeyBalanceUI() {
  const keys = getKeysCount();
  questHudKeys.innerHTML = `🔑 Ключі Миколая: <strong>${keys} / ${TOTAL_LEVELS}</strong>`;
  questHomeKeysCount.textContent = `${keys} / ${TOTAL_LEVELS}`;
  questHomeKeys.hidden = currentQuestView !== "app";
}

function setPasswordVisibility(visible) {
  questPasswordInput.type = visible ? "text" : "password";
  questTogglePassBtn.textContent = visible ? "🙈" : "👁";
  questTogglePassBtn.setAttribute("aria-pressed", String(visible));
}

function showAlertNotice({ icon = "⏳", title = "Увага!", text, buttonText = "Поїхали!", onConfirm }) {
  questAlertIcon.textContent = icon;
  questAlertTitle.textContent = title;
  questAlertText.textContent = text;
  questAlertConfirmBtn.textContent = buttonText;
  alertConfirmHandler = typeof onConfirm === "function" ? onConfirm : null;
  questAlertOverlay.hidden = false;
  updateScrollLock();
}

questAlertConfirmBtn.addEventListener("click", () => {
  const handler = alertConfirmHandler;
  alertConfirmHandler = null;
  questAlertOverlay.hidden = true;
  updateScrollLock();
  if (handler) handler();
});

function showModalView(view) {
  currentQuestView = view;
  questLoginView.hidden = view !== "login";
  questWaitView.hidden = view !== "wait";
  questAppView.hidden = view !== "app";
  questModal.classList.toggle("is-fullscreen", view === "app");
  updateKeyBalanceUI();
}

function setAppScreen(screen) {
  clearAllQuestTimers();
  questHubScreen.hidden = screen !== "hub";
  questStageScreen.hidden = screen !== "stage";
  questGiftScreen.hidden = screen !== "gift";
  questHudBackBtn.hidden = screen === "hub";
  questModal.scrollTop = 0;
}

function triggerAuthError(message) {
  questAuthError.textContent = message;
  questLoginForm.classList.remove("is-shaking");
  void questLoginForm.offsetWidth;
  questLoginForm.classList.add("is-shaking");
}

function logoutQuest() {
  clearAllQuestTimers();
  currentUser = null;
  questState = createDefaultProgress();
  questLoginForm.reset();
  questAuthError.textContent = "";
  setPasswordVisibility(false);
  showModalView("login");
}

function openQuestModal() {
  questAuthError.textContent = "";
  if (currentQuestView === "app") {
    showModalView("app");
    openQuestHub();
  } else {
    showModalView(currentQuestView);
  }
  questModal.hidden = false;
  updateScrollLock();
}

function closeQuestModal() {
  clearAllQuestTimers();
  questAlertOverlay.hidden = true;
  alertConfirmHandler = null;
  questModal.hidden = true;
  if (currentQuestView === "app") {
    questHubScreen.hidden = false;
    questStageScreen.hidden = true;
    questGiftScreen.hidden = true;
    questHudBackBtn.hidden = true;
  }
  updateScrollLock();
}

// =========================================
// 9. ГОЛОВНИЙ ЕКРАН КВЕСТУ (ХАБ РІВНІВ)
// =========================================
function openQuestHub() {
  setAppScreen("hub");
  updateKeyBalanceUI();

  const keys = getKeysCount();
  const giftUnlocked = keys >= REQUIRED_KEYS_FOR_GIFT;
  const pct = Math.min(100, (keys / REQUIRED_KEYS_FOR_GIFT) * 100);

  questGiftBar.style.width = `${pct}%`;
  questGiftProgressText.textContent = `${Math.min(keys, REQUIRED_KEYS_FOR_GIFT)} / ${REQUIRED_KEYS_FOR_GIFT} ${pluralKeys(REQUIRED_KEYS_FOR_GIFT)}`;
  questGiftCard.classList.toggle("is-unlocked", giftUnlocked);
  questOpenGiftBtn.disabled = !giftUnlocked;

  if (questState.chosenChestIndex !== null) {
    questGiftIcon.textContent = "🎉🎁";
    questGiftTitle.textContent = "Подарунок від Діда Мороза відкрито!";
    questGiftDesc.textContent = "Ти вже зібрала достатньо ключів і відкрила свою святкову скриньку.";
    questOpenGiftBtn.textContent = "🎁 Переглянути мої скриньки";
  } else if (giftUnlocked) {
    questGiftIcon.textContent = "🎅🎁";
    questGiftTitle.textContent = "Подарунок від Діда Мороза розблоковано!";
    questGiftDesc.textContent = `У тебе вже ${keys} ${pluralKeys(keys)}! Натискай нижче та обирай свою чарівну скриньку!`;
    questOpenGiftBtn.textContent = "🎅 Відкрити подарунок (3 скриньки)";
  } else {
    const left = REQUIRED_KEYS_FOR_GIFT - keys;
    questGiftIcon.textContent = "🔒🎅";
    questGiftTitle.textContent = "Подарунок від Діда Мороза";
    questGiftDesc.textContent = `Залишилось заробити ще ${left} ${pluralKeys(left)}, щоб відкрити 3 таємні скриньки!`;
    questOpenGiftBtn.textContent = `🔒 Потрібно ще ${left} ${pluralKeys(left)}`;
  }

  questLevelsList.innerHTML = "";
  LEVELS_CONFIG.forEach((lvl) => {
    const status = questState.levelStatus[lvl.id] || "new";
    const card = document.createElement("article");
    card.className = `level-card ${status === "won" ? "is-won" : ""} ${status === "failed" ? "is-failed" : ""}`;

    let pillText = "Не пройдено";
    let pillClass = "";
    let btnLabel = "▶ Почати рівень";

    if (status === "won") {
      pillText = "🔑 Ключ отримано";
      pillClass = "is-won";
      btnLabel = "🔁 Зіграти ще раз";
    } else if (status === "failed") {
      pillText = "❄️ Без ключа";
      pillClass = "is-failed";
      btnLabel = "🔄 Почати рівень ще раз";
    }

    card.innerHTML = `
      <div class="level-top">
        <span class="level-num-badge">${lvl.icon} Рівень ${lvl.id} із ${TOTAL_LEVELS}</span>
        <span class="level-status-pill ${pillClass}">${pillText}</span>
      </div>
      <h4 class="level-title">${lvl.title}</h4>
      <p class="level-desc">${lvl.description}</p>
      <div class="level-meta">
        ${lvl.meta.map((m) => `<span class="level-meta-chip">${m}</span>`).join("")}
      </div>
      <button type="button" class="btn-primary level-start-btn" data-level-id="${lvl.id}">
        ${btnLabel}
      </button>
    `;

    card.querySelector(".level-start-btn").addEventListener("click", () => {
      launchLevel(lvl.id);
    });
    questLevelsList.appendChild(card);
  });

  questResetBtn.hidden = currentUser !== "admin";
}

function recordLevelResult(levelId, won) {
  const alreadyWon = questState.levelStatus[levelId] === "won";
  if (won) {
    questState.levelStatus[levelId] = "won";
  } else if (!alreadyWon) {
    questState.levelStatus[levelId] = "failed";
  }
  saveQuestProgress();
  updateKeyBalanceUI();
  return !alreadyWon && won;
}

function renderStageResult({ levelId, won, title, text, retryFn }) {
  clearAllQuestTimers();
  const isNewKey = recordLevelResult(levelId, won);
  const keys = getKeysCount();

  if (won) {
    spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 14);
  }

  let extraLine = "";
  if (won && isNewKey) {
    extraLine = ` Баланс ключів Миколая: ${keys} / ${TOTAL_LEVELS}!`;
  } else if (won && !isNewKey) {
    extraLine = ` Ключ за цей рівень уже у твоїй колекції (${keys} / ${TOTAL_LEVELS}).`;
  }

  const canOpenGift = won && keys >= REQUIRED_KEYS_FOR_GIFT && questState.chosenChestIndex === null;

  questStageContent.innerHTML = `
    <div class="stage-panel result-card">
      <div class="result-icon">${won ? "🔑🎉" : "❄️😅"}</div>
      <h3 class="result-title">${title}</h3>
      <p class="result-text">${text}${extraLine}</p>
      <div class="result-actions">
        ${canOpenGift ? `<button type="button" class="btn-primary" id="res-gift-btn">🎅 Відкрити подарунок!</button>` : ""}
        <button type="button" class="${canOpenGift ? "btn-secondary" : "btn-primary"}" id="res-hub-btn">
          ← До списку рівнів
        </button>
        ${!won ? `<button type="button" class="btn-secondary" id="res-retry-btn">🔄 Спробувати ще раз</button>` : ""}
      </div>
    </div>
  `;

  const giftBtn = document.getElementById("res-gift-btn");
  if (giftBtn) giftBtn.addEventListener("click", openGiftScreen);
  document.getElementById("res-hub-btn").addEventListener("click", openQuestHub);

  const retryBtn = document.getElementById("res-retry-btn");
  if (retryBtn && retryFn) retryBtn.addEventListener("click", retryFn);
}

function launchLevel(levelId) {
  if (levelId === 1) {
    showAlertNotice({
      icon: "⏳",
      title: "Увага! Час обмежено",
      text: "На все про все в тебе 10 хвилин, поспішай!",
      buttonText: "Я готова! Почати ⏱",
      onConfirm: startLevel1,
    });
  } else if (levelId === 2) {
    startLevel2();
  } else if (levelId === 3) {
    startLevel3();
  } else if (levelId === 4) {
    startLevel4();
  } else if (levelId === 5) {
    startLevel5();
  }
}

// =========================================
// 10. РІВЕНЬ 1 — СКІЛЬКИ ДНІВ МИ РАЗОМ (10 ХВ)
// =========================================
function startLevel1() {
  setAppScreen("stage");
  let remaining = LEVEL1_TIME_SECONDS;
  let selected = null;
  let finished = false;

  questStageContent.innerHTML = `
    <div class="stage-panel">
      <div class="stage-top-bar">
        <span class="stage-stat-pill">💕 Рівень 1 · Історія</span>
        <span class="stage-stat-pill is-timer" id="lvl1-timer">⏳ 10:00</span>
      </div>
      <h3 class="stage-title">Скільки днів ми разом?</h3>
      <p class="stage-question">
        Пригадай наш перший день і порахуй точно! Обери один варіант і натисни «Відповісти».
      </p>
      <div class="options-grid" id="lvl1-options"></div>
      <p class="stage-hint" id="lvl1-hint"></p>
      <button type="button" class="btn-primary stage-submit-btn" id="lvl1-submit" disabled>
        Відповісти
      </button>
    </div>
  `;

  const timerEl = document.getElementById("lvl1-timer");
  const optionsEl = document.getElementById("lvl1-options");
  const submitBtn = document.getElementById("lvl1-submit");
  const hintEl = document.getElementById("lvl1-hint");

  LEVEL1_OPTIONS.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (finished) return;
      selected = opt;
      hintEl.textContent = "";
      optionsEl.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      submitBtn.disabled = false;
    });
    optionsEl.appendChild(btn);
  });

  trackInterval(() => {
    remaining -= 1;
    timerEl.textContent = `⏳ ${formatClock(remaining)}`;
    if (remaining <= 60) timerEl.classList.add("is-danger");

    if (remaining <= 0 && !finished) {
      finished = true;
      renderStageResult({
        levelId: 1,
        won: false,
        title: "Час вийшов!",
        text: "10 хвилин пролетіли непомітно, і перший ключ Миколая встиг сховатися.",
        retryFn: () => launchLevel(1),
      });
    }
  }, 1000);

  submitBtn.addEventListener("click", () => {
    if (!selected || finished) return;
    finished = true;

    const isCorrect = selected === LEVEL1_CORRECT_ANSWER;
    renderStageResult({
      levelId: 1,
      won: isCorrect,
      title: isCorrect ? "Точно в яблучко! 💕" : "Ой, зовсім близько!",
      text: isCorrect
        ? `Так! Рівно ${LEVEL1_CORRECT_ANSWER} щасливих днів разом! Ти отримуєш перший ключ Миколая!`
        : "Ти була дуже близько, але це не точна цифра. Спробуй порахувати ще раз!",
      retryFn: () => launchLevel(1),
    });
  });
}

// =========================================
// 11. РІВЕНЬ 2 — МАТЕМАТИКА ЛАЙТ (5 ПИТАНЬ)
// =========================================
function startLevel2() {
  setAppScreen("stage");
  let qIndex = 0;
  let score = 0;
  let locked = false;
  let qTimerId = null;

  function clearQTimer() {
    if (qTimerId !== null) {
      clearInterval(qTimerId);
      qTimerId = null;
    }
  }

  function finishLevel2() {
    const won = score >= 3;
    renderStageResult({
      levelId: 2,
      won,
      title: won ? "Математика на відмінно!" : "Трохи не вистачило!",
      text: won
        ? `Твій результат: ${score} з ${LEVEL2_QUESTIONS.length}! Цей легкий ключ Миколая точно твій!`
        : `Твій результат: ${score} з ${LEVEL2_QUESTIONS.length}. Потрібно хоча б 3 правильні відповіді — спробуй ще!`,
      retryFn: startLevel2,
    });
  }

  function showQuestion() {
    clearAllQuestTimers();
    locked = false;
    let remaining = 60;
    const item = LEVEL2_QUESTIONS[qIndex];

    questStageContent.innerHTML = `
      <div class="stage-panel">
        <div class="stage-top-bar">
          <span class="stage-stat-pill">Питання ${qIndex + 1} / ${LEVEL2_QUESTIONS.length}</span>
          <span class="stage-stat-pill">✅ ${score}</span>
          <span class="stage-stat-pill is-timer" id="lvl2-timer">⏱ 01:00</span>
        </div>
        <h3 class="stage-title">Новорічна математика</h3>
        <p class="stage-question">${item.question}</p>
        <div class="options-grid" id="lvl2-options"></div>
        <p class="stage-hint" id="lvl2-feedback"></p>
      </div>
    `;

    const timerEl = document.getElementById("lvl2-timer");
    const optionsEl = document.getElementById("lvl2-options");
    const feedbackEl = document.getElementById("lvl2-feedback");

    function advance() {
      qIndex += 1;
      if (qIndex >= LEVEL2_QUESTIONS.length) {
        finishLevel2();
      } else {
        showQuestion();
      }
    }

    qTimerId = trackInterval(() => {
      remaining -= 1;
      timerEl.textContent = `⏱ ${formatClock(remaining)}`;
      if (remaining <= 10) timerEl.classList.add("is-danger");
      if (remaining <= 0 && !locked) {
        locked = true;
        clearQTimer();
        feedbackEl.textContent = "Час на це питання вийшов! Переходимо далі...";
        trackTimeout(advance, 850);
      }
    }, 1000);

    item.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        clearQTimer();

        const isRight = idx === item.correctIndex;
        const buttons = optionsEl.querySelectorAll(".option-btn");

        if (isRight) {
          score += 1;
          btn.classList.add("is-correct");
          feedbackEl.textContent = "Супер! Правильно! ✨";
        } else {
          btn.classList.add("is-wrong");
          buttons[item.correctIndex].classList.add("is-correct");
          feedbackEl.textContent = "Трішки не так, але йдемо далі!";
        }

        trackTimeout(advance, 850);
      });
      optionsEl.appendChild(btn);
    });
  }

  showQuestion();
}

// =========================================
// 12. РІВЕНЬ 3 — НОВИЙ ВАЖКИЙ (3 РІЗНІ РАУНДИ)
// =========================================
function startLevel3() {
  setAppScreen("stage");
  const MAX_HEARTS = 3;
  let hearts = MAX_HEARTS;
  let remaining = 90;
  let finished = false;

  questStageContent.innerHTML = `
    <div class="stage-panel">
      <div class="stage-top-bar">
        <span class="stage-stat-pill" id="lvl3-round">Раунд 1 / 3</span>
        <span class="stage-stat-pill" id="lvl3-hearts">❤️❤️❤️</span>
        <span class="stage-stat-pill is-timer" id="lvl3-timer">⏱ 01:30</span>
      </div>
      <div class="search-target-bar" id="lvl3-banner"></div>
      <div id="lvl3-board"></div>
      <p class="stage-hint" id="lvl3-hint"></p>
    </div>
  `;

  const roundEl = document.getElementById("lvl3-round");
  const heartsEl = document.getElementById("lvl3-hearts");
  const timerEl = document.getElementById("lvl3-timer");
  const bannerEl = document.getElementById("lvl3-banner");
  const boardEl = document.getElementById("lvl3-board");
  const hintEl = document.getElementById("lvl3-hint");

  function updateHearts() {
    heartsEl.textContent =
      "❤️".repeat(Math.max(0, hearts)) + "🖤".repeat(Math.max(0, MAX_HEARTS - hearts));
  }

  function loseHeart(onFailDelay = 350) {
    hearts -= 1;
    updateHearts();
    if (hearts <= 0) {
      finished = true;
      trackTimeout(() => {
        renderStageResult({
          levelId: 3,
          won: false,
          title: "Усі 3 спроби згоріли! 🔥",
          text: "Цей рівень справді жорсткий! Зберись із духом і спробуй ще раз.",
          retryFn: startLevel3,
        });
      }, onFailDelay);
      return true;
    }
    return false;
  }

  // Раунд 1: 42 літери — знайти єдину «Щ» серед «Ш»
  function showRound1() {
    let advancing = false;
    roundEl.textContent = "Раунд 1 / 3 · Літери";
    bannerEl.textContent = "Знайди одну літеру «Щ» серед «Ш»!";
    hintEl.textContent = "Дивись на кожен рядок уважно — помилка забирає сердечко.";

    const total = 42;
    const targetPos = Math.floor(Math.random() * total);
    const grid = document.createElement("div");
    grid.className = "symbol-grid";

    for (let i = 0; i < total; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "symbol-tile";
      const isTarget = i === targetPos;
      btn.textContent = isTarget ? "Щ" : "Ш";

      btn.addEventListener("click", (e) => {
        if (finished || advancing) return;
        if (isTarget) {
          advancing = true;
          btn.classList.add("is-found");
          const rect = btn.getBoundingClientRect();
          spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 10);
          hintEl.textContent = "Знайшла! Переходимо до раунду з кольором! ✨";
          trackTimeout(showRound2, 600);
        } else {
          btn.classList.remove("is-wrong");
          void btn.offsetWidth;
          btn.classList.add("is-wrong");
          if (!loseHeart()) {
            hintEl.textContent = "Мимо! Це «Ш», шукай хвостик унизу.";
          }
        }
      });

      grid.appendChild(btn);
    }

    boardEl.innerHTML = "";
    boardEl.appendChild(grid);
  }

  // Раунд 2: 36 ялинкових кульок — знайти єдину з іншим відтінком
  function showRound2() {
    let advancing = false;
    roundEl.textContent = "Раунд 2 / 3 · Відтінок";
    bannerEl.textContent = "Знайди єдину кульку, яка відрізняється за відтінком!";
    hintEl.textContent = "Придивись до всіх 36 кульок — одна з них трохи іншого кольору.";

    const palette =
      LEVEL3_BAUBLE_PALETTES[Math.floor(Math.random() * LEVEL3_BAUBLE_PALETTES.length)];
    const total = 36;
    const targetPos = Math.floor(Math.random() * total);
    const grid = document.createElement("div");
    grid.className = "bauble-grid";

    for (let i = 0; i < total; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bauble-tile";
      btn.setAttribute("aria-label", "Новорічна кулька");
      const isTarget = i === targetPos;
      btn.style.backgroundColor = isTarget ? palette.diff : palette.base;

      btn.addEventListener("click", (e) => {
        if (finished || advancing) return;
        if (isTarget) {
          advancing = true;
          btn.classList.add("is-found");
          const rect = btn.getBoundingClientRect();
          spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 10);
          hintEl.textContent = "Оце зір! Попереду фінальний раунд — наперстки! 🎁";
          trackTimeout(showRound3, 700);
        } else {
          btn.classList.remove("is-wrong");
          void btn.offsetWidth;
          btn.classList.add("is-wrong");
          if (!loseHeart()) {
            hintEl.textContent = "Не та кулька! Шукай уважніше.";
          }
        }
      });

      grid.appendChild(btn);
    }

    boardEl.innerHTML = "";
    boardEl.appendChild(grid);
  }

  // Раунд 3: Новорічні наперстки — 5 коробок, 12 швидких перемішувань
  function showRound3() {
    roundEl.textContent = "Раунд 3 / 3 · Наперстки";
    bannerEl.textContent = "Запам’ятай, у якій коробці сховався ключ!";
    hintEl.textContent = "Не відводь очей від коробки з ключем під час перемішування!";

    const arena = document.createElement("div");
    arena.className = "cups-arena";

    const COUNT = 5;
    const TOTAL_SWAPS = 12;
    const keyBoxId = Math.floor(Math.random() * COUNT);
    let canPick = false;
    let lastPairKey = "";

    const slotLeft = (slot) => `${slot * 20 + 1}%`;

    const boxes = [];
    for (let id = 0; id < COUNT; id += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cup-box";
      btn.style.left = slotLeft(id);
      btn.style.top = "48px";
      btn.style.zIndex = "2";
      btn.disabled = true;
      btn.setAttribute("aria-label", "Новорічна коробка");

      if (id === keyBoxId) {
        btn.textContent = "🔑";
        btn.classList.add("is-open");
      } else {
        btn.textContent = "🎁";
      }

      btn.addEventListener("click", (e) => {
        if (!canPick || finished) return;
        canPick = false;
        boxes.forEach((b) => {
          b.el.disabled = true;
        });

        if (id === keyBoxId) {
          btn.textContent = "🔑";
          btn.classList.remove("is-open");
          btn.classList.add("is-win");
          const rect = btn.getBoundingClientRect();
          spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 16);
          hintEl.textContent = "Неможливо круто! Ти встежила за ключем! 🔑";
          finished = true;
          trackTimeout(() => {
            renderStageResult({
              levelId: 3,
              won: true,
              title: "Ти пройшла найважчий рівень! 🔥",
              text: "Літери, відтінки й швидкі наперстки — ти впоралась з усім! Цей ключ Миколая на 100% твій!",
            });
          }, 700);
        } else {
          btn.textContent = "❌";
          btn.classList.add("is-miss");
          const realBox = boxes[keyBoxId];
          realBox.el.textContent = "🔑";
          realBox.el.classList.add("is-open");

          const dead = loseHeart(1050);
          if (!dead) {
            hintEl.textContent = "Ой, ключ був не там! Дивись уважніше — перемішую ще раз!";
            trackTimeout(showRound3, 1250);
          }
        }
      });

      boxes.push({ id, slot: id, el: btn });
      arena.appendChild(btn);
    }

    boardEl.innerHTML = "";
    boardEl.appendChild(arena);

    let swapsDone = 0;

    function runSwap() {
      if (finished) return;
      if (swapsDone >= TOTAL_SWAPS) {
        canPick = true;
        boxes.forEach((b) => {
          b.el.disabled = false;
        });
        bannerEl.textContent = "Де опинився ключ? Натискай на коробку!";
        hintEl.textContent = "Одна точна спроба — обирай!";
        return;
      }

      let a = Math.random() < 0.6 ? keyBoxId : Math.floor(Math.random() * COUNT);
      let b = Math.floor(Math.random() * COUNT);
      while (b === a || `${Math.min(a, b)}_${Math.max(a, b)}` === lastPairKey) {
        b = Math.floor(Math.random() * COUNT);
      }
      lastPairKey = `${Math.min(a, b)}_${Math.max(a, b)}`;

      const boxA = boxes[a];
      const boxB = boxes[b];
      const oldSlotA = boxA.slot;
      boxA.slot = boxB.slot;
      boxB.slot = oldSlotA;

      boxA.el.style.zIndex = "4";
      boxB.el.style.zIndex = "1";
      boxA.el.style.top = "10px";
      boxB.el.style.top = "86px";
      boxA.el.style.left = slotLeft(boxA.slot);
      boxB.el.style.left = slotLeft(boxB.slot);

      swapsDone += 1;

      trackTimeout(() => {
        if (finished) return;
        boxA.el.style.top = "48px";
        boxB.el.style.top = "48px";
        boxA.el.style.zIndex = "2";
        boxB.el.style.zIndex = "2";
      }, 155);

      trackTimeout(runSwap, 345);
    }

    // Через 1.4 сек ховаємо ключ і починаємо перемішування
    trackTimeout(() => {
      if (finished) return;
      boxes[keyBoxId].el.textContent = "🎁";
      boxes[keyBoxId].el.classList.remove("is-open");
      bannerEl.textContent = "Стеж очима! Коробки перемішуються...";
      trackTimeout(runSwap, 380);
    }, 1400);
  }

  trackInterval(() => {
    if (finished) return;
    remaining -= 1;
    timerEl.textContent = `⏱ ${formatClock(remaining)}`;
    if (remaining <= 15) timerEl.classList.add("is-danger");

    if (remaining <= 0) {
      finished = true;
      renderStageResult({
        levelId: 3,
        won: false,
        title: "Час вийшов!",
        text: "Не вистачило зовсім трохи часу на 3 важких раундах. Спробуй ще раз!",
        retryFn: startLevel3,
      });
    }
  }, 1000);

  updateHearts();
  showRound1();
}

// =========================================
// 13. РІВЕНЬ 4 — ПАМ’ЯТЬ ДІДА МОРОЗА (ПЕРЕРОБЛЕНО, 100% РОБОЧИЙ)
// =========================================
function startLevel4() {
  setAppScreen("stage");
  const baseIcons = ["🎄", "🎁", "⛄", "🦌", "🔔", "💖"];
  const deck = shuffleArray([...baseIcons, ...baseIcons]);

  let remaining = 60;
  let matchedPairs = 0;
  let moves = 0;
  let flipped = [];
  let lockBoard = true;
  let finished = false;
  let timerStarted = false;

  questStageContent.innerHTML = `
    <div class="stage-panel">
      <div class="stage-top-bar">
        <span class="stage-stat-pill" id="lvl4-pairs">Пари: 0 / 6</span>
        <span class="stage-stat-pill" id="lvl4-moves">Ходи: 0</span>
        <span class="stage-stat-pill is-timer" id="lvl4-timer">⏱ 01:00</span>
      </div>
      <h3 class="stage-title">Знайди всі новорічні пари</h3>
      <div class="memory-grid" id="lvl4-grid"></div>
      <p class="stage-hint" id="lvl4-hint">Запам’ятовуй картки! Починаємо через 2 сек...</p>
    </div>
  `;

  const pairsEl = document.getElementById("lvl4-pairs");
  const movesEl = document.getElementById("lvl4-moves");
  const timerEl = document.getElementById("lvl4-timer");
  const gridEl = document.getElementById("lvl4-grid");
  const hintEl = document.getElementById("lvl4-hint");

  const cardButtons = [];

  deck.forEach((icon) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mem-card is-open";
    card.textContent = icon;
    card.dataset.icon = icon;
    card.setAttribute("aria-label", "Святкова картка");

    card.addEventListener("click", (e) => {
      if (lockBoard || finished) return;
      if (card.classList.contains("is-open") || card.classList.contains("is-matched")) return;

      card.classList.add("is-open");
      card.textContent = icon;
      flipped.push(card);

      if (flipped.length === 2) {
        moves += 1;
        movesEl.textContent = `Ходи: ${moves}`;
        const [first, second] = flipped;

        if (first.dataset.icon === second.dataset.icon) {
          first.classList.remove("is-open");
          second.classList.remove("is-open");
          first.classList.add("is-matched");
          second.classList.add("is-matched");
          flipped = [];
          matchedPairs += 1;
          pairsEl.textContent = `Пари: ${matchedPairs} / 6`;

          const rect = second.getBoundingClientRect();
          spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 6);

          if (matchedPairs === baseIcons.length) {
            finished = true;
            trackTimeout(() => {
              renderStageResult({
                levelId: 4,
                won: true,
                title: "Блискуча пам’ять! 🃏",
                text: `Усі 6 пар знайдено за ${moves} ходів! Ключ Миколая вже у твоїй колекції!`,
              });
            }, 400);
          }
        } else {
          lockBoard = true;
          trackTimeout(() => {
            first.classList.remove("is-open");
            second.classList.remove("is-open");
            first.textContent = "❄️";
            second.textContent = "❄️";
            flipped = [];
            lockBoard = false;
          }, 650);
        }
      }
    });

    cardButtons.push(card);
    gridEl.appendChild(card);
  });

  // 2-секундний старт із показом усіх карток
  trackTimeout(() => {
    if (finished) return;
    hintEl.textContent = "Запам’ятовуй картки! Починаємо через 1 сек...";
  }, 1000);

  trackTimeout(() => {
    if (finished) return;
    cardButtons.forEach((c) => {
      c.classList.remove("is-open");
      c.textContent = "❄️";
    });
    lockBoard = false;
    hintEl.textContent = "Відкривай по 2 картки та збирай однакові пари!";

    if (!timerStarted) {
      timerStarted = true;
      trackInterval(() => {
        if (finished) return;
        remaining -= 1;
        timerEl.textContent = `⏱ ${formatClock(remaining)}`;
        if (remaining <= 10) timerEl.classList.add("is-danger");

        if (remaining <= 0) {
          finished = true;
          renderStageResult({
            levelId: 4,
            won: false,
            title: "Час вийшов!",
            text: `Вдалося знайти ${matchedPairs} із 6 пар. Ще одна спроба — і точно вийде!`,
            retryFn: startLevel4,
          });
        }
      }, 1000);
    }
  }, 2000);
}

// =========================================
// 14. РІВЕНЬ 5 — СПІЙМАЙ ПОДАРУНКИ
// =========================================
function startLevel5() {
  setAppScreen("stage");
  const GOAL = 12;
  let score = 0;
  let hearts = 3;
  let remaining = 30;
  let finished = false;
  let spawnCounter = 0;

  const cellsState = Array.from({ length: 9 }, () => ({ type: null, token: 0 }));

  questStageContent.innerHTML = `
    <div class="stage-panel">
      <div class="stage-top-bar">
        <span class="stage-stat-pill" id="lvl5-score">🎁 0 / ${GOAL}</span>
        <span class="stage-stat-pill" id="lvl5-hearts">❤️❤️❤️</span>
        <span class="stage-stat-pill is-timer" id="lvl5-timer">⏱ 00:30</span>
      </div>
      <h3 class="stage-title">Лови подарунки!</h3>
      <div class="catch-grid" id="lvl5-grid"></div>
      <p class="stage-hint">🎁 +1 очко · 💖 +2 очки · 💣 −1 сердечко</p>
    </div>
  `;

  const scoreEl = document.getElementById("lvl5-score");
  const heartsEl = document.getElementById("lvl5-hearts");
  const timerEl = document.getElementById("lvl5-timer");
  const gridEl = document.getElementById("lvl5-grid");

  const cellButtons = [];

  function renderCell(i) {
    const btn = cellButtons[i];
    const type = cellsState[i].type;
    btn.className = "catch-cell";
    if (type === "gift") {
      btn.textContent = "🎁";
      btn.classList.add("has-good");
    } else if (type === "bonus") {
      btn.textContent = "💖";
      btn.classList.add("has-bonus");
    } else if (type === "bomb") {
      btn.textContent = "💣";
      btn.classList.add("has-bomb");
    } else {
      btn.textContent = "";
    }
  }

  function updateHearts() {
    heartsEl.textContent = "❤️".repeat(Math.max(0, hearts)) + "🖤".repeat(Math.max(0, 3 - hearts));
  }

  for (let i = 0; i < 9; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "catch-cell";
    btn.setAttribute("aria-label", "Ігрова клітинка");

    btn.addEventListener("click", (e) => {
      if (finished) return;
      const type = cellsState[i].type;
      if (!type) return;

      cellsState[i].type = null;
      cellsState[i].token += 1;
      renderCell(i);

      if (type === "gift" || type === "bonus") {
        score += type === "bonus" ? 2 : 1;
        scoreEl.textContent = `🎁 ${score} / ${GOAL}`;
        const rect = btn.getBoundingClientRect();
        spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 5);

        if (score >= GOAL) {
          finished = true;
          renderStageResult({
            levelId: 5,
            won: true,
            title: "Неймовірна реакція! ⚡",
            text: `Ти зібрала ${score} очок і зловила п’ятий ключ Миколая!`,
          });
        }
      } else if (type === "bomb") {
        hearts -= 1;
        updateHearts();
        if (hearts <= 0) {
          finished = true;
          renderStageResult({
            levelId: 5,
            won: false,
            title: "Бабах! Зачепила бомбочку 💣",
            text: `Ти набрала ${score} із ${GOAL} очок. Спробуй ще раз — буде весело!`,
            retryFn: startLevel5,
          });
        }
      }
    });

    cellButtons.push(btn);
    gridEl.appendChild(btn);
  }

  function spawnItem() {
    if (finished) return;
    const emptyIndices = [];
    for (let i = 0; i < 9; i += 1) {
      if (!cellsState[i].type) emptyIndices.push(i);
    }
    if (emptyIndices.length === 0) return;

    const pickIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    const r = Math.random();
    let type = "gift";
    if (r < 0.24) type = "bomb";
    else if (r < 0.44) type = "bonus";

    spawnCounter += 1;
    const myToken = spawnCounter;
    cellsState[pickIdx].type = type;
    cellsState[pickIdx].token = myToken;
    renderCell(pickIdx);

    const ttl = 1050 + Math.random() * 450;
    trackTimeout(() => {
      if (!finished && cellsState[pickIdx].token === myToken) {
        cellsState[pickIdx].type = null;
        renderCell(pickIdx);
      }
    }, ttl);
  }

  spawnItem();
  trackInterval(spawnItem, 760);

  trackInterval(() => {
    if (finished) return;
    remaining -= 1;
    timerEl.textContent = `⏱ ${formatClock(remaining)}`;
    if (remaining <= 7) timerEl.classList.add("is-danger");

    if (remaining <= 0) {
      finished = true;
      renderStageResult({
        levelId: 5,
        won: false,
        title: "Час вийшов!",
        text: `Твій рахунок: ${score} із ${GOAL}. Трошки швидкості — і ключ буде твій!`,
        retryFn: startLevel5,
      });
    }
  }, 1000);
}

// =========================================
// 15. ПОДАРУНОК ВІД ДІДА МОРОЗА (3 СКРИНЬКИ)
// =========================================
function findGiftById(id) {
  return GIFT_DEFINITIONS.find((g) => g.id === id) || GIFT_DEFINITIONS[0];
}

function openGiftScreen() {
  if (getKeysCount() < REQUIRED_KEYS_FOR_GIFT) {
    openQuestHub();
    return;
  }

  setAppScreen("gift");
  renderChests();
}

function renderChests() {
  questChestsGrid.innerHTML = "";
  const chosen = questState.chosenChestIndex;
  const peekAll = questState.peekAllChests;

  if (chosen === null) {
    questGiftStatusText.textContent =
      "Три ключі зібрано! Натисни на одну з 3 скриньок, щоб дізнатися свій подарунок від Діда Мороза.";
    questPeekBtn.hidden = true;
  } else if (!peekAll) {
    const gift = findGiftById(questState.giftOrder[chosen]);
    questGiftStatusText.textContent = `Вітаємо! У твоїй скриньці №${chosen + 1}: «${gift.title}»! 🎉`;
    questPeekBtn.hidden = false;
  } else {
    questGiftStatusText.textContent = "Ось що було заховано в усіх трьох скриньках від Діда Мороза!";
    questPeekBtn.hidden = true;
  }

  questState.giftOrder.forEach((giftId, index) => {
    const gift = findGiftById(giftId);
    const isPicked = chosen === index;
    const isRevealed = isPicked || (chosen !== null && peekAll);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "chest-card";
    if (isPicked) card.classList.add("is-picked");
    else if (isRevealed) card.classList.add("is-peeked");
    else if (chosen !== null) card.classList.add("is-locked-other");

    card.disabled = chosen !== null;

    if (isRevealed) {
      card.innerHTML = `
        <span class="chest-tag">${isPicked ? "🎉 Твій приз!" : `Скринька №${index + 1}`}</span>
        <div class="chest-visual">${gift.svg}</div>
        <h4 class="chest-label">${gift.title}</h4>
        <p class="chest-sub">${gift.subtitle}</p>
      `;
    } else {
      card.innerHTML = `
        <span class="chest-tag">Скринька №${index + 1}</span>
        <div class="chest-visual">
          <span class="chest-closed-emoji" aria-hidden="true">🧰</span>
        </div>
        <h4 class="chest-label">${chosen === null ? "Натисни, щоб відкрити" : "Закрито"}</h4>
        <p class="chest-sub">${chosen === null ? "Всередині чарівний сюрприз ✨" : "Можна піддивитися кнопкою нижче"}</p>
      `;
    }

    card.addEventListener("click", (e) => {
      if (questState.chosenChestIndex !== null) return;
      questState.chosenChestIndex = index;
      saveQuestProgress();
      const rect = card.getBoundingClientRect();
      spawnSparkles(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 16);
      renderChests();
    });

    questChestsGrid.appendChild(card);
  });
}

questPeekBtn.addEventListener("click", () => {
  questState.peekAllChests = true;
  saveQuestProgress();
  renderChests();
});

questOpenGiftBtn.addEventListener("click", openGiftScreen);
questGiftBackBtn.addEventListener("click", openQuestHub);

questResetBtn.addEventListener("click", () => {
  questState = createDefaultProgress();
  saveQuestProgress();
  openQuestHub();
});

// =========================================
// 16. ПОДІЇ ВХОДУ ТА КНОПОК МОДАЛКИ
// =========================================
questTogglePassBtn.addEventListener("click", () => {
  const isHidden = questPasswordInput.type === "password";
  setPasswordVisibility(isHidden);
});

questLoginInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !questPasswordInput.value) {
    e.preventDefault();
    questPasswordInput.focus();
  }
});

questLoginInput.addEventListener("input", () => {
  questAuthError.textContent = "";
});

questPasswordInput.addEventListener("input", () => {
  questAuthError.textContent = "";
});

questLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const login = questLoginInput.value.trim().toLowerCase();
  const password = questPasswordInput.value.trim();

  if (!login || !password) {
    triggerAuthError("Введи і логін, і пароль.");
    return;
  }

  const account = Object.prototype.hasOwnProperty.call(QUEST_ACCOUNTS, login)
    ? QUEST_ACCOUNTS[login]
    : null;

  if (!account || account.password !== password) {
    triggerAuthError("Невірний логін або пароль. Спробуй ще раз.");
    return;
  }

  currentUser = login;
  questAuthError.textContent = "";
  questPasswordInput.value = "";
  setPasswordVisibility(false);

  if (account.role === "dasha" && !DASHA_QUEST_OPEN) {
    showModalView("wait");
    return;
  }

  questHudRole.textContent =
    account.role === "admin" ? "🔓 Ранній доступ · admin" : "💖 Квест для Даші";
  questState = loadQuestProgress(currentUser);
  showModalView("app");
  openQuestHub();
});

openQuestBtn.addEventListener("click", openQuestModal);
closeQuestBtn.addEventListener("click", closeQuestModal);
questHudCloseBtn.addEventListener("click", closeQuestModal);
questHudBackBtn.addEventListener("click", openQuestHub);
questWaitOkBtn.addEventListener("click", closeQuestModal);
questWaitLogoutBtn.addEventListener("click", logoutQuest);
questHudLogoutBtn.addEventListener("click", logoutQuest);

questModal.addEventListener("click", (e) => {
  if (e.target === questModal && currentQuestView !== "app") closeQuestModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!questAlertOverlay.hidden) {
      questAlertOverlay.hidden = true;
      alertConfirmHandler = null;
      updateScrollLock();
    } else if (!questModal.hidden) {
      closeQuestModal();
    }
  }
});

// =========================================
// 17. ЗАПУСК УСЬОГО
// =========================================
updateScrollLock();
buildGarland(true);
buildFloatingEmojis();
startSnowfall();
window.addEventListener("resize", () => buildGarland(false));

updateCountdown();
setInterval(updateCountdown, 1000);

renderWishes();
if (!iosVolumeLocked) {
  setVolume(lastVolume);
} else {
  syncVolumeUI();
}
loadTrack(0, false);