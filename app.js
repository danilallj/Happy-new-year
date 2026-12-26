// =========================================
// 1. НАЛАШТУВАННЯ (легко редагувати тут)
// =========================================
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

const openQuestBtn = document.getElementById("open-quest-btn");
const questModal = document.getElementById("quest-modal");
const closeQuestBtn = document.getElementById("close-quest-btn");
const questOkBtn = document.getElementById("quest-ok-btn");

// =========================================
// 3. ДОПОМІЖНІ ФУНКЦІЇ ДЛЯ МОБІЛЬНИХ
// =========================================
function updateScrollLock() {
  const locked =
    !splashOverlay.classList.contains("is-hidden") || !questModal.hidden;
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

    // Не перезапускаємо сніг при приховуванні адресного рядка на телефоні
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

// Події аудіо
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

// Події кнопок і повзунків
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

// Стартовий екран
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
function spawnSparkles(x, y) {
  const icons = ["✨", "💖", "❄️", "⭐"];
  for (let i = 0; i < 8; i += 1) {
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = icons[i % icons.length];
    const angle = (Math.PI * 2 * i) / 8;
    const distance = 32 + Math.random() * 32;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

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
        spawnSparkles(x, y);
      }
    });
    wishesGrid.appendChild(card);
  });
}

// =========================================
// 8. МОДАЛЬНЕ ВІКНО КВЕСТУ
// =========================================
function openQuestModal() {
  questModal.hidden = false;
  updateScrollLock();
}

function closeQuestModal() {
  questModal.hidden = true;
  updateScrollLock();
}

openQuestBtn.addEventListener("click", openQuestModal);
closeQuestBtn.addEventListener("click", closeQuestModal);
questOkBtn.addEventListener("click", closeQuestModal);

questModal.addEventListener("click", (e) => {
  if (e.target === questModal) closeQuestModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !questModal.hidden) closeQuestModal();
});

// =========================================
// 9. ЗАПУСК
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