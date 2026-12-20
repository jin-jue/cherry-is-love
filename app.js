// Snow & Cherry — Christmas Keepsake Card (May – Dec 2026)

const MOOD_META = {
  meaningful: { label: "Meaningful", icon: "🕊️" },
  sweet: { label: "Sweet", icon: "🌸" },
  playful: { label: "Playful", icon: "😆" },
  caring: { label: "Caring", icon: "🫂" },
  thoughtful: { label: "Thoughtful", icon: "💌" },
};

const MOMENTS = [
  // MEANINGFUL (4)
  {
    id: "grace-over-guilt",
    mood: "meaningful",
    date: "May 11, 2026",
    title: "Grace Over Guilt",
    messages: [
      {
        from: "jin",
        text: "I am not defined by my past, mistakes, and guilt... But by God's grace and love for me. 🥺💯\nThank you so much, my Lord, and to you, my Cherry 🌸🍒\nI will remember this day ✨",
      },
    ],
    remark: "Five days into talking and already dropping a core memory that deserves to be framed.",
  },
  {
    id: "surviving-heavy-days",
    mood: "meaningful",
    date: "May 18, 2026",
    title: "Surviving Another Day",
    messages: [
      {
        from: "cherry",
        text: "thank you for surviving another day, jin. today was heavy, but you made it through! He’s proud of you, and honestly, so am i! 🤗",
      },
    ],
    remark: "Short enough to fit on a sticky note, heavy-lifting enough to carry a whole week.",
  },
  {
    id: "deepening-faith",
    mood: "meaningful",
    date: "June 30, 2026",
    title: "One Step at a Time",
    messages: [
      {
        from: "cherry",
        text: "you’re doing very well, and i’m truly grateful and haaAapy to see how Jesus is working in your life. 🌼✨\nlet’s keep seeking Him, omki? but of course.. one step at a time. ⏰🍃\nFIGHTING! 🍒🌸",
      },
    ],
    remark: "Gentle cheerleader energy + spiritual accountability = undefeated combo. Omki?",
  },
  {
    id: "healing-presence",
    mood: "meaningful",
    date: "November 22, 2026",
    title: "A Healing Presence",
    messages: [
      {
        from: "cherry",
        text: "na-appreciate ko lang... and yeah, parang nakaka-heal lang din ang presence mo. nd just really happy, knowing na someone could spend time talking sa ’kin 😄✌🏻",
      },
      {
        from: "jin",
        text: "🍒🌸✨",
      },
    ],
    remark: "Midnight honesty hits different—some people really do feel like a deep breath.",
  },

  // SWEET (4)
  {
    id: "day-one-compliment",
    mood: "sweet",
    date: "May 6, 2026",
    title: "Smooth on Day One",
    messages: [
      {
        from: "jin",
        text: "Kahit sa picture ba naman, you look so sweet and lovely 🌸",
      },
      {
        from: "cherry",
        text: "hahaha cute naman, “sa imong tanan”? 😭",
      },
    ],
    remark: "Bold opening move on Day 1—immediately countered by a Bisaya grammar check.",
  },
  {
    id: "ohayo-kakkoii",
    mood: "sweet",
    date: "June 24, 2026",
    title: "Rainy Morning, Office Fit",
    messages: [
      {
        from: "jin",
        text: "Maulang umaga sa imoha ✨ Amping always! 😚 Mago-office ulit ako today 😊",
      },
      {
        from: "cherry",
        text: "hai, ohayōgozaimasu, kakkoii 👨🏻‍🦱👔",
      },
    ],
    remark: "One quick office update and suddenly we’re in a slice-of-life anime.",
  },
  {
    id: "kyot-saved",
    mood: "sweet",
    date: "July 7, 2026",
    title: "“Kyot Sha Konyareh”",
    messages: [
      {
        from: "cherry",
        text: "’di ko kaya mag-smile na naka-squint ang mga mata. nagmumukha akong ewan 😆 kaya ito na lang\nkyot sha konyareh 🤦🏻‍♀️😆",
      },
      {
        from: "jin",
        text: "Saved 😊",
      },
    ],
    remark: "Zero hesitation. One word. Straight to the favorites folder.",
  },
  {
    id: "kilig-kay-cherry",
    mood: "sweet",
    date: "November 21, 2026",
    title: "Clear Priorities",
    messages: [
      {
        from: "jin",
        text: "Nakakastress din pala kapag walang ginagawa pero pinapasahod 😆\n...\nMas kilig at happy pa din ako kay Cherry 🍒🌸 😁",
      },
    ],
    remark: "Getting paid to chill is nice, sure—still loses to Cherry by a landslide.",
  },

  // PLAYFUL (4)
  {
    id: "bisaya-101",
    mood: "playful",
    date: "May 7, 2026",
    title: "Bisaya 101 & Punctuation Praise",
    messages: [
      {
        from: "cherry",
        text: "if ako lang babatiin mo, “maayong buntag sa imoha.” but if you wanna bati me at kunyare mga kasama ko, pwede mo sabihin, “maayong buntag sa inyong tanan.” 😁☺",
      },
      {
        from: "cherry",
        text: "unang napansin ko talaga ’yong tamang paggamit mo ng capitalization at punctuation marks hahaha... tsaka wala pa ai sa generation niyo 😆",
      },
    ],
    remark: "Free Bisaya tutoring, a compliment on proper grammar, AND a gentle age roast—all in twelve minutes.",
  },
  {
    id: "alarmo-uninstall",
    mood: "playful",
    date: "July 7, 2026",
    title: "The 5-Second Alarmo Review",
    messages: [
      {
        from: "cherry",
        text: "triny ko siya ngayon lang ba.. napatayo talaga ako nang wala sa oras. in-uninstall ko rin siya after hahahaha\nnice ’tong app na ’to kasi may mission siyang papagawa sa’yo before mo ma-off ang alarm mo 😆",
      },
    ],
    remark: "5-star recommendation: “Works way too well, immediately deleted.”",
  },
  {
    id: "multiple-choice-masterclass",
    mood: "playful",
    date: "November 11, 2026",
    title: "Multiple-Choice Guessing Masterclass",
    messages: [
      {
        from: "jin",
        text: "Tingin ko ito yung mga dapat mong i-check: 1. Yung pinaka mahabang sentence 2. Yung unang sagot na pumasok sa isip mo 3. Yung pinakarelated sa tanong 4. Sagutan agad yung confident ka 5. Sleep well before exam.",
      },
    ],
    remark: "Starts with chaotic guessing folklore, finishes with actual neuroscience. Respect the range.",
  },
  {
    id: "live-caroling",
    mood: "playful",
    date: "November 21–22, 2026",
    title: "Live Caroling Negotiations",
    messages: [
      {
        from: "cherry",
        text: "magaling ako mamasko before, during pandemic. ewan ko na lang ngayon 😆 pa-practice pa ako para perfect performance ko sa susunod na mag-call tayo",
      },
      {
        from: "jin",
        text: "Kahit hindi kana magpraktis, aabutan pa din naman kita ng pamasko o candy 😆",
      },
      {
        from: "cherry",
        text: "ay, talaga? may bonus dapat since live ang pangangaroling 😏 wala nang bawian!",
      },
    ],
    remark: "VIP pamasko guaranteed—and yes, this Christmas card officially serves as the receipt.",
  },

  // CARING (4)
  {
    id: "sunday-peace",
    mood: "caring",
    date: "May 11, 2026",
    title: "Worry Turned Into Prayer",
    messages: [
      {
        from: "jin",
        text: "Yep, naghintay ako, pero no worries... It's okay. Nag-worry lang ako sayo ng konti pero I let go of it after I pray for your safety. I'm at peace knowing you're in good hands.",
      },
    ],
    remark: "The greenest flag: trading anxious waiting for quiet trust and a prayer.",
  },
  {
    id: "earthquake-prayers",
    mood: "caring",
    date: "June 10, 2026",
    title: "Through the Shaking Ground",
    messages: [
      {
        from: "jin",
        text: "I'm sooo glad na okay ka at your loved ones 🥹\nHindi ko alam kung ano pang pwede kong gawin aside sa prayers... Thank you, my Lord! Prayer is more than enough.",
      },
    ],
    remark: "Miles apart when the earth shook, yet right beside her in every prayer—and followed up with a whole Letter of Faith.",
  },
  {
    id: "rainy-doble-ingat",
    mood: "caring",
    date: "August 14, 2026",
    title: "Rainy-Day Reminders",
    messages: [
      {
        from: "jin",
        text: "Opo, Manding ko 🥰 doble ingat at binabagalan ko nalang lakad ko 😁 I make sure na kumpleto din po lahat ng gamit ko pag umaalis 😊\nIkaw din po jan kahit di maulan, doble ingat din 😙",
      },
    ],
    remark: "Slow steps, complete bag check, mutual doble ingat—peak soft-spoken care.",
  },
  {
    id: "december-check-in",
    mood: "caring",
    date: "December 7–11, 2026",
    title: "Safe, Smart, Hydrated & Cute",
    messages: [
      {
        from: "jin",
        text: "Seresaaa 🌸✨ Magandang umaga sa imoha! Stay safe, cute, at hydrated lagi 🙂",
      },
      {
        from: "cherry",
        text: "Magandang gabi, Eugene. Ingat ikaw palagi. 🫂",
      },
      {
        from: "jin",
        text: "Ingats din ikaw palagi. Stay safe, smart, at cute 🌸✨",
      },
    ],
    remark: "The official four-part wellness checklist for December. No notes.",
  },

  // THOUGHTFUL (4)
  {
    id: "chicken-curry",
    mood: "thoughtful",
    date: "May 20, 2026",
    title: "Birthday Chicken Curry Club",
    messages: [
      {
        from: "jin",
        text: "Halaa. Same tayo, lalo na pag si Mama din nagluto 🤤😋 Favorite mo talaga sya? Kasi ako, favorite ko talaga ang chicken curry. Pinapaluto ko sya kay Mama tuwing birthday ko 😊",
      },
    ],
    remark: "Finding out you share the exact same comfort dish? Instant soulmate-level food diplomacy.",
  },
  {
    id: "promotion-peace",
    mood: "thoughtful",
    date: "June 2, 2026",
    title: "2:55 AM Gratitude & Congrats",
    messages: [
      {
        from: "cherry",
        text: "thank you dahil finally... soafer happy at peaceful na rin ako ulit : D\nat CONGRATS pala sa promotion mo sa work! soafer deserve mo ’yan, eugene! 🫡 He’s proud of you, and so am i. 🩷✨",
      },
    ],
    remark: "Celebrating your wins at almost 3 AM with full salute energy. That’s real thoughtfulness.",
  },
  {
    id: "home-makeover",
    mood: "thoughtful",
    date: "June 24, 2026",
    title: "Mini Home Makeover Reward",
    messages: [
      {
        from: "jin",
        text: "Congrats pala dahil natapos mo na sa wakas ang iyong mini home makeover 🥳🎉 dahil jan, you deserve some sweet 🧁😊",
      },
    ],
    remark: "Remembering the little milestones and prescribing cupcakes immediately.",
  },
  {
    id: "the-matrix-secret-install",
    mood: "thoughtful",
    date: "September 21, 2026",
    title: "The Secret Matrix Install",
    messages: [
      {
        from: "cherry",
        text: "i used my bro’s phone kanina nung in-install ko ’to, then in-uninstall ko rin nung nagising siya 😭 hihimatayin ako sa ganda ng “the matrix” mo... keneleg den aqo kanina sa profile ko HAHAHAHA. nilagay mo na siya already. 🫵🤭",
      },
      {
        from: "cherry",
        text: "i’m happy that i got to be the first person you shared this with, gudo. you remembered what you promised me—and actually did it. padayon! 💋",
      },
    ],
    remark: "Mission Impossible on her brother’s phone just to test your app—and you put her profile in it first. Unbeatable.",
  },
];

const LETTERS = [
  {
    icon: "🕊️",
    title: "A Letter of Faith",
    date: "June 10, 2026",
    note: "Written right after the earthquake—a steady prayer of protection and peace.",
  },
  {
    icon: "❄️",
    title: "For My Pretty Little Cherry",
    date: "July 2, 2026",
    note: "A cozy letter paired with a little guide on how to craft beautiful letters of her own.",
  },
  {
    icon: "🌙",
    title: "Under the Same Moon",
    date: "Keepsake Edition",
    note: "A quiet promise across the night sky—different cities, same gentle moon overhead.",
  },
  {
    icon: "💗",
    title: "From My Heart to Your Safe Keeping",
    date: "Interactive Card",
    note: "Tap-the-heart interactive keepsake made to be opened slowly, one swipe at a time.",
  },
  {
    icon: "✨",
    title: "Your Words, My Replies",
    date: "Welcome Back",
    note: "A thoughtful welcome-back card answering her words with patience and warmth.",
  },
  {
    icon: "🌸",
    title: "Cherry Blossom Letter to My Manding",
    date: "Blossom Keepsake",
    note: "Petals, softness, and a nickname that stuck through every season of 2026.",
  },
];

// ==========================================================================
// Theme Management (Two-state toggle: Snowy Dark <-> Cherry Light)
// ==========================================================================
const root = document.documentElement;
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById("theme-toggle");
const themeToggleLabel = document.getElementById("theme-toggle-label");
const footerThemeBtn = document.getElementById("footer-theme-btn");

function getActiveTheme() {
  return root.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  if (themeMeta) themeMeta.content = persist ? theme : "light dark";
  if (persist) {
    try {
      localStorage.setItem("snow-cherry-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  const isDark = theme === "dark";
  themeToggleLabel.textContent = isDark ? "❄️ Snowy Dark" : "🍒 Cherry Light";
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to Cherry Light theme" : "Switch to Snowy Dark theme"
  );
  if (footerThemeBtn) {
    footerThemeBtn.textContent = isDark ? "🍒 Try Cherry Light" : "❄️ Try Snowy Dark";
  }
  resetParticles();
}

function toggleTheme() {
  const next = getActiveTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
}

themeToggleBtn?.addEventListener("click", toggleTheme);
footerThemeBtn?.addEventListener("click", toggleTheme);

// React to OS theme changes if user hasn't pinned a choice
const darkMedia = window.matchMedia?.("(prefers-color-scheme: dark)");
darkMedia?.addEventListener("change", (e) => {
  if (!localStorage.getItem("snow-cherry-theme")) {
    applyTheme(e.matches ? "dark" : "light", false);
  }
});

// ==========================================================================
// Render Moments & Letters
// ==========================================================================
const momentsGrid = document.getElementById("moments-grid");
const momentCountEl = document.getElementById("moment-count");
const filterPills = document.querySelectorAll(".filter-pill");
let currentMood = "all";

function renderMoments(mood) {
  currentMood = mood;
  const filtered = mood === "all" ? MOMENTS : MOMENTS.filter((m) => m.mood === mood);

  if (momentCountEl) {
    momentCountEl.textContent =
      mood === "all"
        ? "Showing all " + filtered.length + " keepsake moments"
        : "Showing " + filtered.length + " " + MOOD_META[mood].label.toLowerCase() + " moments";
  }

  momentsGrid.innerHTML = "";
  const frag = document.createDocumentFragment();

  for (const item of filtered) {
    const meta = MOOD_META[item.mood];
    const card = document.createElement("article");
    card.className = "moment-card";
    card.dataset.id = item.id;

    const bubblesHtml = item.messages
      .map((m) => {
        const isJin = m.from === "jin";
        const senderLabel = isJin ? "❄️ Jin" : "🍒 Cherry";
        return (
          '<div class="chat-bubble ' + (isJin ? "from-jin" : "from-cherry") + '">' +
            '<div class="chat-sender">' + senderLabel + "</div>" +
            '<p class="chat-text">' + escapeHtml(m.text) + "</p>" +
          "</div>"
        );
      })
      .join("");

    card.innerHTML =
      '<div class="moment-meta">' +
        '<span class="mood-badge">' + meta.icon + " " + meta.label + "</span>" +
        '<span class="moment-date">' + escapeHtml(item.date) + "</span>" +
      "</div>" +
      '<h3 class="moment-title">' + escapeHtml(item.title) + "</h3>" +
      '<div class="chat-thread">' + bubblesHtml + "</div>" +
      '<div class="moment-remark">' +
        '<span class="remark-mark" aria-hidden="true">✦</span>' +
        '<p class="remark-text">' + escapeHtml(item.remark) + "</p>" +
      "</div>";
    frag.appendChild(card);
  }

  momentsGrid.appendChild(frag);
}

function renderLetters() {
  const lettersGrid = document.getElementById("letters-grid");
  if (!lettersGrid) return;
  lettersGrid.innerHTML = LETTERS.map(
    (l) =>
      '<article class="letter-tile">' +
        '<span class="letter-icon" aria-hidden="true">' + l.icon + "</span>" +
        '<span class="letter-date">' + escapeHtml(l.date) + "</span>" +
        '<h3 class="letter-name">' + escapeHtml(l.title) + "</h3>" +
        '<p class="letter-note">' + escapeHtml(l.note) + "</p>" +
      "</article>"
  ).join("");
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const mood = pill.dataset.mood || "all";
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });
    renderMoments(mood);
  });
});

// Highlight a random moment button
document.getElementById("shuffle-btn")?.addEventListener("click", () => {
  if (currentMood !== "all") {
    const allPill = document.querySelector('.filter-pill[data-mood="all"]');
    allPill?.click();
  }
  const cards = Array.from(document.querySelectorAll(".moment-card"));
  if (!cards.length) return;
  cards.forEach((c) => c.classList.remove("is-highlighted"));
  const pick = cards[Math.floor(Math.random() * cards.length)];
  pick.classList.add("is-highlighted");
  pick.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ==========================================================================
// Ambient Canvas: Gentle Snowflakes (Snowy Dark) & Cherry Petals (Cherry Light)
// ==========================================================================
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas?.getContext("2d");
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let particles = [];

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
    vy: isDark ? 0.35 + Math.random() * 0.75 : 0.45 + Math.random() * 0.75,
    vx: (Math.random() - 0.5) * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    opacity: isDark ? 0.25 + Math.random() * 0.45 : 0.22 + Math.random() * 0.3,
  };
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

    if (p.y > canvas.height + 20) {
      p.y = -16;
      p.x = Math.random() * canvas.width;
    }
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

  requestAnimationFrame(drawFrame);
}

window.addEventListener("resize", resizeCanvas);

// Initialize
applyTheme(getActiveTheme(), false);
renderMoments("all");
renderLetters();

if (canvas && ctx && !prefersReducedMotion?.matches) {
  resetParticles();
  drawFrame();
}
