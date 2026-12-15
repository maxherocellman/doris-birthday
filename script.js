const data = window.birthdayData;

const body = document.body;
const clockScreen = document.querySelector("#clock-screen");
const clockTrigger = document.querySelector("#clock-trigger");
const clockTime = document.querySelector("#clock-time");
const clockDate = document.querySelector("#clock-date");
const passwordGate = document.querySelector("#password-gate");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password-input");
const passwordError = document.querySelector("#password-error");
const siteShell = document.querySelector("#site-shell");
const homeView = document.querySelector("#home-view");
const moduleViews = [...document.querySelectorAll(".module-view")];
const backHome = document.querySelector("#back-home");
const beginJourney = document.querySelector("#begin-journey");
const toast = document.querySelector("#toast");
const mapPins = document.querySelector("#map-pins");
const globeShell = document.querySelector("#globe-shell");
const globeCanvas = document.querySelector("#globe-canvas");
const globeCoordinate = document.querySelector("#globe-coordinate");
const globeZoomLabel = document.querySelector("#globe-zoom");
const globeLeft = document.querySelector("#globe-left");
const globeRight = document.querySelector("#globe-right");
const globeReset = document.querySelector("#globe-reset");
const globeZoomIn = document.querySelector("#globe-zoom-in");
const globeZoomOut = document.querySelector("#globe-zoom-out");
const locationList = document.querySelector("#location-list");
const locationTotal = document.querySelector("#location-total");
const mapDetailEmpty = document.querySelector("#map-detail-empty");
const mapDetailContent = document.querySelector("#map-detail-content");
const memoryPhoto = document.querySelector("#memory-photo");
const photoStack = document.querySelector("#photo-stack");
const photoStackInner = document.querySelector("#photo-stack-inner");
const memoryPhotoPlaceholder = document.querySelector("#memory-photo-placeholder");
const memoryTitle = document.querySelector("#memory-title");
const memoryDate = document.querySelector("#memory-date");
const memoryCoordinate = document.querySelector("#memory-coordinate");
const memoryCopy = document.querySelector("#memory-copy");
const photoControls = document.querySelector("#photo-controls");
const photoCount = document.querySelector("#photo-count");
const photoPrev = document.querySelector("#photo-prev");
const photoNext = document.querySelector("#photo-next");
const letterStage = document.querySelector("#letter-stage");
const parchment = document.querySelector("#parchment");
const unrollLetter = document.querySelector("#unroll-letter");
const unrollLabel = document.querySelector("#unroll-label");
const portraitStage = document.querySelector("#portrait-stage");
const portraitFrame = document.querySelector(".portrait-frame");
const faceTarget = document.querySelector("#face-target");
const wornAccessories = document.querySelector("#worn-accessories");
const dragGhost = document.querySelector("#drag-ghost");
const portraitPhoto = document.querySelector("#portrait-photo");
const portraitPlaceholder = document.querySelector("#portrait-placeholder");
const stickerCards = [...document.querySelectorAll(".sticker-card")];
const makeoverStatus = document.querySelector("#makeover-status");
const resetMakeoverButton = document.querySelector("#reset-makeover");
const stepComplete = document.querySelector("#step-complete");
const cakeSection = document.querySelector("#cake-section");
const electricCake = document.querySelector("#electric-cake");
const electricCandles = [...document.querySelectorAll(".electric-candle")];
const cakeStatus = document.querySelector("#cake-status");
const birthdayMessage = document.querySelector("#birthday-message");
const replayBirthdaySong = document.querySelector("#replay-birthday-song");
const backgroundMusic = document.querySelector("#background-music");
const letterRustle = document.querySelector("#letter-rustle");
const birthdaySongAudio = document.querySelector("#birthday-song");
const musicToggle = document.querySelector("#music-toggle");
const musicStatus = document.querySelector("#music-status");
const musicLabel = document.querySelector("#music-label");
const confettiLayer = document.querySelector("#confetti-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let previousFocus = null;
let toastTimer;
let audioContext;
let backgroundMusicLoaded = false;
let birthdayCompletionTimer = null;
let birthdayCompletionPending = false;

function showToast(message, duration = 2800) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), duration);
}

function personalize(text) {
  return String(text)
    .replaceAll("{friendName}", data.friendName)
    .replaceAll("小寿星", data.friendName);
}

function applyPersonalization() {
  document.title = `生日快乐 · ${data.friendName}`;
  document.querySelectorAll("[data-friend-name]").forEach((element) => {
    element.textContent = data.friendName;
  });
  document.querySelectorAll("[data-sender-name]").forEach((element) => {
    element.textContent = data.senderName;
  });

  const letter = data.letter;
  document.querySelector("#letter-date").textContent = letter.date;
  document.querySelector("#letter-salutation").textContent = personalize(letter.salutation);
  document.querySelector("#letter-body").innerHTML = letter.paragraphs
    .map((paragraph) => `<p>${escapeHtml(personalize(paragraph))}</p>`)
    .join("");
  document.querySelector("#letter-closing").textContent = personalize(letter.closing);
  document.querySelector("#letter-signature").textContent = `—— ${letter.signature || data.senderName}`;

  musicLabel.textContent = data.music.title;
  musicToggle.setAttribute("aria-label", `播放${data.music.title}`);
  musicStatus.textContent = `${data.music.artist} · 轻触播放`;

  if (data.portrait) {
    portraitPhoto.src = data.portrait;
    portraitPhoto.hidden = false;
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

// A lightweight, non-secure novelty gate. The real content still ships in the page.
function simpleHash(value) {
  let hash = 5381;
  for (const character of value) {
    hash = ((hash << 5) + hash + character.codePointAt(0)) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function updateClock() {
  const now = new Date();
  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  clockTime.textContent = timeFormatter.format(now);
  clockTime.dateTime = now.toISOString();
  clockDate.textContent = `${dateFormatter.format(now)} · 此刻属于你`;
}

updateClock();
window.setInterval(updateClock, 1000);

function openPasswordGate() {
  previousFocus = document.activeElement;
  passwordGate.classList.add("is-open");
  passwordGate.setAttribute("aria-hidden", "false");
  passwordError.textContent = "";
  passwordInput.value = "";
  window.setTimeout(() => passwordInput.focus(), 120);
}

function closePasswordGate() {
  passwordGate.classList.remove("is-open");
  passwordGate.setAttribute("aria-hidden", "true");
  passwordInput.value = "";
  passwordError.textContent = "";
  previousFocus?.focus();
}

function unlockUniverse() {
  body.classList.remove("at-clock");
  body.classList.add("site-entered");
  siteShell.setAttribute("aria-hidden", "false");
  clockScreen.setAttribute("aria-hidden", "true");
  passwordGate.classList.remove("is-open");
  passwordGate.setAttribute("aria-hidden", "true");
  showHome(false);
  startPixelStars();
  playBackgroundMusic();
  window.setTimeout(() => {
    showToast("欢迎降落。今晚，所有星光都听你的。");
  }, 900);
}

clockTrigger.addEventListener("click", openPasswordGate);
document.querySelectorAll("[data-close-password]").forEach((element) => {
  element.addEventListener("click", closePasswordGate);
});

passwordInput.addEventListener("input", () => {
  passwordInput.value = passwordInput.value.replace(/\D/g, "").slice(0, 8);
  passwordError.textContent = "";
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (simpleHash(passwordInput.value) === data.accessCodeHash) {
    unlockUniverse();
    return;
  }

  passwordGate.classList.remove("is-error");
  void passwordGate.offsetWidth;
  passwordGate.classList.add("is-error");
  passwordError.textContent =
    passwordInput.value.length === 8 ? "暗号不对，再想想她的生日。" : "请输入完整的 8 位生日数字。";
  passwordInput.select();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && passwordGate.classList.contains("is-open")) {
    closePasswordGate();
  }

  if (event.key !== "Tab" || !passwordGate.classList.contains("is-open")) return;
  const focusable = [...passwordGate.querySelectorAll("button, input")].filter(
    (element) => !element.disabled,
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

function showHome(shouldScroll = true) {
  moduleViews.forEach((view) => {
    view.classList.remove("is-active");
    view.setAttribute("aria-hidden", "true");
  });
  homeView.classList.add("is-active");
  homeView.setAttribute("aria-hidden", "false");
  body.classList.add("home-mode");
  if (shouldScroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModule(viewId) {
  const targetView = document.querySelector(`#${viewId}`);
  if (!targetView) return;

  homeView.classList.remove("is-active");
  homeView.setAttribute("aria-hidden", "true");
  body.classList.remove("home-mode");
  moduleViews.forEach((view) => {
    view.classList.toggle("is-active", view === targetView);
    view.setAttribute("aria-hidden", String(view !== targetView));
  });
  window.scrollTo({ top: 0, behavior: "auto" });
  if (viewId === "map-view") {
    window.setTimeout(resizeGlobe, 100);
  }
  window.setTimeout(() => targetView.querySelector(".back-button")?.focus(), 80);
}

document.querySelectorAll("[data-open-module]").forEach((button) => {
  button.addEventListener("click", () => openModule(button.dataset.openModule));
});

document.querySelectorAll("[data-close-module]").forEach((button) => {
  button.addEventListener("click", () => showHome());
});

backHome.addEventListener("click", () => showHome());
beginJourney.addEventListener("click", () => {
  document.querySelector("#modules").scrollIntoView({ behavior: "smooth", block: "start" });
});

// Background music uses a local copy that the site owner supplies.
function prepareBackgroundMusic() {
  if (backgroundMusicLoaded) return;
  backgroundMusicLoaded = true;
  backgroundMusic.src = data.music.src;
  backgroundMusic.volume = 0.55;
}

async function playBackgroundMusic() {
  prepareBackgroundMusic();
  if (!backgroundMusic.paused) return;
  try {
    await backgroundMusic.play();
  } catch (error) {
    showToast("浏览器拦截了自动播放，轻触右上角音乐按钮即可继续。");
  }
}

async function toggleBackgroundMusic() {
  prepareBackgroundMusic();
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    return;
  }

  try {
    await backgroundMusic.play();
  } catch (error) {
    showToast("音乐暂时无法播放，请轻触右上角按钮重试。");
  }
}

function setMusicUi(isPlaying) {
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? `暂停${data.music.title}` : `播放${data.music.title}`,
  );
  musicStatus.textContent = isPlaying
    ? `${data.music.artist} · 正在播放`
    : `${data.music.artist} · 轻触播放`;
}

backgroundMusic.addEventListener("play", () => setMusicUi(true));
backgroundMusic.addEventListener("pause", () => setMusicUi(false));
backgroundMusic.addEventListener("error", () => {
  setMusicUi(false);
  showToast("音乐文件还没有放入，请查看 README 中的路径。");
});
musicToggle.addEventListener("click", toggleBackgroundMusic);

// Map
let activeLocation = null;
let activePhotoIndex = 0;
const globeContext = globeCanvas.getContext("2d");
const landMasses = [
  [
    [-168, 66], [-143, 70], [-108, 72], [-82, 64], [-55, 50], [-72, 29],
    [-99, 19], [-124, 37], [-148, 55],
  ],
  [
    [-81, 12], [-62, 10], [-36, -5], [-45, -25], [-56, -54], [-70, -49],
    [-78, -20],
  ],
  [
    [-10, 36], [0, 58], [28, 71], [70, 76], [112, 70], [146, 54],
    [142, 35], [119, 20], [104, 5], [80, 10], [55, 25], [35, 35],
    [25, 40], [10, 43],
  ],
  [
    [-17, 35], [8, 37], [34, 31], [43, 12], [35, -15], [20, -35],
    [9, -31], [0, -10], [-15, 10],
  ],
  [
    [113, -11], [132, -12], [151, -23], [145, -39], [124, -35], [112, -24],
  ],
  [[-51, 60], [-36, 82], [-20, 75], [-26, 60]],
  [[129, 31], [143, 36], [146, 45], [138, 44], [129, 35]],
];
const globeState = {
  width: 0,
  height: 0,
  baseRadius: 0,
  radius: 0,
  zoom: 1,
  yaw: (121.47 * Math.PI) / 180,
  pitch: -0.24,
  velocity: 0,
  dragging: false,
  pinchStartDistance: 0,
  pinchStartZoom: 1,
  pointerId: null,
  lastX: 0,
  lastY: 0,
  lastMoveX: 0,
  lastInteraction: performance.now(),
  lastFrame: performance.now(),
  stars: [],
};
const globePointers = new Map();

function normalizeLongitude(value) {
  return ((value + 180) % 360 + 360) % 360 - 180;
}

function formatCoordinate(lat, lng) {
  const latitude = `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? "N" : "S"}`;
  const longitude = `${Math.abs(normalizeLongitude(lng)).toFixed(1)}° ${normalizeLongitude(lng) >= 0 ? "E" : "W"}`;
  return `${latitude} · ${longitude}`;
}

function projectGlobePoint(lat, lng) {
  const latitude = (lat * Math.PI) / 180;
  const longitude = (lng * Math.PI) / 180 - globeState.yaw;
  const x = Math.cos(latitude) * Math.sin(longitude);
  const yBase = Math.sin(latitude);
  const zBase = Math.cos(latitude) * Math.cos(longitude);
  const cosPitch = Math.cos(globeState.pitch);
  const sinPitch = Math.sin(globeState.pitch);
  const y = yBase * cosPitch - zBase * sinPitch;
  const z = yBase * sinPitch + zBase * cosPitch;
  const centerX = globeState.width / 2;
  const centerY = globeState.height / 2;
  return {
    x: centerX + x * globeState.radius,
    y: centerY - y * globeState.radius,
    z,
  };
}

function resizeGlobe() {
  if (!globeShell || globeShell.offsetParent === null) return;
  const rect = globeShell.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  globeState.width = rect.width;
  globeState.height = rect.height;
  globeState.baseRadius = Math.min(rect.width * 0.43, rect.height * 0.42);
  globeState.radius = globeState.baseRadius * globeState.zoom;
  globeCanvas.width = Math.floor(rect.width * ratio);
  globeCanvas.height = Math.floor(rect.height * ratio);
  globeContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  globeState.stars = Array.from({ length: 34 }, () => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height,
    radius: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.35 + 0.12,
  }));
}

function renderMapPins() {
  mapPins.innerHTML = "";
  data.locations.forEach((location, index) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "globe-marker";
    pin.dataset.locationId = location.id;
    pin.setAttribute("aria-label", `查看${location.name}`);
    pin.innerHTML = `
      <span class="globe-marker__dot"><span>${index + 1}</span></span>
      <span class="globe-marker__copy">
        <strong>${escapeHtml(location.name)}</strong>
        <small>${escapeHtml(formatCoordinate(location.lat, location.lng))}</small>
      </span>
    `;
    pin.addEventListener("click", () => selectLocation(location));
    mapPins.appendChild(pin);
  });
}

function renderLocationDirectory() {
  locationList.innerHTML = "";
  locationTotal.textContent = String(data.locations.length).padStart(2, "0");
  data.locations.forEach((location, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "location-list-item";
    item.dataset.locationId = location.id;
    item.setAttribute("aria-label", `打开${location.name}的回忆`);
    item.innerHTML = `
      <span class="location-list-item__index">${String(index + 1).padStart(2, "0")}</span>
      <span class="location-list-item__copy">
        <strong>${escapeHtml(location.name)}</strong>
        <small>${escapeHtml(formatCoordinate(location.lat, location.lng))}</small>
      </span>
      <span class="location-list-item__arrow" aria-hidden="true">↗</span>
    `;
    item.addEventListener("click", () => {
      globeState.yaw = (location.lng * Math.PI) / 180;
      globeState.pitch = (-location.lat * Math.PI) / 180;
      globeState.velocity = 0;
      globeState.lastInteraction = performance.now();
      selectLocation(location, { revealDetail: true });
    });
    locationList.appendChild(item);
  });
}

function drawGlobeGrid() {
  const { width, height, radius } = globeState;
  const centerX = width / 2;
  const centerY = height / 2;
  globeContext.save();
  globeContext.beginPath();
  globeContext.arc(centerX, centerY, radius, 0, Math.PI * 2);
  globeContext.clip();

  const ocean = globeContext.createRadialGradient(
    centerX - radius * 0.38,
    centerY - radius * 0.42,
    radius * 0.05,
    centerX,
    centerY,
    radius * 1.08,
  );
  ocean.addColorStop(0, "#e8f5f1");
  ocean.addColorStop(0.42, "#c9dfe5");
  ocean.addColorStop(0.75, "#b7b9df");
  ocean.addColorStop(1, "#686889");
  globeContext.fillStyle = ocean;
  globeContext.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

  globeContext.lineWidth = 1;
  globeContext.strokeStyle = "rgba(255, 255, 255, 0.23)";
  for (let latitude = -60; latitude <= 60; latitude += 30) {
    globeContext.beginPath();
    let drawing = false;
    for (let longitude = -180; longitude <= 180; longitude += 4) {
      const point = projectGlobePoint(latitude, longitude);
      if (point.z > 0) {
        if (!drawing) {
          globeContext.moveTo(point.x, point.y);
          drawing = true;
        } else {
          globeContext.lineTo(point.x, point.y);
        }
      } else {
        drawing = false;
      }
    }
    globeContext.stroke();
  }

  for (let longitude = -180; longitude < 180; longitude += 30) {
    globeContext.beginPath();
    let drawing = false;
    for (let latitude = -86; latitude <= 86; latitude += 4) {
      const point = projectGlobePoint(latitude, longitude);
      if (point.z > 0) {
        if (!drawing) {
          globeContext.moveTo(point.x, point.y);
          drawing = true;
        } else {
          globeContext.lineTo(point.x, point.y);
        }
      } else {
        drawing = false;
      }
    }
    globeContext.stroke();
  }

  landMasses.forEach((land) => {
    const points = land.map(([lng, lat]) => projectGlobePoint(lat, lng));
    const visiblePoints = points.filter((point) => point.z > -0.02);
    if (visiblePoints.length < 3) return;
    globeContext.beginPath();
    visiblePoints.forEach((point, index) => {
      if (index === 0) globeContext.moveTo(point.x, point.y);
      else globeContext.lineTo(point.x, point.y);
    });
    globeContext.closePath();
    globeContext.fillStyle = "rgba(255, 246, 221, 0.9)";
    globeContext.strokeStyle = "rgba(165, 119, 100, 0.58)";
    globeContext.lineWidth = 1.2;
    globeContext.fill();
    globeContext.stroke();
  });

  globeContext.fillStyle = "rgba(123, 91, 104, 0.42)";
  for (let latitude = -60; latitude <= 60; latitude += 30) {
    const anchor = projectGlobePoint(latitude, globeState.yaw * 180 / Math.PI);
    if (anchor.z > 0) {
      globeContext.font = "8px 'Times New Roman', Times, serif";
      globeContext.fillText(`${Math.abs(latitude)}°${latitude >= 0 ? "N" : "S"}`, anchor.x + 5, anchor.y - 4);
    }
  }

  globeContext.restore();

  const shade = globeContext.createRadialGradient(
    centerX - radius * 0.35,
    centerY - radius * 0.38,
    radius * 0.06,
    centerX,
    centerY,
    radius,
  );
  shade.addColorStop(0, "rgba(255,255,255,0.38)");
  shade.addColorStop(0.38, "rgba(255,255,255,0.02)");
  shade.addColorStop(0.8, "rgba(55,42,73,0.04)");
  shade.addColorStop(1, "rgba(49,34,61,0.42)");
  globeContext.beginPath();
  globeContext.arc(centerX, centerY, radius, 0, Math.PI * 2);
  globeContext.fillStyle = shade;
  globeContext.fill();
}

function drawGlobeRoute() {
  if (data.locations.length < 2) return;
  globeContext.save();
  globeContext.setLineDash([3, 7]);
  globeContext.lineWidth = 2;
  globeContext.strokeStyle = "rgba(183, 97, 111, 0.72)";
  for (let routeIndex = 0; routeIndex < data.locations.length - 1; routeIndex += 1) {
    const from = data.locations[routeIndex];
    const to = data.locations[routeIndex + 1];
    let drawing = false;
    globeContext.beginPath();
    for (let step = 0; step <= 64; step += 1) {
      const ratio = step / 64;
      const latitude = from.lat + (to.lat - from.lat) * ratio;
      const longitude = from.lng + (to.lng - from.lng) * ratio;
      const point = projectGlobePoint(latitude, longitude);
      if (point.z > 0.03) {
        if (!drawing) {
          globeContext.moveTo(point.x, point.y);
          drawing = true;
        } else {
          globeContext.lineTo(point.x, point.y);
        }
      } else {
        drawing = false;
      }
    }
    globeContext.stroke();
  }
  globeContext.restore();
}

function updateGlobeMarkers() {
  const width = globeState.width;
  const projectedLocations = data.locations
    .map((location) => ({
      location,
      point: projectGlobePoint(location.lat, location.lng),
    }))
    .sort((a, b) => b.point.z - a.point.z);
  const occupiedLabelAreas = [];
  const labelLimit =
    width < 500
      ? globeState.zoom > 1.45
        ? 4
        : 2
      : globeState.zoom > 1.3
        ? 6
        : 4;
  let visibleLabelCount = 0;

  projectedLocations.forEach(({ location, point }) => {
    const marker = mapPins.querySelector(`[data-location-id="${location.id}"]`);
    if (!marker) return;
    const isFront = point.z > 0.02;
    const alignRight = point.x > width * 0.67;
    marker.classList.toggle("is-visible", isFront);
    marker.classList.toggle("is-back", !isFront);
    marker.classList.toggle("align-right", alignRight);
    marker.classList.toggle("is-current", activeLocation?.id === location.id);
    marker.style.left = `${point.x}px`;
    marker.style.top = `${point.y}px`;
    marker.style.setProperty("--marker-depth", String(Math.max(0.55, point.z)));
    marker.tabIndex = isFront ? 0 : -1;
    marker.setAttribute("aria-hidden", String(!isFront));

    const labelWidth = 116;
    const labelArea = {
      left: alignRight ? point.x - labelWidth : point.x,
      right: alignRight ? point.x : point.x + labelWidth,
      top: point.y - 17,
      bottom: point.y + 17,
    };
    const overlapsLabel = occupiedLabelAreas.some(
      (area) =>
        !(
          area.right + 5 < labelArea.left ||
          area.left - 5 > labelArea.right ||
          area.bottom + 4 < labelArea.top ||
          area.top - 4 > labelArea.bottom
        ),
    );
    const shouldShowLabel =
      isFront &&
      (activeLocation?.id === location.id ||
        (visibleLabelCount < labelLimit && point.z > 0.18 && !overlapsLabel));
    marker.classList.toggle("show-label", shouldShowLabel);
    if (shouldShowLabel) {
      occupiedLabelAreas.push(labelArea);
      visibleLabelCount += 1;
    }
  });
}

function drawGlobeFrame(timestamp) {
  const delta = Math.min(2.2, (timestamp - globeState.lastFrame) / 16.67);
  globeState.lastFrame = timestamp;

  if (globeState.width && globeShell.offsetParent !== null) {
    if (!globeState.dragging && !reducedMotion) {
      const idle = timestamp - globeState.lastInteraction > 1600;
      if (idle) globeState.yaw += 0.0007 * delta;
      if (Math.abs(globeState.velocity) > 0.00004) {
        globeState.yaw += globeState.velocity * delta;
        globeState.velocity *= 0.94;
      }
    }

    globeContext.clearRect(0, 0, globeState.width, globeState.height);
    globeState.stars.forEach((star) => {
      globeContext.fillStyle = `rgba(157, 120, 120, ${star.alpha})`;
      globeContext.fillRect(star.x, star.y, star.radius, star.radius);
    });

    const centerX = globeState.width / 2;
    const centerY = globeState.height / 2;
    const halo = globeContext.createRadialGradient(
      centerX,
      centerY,
      globeState.radius * 0.7,
      centerX,
      centerY,
      globeState.radius * 1.4,
    );
    halo.addColorStop(0, "rgba(200, 158, 179, 0.2)");
    halo.addColorStop(1, "rgba(200, 158, 179, 0)");
    globeContext.fillStyle = halo;
    globeContext.fillRect(0, 0, globeState.width, globeState.height);

    drawGlobeGrid();
    drawGlobeRoute();
    updateGlobeMarkers();

    const latitude = Math.max(-85, Math.min(85, -globeState.pitch * 180 / Math.PI));
    const longitude = normalizeLongitude(globeState.yaw * 180 / Math.PI);
    globeCoordinate.textContent = formatCoordinate(latitude, longitude);
  }

  window.requestAnimationFrame(drawGlobeFrame);
}

function rotateGlobe(deltaYaw, deltaPitch = 0) {
  globeState.yaw += deltaYaw;
  globeState.pitch = Math.max(-1.05, Math.min(1.05, globeState.pitch + deltaPitch));
  globeState.lastInteraction = performance.now();
}

function setGlobeZoom(nextZoom) {
  globeState.zoom = Math.max(1, Math.min(2.8, nextZoom));
  globeState.radius = globeState.baseRadius * globeState.zoom;
  globeZoomLabel.textContent = `${Math.round(globeState.zoom * 100)}%`;
  globeState.lastInteraction = performance.now();
}

function getPointerDistance() {
  const points = [...globePointers.values()];
  if (points.length < 2) return 0;
  return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
}

globeCanvas.addEventListener("pointerdown", (event) => {
  globePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  globeCanvas.setPointerCapture(event.pointerId);
  globeState.lastInteraction = performance.now();
  globeState.velocity = 0;
  globeShell.classList.add("is-dragging");

  if (globePointers.size === 1) {
    globeState.dragging = true;
    globeState.pointerId = event.pointerId;
    globeState.lastX = event.clientX;
    globeState.lastY = event.clientY;
    globeState.lastMoveX = 0;
  } else if (globePointers.size === 2) {
    globeState.dragging = false;
    globeState.pinchStartDistance = getPointerDistance();
    globeState.pinchStartZoom = globeState.zoom;
  }
});

globeCanvas.addEventListener("pointermove", (event) => {
  if (!globePointers.has(event.pointerId)) return;
  globePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (globePointers.size >= 2) {
    const distance = getPointerDistance();
    if (globeState.pinchStartDistance > 0) {
      setGlobeZoom(globeState.pinchStartZoom * (distance / globeState.pinchStartDistance));
    }
    return;
  }

  if (!globeState.dragging || event.pointerId !== globeState.pointerId) return;
  const deltaX = event.clientX - globeState.lastX;
  const deltaY = event.clientY - globeState.lastY;
  globeState.lastX = event.clientX;
  globeState.lastY = event.clientY;
  globeState.lastMoveX = deltaX / Math.max(1, globeState.radius);
  globeState.yaw += globeState.lastMoveX;
  globeState.pitch = Math.max(-1.05, Math.min(1.05, globeState.pitch + deltaY / Math.max(1, globeState.radius) * 0.6));
  globeState.lastInteraction = performance.now();
});

function stopGlobeInteraction(event) {
  if (globeCanvas.hasPointerCapture?.(event.pointerId)) {
    globeCanvas.releasePointerCapture(event.pointerId);
  }
  globePointers.delete(event.pointerId);
  globeState.pinchStartDistance = 0;

  const [remainingId, remainingPoint] = [...globePointers.entries()][0] ?? [];
  if (remainingPoint) {
    globeState.dragging = true;
    globeState.pointerId = remainingId;
    globeState.lastX = remainingPoint.x;
    globeState.lastY = remainingPoint.y;
    globeState.lastMoveX = 0;
  } else {
    globeState.dragging = false;
    globeState.pointerId = null;
    globeState.velocity = globeState.lastMoveX * 0.72;
    globeShell.classList.remove("is-dragging");
  }
}

globeCanvas.addEventListener("pointerup", stopGlobeInteraction);
globeCanvas.addEventListener("pointercancel", stopGlobeInteraction);
globeCanvas.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0015);
    setGlobeZoom(globeState.zoom * factor);
  },
  { passive: false },
);
globeCanvas.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    rotateGlobe(-0.18);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    rotateGlobe(0.18);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    rotateGlobe(0, -0.12);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    rotateGlobe(0, 0.12);
  } else if (event.key === "+" || event.key === "=") {
    event.preventDefault();
    setGlobeZoom(globeState.zoom + 0.18);
  } else if (event.key === "-" || event.key === "_") {
    event.preventDefault();
    setGlobeZoom(globeState.zoom - 0.18);
  }
});

globeLeft.addEventListener("click", () => rotateGlobe(-0.25));
globeRight.addEventListener("click", () => rotateGlobe(0.25));
globeZoomIn.addEventListener("click", () => setGlobeZoom(globeState.zoom + 0.22));
globeZoomOut.addEventListener("click", () => setGlobeZoom(globeState.zoom - 0.22));
globeReset.addEventListener("click", () => {
  const homeLocation = data.locations[0];
  globeState.yaw = ((homeLocation?.lng ?? 0) * Math.PI) / 180;
  globeState.pitch = -((homeLocation?.lat ?? 0) * Math.PI) / 180;
  setGlobeZoom(1);
  globeState.velocity = 0;
  globeState.lastInteraction = performance.now();
});

function selectLocation(location, options = {}) {
  activeLocation = location;
  activePhotoIndex = 0;
  document.querySelectorAll(".globe-marker").forEach((pin) => {
    pin.classList.toggle("is-current", pin.dataset.locationId === location.id);
  });
  document.querySelectorAll(".location-list-item").forEach((item) => {
    const isCurrent = item.dataset.locationId === location.id;
    item.classList.toggle("is-current", isCurrent);
    item.setAttribute("aria-pressed", String(isCurrent));
  });
  mapDetailEmpty.hidden = true;
  mapDetailContent.hidden = false;
  memoryTitle.textContent = location.name;
  memoryDate.textContent = location.date;
  memoryCoordinate.textContent = formatCoordinate(location.lat, location.lng);
  memoryCopy.textContent = location.memory;
  updateMemoryPhoto();

  if (options.revealDetail && window.innerWidth < 1100) {
    window.setTimeout(() => {
      document.querySelector("#map-detail").scrollIntoView({ behavior: "smooth", block: "center" });
    }, 180);
  }
}

function updateMemoryPhoto() {
  const photos = activeLocation?.photos ?? [];
  if (!photos.length) {
    memoryPhoto.hidden = true;
    photoStack.hidden = true;
    photoStackInner.innerHTML = "";
    memoryPhoto.removeAttribute("src");
    memoryPhotoPlaceholder.hidden = false;
    photoControls.hidden = true;
    document.querySelector(".memory-photo").classList.remove("has-stack");
    return;
  }

  memoryPhotoPlaceholder.hidden = true;
  const hasStack = photos.length > 1;
  document.querySelector(".memory-photo").classList.toggle("has-stack", hasStack);
  photoStack.hidden = !hasStack;
  memoryPhoto.hidden = hasStack;
  if (hasStack) {
    renderPhotoStack(photos);
  } else {
    photoStackInner.innerHTML = "";
    memoryPhoto.src = photos[0];
    memoryPhoto.alt = `${activeLocation.name}的照片`;
  }
  photoCount.textContent = `${activePhotoIndex + 1} / ${photos.length}`;
  photoControls.hidden = photos.length < 2;
}

function renderPhotoStack(photos) {
  photoStackInner.innerHTML = "";
  photos.forEach((src, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stacked-photo";
    button.classList.toggle("is-active", index === activePhotoIndex);
    button.style.setProperty("--slot", index);
    button.setAttribute("aria-pressed", String(index === activePhotoIndex));
    button.setAttribute(
      "aria-label",
      `展开${activeLocation.name}的照片 ${index + 1}`,
    );
    button.innerHTML = `
      <img src="${src}" alt="${escapeHtml(activeLocation.name)}的照片 ${index + 1}" />
      <span class="stacked-photo__index">${index + 1}</span>
    `;
    button.addEventListener("click", () => {
      activePhotoIndex = index;
      updateMemoryPhoto();
    });
    photoStackInner.appendChild(button);
  });
}

memoryPhoto.addEventListener("error", () => {
  memoryPhoto.hidden = true;
  memoryPhotoPlaceholder.hidden = false;
  photoControls.hidden = true;
  showToast("这张照片暂时没有找到，请检查 images 路径。");
});

photoPrev.addEventListener("click", () => {
  const photos = activeLocation?.photos ?? [];
  if (!photos.length) return;
  activePhotoIndex = (activePhotoIndex - 1 + photos.length) % photos.length;
  updateMemoryPhoto();
});

photoNext.addEventListener("click", () => {
  const photos = activeLocation?.photos ?? [];
  if (!photos.length) return;
  activePhotoIndex = (activePhotoIndex + 1) % photos.length;
  updateMemoryPhoto();
});

// Parchment letter
function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContextClass();
  }
  return audioContext;
}

async function playPaperSound() {
  try {
    letterRustle.currentTime = 0;
    letterRustle.volume = 0.42;
    await letterRustle.play();
    return;
  } catch (error) {
    // Fall through to a synthesized rustle when audio playback is unavailable.
  }

  try {
    const context = getAudioContext();
    await context.resume();
    const duration = 0.7;
    const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let index = 0; index < channel.length; index += 1) {
      const envelope = Math.sin((index / channel.length) * Math.PI);
      channel[index] = (Math.random() * 2 - 1) * envelope * 0.22;
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = 1750;
    filter.Q.value = 0.7;
    gain.gain.value = 0.16;
    source.connect(filter).connect(gain).connect(context.destination);
    source.start();
  } catch (error) {
    // Sound is an enhancement; the letter still opens without it.
  }
}

function setLetterOpen(shouldOpen) {
  if (shouldOpen) {
    const fullHeight = Math.max(700, Math.ceil(parchment.scrollHeight + 24));
    letterStage.style.setProperty("--letter-open-height", `${fullHeight}px`);
  }
  letterStage.classList.toggle("is-open", shouldOpen);
  unrollLetter.classList.toggle("is-open", shouldOpen);
  unrollLetter.setAttribute("aria-expanded", String(shouldOpen));
  parchment.setAttribute("aria-hidden", String(!shouldOpen));
  unrollLabel.textContent = shouldOpen ? "收回这封信" : "展开";
  if (shouldOpen) {
    playPaperSound();
    window.setTimeout(() => {
      letterStage.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 650);
  }
}

unrollLetter.addEventListener("click", () => {
  setLetterOpen(!letterStage.classList.contains("is-open"));
});

// Portrait upload
portraitPhoto.addEventListener("load", () => {
  portraitPhoto.hidden = false;
  portraitPlaceholder.hidden = true;
});

portraitPhoto.addEventListener("error", () => {
  portraitPhoto.hidden = true;
  portraitPlaceholder.hidden = false;
});

// Drag-to-dress interaction
const placedAccessories = new Set();
let dragState = null;
let suppressStickerClick = false;

function createAccessoryArt(type) {
  const source = document.querySelector(
    type === "hat" ? "#hat-sticker .hat-art" : "#glasses-sticker .glasses-art",
  );
  return source.cloneNode(true);
}

function startAccessoryDrag(event, card) {
  if (event.button !== undefined && event.button !== 0) return;
  const type = card.dataset.accessory;
  const art = createAccessoryArt(type);
  dragGhost.innerHTML = "";
  dragGhost.appendChild(art);
  dragGhost.classList.add("is-dragging");
  portraitStage.classList.add("is-dragging");
  faceTarget.classList.remove("is-hover");
  dragState = {
    pointerId: event.pointerId,
    type,
    card,
    startX: event.clientX,
    startY: event.clientY,
    moved: false,
  };
  suppressStickerClick = false;
  moveAccessoryGhost(event.clientX, event.clientY);
  card.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function moveAccessoryGhost(clientX, clientY) {
  if (!dragState) return;
  const ghostRect = dragGhost.getBoundingClientRect();
  dragGhost.style.transform = `translate3d(${clientX - ghostRect.width / 2}px, ${
    clientY - ghostRect.height / 2
  }px, 0)`;

  if (
    Math.hypot(clientX - dragState.startX, clientY - dragState.startY) > 7
  ) {
    dragState.moved = true;
  }

  const faceRect = portraitFrame.getBoundingClientRect();
  const isOverFace =
    clientX >= faceRect.left &&
    clientX <= faceRect.right &&
    clientY >= faceRect.top &&
    clientY <= faceRect.bottom;
  faceTarget.classList.toggle("is-hover", isOverFace);
}

function endAccessoryDrag(event) {
  if (!dragState) return;
  const { type, moved, card } = dragState;
  const faceRect = portraitFrame.getBoundingClientRect();
  const isOverFace =
    event.clientX >= faceRect.left &&
    event.clientX <= faceRect.right &&
    event.clientY >= faceRect.top &&
    event.clientY <= faceRect.bottom;

  if (isOverFace && moved) {
    placeAccessory(type, { x: event.clientX, y: event.clientY });
  } else if (!moved) {
    showToast("按住贴纸，把它拖到照片上试试。");
  }

  if (card.hasPointerCapture?.(event.pointerId)) {
    card.releasePointerCapture(event.pointerId);
  }
  suppressStickerClick = true;
  window.setTimeout(() => {
    suppressStickerClick = false;
  }, 0);
  dragGhost.classList.remove("is-dragging");
  dragGhost.innerHTML = "";
  portraitStage.classList.remove("is-dragging");
  faceTarget.classList.remove("is-hover");
  dragState = null;
}

function placeAccessory(type, dropPoint = null) {
  wornAccessories
    .querySelector(`.worn-accessory--${type}`)
    ?.remove();
  const accessory = document.createElement("div");
  accessory.className = `worn-accessory worn-accessory--${type}`;
  accessory.appendChild(createAccessoryArt(type));

  if (dropPoint) {
    const frameRect = portraitFrame.getBoundingClientRect();
    const left = Math.max(4, Math.min(96, ((dropPoint.x - frameRect.left) / frameRect.width) * 100));
    const top = Math.max(-10, Math.min(96, ((dropPoint.y - frameRect.top) / frameRect.height) * 100));
    accessory.style.left = `${left}%`;
    accessory.style.top = `${top}%`;
    accessory.style.transform =
      type === "hat"
        ? "translate(-50%, -50%) rotate(-4deg)"
        : "translate(-50%, -50%) rotate(1deg)";
  }

  wornAccessories.appendChild(accessory);
  placedAccessories.add(type);
  document
    .querySelector(`.sticker-card[data-accessory="${type}"]`)
    ?.classList.add("is-used");
  updateMakeoverProgress();
}

function updateMakeoverProgress() {
  makeoverStatus.textContent = `${placedAccessories.size} / 2 已穿戴`;
  const isComplete = placedAccessories.size === 2;
  stepComplete.classList.toggle("is-visible", isComplete);
  cakeSection.classList.toggle("is-visible", isComplete);
  cakeSection.setAttribute("aria-hidden", String(!isComplete));

  if (isComplete) {
    showToast("今日造型完成，电子蛋糕正在加载。");
    window.setTimeout(() => {
      cakeSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 450);
  }
}

stickerCards.forEach((card) => {
  card.addEventListener("pointerdown", (event) => startAccessoryDrag(event, card));
  card.addEventListener("pointermove", (event) => {
    if (dragState?.pointerId === event.pointerId) {
      moveAccessoryGhost(event.clientX, event.clientY);
    }
  });
  card.addEventListener("pointerup", endAccessoryDrag);
  card.addEventListener("pointercancel", () => {
    dragGhost.classList.remove("is-dragging");
    dragGhost.innerHTML = "";
    portraitStage.classList.remove("is-dragging");
    faceTarget.classList.remove("is-hover");
    dragState = null;
  });
  card.addEventListener("click", (event) => {
    if (suppressStickerClick || event.detail !== 0) return;
    placeAccessory(card.dataset.accessory);
  });
});

resetMakeoverButton.addEventListener("click", () => {
  wornAccessories.innerHTML = "";
  placedAccessories.clear();
  stickerCards.forEach((card) => card.classList.remove("is-used"));
  electricCandles.forEach((candle) => candle.classList.remove("is-lit"));
  electricCake.classList.remove("is-complete");
  cakeSection.classList.remove("is-visible");
  cakeSection.setAttribute("aria-hidden", "true");
  birthdayMessage.classList.remove("is-visible");
  cakeStatus.textContent = "已点亮 0 / 3";
  cakeStatus.classList.remove("is-complete");
  updateMakeoverProgress();
});

// Electronic cake and synthesized Happy Birthday melody
function updateElectricCandles() {
  const litCount = electricCandles.filter((candle) =>
    candle.classList.contains("is-lit"),
  ).length;
  cakeStatus.textContent = `已点亮 ${litCount} / 3`;
  if (litCount !== 3) return;

  electricCake.classList.add("is-complete");
  cakeStatus.textContent = "全部点亮 · 愿望正在起飞";
  cakeStatus.classList.add("is-complete");
  birthdayMessage.classList.add("is-visible");
  launchConfetti(110);
  playBirthdaySong();
}

electricCandles.forEach((candle) => {
  candle.addEventListener("click", () => {
    if (candle.classList.contains("is-lit")) return;
    candle.classList.add("is-lit");
    updateElectricCandles();
  });
});

const noteFrequencies = {
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

const happyBirthdayMelody = [
  ["G4", 0.7], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 1.8],
  ["G4", 0.7], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 1.8],
  ["G4", 0.7], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 1.8],
  ["F5", 0.7], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2.2],
];

function scheduleTone(context, frequency, startTime, duration, volume = 0.12) {
  const oscillator = context.createOscillator();
  const overtone = context.createOscillator();
  const gain = context.createGain();
  const overtoneGain = context.createGain();
  oscillator.type = "triangle";
  overtone.type = "sine";
  oscillator.frequency.value = frequency;
  overtone.frequency.value = frequency * 2;
  overtoneGain.gain.value = 0.16;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(volume * 0.55, startTime + duration * 0.58);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(gain);
  overtone.connect(overtoneGain).connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  overtone.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
  overtone.stop(startTime + duration + 0.05);
}

async function playBirthdaySong() {
  // The birthday melody takes over completely until it finishes.
  window.clearTimeout(birthdayCompletionTimer);
  birthdayCompletionPending = true;
  backgroundMusic.pause();
  backgroundMusic.currentTime = 0;

  try {
    birthdaySongAudio.currentTime = 0;
    birthdaySongAudio.volume = 0.72;
    await birthdaySongAudio.play();
    return;
  } catch (error) {
    // Use the Web Audio arrangement as a second path on browsers with restrictions.
  }

  try {
    const context = getAudioContext();
    await context.resume();
    const beat = 0.38;
    let cursor = context.currentTime + 0.12;
    let totalDuration = 0;
    happyBirthdayMelody.forEach(([note, beats]) => {
      const duration = Math.max(0.12, beats * beat * 0.92);
      scheduleTone(context, noteFrequencies[note], cursor, duration);
      cursor += beats * beat;
      totalDuration = (cursor - context.currentTime) * 1000;
    });
    birthdayCompletionTimer = window.setTimeout(
      finishBirthdayCelebration,
      totalDuration + 350,
    );
  } catch (error) {
    showToast("浏览器暂时没有播放声音，请检查声音权限。");
  }
}

function finishBirthdayCelebration() {
  if (!birthdayCompletionPending) return;
  birthdayCompletionPending = false;
  window.clearTimeout(birthdayCompletionTimer);
  showHome();
  playBackgroundMusic();
  window.setTimeout(() => {
    showToast("生日快乐歌播放完毕，天外来物继续陪你。");
  }, 450);
}

birthdaySongAudio.addEventListener("ended", finishBirthdayCelebration);
replayBirthdaySong.addEventListener("click", playBirthdaySong);

// Pastel confetti
function launchConfetti(count = 90) {
  if (reducedMotion) return;
  const colors = ["#efb5cb", "#c86e96", "#bba9e8", "#7e68b4", "#ffe9b6", "#ffffff", "#b7e3e3"];
  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--y", `${-10 - Math.random() * 18}%`);
    piece.style.setProperty("--w", `${4 + Math.random() * 6}px`);
    piece.style.setProperty("--h", `${7 + Math.random() * 12}px`);
    piece.style.setProperty("--radius", Math.random() > 0.7 ? "50%" : "1px");
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
    piece.style.setProperty("--spin", `${Math.random() * 1000 - 500}deg`);
    piece.style.setProperty("--duration", `${3 + Math.random() * 2.4}s`);
    piece.style.setProperty("--delay", `${Math.random() * 1.1}s`);
    confettiLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 6500);
  }
}

// Tiny pastel star field for the unlocked universe
const starCanvas = document.querySelector("#pixel-stars");
const starContext = starCanvas.getContext("2d");
let pixelStars = [];
let starFrame;
let starStarted = false;

function resizePixelStars() {
  if (!starStarted) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  starCanvas.width = Math.floor(window.innerWidth * ratio);
  starCanvas.height = Math.floor(window.innerHeight * ratio);
  starCanvas.style.width = `${window.innerWidth}px`;
  starCanvas.style.height = `${window.innerHeight}px`;
  starContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(150, Math.floor((window.innerWidth * window.innerHeight) / 11000));
  pixelStars = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() > 0.9 ? 3 : 1.5,
    alpha: Math.random() * 0.4 + 0.15,
    phase: Math.random() * Math.PI * 2,
    speed: 0.0005 + Math.random() * 0.001,
  }));
}

function drawPixelStars(timestamp = 0) {
  starContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pixelStars.forEach((star) => {
    const alpha = reducedMotion
      ? star.alpha
      : star.alpha * (0.65 + Math.sin(timestamp * star.speed + star.phase) * 0.35);
    starContext.fillStyle = `rgba(174, 138, 194, ${Math.max(0.06, alpha)})`;
    starContext.fillRect(star.x, star.y, star.size, star.size);
  });
  if (!reducedMotion) starFrame = requestAnimationFrame(drawPixelStars);
}

function startPixelStars() {
  if (starStarted) return;
  starStarted = true;
  resizePixelStars();
  drawPixelStars();
}

let starResizeTimer;
window.addEventListener("resize", () => {
  if (!starStarted) return;
  window.clearTimeout(starResizeTimer);
  starResizeTimer = window.setTimeout(() => {
    cancelAnimationFrame(starFrame);
    resizePixelStars();
    drawPixelStars();
  }, 140);
});

applyPersonalization();
renderMapPins();
renderLocationDirectory();
body.dataset.theme = "cream";
window.requestAnimationFrame(drawGlobeFrame);

let globeResizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(globeResizeTimer);
  globeResizeTimer = window.setTimeout(resizeGlobe, 120);
});
