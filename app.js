// Cherry is Love — Interactive Christmas Letter Gift Logic

// ==========================================================================
// Theme Management (Snowy Dark <-> Cherry Light)
// ==========================================================================
const THEME_KEY = "cherry-is-love-theme";
const LEGACY_THEME_KEY = "snow-cherry-theme";
const FAV_KEY = "cherry-is-love-favorites";
const SEEN_KEY = "cherry-is-love-unwrapped";

const root = document.documentElement;
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById("theme-toggle");
const themeToggleLabel = document.getElementById("theme-toggle-label");

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
  } catch {
    return null;
  }
}

function getActiveTheme() {
  return root.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  if (themeMeta) themeMeta.content = persist ? theme : "light dark";
  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }
  const isDark = theme === "dark";
  themeToggleLabel.textContent = isDark ? "❄️ Snowy Dark" : "🍒 Cherry Light";
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to Cherry Light theme" : "Switch to Snowy Dark theme"
  );
  resetParticles();
}

themeToggleBtn?.addEventListener("click", () => {
  applyTheme(getActiveTheme() === "dark" ? "light" : "dark", true);
});

window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener("change", (e) => {
  if (!readStoredTheme()) applyTheme(e.matches ? "dark" : "light", false);
});

// ==========================================================================
// Sealed Christmas Envelope Opening
// ==========================================================================
const envelopeStage = document.getElementById("envelope-stage");
const envelopeEl = document.getElementById("christmas-envelope");
const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const giftContent = document.getElementById("gift-content");
const replayEnvelopeBtn = document.getElementById("replay-envelope-btn");

function revealGift(immediate = false) {
  if (immediate) {
    root.dataset.opened = "1";
    envelopeStage.classList.add("is-hidden");
    giftContent.classList.remove("is-hidden");
    return;
  }
  envelopeEl.classList.add("is-opening");
  spawnBurst(26);
  setTimeout(() => {
    root.dataset.opened = "1";
    envelopeStage.classList.add("is-hidden");
    giftContent.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 680);
}

openEnvelopeBtn?.addEventListener("click", () => revealGift(false));

replayEnvelopeBtn?.addEventListener("click", () => {
  delete root.dataset.opened;
  envelopeEl.classList.remove("is-opening");
  giftContent.classList.add("is-hidden");
  envelopeStage.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if (root.dataset.opened === "1") {
  revealGift(true);
}

// ==========================================================================
// State: Chapter, Index, View Mode, Favorites, Unwrapped Tracker
// ==========================================================================
function loadSet(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch {}
}

const favorites = loadSet(FAV_KEY);
const unwrapped = loadSet(SEEN_KEY);

let activeChapter = CHAPTERS[0].id;
let activeIndex = 0;
let viewMode = "stage"; // "stage" | "grid"

function getChapterMoments(chapterId) {
  if (chapterId === "favorites") {
    return MOMENTS.filter((m) => favorites.has(m.id));
  }
  return MOMENTS.filter((m) => m.chapter === chapterId);
}

function getChapterMeta(chapterId) {
  if (chapterId === "favorites") {
    return { id: "favorites", label: "Saved Favorites", icon: "❤️", intro: "The moments you kept closest to your heart." };
  }
  return CHAPTERS.find((ch) => ch.id === chapterId) || CHAPTERS[0];
}

// ==========================================================================
// Render Chapter Tabs, Stage Card, and Chapter Grid
// ==========================================================================
const chapterTabsEl = document.getElementById("chapter-tabs");
const chapterIntroEl = document.getElementById("chapter-intro");
const chapterProgressEl = document.getElementById("chapter-progress");
const cardStageWrap = document.getElementById("card-stage-wrap");
const cardStageEl = document.getElementById("card-stage");
const stageDotsEl = document.getElementById("stage-dots");
const chapterGridEl = document.getElementById("chapter-grid");
const prevBtn = document.getElementById("prev-card-btn");
const nextBtn = document.getElementById("next-card-btn");
const viewBtns = document.querySelectorAll(".view-btn");

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderChapterTabs() {
  const tabs = [...CHAPTERS];
  if (favorites.size > 0 || activeChapter === "favorites") {
    tabs.push({ id: "favorites", label: "Favorites", icon: "❤️" });
  }

  chapterTabsEl.innerHTML = tabs
    .map((ch) => {
      const count = getChapterMoments(ch.id).length;
      const isActive = ch.id === activeChapter;
      return (
        '<button type="button" class="chapter-tab' + (isActive ? " is-active" : "") + '" ' +
        'data-chapter="' + ch.id + '" role="tab" aria-selected="' + isActive + '">' +
        ch.icon + " " + escapeHtml(ch.label) + ' <span class="tab-count">' + count + "</span></button>"
      );
    })
    .join("");

  chapterTabsEl.querySelectorAll(".chapter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeChapter = btn.dataset.chapter;
      activeIndex = 0;
      renderReader();
    });
  });
}

function renderChatBubble(msg) {
  const isJin = msg.from === "jin";
  const senderLabel = isJin ? "❄️ Jin" : "🍒 Cherry";
  const hasText = Boolean(msg.text && msg.text.trim());
  const replyHtml = msg.replyTo
    ? '<div class="reply-quote">' +
        '<span class="reply-quote-sender">' + (msg.replyTo.from === "jin" ? "Jin" : "Cherry") + "</span>" +
        '<span class="reply-quote-text">' + escapeHtml(msg.replyTo.text) + "</span>" +
      "</div>"
    : "";

  let mediaHtml = "";
  if (msg.media) {
    const alt = escapeHtml(msg.media.alt || "Chat reaction");
    if (msg.media.type === "video") {
      mediaHtml =
        '<button type="button" class="chat-media-btn" data-media-type="video" data-media-src="' + escapeHtml(msg.media.src) + '" data-media-alt="' + alt + '" aria-label="Expand GIF: ' + alt + '">' +
          '<video src="' + escapeHtml(msg.media.src) + '" autoplay loop muted playsinline preload="metadata"></video>' +
        "</button>";
    } else {
      mediaHtml =
        '<button type="button" class="chat-media-btn" data-media-type="image" data-media-src="' + escapeHtml(msg.media.src) + '" data-media-alt="' + alt + '" aria-label="Expand photo: ' + alt + '">' +
          '<img src="' + escapeHtml(msg.media.src) + '" alt="' + alt + '" loading="lazy">' +
        "</button>";
    }
  }

  return (
    '<div class="chat-row ' + (isJin ? "from-jin" : "from-cherry") + '">' +
      '<div class="chat-bubble' + (!hasText && msg.media ? " media-only" : "") + '">' +
        '<div class="chat-head">' +
          '<span class="chat-sender">' + senderLabel + "</span>" +
          (msg.time ? '<span class="chat-time">' + escapeHtml(msg.time) + "</span>" : "") +
        "</div>" +
        replyHtml +
        (hasText ? '<p class="chat-text">' + escapeHtml(msg.text) + "</p>" : "") +
        mediaHtml +
      "</div>" +
    "</div>"
  );
}

function renderReader() {
  renderChapterTabs();
  const list = getChapterMoments(activeChapter);
  const meta = getChapterMeta(activeChapter);
  chapterIntroEl.textContent = meta.intro;

  if (!list.length) {
    chapterProgressEl.textContent = "No saved favorites yet";
    cardStageEl.innerHTML = '<article class="keepsake-card"><p class="remark-text">Tap the heart on any memory to keep it right here.</p></article>';
    stageDotsEl.innerHTML = "";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    chapterGridEl.innerHTML = "";
    return;
  }

  if (activeIndex >= list.length) activeIndex = list.length - 1;
  if (activeIndex < 0) activeIndex = 0;

  const current = list[activeIndex];
  unwrapped.add(current.id);
  saveSet(SEEN_KEY, unwrapped);

  chapterProgressEl.textContent =
    "Memory " + (activeIndex + 1) + " of " + list.length + " · " + unwrapped.size + " of " + MOMENTS.length + " unwrapped";

  // Stage view
  const chMeta = getChapterMeta(current.chapter);
  const isFaved = favorites.has(current.id);

  cardStageEl.innerHTML =
    '<article class="keepsake-card" data-id="' + current.id + '">' +
      '<div class="card-top-row">' +
        '<div class="card-top-left">' +
          '<span class="mood-badge">' + chMeta.icon + " " + escapeHtml(chMeta.label) + "</span>" +
          '<span class="moment-date">' + escapeHtml(current.date) + "</span>" +
        "</div>" +
        '<button type="button" class="fav-btn' + (isFaved ? " is-faved" : "") + '" id="card-fav-btn" aria-pressed="' + isFaved + '">' +
          (isFaved ? "❤️ Kept in Favorites" : "🤍 Keep Memory") +
        "</button>" +
      "</div>" +
      '<h3 class="moment-title">' + escapeHtml(current.title) + "</h3>" +
      '<div class="chat-thread">' + current.messages.map(renderChatBubble).join("") + "</div>" +
      '<div class="moment-remark">' +
        '<span class="remark-label">✦ Jin’s Margin Note</span>' +
        '<p class="remark-text">' + escapeHtml(current.remark) + "</p>" +
      "</div>" +
    "</article>";

  // Bind favorite button
  document.getElementById("card-fav-btn")?.addEventListener("click", () => {
    if (favorites.has(current.id)) favorites.delete(current.id);
    else favorites.add(current.id);
    saveSet(FAV_KEY, favorites);
    renderReader();
  });

  // Bind media lightbox triggers
  cardStageEl.querySelectorAll(".chat-media-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openMediaLightbox(btn.dataset.mediaType, btn.dataset.mediaSrc, btn.dataset.mediaAlt);
    });
  });

  // Dots & Nav
  prevBtn.disabled = activeIndex === 0;
  nextBtn.disabled = activeIndex === list.length - 1;

  stageDotsEl.innerHTML = list
    .map(
      (item, idx) =>
        '<button type="button" class="stage-dot' + (idx === activeIndex ? " is-active" : "") + '" ' +
        'data-idx="' + idx + '" aria-label="Go to ' + escapeHtml(item.title) + '"></button>'
    )
    .join("");

  stageDotsEl.querySelectorAll(".stage-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      activeIndex = Number(dot.dataset.idx);
      renderReader();
    });
  });

  // Chapter overview grid
  chapterGridEl.innerHTML = list
    .map((item, idx) => {
      const hasGif = item.messages.some((m) => m.media);
      const firstLine = item.messages.find((m) => m.text)?.text || "";
      return (
        '<button type="button" class="overview-tile" data-idx="' + idx + '">' +
          '<div class="overview-tile-top">' +
            "<span>" + escapeHtml(item.date) + "</span>" +
            "<span>" + (hasGif ? "🎞️ GIF / Media" : "💬 Exchange") + (favorites.has(item.id) ? " · ❤️" : "") + "</span>" +
          "</div>" +
          '<div class="overview-tile-title">' + escapeHtml(item.title) + "</div>" +
          '<p class="overview-tile-preview">' + escapeHtml(firstLine) + "</p>" +
        "</button>"
      );
    })
    .join("");

  chapterGridEl.querySelectorAll(".overview-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      activeIndex = Number(tile.dataset.idx);
      setViewMode("stage");
      renderReader();
    });
  });

  // Apply view mode visibility
  cardStageWrap.hidden = viewMode !== "stage";
  chapterGridEl.hidden = viewMode !== "grid";
}

function setViewMode(mode) {
  viewMode = mode;
  viewBtns.forEach((b) => {
    const active = b.dataset.view === mode;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  cardStageWrap.hidden = viewMode !== "stage";
  chapterGridEl.hidden = viewMode !== "grid";
}

viewBtns.forEach((b) => b.addEventListener("click", () => setViewMode(b.dataset.view)));

prevBtn?.addEventListener("click", () => {
  if (activeIndex > 0) { activeIndex--; renderReader(); }
});

nextBtn?.addEventListener("click", () => {
  const list = getChapterMoments(activeChapter);
  if (activeIndex < list.length - 1) { activeIndex++; renderReader(); }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (root.dataset.opened !== "1" || viewMode !== "stage") return;
  if (document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowLeft" && activeIndex > 0) { activeIndex--; renderReader(); }
  if (e.key === "ArrowRight") {
    const list = getChapterMoments(activeChapter);
    if (activeIndex < list.length - 1) { activeIndex++; renderReader(); }
  }
});

// Touch swipe on mobile
let touchStartX = 0;
cardStageEl?.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
cardStageEl?.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) < 48) return;
  const list = getChapterMoments(activeChapter);
  if (dx < 0 && activeIndex < list.length - 1) { activeIndex++; renderReader(); }
  else if (dx > 0 && activeIndex > 0) { activeIndex--; renderReader(); }
}, { passive: true });

// ==========================================================================
// Interactive Dictionary
// ==========================================================================
const dictChipsEl = document.getElementById("dictionary-chips");
const dictCardEl = document.getElementById("dictionary-card");
const dictTermEl = document.getElementById("dict-term");
const dictMeaningEl = document.getElementById("dict-meaning");
let openTerm = null;

function renderDictionary() {
  dictChipsEl.innerHTML = DICTIONARY.map(
    (d) => '<button type="button" class="dict-chip" data-term="' + escapeHtml(d.term) + '">' + escapeHtml(d.term) + "</button>"
  ).join("");

  dictChipsEl.querySelectorAll(".dict-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const term = chip.dataset.term;
      if (openTerm === term) {
        openTerm = null;
        dictCardEl.hidden = true;
        chip.classList.remove("is-open");
        return;
      }
      openTerm = term;
      const entry = DICTIONARY.find((d) => d.term === term);
      dictChipsEl.querySelectorAll(".dict-chip").forEach((c) => c.classList.toggle("is-open", c === chip));
      dictTermEl.textContent = entry.term;
      dictMeaningEl.textContent = entry.meaning;
      dictCardEl.hidden = false;
    });
  });
}

// ==========================================================================
// Interactive 6 Handmade Letters Modal
// ==========================================================================
const lettersGridEl = document.getElementById("letters-grid");
const letterModal = document.getElementById("letter-modal");

function renderLetters() {
  lettersGridEl.innerHTML = LETTERS.map(
    (l, i) =>
      '<button type="button" class="letter-tile" data-letter-idx="' + i + '">' +
        '<span class="letter-icon" aria-hidden="true">' + l.icon + "</span>" +
        '<span class="letter-date">' + escapeHtml(l.date) + "</span>" +
        '<h3 class="letter-name">' + escapeHtml(l.title) + "</h3>" +
        '<p class="letter-note">' + escapeHtml(l.teaser) + "</p>" +
        '<span class="letter-cta">Open excerpt →</span>' +
      "</button>"
  ).join("");

  lettersGridEl.querySelectorAll(".letter-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const l = LETTERS[Number(tile.dataset.letterIdx)];
      document.getElementById("modal-letter-icon").textContent = l.icon;
      document.getElementById("modal-letter-date").textContent = l.date;
      document.getElementById("modal-letter-title").textContent = l.title;
      document.getElementById("modal-letter-excerpt").textContent = "“" + l.excerpt + "”";
      document.getElementById("modal-letter-note").textContent = "— " + l.jinNote;
      letterModal.showModal();
    });
  });
}

document.getElementById("close-letter-modal")?.addEventListener("click", () => letterModal.close());
letterModal?.addEventListener("click", (e) => { if (e.target === letterModal) letterModal.close(); });

// ==========================================================================
// Media Lightbox Modal
// ==========================================================================
const mediaModal = document.getElementById("media-modal");
const mediaModalSlot = document.getElementById("media-modal-slot");
const mediaModalCaption = document.getElementById("media-modal-caption");

function openMediaLightbox(type, src, alt) {
  if (type === "video") {
    mediaModalSlot.innerHTML = '<video src="' + escapeHtml(src) + '" autoplay loop muted playsinline controls></video>';
  } else {
    mediaModalSlot.innerHTML = '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '">';
  }
  mediaModalCaption.textContent = alt || "";
  mediaModal.showModal();
}

document.getElementById("close-media-modal")?.addEventListener("click", () => {
  mediaModal.close();
  mediaModalSlot.innerHTML = "";
});
mediaModal?.addEventListener("click", (e) => {
  if (e.target === mediaModal) {
    mediaModal.close();
    mediaModalSlot.innerHTML = "";
  }
});

// ==========================================================================
// Christmas Hug Button + Hidden P.S.
// ==========================================================================
const hugBtn = document.getElementById("hug-btn");
const secretPs = document.getElementById("secret-ps");

hugBtn?.addEventListener("click", () => {
  spawnBurst(34);
  hugBtn.textContent = "🫂 Christmas Hug Sent! ❄️🍒";
  secretPs.hidden = false;
});

// ==========================================================================
// Ambient Canvas: Snowflakes (Snowy Dark) & Cherry Petals (Cherry Light)
// ==========================================================================
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas?.getContext("2d");
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let particles = [];
let burstParticles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle(randomY = false) {
  const isDark = getActiveTheme() === "dark";
  return {
    x: Math.random() * window.innerWidth,
    y: randomY ? Math.random() * window.innerHeight : -16,
    r: isDark ? 1.4 + Math.random() * 2.8 : 3.5 + Math.random() * 4.5,
    vy: isDark ? 0.35 + Math.random() * 0.72 : 0.45 + Math.random() * 0.72,
    vx: (Math.random() - 0.5) * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    opacity: isDark ? 0.25 + Math.random() * 0.45 : 0.22 + Math.random() * 0.3,
  };
}

function spawnBurst(n) {
  if (!canvas || !ctx || prefersReducedMotion?.matches) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 1.6 + Math.random() * 4.2;
    burstParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.2,
      r: 3 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.08,
      life: 1,
    });
  }
}

function resetParticles() {
  if (!canvas || !ctx) return;
  resizeCanvas();
  const count = Math.min(48, Math.max(22, Math.floor(window.innerWidth / 28)));
  particles = Array.from({ length: count }, () => createParticle(true));
}

function drawFrame() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = getActiveTheme() === "dark";

  for (const p of particles) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.angle) * 0.25;
    p.angle += p.spin;
    if (p.y > canvas.height + 20) { p.y = -16; p.x = Math.random() * canvas.width; }
    if (p.x > canvas.width + 20) p.x = -20;
    if (p.x < -20) p.x = canvas.width + 20;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.globalAlpha = p.opacity;
    if (isDark) {
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(p.angle);
      ctx.fillStyle = "#f472b6";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = burstParticles.length - 1; i >= 0; i--) {
    const b = burstParticles[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.06;
    b.angle += b.spin;
    b.life -= 0.016;
    if (b.life <= 0) { burstParticles.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.globalAlpha = b.life * 0.85;
    ctx.rotate(b.angle);
    ctx.fillStyle = isDark ? "#bae6fd" : "#f43f5e";
    ctx.beginPath();
    ctx.ellipse(0, 0, b.r, b.r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(drawFrame);
}

window.addEventListener("resize", resizeCanvas);

// Initialize
applyTheme(getActiveTheme(), false);
renderDictionary();
renderReader();
renderLetters();

if (canvas && ctx && !prefersReducedMotion?.matches) {
  resetParticles();
  drawFrame();
}
