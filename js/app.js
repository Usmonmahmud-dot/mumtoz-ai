/* =====================================================
   MUMTOZ AI — STUDIO APPLICATION ENGINE v8.5
   ===================================================== */

const STORAGE_KEY = "mumtoz_ai_state_v2";
const AI_KEY_STORAGE = "mumtoz_ai_gemini_key";

const DEFAULT_LEADERBOARD = [
  { name: "Abdulloh", stars: 145 },
  { name: "Madina", stars: 120 },
  { name: "Bilol", stars: 95 },
  { name: "Zaynab", stars: 72 },
  { name: "Muhammadali", stars: 48 }
];

const AR_LETTERS = ["أ", "ب", "جـ", "د"];

const ICONS = {
  mic: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
  micLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
  pen: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  penLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  book: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  bookLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  game: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>`,
  gameLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>`,
  star: `<svg class="ico ico-sm ico-fill" width="15" height="15" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  flame: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  trophy: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`,
  trophyLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`,
  scholar: `<svg class="ico ico-scholar" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M7.2 6.8C7.8 4.4 9.7 3 12 3s4.2 1.4 4.8 3.8c.5.3.8.9.7 1.5-.1.7-.7 1.2-1.4 1.2H7.9c-.7 0-1.3-.5-1.4-1.2-.1-.6.2-1.2.7-1.5z"/><path d="M8.5 10.2h7v1.6c0 1.2-.4 2.3-1.1 3.2-.6.8-1.5 1.4-2.4 1.6-.9-.2-1.8-.8-2.4-1.6-.7-.9-1.1-2-1.1-3.2v-1.6z" opacity="0.92"/><path d="M4.2 21c.4-2.9 2.9-4.8 6-4.8h3.6c3.1 0 5.6 1.9 6 4.8H4.2z"/></svg>`,
  spark: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
  clock: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  volume: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  refresh: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  check: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  checkCircle: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  help: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  kbd: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/></svg>`,
  bulb: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`,
  headphones: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
  lock: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  zap: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  pause: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  play: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  list: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  grid: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  shuffle: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
  alert: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  globe: `<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  globeLg: `<svg class="ico ico-lg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  info: `<svg class="ico ico-sm" width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
};

function getDateKeyOffset(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getTodayKey() { return getDateKeyOffset(0); }
function getDayNumber() { return Math.floor(Date.now() / 86400000); }

const App = {
  state: {
    name: "",
    theme: "royal-night",
    stars: 0,
    streak: { count: 1, lastDate: "" },
    stats: { speaking: 0, essays: 0, grammarTests: {}, wordleWon: 0, scrambleWon: 0 },
    speakingDone: { A2: [], B1: [], B2: [], C1: [] },
    grammarMistakes: [], // ["testId:qIdx", ...]
    usedEssays: [],
    wordleDaily: {}
  },

  currentView: "dashboard",
  activeGameTab: "wordle",
  timers: [],
  mediaRecorder: null,
  audioChunks: [],
  recordedMime: "audio/webm",
  lastAudioUrl: null,
  dialogOnClose: null,
  lastAiError: "",

  init() {
    if (window.Telegram && window.Telegram.WebApp) {
      try { window.Telegram.WebApp.ready(); window.Telegram.WebApp.expand(); } catch (e) {}
    }

    this.loadState();
    this.updateStreak();
    this.applyTheme(this.state.theme);
    this.bindThemeButtons();
    this.bindWordlePhysicalKeyboard();
    this.bindLoginLogo3DTilt();
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["profile-modal", "ai-modal", "wordle-help-modal", "arabic-info-modal", "scholar-modal", "founder-modal", "app-dialog-modal"].forEach((id) => {
          const el = document.getElementById(id);
          if (el && !el.classList.contains("hidden")) el.classList.add("hidden");
        });
        this.scholarPaused = false;
      }
    });

    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("login-name-input").value.trim();
      if (!val) return;
      this.state.name = val;
      this.updateStreak();
      this.saveState();
      this.showMainApp();
    });

    if (this.state.name) this.showMainApp();
    else {
      document.getElementById("login-screen").classList.remove("hidden");
      document.getElementById("main-app").classList.add("hidden");
    }
  },

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.state = {
          ...this.state,
          ...parsed,
          stats: { ...this.state.stats, ...(parsed.stats || {}) },
          streak: parsed.streak || { count: 1, lastDate: "" },
          speakingDone: parsed.speakingDone || { A2: [], B1: [], B2: [], C1: [] },
          grammarMistakes: Array.isArray(parsed.grammarMistakes) ? parsed.grammarMistakes : [],
          wordleDaily: parsed.wordleDaily || {}
        };
      }
    } catch (e) {}
  },

  saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch (e) {}
    this.updateHeader();
  },

  updateStreak() {
    const today = getTodayKey();
    const yesterday = getDateKeyOffset(-1);
    if (!this.state.streak) this.state.streak = { count: 1, lastDate: today };
    const last = this.state.streak.lastDate;
    if (last === today) return;
    if (last === yesterday) this.state.streak.count = (this.state.streak.count || 0) + 1;
    else this.state.streak.count = 1;
    this.state.streak.lastDate = today;
  },

  clearTimers() {
    this.timers.forEach((t) => clearInterval(t));
    this.timers = [];
  },

  addStars(n) {
    this.state.stars += n;
    this.updateStreak();
    this.saveState();
  },

  getLeaderboard() {
    const list = [...DEFAULT_LEADERBOARD];
    if (this.state.name) list.push({ name: this.state.name, stars: this.state.stars, isMe: true });
    list.sort((a, b) => b.stars - a.stars);
    return list;
  },

  getMyRank() {
    const lb = this.getLeaderboard();
    const idx = lb.findIndex((x) => x.isMe);
    return idx >= 0 ? idx + 1 : lb.length;
  },


  /* ==================== v6.0 CONFETTI, 3D TILT & LIVE AUDIO ==================== */
  launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#F8D299", "#F5B041", "#10B981", "#A78BFA", "#F472B6"];
    const pieces = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(tick);
  },

  bindLoginLogo3DTilt() {
    const stage = document.getElementById("login-logo-stage");
    const img = document.getElementById("login-logo-img");
    if (!stage || !img) return;
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
      img.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    });
    stage.addEventListener("mouseleave", () => {
      img.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  },

  startAudioVisualizer(stream) {
    this.stopAudioVisualizer();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.audioCtx = new AC();
      const src = this.audioCtx.createMediaStreamSource(stream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 32;
      src.connect(this.analyser);
      const data = new Uint8Array(this.analyser.frequencyBinCount);
      const loop = () => {
        if (this.spState.phase !== "recording") { this.stopAudioVisualizer(); return; }
        this.analyser.getByteFrequencyData(data);
        const eq = document.querySelector(".mh-eq-dots");
        if (eq) {
          eq.classList.add("live-audio");
          const bars = eq.querySelectorAll("span");
          bars.forEach((b, idx) => {
            const v = data[idx % data.length] || 0;
            b.style.height = `${Math.max(5, Math.min(26, Math.round((v / 255) * 28)))}px`;
          });
        }
        this.audioVizRaf = requestAnimationFrame(loop);
      };
      this.audioVizRaf = requestAnimationFrame(loop);
    } catch (e) {}
  },

  stopAudioVisualizer() {
    if (this.audioVizRaf) { cancelAnimationFrame(this.audioVizRaf); this.audioVizRaf = null; }
    if (this.audioCtx) { try { this.audioCtx.close(); } catch (e) {} this.audioCtx = null; }
  },


  /* ==================== v7.0 SCHOLARS CAROUSEL & INFO MODALS ==================== */
  scholarIdx: 0,
  scholarPaused: false,

  initScholarsCarousel() {
    this.scholarIdx = 0;
    this.scholarPaused = false;
    const sec = document.getElementById("scholars-section");
    const vp = document.getElementById("scholars-viewport");
    if (!sec || !vp || !window.SCHOLARS_DATA || !window.SCHOLARS_DATA.length) return;

    sec.addEventListener("mouseenter", () => { this.scholarPaused = true; });
    sec.addEventListener("mouseleave", () => { this.scholarPaused = false; });

    let startX = 0;
    vp.addEventListener("touchstart", (e) => {
      this.scholarPaused = true;
      startX = e.touches[0].clientX;
    }, { passive: true });
    vp.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) this.stepScholar(dx < 0 ? 1 : -1);
      setTimeout(() => { this.scholarPaused = false; }, 1200);
    }, { passive: true });

    const t = setInterval(() => {
      if (this.currentView !== "dashboard" || this.scholarPaused) return;
      this.stepScholar(1);
    }, 4000);
    this.timers.push(t);
  },

  goScholar(idx) {
    const total = (window.SCHOLARS_DATA || []).length;
    if (!total) return;
    this.scholarIdx = ((idx % total) + total) % total;
    const track = document.getElementById("scholars-track");
    if (track) track.style.transform = `translateX(-${this.scholarIdx * 100}%)`;
    document.querySelectorAll("#scholars-dots .scholars-dot").forEach((d, i) => {
      d.classList.toggle("active", i === this.scholarIdx);
    });
  },

  stepScholar(delta) {
    this.goScholar(this.scholarIdx + delta);
  },

  openArabicModal() {
    this.scholarPaused = true;
    document.getElementById("arabic-info-modal").classList.remove("hidden");
  },
  closeArabicModal() {
    document.getElementById("arabic-info-modal").classList.add("hidden");
    this.scholarPaused = false;
  },

  openScholarModal(idx) {
    const sc = (window.SCHOLARS_DATA || [])[idx];
    if (!sc) return;
    this.scholarPaused = true;
    document.getElementById("scholar-modal-body").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
        <h3 style="font-size:21px; font-weight:800;">${sc.uz}</h3>
        <span class="ar" style="font-size:28px; color:var(--gold); font-weight:700;">${sc.ar}</span>
      </div>
      <div style="font-size:12.5px; color:var(--text-muted); font-weight:600; margin-bottom:14px;">${sc.meta}</div>
      <p style="font-size:14.5px; color:var(--text-secondary); line-height:1.75; margin-bottom:16px;">${sc.bio}</p>
      <div style="font-size:13px; font-weight:800; color:var(--gold); text-transform:uppercase; letter-spacing:0.6px; margin-bottom:8px;">Asosiy asarlari</div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${(sc.works || []).map((w) => `
          <div style="background:var(--bg-input); border:1px solid var(--border-subtle); border-radius:12px; padding:11px 14px;">
            <div style="font-weight:800; font-size:14px; color:var(--text-primary); margin-bottom:2px;">${w.title}</div>
            <div style="font-size:13px; color:var(--text-secondary);">${w.desc}</div>
          </div>
        `).join("")}
      </div>
    `;
    document.getElementById("scholar-modal").classList.remove("hidden");
  },
  closeScholarModal() {
    document.getElementById("scholar-modal").classList.add("hidden");
    this.scholarPaused = false;
  },

  openFounderModal() {
    this.scholarPaused = true;
    document.getElementById("founder-modal").classList.remove("hidden");
  },
  closeFounderModal() {
    document.getElementById("founder-modal").classList.add("hidden");
    this.scholarPaused = false;
  },

  bindThemeButtons() {
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.addEventListener("click", () => this.applyTheme(btn.getAttribute("data-theme-set")));
    });
  },

  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-set]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-theme-set") === theme);
    });
    const hdrLogo = document.getElementById("header-logo-img");
    if (hdrLogo) hdrLogo.src = theme === "royal-night" ? "assets/logo-horizontal-dark.png" : "assets/logo-horizontal-light.png";
    const loginLogo = document.getElementById("login-logo-img");
    if (loginLogo) loginLogo.src = theme === "royal-night" ? "assets/logo-horizontal-dark.png" : "assets/logo-vertical.png";
    this.saveState();
  },

  showMainApp() {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-app").classList.remove("hidden");
    this.updateHeader();
    this.navigate("dashboard");
  },

  updateHeader() {
    const nameEl = document.getElementById("hdr-name");
    if (!nameEl) return;
    nameEl.textContent = this.state.name || "Foydalanuvçi";
    document.getElementById("hdr-avatar").textContent = (this.state.name || "M")[0].toUpperCase();
    document.getElementById("hdr-stars").textContent = this.state.stars;
    document.getElementById("hdr-rank").textContent = this.getMyRank();
    const stEl = document.getElementById("hdr-streak");
    if (stEl) stEl.textContent = this.state.streak?.count || 1;
  },

  /* ==================== CUSTOM STUDIO DIALOG ==================== */
  showDialog({ icon, title, subtitle, stats, btnText, onClose }) {
    document.getElementById("dlg-icon").innerHTML = icon || ICONS.trophyLg;
    document.getElementById("dlg-title").textContent = title || "";
    document.getElementById("dlg-subtitle").textContent = subtitle || "";
    document.getElementById("dlg-stats").innerHTML = (stats || []).map((s) => `
      <div class="dialog-stat-cell"><span class="v">${s.val}</span><span class="l">${s.lbl}</span></div>
    `).join("");
    document.getElementById("dlg-btn").textContent = btnText || "Davom etiş";
    this.dialogOnClose = onClose || null;
    document.getElementById("app-dialog-modal").classList.remove("hidden");
  },
  closeDialog() {
    document.getElementById("app-dialog-modal").classList.add("hidden");
    if (typeof this.dialogOnClose === "function") {
      const cb = this.dialogOnClose;
      this.dialogOnClose = null;
      cb();
    }
  },

  openProfileModal() {
    document.getElementById("edit-name-input").value = this.state.name;
    const gCount = Object.keys(this.state.stats.grammarTests || {}).length;
    const mCount = (this.state.grammarMistakes || []).length;
    document.getElementById("profile-stats-detail").innerHTML = `
      <div class="profile-stat-row"><span class="lbl">${ICONS.star} Jami yulduzçalar</span><b>${this.state.stars} (#${this.getMyRank()}-örin)</b></div>
      <div class="profile-stat-row"><span class="lbl">${ICONS.flame} Kunlik zanjir</span><b>${this.state.streak?.count || 1} kun</b></div>
      <div class="profile-stat-row"><span class="lbl">${ICONS.mic} Gapiriş maşqlari</span><b>${this.state.stats.speaking}</b></div>
      <div class="profile-stat-row"><span class="lbl">${ICONS.pen} Yozilgan inşolar</span><b>${this.state.stats.essays}</b></div>
      <div class="profile-stat-row"><span class="lbl">${ICONS.book} Grammatika testlari</span><b>${gCount} / 12 (${mCount} xato)</b></div>
      <div class="profile-stat-row"><span class="lbl">${ICONS.game} Öyin ğalabalari</span><b>${(this.state.stats.wordleWon || 0) + (this.state.stats.scrambleWon || 0)}</b></div>
    `;
    document.getElementById("profile-modal").classList.remove("hidden");
  },
  closeProfileModal() { document.getElementById("profile-modal").classList.add("hidden"); },
  saveProfileName() {
    const v = document.getElementById("edit-name-input").value.trim();
    if (v) { this.state.name = v; this.saveState(); this.closeProfileModal(); this.navigate("dashboard"); }
  },
  logout() {
    this.clearTimers();
    this.stopAudioVisualizer();
    this.closeProfileModal();
    this.state.name = "";
    this.saveState();
    document.getElementById("main-app").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
    const inp = document.getElementById("login-name-input");
    if (inp) { inp.value = ""; inp.focus(); }
  },

  /* ==================== UNIFIED GEMINI AI CALLER (PROXY + LOCAL KEY) ==================== */
  getAiKey() { return localStorage.getItem(AI_KEY_STORAGE) || ""; },
  openAiModal() {
    document.getElementById("ai-key-input").value = this.getAiKey();
    const isHttp = location.protocol === "http:" || location.protocol === "https:";
    document.getElementById("ai-status-msg").textContent = this.getAiKey()
      ? "AI kaliti saqlangan — jonli tahlil faol."
      : isHttp
        ? "AI tahlil avtomatik faol."
        : "Kalit kiritilmagan — tezkor baholaş rejimi faol.";
    document.getElementById("ai-modal").classList.remove("hidden");
  },
  closeAiModal() { document.getElementById("ai-modal").classList.add("hidden"); },
  saveAiKey() {
    const k = document.getElementById("ai-key-input").value.trim();
    if (k) localStorage.setItem(AI_KEY_STORAGE, k);
    this.closeAiModal();
  },
  clearAiKey() {
    localStorage.removeItem(AI_KEY_STORAGE);
    document.getElementById("ai-key-input").value = "";
    document.getElementById("ai-status-msg").textContent = "Kalit öçirildi.";
  },

  parseAiJsonSafe(txt) {
    if (!txt || typeof txt !== "string") return null;
    let cleaned = txt.trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    try { return JSON.parse(cleaned); } catch (e) {}
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try { return JSON.parse(cleaned.slice(start, end + 1)); } catch (e) {}
    }
    return null;
  },

  async fetchWithTimeout(url, options, timeoutMs = 20000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  },

  async callGeminiJSON(parts) {
    this.lastAiError = "";
    const apiKey = (this.getAiKey() || "").trim();

    // 1. Foydalanuvchining o'z API kaliti bo'lsa — to'g'ridan-to'g'ri Google Gemini API'ga yuborish
    if (apiKey) {
      const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
      for (const model of models) {
        try {
          const res = await this.fetchWithTimeout(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts }],
                generationConfig: { responseMimeType: "application/json" }
              })
            },
            20000
          );
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            const msg = data?.error?.message || `HTTP ${res.status}`;
            this.lastAiError = `${model}: ${msg}`;
            if (res.status === 400 || res.status === 401 || res.status === 403) {
              if (/API key|permission|invalid|expired/i.test(msg)) break;
            }
            continue;
          }
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          const parsed = this.parseAiJsonSafe(txt);
          if (parsed) {
            this.lastAiError = "";
            return parsed;
          }
          this.lastAiError = `${model}: AI javobi kutilgan formatda kelmadi.`;
        } catch (e) {
          if (e && e.name === "AbortError") {
            this.lastAiError = `${model}: So'rov vaqti tugadi (20 soniya). Internet yoki VPN'ni tekshiring.`;
          } else {
            this.lastAiError = `${model}: Tarmoq xatosi (internet yoki VPN tekshiring).`;
          }
        }
      }
      return null;
    }

    // 2. Foydalanuvchi kaliti bo'lmasa — server proksi orqali urinib ko'rish (agar sozlangan bo'lsa)
    if (location.protocol === "http:" || location.protocol === "https:") {
      try {
        const res = await this.fetchWithTimeout("/api/gemini", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ parts, generationConfig: { responseMimeType: "application/json" } })
        }, 15000);
        if (res.ok) {
          const data = await res.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          const parsed = this.parseAiJsonSafe(txt);
          if (parsed) return parsed;
        }
      } catch (e) {}
    }
    return null;
  },

  openWordleHelp() { document.getElementById("wordle-help-modal").classList.remove("hidden"); },
  closeWordleHelp() { document.getElementById("wordle-help-modal").classList.add("hidden"); },

  stripHarakat(text) { return text.replace(/[\u064B-\u065F\u0670]/g, ""); },
  formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  },

  navigate(view, param) {
    this.clearTimers();
    this.currentView = view;
    const container = document.getElementById("view-container");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === "dashboard") this.renderDashboard(container);
    else if (view === "speaking") { this.spState.started = false; this.renderSpeaking(container); }
    else if (view === "writing") { this.wrState.started = false; this.renderWriting(container); }
    else if (view === "grammar") this.renderGrammarList(container);
    else if (view === "grammar-test") this.renderGrammarTest(container, param);
    else if (view === "grammar-mistakes") this.renderGrammarMistakes(container);
    else if (view === "countries") this.renderCountries(container);
    else if (view === "games") {
      this.activeGameTab = param || "wordle";
      this.renderGamesHub(container, this.activeGameTab);
    }
  },

  /* ==================== 2. DASHBOARD ==================== */
  renderDashboard(container) {
    const idx = getDayNumber() % window.PROVERBS_DATA.length;
    const p = window.PROVERBS_DATA[idx];
    const arHtml = p.ar.map(([txt, c]) => `<span class="p-token c${c}" data-pc="${c}">${txt}</span>`).join(" ");
    const uzHtml = p.uz.map(([txt, c]) => `<span class="p-token c${c}" data-pc="${c}">${txt}</span>`).join(" ");

    const lb = this.getLeaderboard().slice(0, 5);
    const lbHtml = lb.map((u, i) => `
      <div class="lb-row ${u.isMe ? "me" : ""}">
        <div class="lb-left">
          <span class="lb-rank">${i + 1}</span>
          <span>${u.name} ${u.isMe ? "(Siz)" : ""}</span>
        </div>
        <div class="lb-stars">${ICONS.star} ${u.stars}</div>
      </div>
    `).join("");

    const gDone = Object.keys(this.state.stats.grammarTests || {}).length;
    const streakCount = this.state.streak?.count || 1;

    container.innerHTML = `
      <section class="welcome-banner">
        <div>
          <h1>Xuş kelibsiz, ${this.state.name}!</h1>
          <p>Bugun arab tili mahoratingizni yana bir poğona yuksaltiring.</p>
        </div>
        <div class="welcome-stats">
          <div class="stat-pill"><span class="val">${ICONS.flame} ${streakCount}</span><span class="lbl">Kunlik zanjir</span></div>
          <div class="stat-pill"><span class="val">${ICONS.star} ${this.state.stars}</span><span class="lbl">Yulduzçalar</span></div>
          <div class="stat-pill"><span class="val">#${this.getMyRank()}</span><span class="lbl">Reyting</span></div>
        </div>
      </section>

      <section class="proverb-card">
        <div class="proverb-top">
          <span class="proverb-badge">${ICONS.spark} Kun hikmati</span>
        </div>
        <div class="proverb-ar">${arHtml}</div>
        <div class="proverb-uz">${uzHtml}</div>
      </section>

      <section class="bento-grid">
        <div class="bento-card has-media" onclick="App.navigate('speaking')">
          <div class="bento-media">
            <img src="assets/card-speaking.jpg" alt="Muhadasa" loading="lazy" />
            <div class="bento-media-badge">${ICONS.mic}</div>
          </div>
          <div class="bento-body">
            <div>
              <h3>Gapiriş könikmasi (Muhadasa)</h3>
              <p>A2–C1 darajalar, harakatli savollar, ovoz yoziş, qayta tinglaş va 4 mezonli AI nutq tahlili.</p>
            </div>
            <div class="bento-footer"><span>4 daraja • CEFR / At-Tanal</span><span>Boşlaş →</span></div>
          </div>
        </div>

        <div class="bento-card has-media" onclick="App.navigate('writing')">
          <div class="bento-media">
            <img src="assets/card-writing.jpg" alt="Inşo" loading="lazy" />
            <div class="bento-media-badge">${ICONS.pen}</div>
          </div>
          <div class="bento-body">
            <div>
              <h3>Yoziş könikmasi (Inşo)</h3>
              <p>50/100/150 sözli 30 ta imtihon mavzusi, tayanç iboralar va AI tekşiruv.</p>
            </div>
            <div class="bento-footer"><span>Maşq & Imtihon</span><span>Boşlaş →</span></div>
          </div>
        </div>

        <div class="bento-card has-media" onclick="App.navigate('grammar')">
          <div class="bento-media">
            <img src="assets/card-grammar.jpg" alt="Grammatika" loading="lazy" />
            <div class="bento-media-badge">${ICONS.book}</div>
          </div>
          <div class="bento-body">
            <div>
              <h3>Grammatik testlar (B2–C1)</h3>
              <p>12 ta test (120 ta savol), Amiri şrifti, Xatolar daftari va ilmiy-nahviy izohlar.</p>
            </div>
            <div class="bento-footer"><span>İşlangan: ${gDone}/12</span><span>Boşlaş →</span></div>
          </div>
        </div>

        <div class="bento-card has-media" onclick="App.navigate('games')">
          <div class="bento-media">
            <img src="assets/card-games.jpg" alt="Öyinlar" loading="lazy" />
            <div class="bento-media-badge">${ICONS.game}</div>
          </div>
          <div class="bento-body">
            <div>
              <h3>Arab tili öyinlari</h3>
              <p>«كلمة اليوم», «رتّب الكلمة» va «طابق الكلمات» — 158+ sözli 3 ta interaktiv luğat öyini.</p>
            </div>
            <div class="bento-footer"><span>3 ta öyin • Reyting</span><span>Öynaş →</span></div>
          </div>
        </div>
      </section>

      <section class="countries-entry-card" onclick="App.navigate('countries')">
        <div class="countries-entry-left">
          <div class="countries-entry-icon">${ICONS.globeLg}</div>
          <div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <h3 style="font-size:19px; font-weight:800;">Arab mamlakatlari</h3>
              <span class="ar" style="font-size:21px; color:#F8D299; font-weight:700;">الدُّوَلُ الْعَرَبِيَّةُ</span>
            </div>
            <p style="font-size:13.5px; color:rgba(255,255,255,0.82); margin-top:3px;">
              22 ta arab davlatining umumiy xaritasi, poytaxti, bayroği, gerbi, aholisi, maydoni, pul birligi va rasmiy tillari.
            </p>
          </div>
        </div>
        <span class="btn btn-gold btn-sm">Xarita va jadval →</span>
      </section>

      <section class="leaderboard-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <h3 style="font-size:17px; font-weight:800; display:flex; align-items:center; gap:8px;">${ICONS.trophy} Peşqadamlar reytingi (Top 5)</h3>
          <span style="font-size:12px; color:var(--text-secondary);">Örningiz: #${this.getMyRank()}</span>
        </div>
        ${lbHtml}
      </section>
      <!-- 1. ARAB TILI SHE'RIY BLOKI (DENGIZ VA SADAFLAR) -->
      <section class="poetry-sea-card">
        <div class="poetry-sea-head">
          <span class="uz-lbl">Arab tili</span>
          <span style="opacity:0.45;">|</span>
          <span class="ar-lbl">اللُّغَةُ الْعَرَبِيَّةُ</span>
        </div>
        <div class="poetry-ar-lines ar">
          أَنَا الْبَحْرُ فِي أَحْشَائِهِ الدُّرُّ كَامِنٌ<br/>
          فَهَلْ سَاءَلُوا الْغَوَّاصَ عَنْ صَدَفَاتِي؟
        </div>
        <div class="poetry-uz-lines">
          Men ummonman — bağrimda durlar nihon,<br/>
          Ğavvosdan sadafim sördingiz qaçon?
        </div>
        <div class="poetry-author">— Hofiz Ibrohim</div>
        <button class="btn btn-gold" onclick="App.openArabicModal()">
          ${ICONS.book} Arab tili haqida öqiş
        </button>
      </section>

      <!-- 2. ARAB TILIGA XIZMAT QILGAN OLIMLAR KARUSELI -->
      <section class="scholars-section" id="scholars-section">
        <div class="scholars-head">
          <div>
            <h3 style="font-size:18px; font-weight:800; display:flex; align-items:center; gap:8px;">${ICONS.scholar} Arab tiliga xizmat qilgan olimlar</h3>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-sm" onclick="App.stepScholar(-1)" aria-label="Oldingi">←</button>
            <button class="btn btn-sm" onclick="App.stepScholar(1)" aria-label="Keyingi">→</button>
          </div>
        </div>
        <div class="scholars-viewport" id="scholars-viewport">
          <div class="scholars-track" id="scholars-track">
            ${(window.SCHOLARS_DATA || []).map((sc, i) => `
              <div class="scholar-slide">
                <div>
                  <div class="scholar-names">
                    <span class="scholar-name-uz">${sc.uz}</span>
                    <span class="scholar-name-ar ar">${sc.ar}</span>
                  </div>
                  <div class="scholar-meta" style="margin-top:6px;">${sc.meta}</div>
                </div>
                <p class="scholar-short">${sc.short}</p>
                <div class="scholar-works-preview">Asosiy asar: ${sc.works[0]?.title || ""}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                  <span style="font-size:12px; color:var(--text-muted);">${i + 1} / ${(window.SCHOLARS_DATA || []).length}</span>
                  <button class="btn btn-gold btn-sm" onclick="App.openScholarModal(${i})">Batafsil öqiş →</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="scholars-dots" id="scholars-dots">
          ${(window.SCHOLARS_DATA || []).map((_, i) => `<button class="scholars-dot ${i === 0 ? "active" : ""}" onclick="App.goScholar(${i})" aria-label="${i + 1}"></button>`).join("")}
        </div>
      </section>

      <!-- 3. MUMTOZ AI NIMA? VA SAHIFA ASOSCHISI -->
      <footer class="about-footer-card">
        <div>
          <h3 style="font-size:18px; font-weight:800; margin-bottom:8px; color:var(--gold);">Mumtoz AI nima?</h3>
          <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.7;">
            <b>Mumtoz AI</b> — arab tilini örganişni osonlaştiriş, tizimli va zavqli qiliş maqsadida yaratilgan zamonaviy ta’lim platformasi. Unda CEFR va At-Tanal standartlariga mos gapiriş, inşo, grammatika testlari hamda interaktiv luğat öyinlari jamlangan. Platformani boyitişga qöldan kelganiça harakat qilamiz.
          </p>
        </div>
        <div class="founder-trigger-card" onclick="App.openFounderModal()">
          <img src="assets/founder-usmon.jpg" alt="Usmon Mahmud" />
          <div>
            <div style="font-size:11.5px; color:var(--gold); font-weight:800; text-transform:uppercase; letter-spacing:0.6px;">Sahifa asosçisi</div>
            <div style="font-size:17px; font-weight:800; margin:2px 0;">Usmon Mahmud</div>
            <div style="font-size:12.5px; color:var(--text-secondary);">Batafsil ma’lumot →</div>
          </div>
        </div>
      </footer>
    `;

    container.querySelectorAll(".p-token").forEach((el) => {
      const c = el.getAttribute("data-pc");
      const toggle = (on) => container.querySelectorAll(`.p-token[data-pc="${c}"]`).forEach((t) => t.classList.toggle("highlight", on));
      el.addEventListener("mouseenter", () => toggle(true));
      el.addEventListener("mouseleave", () => toggle(false));
      el.addEventListener("click", () => {
        const active = el.classList.contains("highlight");
        container.querySelectorAll(".p-token").forEach((t) => t.classList.remove("highlight"));
        if (!active) toggle(true);
      });
    });
    this.initScholarsCarousel();
  },

  /* ==================== 3. SPEAKING (MUHADASA + AUDIO PLAYBACK) ==================== */
  spState: {
    started: false,
    level: "A2",
    mode: "practice",
    method: "audio",
    qIdx: 0,
    decks: { A2: [], B1: [], B2: [], C1: [] },
    phase: "prep",
    secLeft: 60,
    elapsedSpeak: 0,
    transcript: ""
  },

  pickRandomSpeakingIdx(code) {
    const lvl = window.SPEAKING_DATA[code];
    const len = lvl?.questions?.length || 1;
    if (!this.spState.decks) this.spState.decks = { A2: [], B1: [], B2: [], C1: [] };
    let deck = this.spState.decks[code];
    if (!Array.isArray(deck) || deck.length === 0) {
      deck = Array.from({ length: len }, (_, i) => i);
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      if (len > 1 && deck[deck.length - 1] === this.spState.qIdx) {
        [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
      }
      this.spState.decks[code] = deck;
    }
    return deck.pop();
  },

  speakArabicTTS(text) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  },

  renderSpeaking(container) {
    if (!this.state.speakingDone) this.state.speakingDone = { A2: [], B1: [], B2: [], C1: [] };

    if (!this.spState.started) {
      const modeNames = { practice: "Maşq", exam: "Imtihon", strict: "Qat’iy imtihon" };
      const modes = [
        { id: "practice", title: "Maşq", desc: "Savol, özbekça tarjima va kalit sözlar körinadi." },
        { id: "exam", title: "Imtihon", desc: "Faqat arabça savol matni, tarjima va kalit sözlarsiz." },
        { id: "strict", title: "Qat’iy imtihon", desc: "Matn körinmaydi — faqat eşitib tuşunib javob berasiz." }
      ];
      const levels = ["A2", "B1", "B2", "C1"].map((k) => window.SPEAKING_DATA[k]);

      container.innerHTML = `
        <div class="module-header">
          <button class="btn btn-sm" onclick="App.navigate('dashboard')">← Boş sahifa</button>
          <div class="mh-author-pill" style="margin:0;">${ICONS.pen} Tuzuvçi: Usmon Mahmud</div>
        </div>

        <div class="card-box">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span style="font-size:13px; font-weight:800; color:var(--gold); letter-spacing:0.6px;">IMTIHON REJIMINI TANLANG</span>
            <span style="font-size:13px; color:var(--text-secondary);">Tanlangan: <b style="color:var(--gold);">${modeNames[this.spState.mode]}</b></span>
          </div>

          <div class="mh-mode-list">
            ${modes.map((m) => `
              <div class="mh-mode-card ${this.spState.mode === m.id ? "selected" : ""}" onclick="App.spState.mode='${m.id}'; App.renderSpeaking(document.getElementById('view-container'))">
                <div><h4>${m.title}</h4><p>${m.desc}</p></div>
                <div class="mh-radio"></div>
              </div>
            `).join("")}
          </div>

          <div style="text-align:center; font-size:13.5px; font-weight:800; color:var(--gold); letter-spacing:0.7px; margin:20px 0 8px;">
            BOŞLAŞ UÇUN DARAJANGIZNI TANLANG
          </div>

          <div class="mh-level-grid">
            ${levels.map((lv) => {
              const doneCnt = (this.state.speakingDone[lv.code] || []).length;
              return `
                <div class="mh-level-card" onclick="App.startSpeakingLevel('${lv.code}')">
                  <div>
                    <div class="mh-level-top">
                      <div class="mh-lvl-badge">${lv.code}</div>
                      <span class="mh-time-pill">${ICONS.clock} ${lv.timeLabel}</span>
                    </div>
                    <h3 style="font-size:20px; font-weight:800; margin-bottom:6px;">${lv.title}</h3>
                    <p style="font-size:13.5px; color:var(--text-secondary);">${lv.desc}</p>
                  </div>
                  <div class="mh-level-foot">
                    <span style="color:var(--text-muted);">Tasodifiy savollar</span>
                    <span style="color:var(--emerald); font-weight:700;">${doneCnt} ta bajarildi</span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="mh-steps-box">
            <div class="mh-step"><span class="mh-step-num">1</span><span>1 daqiqa tayyorlaniş</span></div>
            <div class="mh-step"><span class="mh-step-num">2</span><span>Bevosita audio yoziş va qayta tinglaş</span></div>
            <div class="mh-step"><span class="mh-step-num">3</span><span>Qat’iy CEFR / At-Tanal baholaş</span></div>
          </div>

          <div style="text-align:center; margin-top:16px; font-size:12.5px; color:var(--text-muted);">
            © 2026 Arab tilidan gapiriş könikmasi • Tuzuvçi: <b style="color:var(--gold);">Usmon Mahmud</b>
          </div>
        </div>
      `;
      return;
    }

    const lvl = window.SPEAKING_DATA[this.spState.level];
    const q = lvl.questions[this.spState.qIdx % lvl.questions.length];
    const modeNames = { practice: "Maşq", exam: "Imtihon", strict: "Qat’iy imtihon" };
    const isRec = this.spState.phase === "recording";
    const totalRing = isRec ? lvl.speakTime : lvl.prepTime;
    const radius = 74;
    const circ = 2 * Math.PI * radius;
    const offset = circ * (1 - (this.spState.secLeft / Math.max(1, totalRing)));

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.exitSpeakingSession()">← Darajalar</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <span class="tab-btn" style="cursor:default;">${modeNames[this.spState.mode]}</span>
          <span class="tab-btn active" style="cursor:default;">${lvl.code} • ${lvl.title}</span>
        </div>
      </div>

      <div class="card-box" style="border-color:var(--border-strong);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <span style="font-size:12.5px; font-weight:800; color:var(--gold);">ARABÇA SAVOL MATNI</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-sm btn-gold" onclick="App.speakArabicTTS(window.SPEAKING_DATA['${lvl.code}'].questions[${this.spState.qIdx % lvl.questions.length}].ar)">${ICONS.volume} Tinglaş</button>
            <button class="btn btn-sm" onclick="App.nextSpQuestion()">${ICONS.refresh} Boşqa savol</button>
          </div>
        </div>

        ${this.spState.mode === "strict" ? `
          <div style="text-align:center; padding:22px; background:var(--bg-input); border-radius:16px; color:var(--text-secondary);">
            <div style="margin-bottom:8px; color:var(--gold);">${ICONS.headphones}</div>
            <b>Qat’iy imtihon rejimi:</b> Matn yaşirilgan — savolni <b>«Tinglaş»</b> tugmasi orqali eşitib tuşuning.
          </div>
        ` : `
          <div class="ar" style="font-size:30px; line-height:2.0; text-align:center; padding:12px 6px;">${q.ar}</div>
          ${this.spState.mode === "practice" ? `
            <div style="font-size:14.5px; color:var(--text-secondary); text-align:center; padding:10px 0; border-top:1px solid var(--border-subtle); border-bottom:1px solid var(--border-subtle); margin:10px 0;">
              <b>Tarjima:</b> ${q.uz}
            </div>
            <div style="margin-top:12px;">
              <div style="font-size:12px; font-weight:800; color:var(--gold); margin-bottom:8px;">KALIT SÖZLAR (JAVOBDA FOYDALANİŞ UÇUN)</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; direction:rtl;">
                ${(q.kw || []).map((k) => `<span class="kw-chip" style="font-size:21px; padding:5px 14px;">${k}</span>`).join("")}
              </div>
            </div>
          ` : ""}
        `}
      </div>

      <div class="card-box" style="text-align:center;">
        <div class="ring-timer-wrap">
          <svg class="ring-svg" width="164" height="164" viewBox="0 0 170 170">
            <circle class="ring-bg" cx="85" cy="85" r="${radius}"></circle>
            <circle id="sp-ring-fg" class="ring-fg ${isRec ? "rec" : ""}" cx="85" cy="85" r="${radius}"
              stroke-dasharray="${circ}" stroke-dashoffset="${offset}"></circle>
          </svg>
          <div class="ring-center">
            <div id="sp-ring-time" class="ring-time">${this.formatTime(this.spState.secLeft)}</div>
            <div id="sp-ring-label" class="ring-label ${isRec ? "rec" : ""}">${isRec ? "JAVOB BERING!" : "TAYYORLANİŞ"}</div>
          </div>
        </div>

        ${this.spState.phase === "prep" ? `
          <div style="font-size:13px; color:var(--text-secondary); font-weight:700; margin-top:8px;">Javob beriş usuli:</div>
          <div class="mh-method-toggle">
            <button class="mh-method-btn ${this.spState.method === "audio" ? "active" : ""}" onclick="App.spState.method='audio'; App.renderSpeaking(document.getElementById('view-container'))">${ICONS.mic} Ovozli (Asosiy)</button>
            <button class="mh-method-btn ${this.spState.method === "text" ? "active" : ""}" onclick="App.spState.method='text'; App.renderSpeaking(document.getElementById('view-container'))">${ICONS.kbd} Yozma (Zaxira)</button>
          </div>
          <p style="font-size:13.5px; color:var(--text-secondary); max-width:460px; margin:10px auto 16px;">
            Savolni diqqat bilan öqing va fikringizni jamlang. Tayyor bölsangiz, hoziroq javob berişni boşlaşingiz mumkin.
          </p>
          <button class="btn btn-gold" style="padding:14px 32px; font-size:15.5px; width:100%; max-width:380px;" onclick="App.beginSpeakingAnswer()">${ICONS.play} Hoziroq javob beriş</button>
        ` : ""}

        ${this.spState.phase === "recording" ? (this.spState.method === "audio" ? `
          <div class="mh-rec-panel">
            <div class="mh-rec-dot">${ICONS.mic}</div>
            <div style="text-align:left; flex:1;">
              <div style="font-weight:800; font-size:15px;">Ovoz yozib olinmoqda...</div>
              <div class="mh-eq-dots"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
            </div>
            <button class="btn btn-sm" onclick="App.switchToTextBackup()">Mikrofon işlamasa?</button>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:13px; color:var(--text-secondary); margin:8px 0 6px;">
            <span>Gapiriş jarayoni</span>
            <span id="sp-elapsed-lbl">${this.spState.elapsedSpeak} / ${lvl.speakTime} soniya</span>
          </div>
          <div class="rubric-bar" style="margin-bottom:16px;"><div id="sp-prog-fill" class="rubric-fill" style="width:${Math.min(100, (this.spState.elapsedSpeak / lvl.speakTime) * 100)}%"></div></div>
          <button class="btn btn-emerald" style="padding:14px 28px; font-size:15.5px; width:100%; max-width:400px;" onclick="App.stopAndEvaluateSpeaking()">${ICONS.check} Javobni yakunlaş va baholaş</button>
        ` : `
          <div style="text-align:left; margin:12px 0;">
            <label style="font-size:13px; color:var(--text-secondary); display:block; margin-bottom:6px;">Javobingizni arab tilida yozing (Zaxira usuli):</label>
            <textarea id="sp-text-backup" class="textarea-field ar" placeholder="اكْتُبْ إِجَابَتَكَ هُنَا..."></textarea>
          </div>
          <button class="btn btn-emerald" style="padding:14px 28px; font-size:15.5px; width:100%; max-width:400px;" onclick="App.stopAndEvaluateSpeaking()">${ICONS.check} Javobni yakunlaş va baholaş</button>
        `) : ""}

        <div id="sp-feedback" class="${this.spState.phase === "evaluated" ? "" : "hidden"}" style="margin-top:18px; padding:18px; border-radius:16px; background:var(--bg-input); border:1px solid var(--border-strong); text-align:left;"></div>
      </div>

      <div id="sp-go-overlay" class="modal-backdrop hidden">
        <div class="modal-box" style="text-align:center; max-width:340px;">
          <div class="dialog-icon">${ICONS.micLg}</div>
          <h2 style="color:var(--gold); font-size:24px; margin-bottom:6px;">Javob bering!</h2>
          <p style="font-size:14px; color:var(--text-secondary);">Mikrofon yoqildi — ravon va aniq gapiring</p>
        </div>
      </div>
    `;
  },

  startSpeakingLevel(code) {
    this.clearTimers();
    const lvl = window.SPEAKING_DATA[code];
    this.spState.started = true;
    this.spState.level = code;
    this.spState.qIdx = this.pickRandomSpeakingIdx(code);
    this.spState.phase = "prep";
    this.spState.secLeft = lvl.prepTime;
    this.spState.elapsedSpeak = 0;
    this.renderSpeaking(document.getElementById("view-container"));
    this.runPrepTimer();
    if (this.spState.mode === "strict") {
      setTimeout(() => this.speakArabicTTS(lvl.questions[this.spState.qIdx].ar), 400);
    }
  },

  exitSpeakingSession() {
    this.clearTimers();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    this.spState.started = false;
    this.renderSpeaking(document.getElementById("view-container"));
  },

  nextSpQuestion() {
    this.clearTimers();
    const lvl = window.SPEAKING_DATA[this.spState.level];
    this.spState.qIdx = this.pickRandomSpeakingIdx(this.spState.level);
    this.spState.phase = "prep";
    this.spState.secLeft = lvl.prepTime;
    this.spState.elapsedSpeak = 0;
    this.renderSpeaking(document.getElementById("view-container"));
    this.runPrepTimer();
    if (this.spState.mode === "strict") {
      setTimeout(() => this.speakArabicTTS(lvl.questions[this.spState.qIdx].ar), 400);
    }
  },

  runPrepTimer() {
    this.clearTimers();
    const lvl = window.SPEAKING_DATA[this.spState.level];
    const circ = 2 * Math.PI * 74;
    const t = setInterval(() => {
      if (this.spState.phase !== "prep") { clearInterval(t); return; }
      this.spState.secLeft--;
      const timeEl = document.getElementById("sp-ring-time");
      const fgEl = document.getElementById("sp-ring-fg");
      if (timeEl) timeEl.textContent = this.formatTime(Math.max(0, this.spState.secLeft));
      if (fgEl) fgEl.setAttribute("stroke-dashoffset", circ * (1 - (Math.max(0, this.spState.secLeft) / lvl.prepTime)));
      if (this.spState.secLeft <= 0) {
        clearInterval(t);
        this.beginSpeakingAnswer();
      }
    }, 1000);
    this.timers.push(t);
  },

  async beginSpeakingAnswer() {
    this.clearTimers();
    const lvl = window.SPEAKING_DATA[this.spState.level];
    this.spState.phase = "recording";
    this.spState.secLeft = lvl.speakTime;
    this.spState.elapsedSpeak = 0;
    this.renderSpeaking(document.getElementById("view-container"));

    if (this.spState.method === "audio") {
      const ov = document.getElementById("sp-go-overlay");
      if (ov) {
        ov.classList.remove("hidden");
        setTimeout(() => ov.classList.add("hidden"), 1200);
      }
      await this.startMicRecording(lvl.speakTime);
    } else {
      this.runSpeakCountdown(lvl.speakTime);
    }
  },

  switchToTextBackup() {
    try { if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") this.mediaRecorder.stop(); } catch (e) {}
    try { if (this.spRec) this.spRec.stop(); } catch (e) {}
    this.spState.method = "text";
    this.renderSpeaking(document.getElementById("view-container"));
    this.runSpeakCountdown(this.spState.secLeft || 30);
  },

  async startMicRecording(speakSec) {
    this.audioChunks = [];
    this.spState.transcript = "";
    if (this.lastAudioUrl) {
      try { URL.revokeObjectURL(this.lastAudioUrl); } catch (e) {}
      this.lastAudioUrl = null;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.recordedMime = this.mediaRecorder.mimeType || "audio/webm";
      this.mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) this.audioChunks.push(e.data); };
      this.mediaRecorder.start();
      this.startAudioVisualizer(stream);
    } catch (e) { this.mediaRecorder = null; }

    try {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        this.spRec = new SR();
        this.spRec.lang = "ar-SA";
        this.spRec.continuous = true;
        this.spRec.onresult = (ev) => {
          this.spState.transcript = Array.from(ev.results).map((r) => r[0].transcript).join(" ");
        };
        this.spRec.start();
      }
    } catch (e) {}

    this.runSpeakCountdown(speakSec);
  },

  runSpeakCountdown(speakSec) {
    this.clearTimers();
    const lvl = window.SPEAKING_DATA[this.spState.level];
    const circ = 2 * Math.PI * 74;
    const t = setInterval(() => {
      if (this.spState.phase !== "recording") { clearInterval(t); return; }
      this.spState.secLeft--;
      this.spState.elapsedSpeak++;
      const timeEl = document.getElementById("sp-ring-time");
      const fgEl = document.getElementById("sp-ring-fg");
      const elLbl = document.getElementById("sp-elapsed-lbl");
      const prog = document.getElementById("sp-prog-fill");
      if (timeEl) timeEl.textContent = this.formatTime(Math.max(0, this.spState.secLeft));
      if (fgEl) fgEl.setAttribute("stroke-dashoffset", circ * (1 - (Math.max(0, this.spState.secLeft) / lvl.speakTime)));
      if (elLbl) elLbl.textContent = `${this.spState.elapsedSpeak} / ${lvl.speakTime} soniya`;
      if (prog) prog.style.width = `${Math.min(100, (this.spState.elapsedSpeak / lvl.speakTime) * 100)}%`;
      if (this.spState.secLeft <= 0) {
        clearInterval(t);
        this.stopAndEvaluateSpeaking();
      }
    }, 1000);
    this.timers.push(t);
  },

  async stopAndEvaluateSpeaking() {
    this.clearTimers();
    this.stopAudioVisualizer();
    const backupTxt = document.getElementById("sp-text-backup")?.value?.trim() || "";
    if (backupTxt) this.spState.transcript = backupTxt;

    try { if (this.spRec) this.spRec.stop(); } catch (e) {}

    let base64Audio = null;
    if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
      base64Audio = await new Promise((resolve) => {
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.audioChunks, { type: this.recordedMime });
          if (blob.size > 0) {
            this.lastAudioUrl = URL.createObjectURL(blob);
          }
          const reader = new FileReader();
          reader.onloadend = () => resolve((reader.result || "").split(",")[1] || null);
          reader.readAsDataURL(blob);
          this.mediaRecorder.stream.getTracks().forEach((t) => t.stop());
        };
        this.mediaRecorder.stop();
      });
    }

    this.spState.phase = "evaluated";
    this.renderSpeaking(document.getElementById("view-container"));
    const fb = document.getElementById("sp-feedback");
    if (fb) fb.innerHTML = `<div style="display:flex; align-items:center; gap:8px; color:var(--gold); font-weight:700;">${ICONS.spark} AI Ustoz javobingizni 4 mezon böyiça baholamoqda...</div>`;

    const lvl = window.SPEAKING_DATA[this.spState.level];
    const q = lvl.questions[this.spState.qIdx % lvl.questions.length];

    const prompt = `You are a strict, fair, and professional CEFR & At-Tanal Arabic speaking examiner.
Question (${lvl.code}): "${q.ar}"
Evaluate the student's Arabic audio or text response honestly and accurately.
SCORING RULES:
- If the audio is silent, off-topic, in a non-Arabic language, or nonsensical: give overall 1.0 to 3.0 and explain clearly in Uzbek.
- If very short or heavily broken Arabic: give 3.5 to 5.5.
- If understandable with some grammar/pronunciation mistakes: give 6.0 to 7.5.
- If fluent, accurate, well-structured, and appropriate for ${lvl.code}: give 8.0 to 10.0.
Identify specific grammar, pronunciation, or word-choice mistakes the student made and provide the exact corrected Arabic form with a brief Uzbek explanation.
Return ONLY valid JSON with these exact keys:
{
  "overall": number (1.0 to 10.0, one decimal),
  "cefrLevel": string ("A1" | "A2" | "B1" | "B2" | "C1"),
  "pronunciation": number (0-100),
  "grammar": number (0-100),
  "vocabulary": number (0-100),
  "content": number (0-100),
  "summaryUz": string (2-3 clear sentences in Uzbek summarizing strengths and main areas to improve),
  "transcript": string (exact Arabic transcription of what the student said),
  "mistakes": [
    { "wrong": "student's incorrect Arabic phrase", "right": "corrected vocalized Arabic phrase", "reasonUz": "short clear Uzbek explanation" }
  ],
  "ideal": string (well-structured, fully vocalized Arabic ideal answer tailored to ${lvl.code}),
  "tips": [string, string, string] (2-3 practical Uzbek improvement tips)
}`;
    const parts = [{ text: prompt }];
    if (base64Audio) { const cleanMime = (this.recordedMime || "audio/webm").split(";")[0].trim() || "audio/webm"; parts.push({ inlineData: { mimeType: cleanMime, data: base64Audio } }); }
    else if (this.spState.transcript) parts.push({ text: "Student answer: " + this.spState.transcript });

    let result = (base64Audio || this.spState.transcript) ? await this.callGeminiJSON(parts) : null;
    const isDemo = !result;

    if (!result) {
      result = {
        overall: 8.4,
        cefrLevel: lvl.code,
        pronunciation: 85,
        grammar: 80,
        vocabulary: 84,
        content: 86,
        summaryUz: "Demo rejim: jonli tahlil uçun AI kalitingizni ulang.",
        transcript: this.spState.transcript || "Javob qabul qilindi.",
        mistakes: [],
        ideal: "أَعْتَقِدُ أَنَّ هَذَا الْمَوْضُوعَ مُهِمٌّ جِدًّا فِي حَيَاتِنَا الْيَوْمِيَّةِ، وَمِنْ أَهَمِّ جَوَانِبِهِ أَنَّهُ يُسَاعِدُ عَلَى التَّطَوُّرِ وَالْمَعْرِفَةِ.",
        tips: [
          "Jumlalarni boğlaşda «بِالْإِضَافَةِ إِلَى ذَلِكَ» va «عَلَى سَبِيلِ الْمِثَالِ» iboralaridan foydalaning.",
          "Fikrni kiriş, asosiy dalil va qisqa xulosa tartibida bayon qiling."
        ]
      };
    }

    if (!this.state.speakingDone[lvl.code].includes(this.spState.qIdx)) {
      this.state.speakingDone[lvl.code].push(this.spState.qIdx);
    }
    this.state.stats.speaking++;
    const spStars = Number(result.overall) >= 7 ? 7 : Number(result.overall) >= 5 ? 5 : 3;
    this.addStars(spStars);

    const safeIdeal = (result.ideal || "").replace(/'/g, "\\'");
    const spMistakes = Array.isArray(result.mistakes) ? result.mistakes : [];
    const spScoreColor = Number(result.overall) >= 7 ? "var(--emerald)" : Number(result.overall) >= 5 ? "var(--gold)" : "#f87171";

    if (fb) {
      fb.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <b style="color:${spScoreColor}; font-size:18px;">CEFR / At-Tanal bahosi: ${result.overall} / 10</b>
            ${result.cefrLevel ? `<span style="background:var(--amber-bg); color:var(--gold); border:1px solid var(--gold); padding:2px 9px; border-radius:999px; font-size:12px; font-weight:800;">Daraja: ${result.cefrLevel}</span>` : ""}
          </div>
          <span class="fb-gold">+${spStars} ${ICONS.star} yulduzça</span>
        </div>

        ${this.lastAudioUrl ? `
          <div class="audio-review-box">
            <div class="audio-review-head">
              <span style="display:inline-flex; align-items:center; gap:6px;">${ICONS.mic} Öz ovozingizni qayta tinglang</span>
              <span style="font-size:11.5px; color:var(--text-secondary);">Ideal namuna bilan soliştiring</span>
            </div>
            <audio controls src="${this.lastAudioUrl}"></audio>
          </div>
        ` : ""}

        ${isDemo ? (this.getAiKey() && this.lastAiError
          ? `<div style="font-size:12.5px; color:#f87171; background:rgba(248,113,113,0.1); border:1px solid rgba(248,113,113,0.3); padding:8px 12px; border-radius:10px; margin-bottom:10px;"><b>AI xatosi:</b> ${this.lastAiError} <button class="btn btn-sm" style="min-height:26px; padding:2px 8px; font-size:11.5px; margin-left:6px;" onclick="App.openAiModal()">Kalitni tekşiriş</button></div>`
          : `<div style="font-size:12px; color:var(--gold); margin-bottom:10px; display:flex; align-items:center; gap:6px;">${ICONS.info} Jonli AI baholaş uçun <button class="btn btn-sm btn-gold" style="min-height:28px; padding:3px 10px; font-size:12px; margin:0 4px;" onclick="App.openAiModal()">AI kalitini ulaş</button> tugmasini bosing.</div>`) : ""}

        ${result.summaryUz ? `<p style="font-size:14px; color:var(--text-primary); line-height:1.65; margin-bottom:12px; padding:10px 14px; background:var(--bg-card); border-radius:12px; border-left:3px solid ${spScoreColor};">${result.summaryUz}</p>` : ""}

        <div class="rubric-grid">
          <div class="rubric-item"><div class="rubric-head"><span>Talaffuz va ravonlik</span><span>${result.pronunciation}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${result.pronunciation}%"></div></div></div>
          <div class="rubric-item"><div class="rubric-head"><span>Grammatika (Nahv-Sarf)</span><span>${result.grammar}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${result.grammar}%"></div></div></div>
          <div class="rubric-item"><div class="rubric-head"><span>Luğat boyligi</span><span>${result.vocabulary}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${result.vocabulary}%"></div></div></div>
          <div class="rubric-item"><div class="rubric-head"><span>Mavzuni yoritiş</span><span>${result.content}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${result.content}%"></div></div></div>
        </div>

        <div style="margin-bottom:12px;">
          <div style="font-size:12px; color:var(--text-secondary); margin-bottom:4px;">Sizning javobingiz:</div>
          <div class="ar" style="font-size:20px; padding:10px 14px; background:var(--bg-card); border-radius:12px;">${result.transcript}</div>
        </div>

        ${!isDemo ? `
          <div style="margin-bottom:12px;">
            <div style="font-size:12.5px; font-weight:800; color:var(--gold); margin-bottom:6px;">XATOLAR TAHLILI VA TÖĞRI VARIANTLAR</div>
            ${spMistakes.length ? spMistakes.map((m) => `
              <div style="padding:10px 12px; border-radius:12px; background:var(--bg-card); border:1px solid var(--border-subtle); margin-bottom:8px;">
                <div style="display:flex; align-items:center; justify-content:flex-end; gap:10px; flex-wrap:wrap; direction:rtl; margin-bottom:4px;">
                  <span class="ar" style="font-size:19px; color:#f87171; text-decoration:line-through;">${m.wrong || ""}</span>
                  <span style="color:var(--text-muted); font-weight:800;">←</span>
                  <span class="ar" style="font-size:20px; color:var(--emerald); font-weight:700;">${m.right || ""}</span>
                </div>
                <div style="font-size:13px; color:var(--text-secondary);">${m.reasonUz || ""}</div>
              </div>
            `).join("") : `<div style="font-size:13.5px; color:var(--emerald); padding:8px 12px; background:var(--emerald-bg); border-radius:10px;">Jiddiy grammatik yoki uslubiy xato aniqlanmadi.</div>`}
          </div>
        ` : ""}

        <div style="margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
            <span style="font-size:12px; color:var(--emerald); font-weight:700;">Ideal javob namunasi (${lvl.code}):</span>
            <button class="btn btn-sm" onclick="App.speakArabicTTS('${safeIdeal}')">${ICONS.volume} Namunani tinglaş</button>
          </div>
          <div class="ar" style="font-size:21px; padding:10px 14px; background:var(--emerald-bg); border-radius:12px;">${result.ideal}</div>
        </div>

        <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:14px;">
          <b>Tavsiyalar:</b>
          <ul style="margin-left:18px; margin-top:4px;">${(result.tips || []).map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div style="text-align:center;">
          <button class="btn btn-gold" onclick="App.nextSpQuestion()">Keyingi savolga ötiş →</button>
        </div>
      `;
    }
  },

  /* ==================== 4. WRITING (INSHO) ==================== */
  wrState: { started: false, mode: "practice", level: "50", currentTopic: null, manualMode: false, sec: 0 },

  renderWriting(container) {
    if (!this.wrState.started) {
      container.innerHTML = `
        <div class="module-header">
          <button class="btn btn-sm" onclick="App.navigate('dashboard')">← Boş sahifa</button>
          <h2 class="module-title">${ICONS.pen} Yoziş könikmasi (Inşo)</h2>
        </div>
        <div class="card-box">
          <h3 style="font-size:15.5px; margin-bottom:10px;">1. Inşo hajmi va vaqtini tanlang:</h3>
          <div class="setup-grid">
            ${["50", "100", "150"].map((lv) => {
              const info = window.ESSAYS_DATA.levels[lv];
              return `<div class="setup-card ${this.wrState.level === lv ? "selected" : ""}" onclick="App.wrState.level='${lv}'; App.renderWriting(document.getElementById('view-container'))">
                <h4>${info.words} ta sözli inşo</h4><p>Imtihon vaqti: ${info.minutes} daqiqa</p>
              </div>`;
            }).join("")}
          </div>

          <h3 style="font-size:15.5px; margin-bottom:10px;">2. Rejimni tanlang:</h3>
          <div class="setup-grid">
            <div class="setup-card ${this.wrState.mode === "practice" ? "selected" : ""}" onclick="App.wrState.mode='practice'; App.renderWriting(document.getElementById('view-container'))">
              <h4 style="display:flex; align-items:center; gap:8px;"><span class="status-dot green"></span> Maşq rejimi</h4>
              <p>Kiriş, Asosiy qism va Xulosa alohida bloklarda, tayanç iboralar va kalit sözlar bilan.</p>
            </div>
            <div class="setup-card ${this.wrState.mode === "exam" ? "selected" : ""}" onclick="App.wrState.mode='exam'; App.renderWriting(document.getElementById('view-container'))">
              <h4 style="display:flex; align-items:center; gap:8px;"><span class="status-dot gold"></span> Imtihon rejimi</h4>
              <p>Yordamsiz yaxlit oyna va qat’iy teskari sanoq taymeri.</p>
            </div>
          </div>

          <div style="text-align:center; margin-top:12px;">
            <button class="btn btn-gold" style="padding:14px 36px; font-size:15.5px;" onclick="App.startWritingSession()">${ICONS.pen} Inşoni boşlaş</button>
          </div>
        </div>
      `;
      return;
    }

    if (!this.wrState.currentTopic && !this.wrState.manualMode) this.pickAutoEssayTopic();
    const lvlInfo = window.ESSAYS_DATA.levels[this.wrState.level];
    const t = this.wrState.currentTopic;

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.wrState.started=false; App.clearTimers(); App.renderWriting(document.getElementById('view-container'))">← Sozlamalar</button>
        <h2 class="module-title">${ICONS.pen} ${lvlInfo.label}</h2>
        <div style="font-weight:800; color:var(--gold); font-size:15px; display:inline-flex; align-items:center; gap:5px;" id="wr-timer-display">${ICONS.clock} 00:00</div>
      </div>

      <div class="card-box">
        <div class="tabs-row">
          <button class="tab-btn ${!this.wrState.manualMode ? "active" : ""}" onclick="App.wrState.manualMode=false; App.renderWriting(document.getElementById('view-container'))">${ICONS.list} Avtomatik mavzu</button>
          <button class="tab-btn ${this.wrState.manualMode ? "active" : ""}" onclick="App.wrState.manualMode=true; App.renderWriting(document.getElementById('view-container'))">${ICONS.pen} Mavzuni qölda kiritiş</button>
        </div>

        ${this.wrState.manualMode ? `
          <div style="margin-bottom:16px;">
            <input id="wr-manual-topic" type="text" class="input-field ar" placeholder="مَوْضُوعُ الْإِنْشَاءِ..." />
          </div>
        ` : (t ? `
          <div style="background:var(--bg-input); border:1px solid var(--border-strong); border-radius:16px; padding:18px; margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="font-size:12px; color:var(--gold); font-weight:700;">Mavzu (${this.wrState.level} söz)</span>
              <button class="btn btn-sm" onclick="App.nextAutoEssayTopic()">${ICONS.refresh} Boşqa mavzu</button>
            </div>
            <div class="ar" style="font-size:25px; line-height:1.9; margin-bottom:6px;">${t.ar}</div>
            ${this.wrState.mode === "practice" ? `
              <div style="font-size:14px; color:var(--text-secondary); margin-bottom:10px;">${t.uz}</div>
              <div>${t.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join("")}</div>
            ` : ""}
          </div>
        ` : `
          <div style="background:var(--amber-bg); border:1px solid var(--gold); border-radius:16px; padding:18px; margin-bottom:16px; text-align:center;">
            <b>Barça mavzuga yozib böldingiz!</b>
            <div style="display:flex; gap:10px; justify-content:center; margin-top:10px; flex-wrap:wrap;">
              <button class="btn btn-sm btn-gold" onclick="App.resetUsedEssays()">Eski mavzulardan tanlaş</button>
              <button class="btn btn-sm" onclick="App.wrState.manualMode=true; App.renderWriting(document.getElementById('view-container'))">Qölda mavzu kiritiş</button>
            </div>
          </div>
        `)}

        ${this.wrState.mode === "practice" ? `
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div>
              <label style="font-weight:700; font-size:14px; display:block; margin-bottom:4px;">1. Kiriş qismi (المقدمة)</label>
              <div style="margin-bottom:6px;">${window.ESSAYS_DATA.phrases.intro.slice(0, 5).map((p) => `<span class="phrase-chip" onclick="App.insertPhrase('wr-intro', '${p}')">${p}</span>`).join("")}</div>
              <textarea id="wr-intro" class="textarea-field ar" placeholder="المقدمة..." oninput="App.updateWrWordCount()"></textarea>
            </div>
            <div>
              <label style="font-weight:700; font-size:14px; display:block; margin-bottom:4px;">2. Asosiy qism (صلب الموضوع)</label>
              <div style="margin-bottom:6px;">${window.ESSAYS_DATA.phrases.body.slice(0, 5).map((p) => `<span class="phrase-chip" onclick="App.insertPhrase('wr-body', '${p}')">${p}</span>`).join("")}</div>
              <textarea id="wr-body" class="textarea-field ar" placeholder="صلب الموضوع..." oninput="App.updateWrWordCount()"></textarea>
            </div>
            <div>
              <label style="font-weight:700; font-size:14px; display:block; margin-bottom:4px;">3. Xulosa qismi (الخاتمة)</label>
              <div style="margin-bottom:6px;">${window.ESSAYS_DATA.phrases.conclusion.slice(0, 5).map((p) => `<span class="phrase-chip" onclick="App.insertPhrase('wr-concl', '${p}')">${p}</span>`).join("")}</div>
              <textarea id="wr-concl" class="textarea-field ar" placeholder="الخاتمة..." oninput="App.updateWrWordCount()"></textarea>
            </div>
          </div>
        ` : `<textarea id="wr-exam-text" class="textarea-field ar" style="min-height:240px;" placeholder="اكْتُبِ الْإِنْشَاءَ هُنَا..." oninput="App.updateWrWordCount()"></textarea>`}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <div style="font-size:14px; font-weight:700;">Sözlar soni: <span id="wr-wc" style="color:var(--gold);">0</span> / ${lvlInfo.words}</div>
          <button class="btn btn-gold" onclick="App.submitEssay()">${ICONS.spark} Tekşiriş va baholaş</button>
        </div>

        <div id="wr-feedback" class="hidden" style="margin-top:18px; padding:18px; border-radius:16px; background:var(--bg-input); border:1px solid var(--border-strong);"></div>
      </div>
    `;
    this.startWrTimer();
  },

  startWritingSession() {
    this.wrState.started = true;
    this.wrState.manualMode = false;
    this.pickAutoEssayTopic();
    this.renderWriting(document.getElementById("view-container"));
  },

  startWrTimer() {
    this.clearTimers();
    const lvlInfo = window.ESSAYS_DATA.levels[this.wrState.level];
    this.wrState.sec = this.wrState.mode === "exam" ? lvlInfo.minutes * 60 : 0;
    const disp = document.getElementById("wr-timer-display");
    if (disp) disp.innerHTML = `${ICONS.clock} ${this.formatTime(this.wrState.sec)}`;
    const t = setInterval(() => {
      if (this.wrState.mode === "exam") {
        this.wrState.sec--;
        if (this.wrState.sec <= 0) { this.wrState.sec = 0; clearInterval(t); this.submitEssay(); }
      } else this.wrState.sec++;
      if (disp) disp.innerHTML = `${ICONS.clock} ${this.formatTime(this.wrState.sec)}`;
    }, 1000);
    this.timers.push(t);
  },

  pickAutoEssayTopic() {
    const pool = window.ESSAYS_DATA.topics.filter((x) => x.level === this.wrState.level && !this.state.usedEssays.includes(x.id));
    this.wrState.currentTopic = pool.length ? pool[0] : null;
  },
  nextAutoEssayTopic() {
    if (this.wrState.currentTopic && !this.state.usedEssays.includes(this.wrState.currentTopic.id)) {
      this.state.usedEssays.push(this.wrState.currentTopic.id);
      this.saveState();
    }
    this.pickAutoEssayTopic();
    this.renderWriting(document.getElementById("view-container"));
  },
  resetUsedEssays() {
    this.state.usedEssays = this.state.usedEssays.filter((id) => !id.startsWith(`e${this.wrState.level}_`));
    this.saveState();
    this.pickAutoEssayTopic();
    this.renderWriting(document.getElementById("view-container"));
  },
  insertPhrase(id, phrase) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = (el.value ? el.value + " " : "") + phrase.replace("...", " ");
    el.focus();
    this.updateWrWordCount();
  },
  getEssayText() {
    if (this.wrState.mode === "practice") {
      return [document.getElementById("wr-intro")?.value || "", document.getElementById("wr-body")?.value || "", document.getElementById("wr-concl")?.value || ""].join(" ").trim();
    }
    return (document.getElementById("wr-exam-text")?.value || "").trim();
  },
  updateWrWordCount() {
    const txt = this.getEssayText();
    const el = document.getElementById("wr-wc");
    if (el) el.textContent = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
  },

  async submitEssay() {
    this.clearTimers();
    const txt = this.getEssayText();
    const words = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
    const target = window.ESSAYS_DATA.levels[this.wrState.level].words;
    const spent = this.wrState.mode === "exam" ? (window.ESSAYS_DATA.levels[this.wrState.level].minutes * 60 - this.wrState.sec) : this.wrState.sec;

    const fb = document.getElementById("wr-feedback");
    if (fb) { fb.classList.remove("hidden"); fb.innerHTML = `<div style="display:flex; align-items:center; gap:8px; color:var(--gold); font-weight:700;">${ICONS.spark} AI Ustoz inşongizni tekşirmoqda...</div>`; }

    let aiRes = null;
    if (words > 3) {
      const topicTxt = this.wrState.manualMode ? (document.getElementById("wr-manual-topic")?.value || "Arabça inşo") : (this.wrState.currentTopic?.ar || "");
      const prompt = `You are a strict, fair, and professional CEFR & At-Tanal Arabic writing examiner.
Topic: "${topicTxt}" (Target length: ${target} words; student wrote: ${words} words).
Student essay: "${txt}"

SCORING RULES:
- If gibberish, off-topic, copied templates without real content, or non-Arabic: give overall 1.0 to 3.5 and state the reason honestly in Uzbek.
- If too short (<60% of target) or major grammar/spelling errors: give 4.0 to 6.0.
- If clear, on-topic, with minor grammar/style issues: give 6.5 to 8.0.
- If rich vocabulary, accurate nahv-sarf, strong structure (intro/body/conclusion), and meets target length: give 8.5 to 10.0.
Find exact mistakes in the student's text (grammar, spelling, word choice) and show the corrected Arabic version with a brief Uzbek explanation.
Return ONLY valid JSON with these exact keys:
{
  "overall": number (1.0 to 10.0, one decimal),
  "cefrLevel": string ("A1" | "A2" | "B1" | "B2" | "C1"),
  "grammar": number (0-100),
  "spelling": number (0-100),
  "vocabulary": number (0-100),
  "structure": number (0-100),
  "summaryUz": string (2-3 clear sentences in Uzbek evaluating the essay honestly),
  "mistakes": [
    { "wrong": "incorrect Arabic phrase from essay", "right": "corrected vocalized Arabic phrase", "reasonUz": "short Uzbek explanation" }
  ],
  "correctedAr": string (fully vocalized, polished Arabic version of the essay on this topic),
  "tipsUz": [string, string, string] (2-3 practical Uzbek improvement tips)
}`;
      aiRes = await this.callGeminiJSON([{ text: prompt }]);
    }

    if (this.wrState.currentTopic && !this.wrState.manualMode && !this.state.usedEssays.includes(this.wrState.currentTopic.id)) {
      this.state.usedEssays.push(this.wrState.currentTopic.id);
    }
    this.state.stats.essays++;
    const numScore = aiRes?.overall !== undefined ? Number(aiRes.overall) : (words >= target ? 9.0 : words >= target * 0.6 ? 7.5 : 5.5);
    const earned = numScore >= 7 ? 10 : numScore >= 5 ? 6 : 3;
    this.addStars(earned);

    const scoreLabel = `${numScore.toFixed(1)} / 10`;
    const wrScoreColor = numScore >= 7 ? "var(--emerald)" : numScore >= 5 ? "var(--gold)" : "#f87171";
    const wrMistakes = Array.isArray(aiRes?.mistakes) ? aiRes.mistakes : [];

    if (fb) {
      fb.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <b style="color:${wrScoreColor}; font-size:17px;">AI Inşo tahlili: ${scoreLabel}</b>
            ${aiRes?.cefrLevel ? `<span style="background:var(--amber-bg); color:var(--gold); border:1px solid var(--gold); padding:2px 9px; border-radius:999px; font-size:12px; font-weight:800;">Daraja: ${aiRes.cefrLevel}</span>` : ""}
          </div>
          <span class="fb-gold">+${earned} ${ICONS.star} • ${this.formatTime(spent)} • ${words}/${target} söz</span>
        </div>
        ${aiRes ? `
          <p style="font-size:14px; color:var(--text-primary); line-height:1.65; margin-bottom:12px; padding:10px 14px; background:var(--bg-card); border-radius:12px; border-left:3px solid ${wrScoreColor};">${aiRes.summaryUz || ""}</p>

          <div class="rubric-grid">
            <div class="rubric-item"><div class="rubric-head"><span>Grammatika (Nahv-Sarf)</span><span>${aiRes.grammar ?? 75}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${aiRes.grammar ?? 75}%"></div></div></div>
            <div class="rubric-item"><div class="rubric-head"><span>Imlo va tiniş belgilari</span><span>${aiRes.spelling ?? 80}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${aiRes.spelling ?? 80}%"></div></div></div>
            <div class="rubric-item"><div class="rubric-head"><span>Luğat va uslub</span><span>${aiRes.vocabulary ?? 75}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${aiRes.vocabulary ?? 75}%"></div></div></div>
            <div class="rubric-item"><div class="rubric-head"><span>Mavzu va tuzilma</span><span>${aiRes.structure ?? 75}%</span></div><div class="rubric-bar"><div class="rubric-fill" style="width:${aiRes.structure ?? 75}%"></div></div></div>
          </div>

          <div style="margin-bottom:12px;">
            <div style="font-size:12.5px; font-weight:800; color:var(--gold); margin-bottom:6px;">XATOLAR TAHLILI VA TÖĞRI VARIANTLAR</div>
            ${wrMistakes.length ? wrMistakes.map((m) => `
              <div style="padding:10px 12px; border-radius:12px; background:var(--bg-card); border:1px solid var(--border-subtle); margin-bottom:8px;">
                <div style="display:flex; align-items:center; justify-content:flex-end; gap:10px; flex-wrap:wrap; direction:rtl; margin-bottom:4px;">
                  <span class="ar" style="font-size:19px; color:#f87171; text-decoration:line-through;">${m.wrong || ""}</span>
                  <span style="color:var(--text-muted); font-weight:800;">←</span>
                  <span class="ar" style="font-size:20px; color:var(--emerald); font-weight:700;">${m.right || ""}</span>
                </div>
                <div style="font-size:13px; color:var(--text-secondary);">${m.reasonUz || ""}</div>
              </div>
            `).join("") : `<div style="font-size:13.5px; color:var(--emerald); padding:8px 12px; background:var(--emerald-bg); border-radius:10px;">Jiddiy imlo yoki grammatik xato aniqlanmadi.</div>`}
          </div>

          <div style="font-size:12px; color:var(--emerald); font-weight:700; margin-bottom:4px;">Yaxşilangan namuna:</div>
          <div class="ar" style="font-size:21px; padding:10px 14px; background:var(--emerald-bg); border-radius:12px; margin-bottom:10px;">${aiRes.correctedAr || ""}</div>
          <div style="font-size:13.5px; color:var(--text-secondary);">
            <b>Tavsiyalar:</b>
            <ul style="margin-left:18px; margin-top:4px;">${(aiRes.tipsUz || []).map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>
        ` : `
          <p style="font-size:14px; color:var(--text-secondary); line-height:1.7;">
            <b>Hajm:</b> ${words} ta söz yozildi (me’yor: ${target} söz).<br/>
            ${this.getAiKey() && this.lastAiError
              ? `<span style="color:#f87171;"><b>AI xatosi:</b> ${this.lastAiError}</span> <button class="btn btn-sm" style="min-height:26px; padding:2px 8px; font-size:11.5px; margin-left:4px;" onclick="App.openAiModal()">Kalitni tekşiriş</button>`
              : `<b>Eslatma:</b> Jonli imlo va uslubiy tekşiruv uçun <button class="btn btn-sm btn-gold" style="min-height:28px; padding:3px 10px; font-size:12px; margin:0 4px;" onclick="App.openAiModal()">AI kalitini ulaş</button> tugmasini bosing.`}
          </p>
        `}
      `;
    }
  },

  /* ==================== 5. GRAMMAR (B2-C1 + XATOLAR DAFTARI) ==================== */
  renderGrammarList(container) {
    const saved = this.state.stats.grammarTests || {};
    const mCount = (this.state.grammarMistakes || []).length;

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.navigate('dashboard')">← Boş sahifa</button>
        <h2 class="module-title">${ICONS.book} Grammatik testlar (B2–C1)</h2>
        <span style="font-size:13px; color:var(--gold); font-weight:700;">12 ta test • 120 ta savol</span>
      </div>

      <div class="mistakes-banner ${mCount === 0 ? "clean" : ""}">
        <div>
          <div style="font-size:15.5px; font-weight:800; display:flex; align-items:center; gap:8px; margin-bottom:3px;">
            ${mCount > 0 ? ICONS.alert : ICONS.checkCircle}
            Xatolar daftari
          </div>
          <p style="font-size:13px; color:var(--text-secondary);">
            ${mCount > 0
              ? `Sizda qayta işlaş uçun <b>${mCount} ta</b> xato qilingan savol yiğilgan.`
              : "Hozirça xato qilingan savollar yöq — barçasi toza."}
          </p>
        </div>
        ${mCount > 0 ? `<button class="btn btn-gold btn-sm" onclick="App.navigate('grammar-mistakes')">Xatolar ustida işlaş (${mCount}) →</button>` : ""}
      </div>

      <div class="grammar-grid">
        ${window.GRAMMAR_TESTS.map((t) => {
          const sc = saved[t.id];
          return `
            <div class="grammar-test-card" onclick="App.navigate('grammar-test', ${t.id})">
              <div style="font-size:12px; color:var(--gold); font-weight:700;">B2–C1</div>
              <div style="font-size:18px; font-weight:800; margin:4px 0;">${t.title}</div>
              <div class="ar" style="font-size:18px; color:var(--text-secondary);">${t.arTitle}</div>
              <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">10 ta savol</div>
              ${sc !== undefined ? `<div class="grammar-score-badge">${ICONS.check} ${sc}/10</div>` : `<div style="margin-top:8px; font-size:12px; color:var(--gold);">Boşlaş →</div>`}
            </div>
          `;
        }).join("")}
      </div>
    `;
  },

  /* --- XATOLAR DAFTARI (SMART REVIEW) --- */
  mrState: { items: [], idx: 0, chosen: null },

  renderGrammarMistakes(container) {
    const keys = [...(this.state.grammarMistakes || [])];
    if (!keys.length) {
      container.innerHTML = `
        <div class="module-header">
          <button class="btn btn-sm" onclick="App.navigate('grammar')">← Testlar röyxati</button>
          <h2 class="module-title">${ICONS.checkCircle} Xatolar daftari</h2>
        </div>
        <div class="card-box" style="text-align:center; padding:36px 20px;">
          <div class="dialog-icon">${ICONS.checkCircle}</div>
          <h3 style="font-size:20px; margin-bottom:6px;">Barça xatolar bartaraf etildi!</h3>
          <p style="font-size:14px; color:var(--text-secondary); margin-bottom:18px;">Xatolar daftaringiz toza. Yangi grammatik testlarni yeçişda davom etişingiz mumkin.</p>
          <button class="btn btn-gold" onclick="App.navigate('grammar')">Testlar röyxatiga qaytiş</button>
        </div>
      `;
      return;
    }

    this.mrState.items = keys.map((k) => {
      const [tid, qIdx] = k.split(":").map(Number);
      const test = window.GRAMMAR_TESTS.find((t) => t.id === tid);
      return test && test.questions[qIdx] ? { key: k, testTitle: test.title, q: test.questions[qIdx] } : null;
    }).filter(Boolean);

    if (this.mrState.idx >= this.mrState.items.length) this.mrState.idx = 0;
    const item = this.mrState.items[this.mrState.idx];
    const locked = this.mrState.chosen !== null;

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.navigate('grammar')">← Testlar röyxati</button>
        <h2 class="module-title">${ICONS.alert} Xatolar daftari (${this.mrState.items.length} ta)</h2>
      </div>

      <div class="q-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13px; color:var(--text-secondary);">
          <span>Manba: <b>${item.testTitle}</b> • Savol ${this.mrState.idx + 1} / ${this.mrState.items.length}</span>
          <span style="color:var(--gold); font-weight:700;">Töğri topsangiz röyxatdan öçadi</span>
        </div>
        <div class="q-text">${item.q.q}</div>
        <div class="opts-grid">
          ${item.q.opts.map((opt, oi) => {
            let cls = "opt-btn";
            if (locked) {
              if (oi === item.q.ans) cls += " correct";
              else if (oi === this.mrState.chosen) cls += " wrong";
            }
            return `<button class="${cls}" ${locked ? "disabled" : ""} onclick="App.answerMistakeReview(${oi})">
              <span style="color:var(--gold); font-weight:700;">${AR_LETTERS[oi]}-</span><span>${opt}</span>
            </button>`;
          }).join("")}
        </div>
        ${locked ? `
          <div class="izoh-box"><b>Ilmiy-nahviy izoh:</b> ${item.q.izoh}</div>
          <div style="text-align:right; margin-top:14px;">
            <button class="btn btn-gold btn-sm" onclick="App.nextMistakeReview()">Keyingi savol →</button>
          </div>
        ` : ""}
      </div>
    `;
  },

  answerMistakeReview(oi) {
    if (this.mrState.chosen !== null) return;
    this.mrState.chosen = oi;
    const item = this.mrState.items[this.mrState.idx];
    if (oi === item.q.ans) {
      this.state.grammarMistakes = this.state.grammarMistakes.filter((k) => k !== item.key);
      this.addStars(1);
    }
    this.renderGrammarMistakes(document.getElementById("view-container"));
  },

  nextMistakeReview() {
    this.mrState.chosen = null;
    if (this.mrState.idx < this.mrState.items.length - 1) this.mrState.idx++;
    else this.mrState.idx = 0;
    this.renderGrammarMistakes(document.getElementById("view-container"));
  },

  grState: { testId: 1, mode: "all", qIdx: 0, answers: {}, qSec: 60, totalSec: 600, paused: false, starsAwarded: false },

  renderGrammarTest(container, testId) {
    const test = window.GRAMMAR_TESTS.find((t) => t.id === testId) || window.GRAMMAR_TESTS[0];
    this.grState = { testId: test.id, mode: "all", qIdx: 0, answers: {}, qSec: 60, totalSec: 600, paused: false, starsAwarded: false };
    this.drawGrammarTest(container, test);
    this.startGrammarTimers(test);
  },

  drawGrammarTest(container, test) {
    const answeredCount = Object.keys(this.grState.answers).length;
    const correctCount = Object.entries(this.grState.answers).filter(([i, a]) => test.questions[i].ans === a).length;
    const acc = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const indices = this.grState.mode === "all" ? test.questions.map((_, i) => i) : [this.grState.qIdx];

    const cardsHtml = indices.map((i) => {
      const q = test.questions[i];
      const chosen = this.grState.answers[i];
      const locked = chosen !== undefined;
      return `
        <div class="q-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:13px; color:var(--text-secondary);">
            <span>Savol ${i + 1} / 10</span>
            ${locked ? `<span style="color:var(--gold); font-weight:700; display:inline-flex; align-items:center; gap:5px;">${ICONS.lock} Javob belgilangan</span>` : ""}
          </div>
          <div class="q-text">${q.q}</div>
          <div class="opts-grid">
            ${q.opts.map((opt, oi) => {
              let cls = "opt-btn";
              if (locked) {
                if (oi === q.ans) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return `<button class="${cls}" ${locked ? "disabled" : ""} onclick="App.answerGrammar(${i}, ${oi})">
                <span style="color:var(--gold); font-weight:700;">${AR_LETTERS[oi]}-</span><span>${opt}</span>
              </button>`;
            }).join("")}
          </div>
          ${locked ? `<div class="izoh-box"><b>Ilmiy-nahviy izoh:</b> ${q.izoh}</div>` : ""}
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.navigate('grammar')">← Testlar röyxati</button>
        <div class="tabs-row" style="margin:0;">
          <button class="tab-btn ${this.grState.mode === "all" ? "active" : ""}" onclick="App.setGrammarMode('all')">${ICONS.list} Barçasi (10)</button>
          <button class="tab-btn ${this.grState.mode === "one" ? "active" : ""}" onclick="App.setGrammarMode('one')">${ICONS.zap} 1 daqiqalik rejim</button>
        </div>
      </div>

      <div class="grammar-hero">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <div>
            <div style="font-size:12px; color:#F8D299; font-weight:700;">B2–C1 DARAJADAGI TEST • ${test.title.toUpperCase()}</div>
            <div class="ar" style="font-size:28px; font-weight:700;">${test.arTitle}</div>
          </div>
          <div style="text-align:right; font-size:12px; opacity:0.9;">
            <div>Tuzuvçi: <b>Usmon Mahmud</b></div>
            <div>Manba: <b>At-Tanal Al-Arobiy</b></div>
          </div>
        </div>
        <div class="grammar-stats-4">
          <div class="g-stat"><span class="v">10</span><span class="l">Jami savollar</span></div>
          <div class="g-stat"><span class="v">10</span><span class="l">Maksimal ball</span></div>
          <div class="g-stat"><span class="v">${correctCount}</span><span class="l">Töplangan ball</span></div>
          <div class="g-stat"><span class="v">${acc}%</span><span class="l">Aniqlik %</span></div>
        </div>
      </div>

      <div class="sticky-timer-bar">
        <div style="display:flex; gap:14px; font-weight:800; font-size:14px;">
          <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.zap} Savol: <span id="gr-q-timer" style="color:var(--gold);">${this.formatTime(this.grState.qSec)}</span></span>
          <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.clock} Jami: <span id="gr-t-timer" style="color:var(--emerald);">${this.formatTime(this.grState.totalSec)}</span></span>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-sm" onclick="App.toggleGrammarPause()">${this.grState.paused ? `${ICONS.play} Davom` : `${ICONS.pause} Pauza`}</button>
          <button class="btn btn-sm" onclick="App.renderGrammarTest(document.getElementById('view-container'), ${test.id})">${ICONS.refresh} Qayta</button>
        </div>
      </div>

      ${cardsHtml}

      ${this.grState.mode === "one" ? `
        <div style="display:flex; justify-content:space-between; margin-bottom:16px;">
          <button class="btn btn-sm" ${this.grState.qIdx === 0 ? "disabled" : ""} onclick="App.stepGrammar(-1)">← Oldingi</button>
          <button class="btn btn-sm btn-gold" ${this.grState.qIdx === 9 ? "disabled" : ""} onclick="App.stepGrammar(1)">Keyingi →</button>
        </div>
      ` : ""}

      <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:10px;">
        <button class="btn btn-gold" onclick="App.finishGrammarTest()">${ICONS.trophy} Umumiy ballni köriş</button>
        <button class="btn" onclick="App.renderGrammarTest(document.getElementById('view-container'), ${test.id})">${ICONS.refresh} Qayta topşiriş</button>
      </div>
    `;
  },

  startGrammarTimers(test) {
    this.clearTimers();
    const t = setInterval(() => {
      if (this.grState.paused) return;
      if (this.grState.totalSec > 0) this.grState.totalSec--;
      if (this.grState.qSec > 0) this.grState.qSec--;
      else if (this.grState.mode === "one" && this.grState.qIdx < 9) {
        this.grState.qIdx++;
        this.grState.qSec = 60;
        this.drawGrammarTest(document.getElementById("view-container"), test);
      }
      const qEl = document.getElementById("gr-q-timer");
      const tEl = document.getElementById("gr-t-timer");
      if (qEl) qEl.textContent = this.formatTime(this.grState.qSec);
      if (tEl) tEl.textContent = this.formatTime(this.grState.totalSec);
    }, 1000);
    this.timers.push(t);
  },

  setGrammarMode(m) {
    this.grState.mode = m;
    this.grState.qSec = 60;
    this.drawGrammarTest(document.getElementById("view-container"), window.GRAMMAR_TESTS.find((t) => t.id === this.grState.testId));
  },
  stepGrammar(d) {
    this.grState.qIdx = Math.max(0, Math.min(9, this.grState.qIdx + d));
    this.grState.qSec = 60;
    this.drawGrammarTest(document.getElementById("view-container"), window.GRAMMAR_TESTS.find((t) => t.id === this.grState.testId));
  },
  toggleGrammarPause() {
    this.grState.paused = !this.grState.paused;
    this.drawGrammarTest(document.getElementById("view-container"), window.GRAMMAR_TESTS.find((t) => t.id === this.grState.testId));
  },
  answerGrammar(qIdx, optIdx) {
    if (this.grState.answers[qIdx] !== undefined) return;
    this.grState.answers[qIdx] = optIdx;
    const test = window.GRAMMAR_TESTS.find((t) => t.id === this.grState.testId);
    const mKey = `${test.id}:${qIdx}`;
    if (!this.state.grammarMistakes) this.state.grammarMistakes = [];
    if (optIdx !== test.questions[qIdx].ans) {
      if (!this.state.grammarMistakes.includes(mKey)) this.state.grammarMistakes.push(mKey);
    } else {
      this.state.grammarMistakes = this.state.grammarMistakes.filter((k) => k !== mKey);
    }
    const correctCount = Object.entries(this.grState.answers).filter(([i, a]) => test.questions[i].ans === a).length;
    this.state.stats.grammarTests[test.id] = correctCount;
    this.saveState();
    this.drawGrammarTest(document.getElementById("view-container"), test);
  },
  finishGrammarTest() {
    const test = window.GRAMMAR_TESTS.find((t) => t.id === this.grState.testId);
    const correctCount = Object.entries(this.grState.answers).filter(([i, a]) => test.questions[i].ans === a).length;
    this.state.stats.grammarTests[test.id] = correctCount;
    if (!this.grState.starsAwarded) { this.grState.starsAwarded = true; this.addStars(correctCount); }
    if (correctCount >= 8) this.launchConfetti();
    this.showDialog({
      icon: ICONS.trophyLg,
      title: `${test.title} yakunlandi`,
      subtitle: "Xato qilingan savollar avtomatik «Xatolar daftari»ga saqlandi.",
      stats: [
        { val: `${correctCount} / 10`, lbl: "Töplangan ball" },
        { val: `+${correctCount}`, lbl: "Yulduzçalar" }
      ],
      btnText: "Testlar röyxatiga qaytiş",
      onClose: () => this.navigate("grammar")
    });
  },


  /* ==================== 5.5 ARAB COUNTRIES (22 DAVLAT — 3D MAP + OFFICIAL FLAGS/EMBLEMS) ==================== */
  ctState: { region: "all", query: "", selectedId: "eg" },

  countryRowHtml(c, idx, isActive) {
    return `
      <tr class="${isActive ? "active-row" : ""}" onclick="App.selectCountry('${c.id}')">
        <td style="font-weight:700; color:var(--gold);">${idx + 1}</td>
        <td>
          <div class="ct-name">
            <img class="flag-img-sm" src="${c.flagUrl}" alt="${c.uz}" loading="lazy" onerror="this.style.display='none'" />
            <div>
              <span class="ct-uz">${c.uz}</span>
              <span class="ct-ar ar">${c.ar}</span>
            </div>
          </div>
        </td>
        <td>
          <b style="color:var(--text-primary);">${c.capitalUz}</b><br/>
          <span class="ar" style="font-size:15px; color:var(--text-muted);">${c.capitalAr}</span>
        </td>
        <td>
          <div class="emblem-cell">
            <img class="emblem-img-sm" src="${c.emblemUrl}" alt="${c.uz} gerbi" loading="lazy" onerror="this.style.display='none'" />
            <span>${c.emblem}</span>
          </div>
        </td>
        <td style="white-space:nowrap; font-weight:700; color:var(--text-primary);">${c.pop}</td>
        <td style="white-space:nowrap;">${c.area}</td>
        <td>${c.currency}</td>
        <td>${c.langs}</td>
      </tr>
    `;
  },

  renderCountries(container) {
    const all = window.ARAB_COUNTRIES || [];
    const filtered = all.filter((c) => {
      const regOk = this.ctState.region === "all" || c.region === this.ctState.region;
      const q = this.ctState.query.trim().toLowerCase();
      const qOk = !q || c.uz.toLowerCase().includes(q) || c.capitalUz.toLowerCase().includes(q) || c.ar.includes(q);
      return regOk && qOk;
    });

    const active = all.find((c) => c.id === this.ctState.selectedId) || filtered[0] || all[0];
    if (active) this.ctState.selectedId = active.id;

    const pinsHtml = all.map((c) => `
      <g class="map-pin ${active && active.id === c.id ? "active" : ""}" onclick="App.selectCountry('${c.id}')">
        <ellipse cx="${c.x}" cy="${c.y + 4}" rx="${active && active.id === c.id ? 9 : 6}" ry="3.2" fill="rgba(0,0,0,0.45)"></ellipse>
        <circle class="pulse" cx="${c.x}" cy="${c.y}" r="${active && active.id === c.id ? 16 : 10}"></circle>
        <circle class="dot" cx="${c.x}" cy="${c.y}" r="${active && active.id === c.id ? 8 : 5}"></circle>
        <text x="${c.x}" y="${c.y - 12}" text-anchor="middle">${c.uz}</text>
      </g>
    `).join("");

    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.navigate('dashboard')">← Boş sahifa</button>
        <h2 class="module-title">${ICONS.globe} Arab mamlakatlari <span class="ar" style="color:var(--gold); font-size:24px;">الدُّوَلُ الْعَرَبِيَّةُ</span></h2>
        <span style="font-size:13px; color:var(--gold); font-weight:700;">22 ta davlat</span>
      </div>

      <div class="card-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:13px; font-weight:800; color:var(--gold); letter-spacing:0.5px;">ARAB OLAMI 3D XARITASI</span>
          <span style="font-size:12.5px; color:var(--text-secondary);">Xaritadan istalgan davlatni tanlang</span>
        </div>

        <div class="arab-map-3d-stage">
          <div class="arab-map-wrap">
            <svg class="arab-map-svg" width="960" height="480" viewBox="0 0 960 480" role="img" aria-label="Arab mamlakatlari 3D xaritasi">
              <defs>
                <linearGradient id="land3dGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#4A366E" />
                  <stop offset="52%" stop-color="#2D4A6A" />
                  <stop offset="100%" stop-color="#1E5A58" />
                </linearGradient>
                <pattern id="seaGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(186,224,248,0.06)" stroke-width="1" />
                </pattern>
              </defs>

              <rect width="960" height="480" fill="url(#seaGrid)" />

              <!-- Sea Labels -->
              <text class="map-sea-label" x="390" y="64" text-anchor="middle">Örta Yer dengizi</text>
              <text class="map-sea-label" x="628" y="270" text-anchor="middle" transform="rotate(56 628 270)">Qizil dengiz</text>
              <text class="map-sea-label" x="855" y="365" text-anchor="middle">Arab dengizi</text>

              <!-- 3D Extrusion Depth Layers -->
              <g transform="translate(0, 12)">
                <path class="map-depth-3" d="M 68 278 L 78 242 L 88 206 L 106 182 L 122 152 L 138 122 L 154 96 L 178 92 L 206 100 L 238 94 L 274 88 L 310 86 L 336 80 L 348 92 L 342 114 L 358 124 L 382 128 L 408 142 L 434 152 L 456 138 L 484 134 L 516 142 L 542 138 L 566 142 L 576 154 L 572 174 L 584 202 L 604 236 L 620 274 L 642 308 L 668 334 L 688 346 L 714 344 L 748 348 L 762 362 L 746 392 L 722 424 L 694 446 L 672 436 L 664 402 L 646 376 L 614 360 L 578 352 L 540 356 L 498 348 L 474 322 L 466 286 L 444 268 L 410 264 L 372 252 L 334 248 L 296 254 L 256 266 L 214 272 L 172 282 L 132 292 L 92 292 Z" />
                <path class="map-depth-3" d="M 576 152 L 584 136 L 592 116 L 602 96 L 624 88 L 654 88 L 684 86 L 712 96 L 724 122 L 732 146 L 744 164 L 758 178 L 774 192 L 792 204 L 818 202 L 838 214 L 866 238 L 874 256 L 856 280 L 826 300 L 792 316 L 754 328 L 716 336 L 688 332 L 676 312 L 664 282 L 644 252 L 622 222 L 604 192 L 590 168 Z" />
                <circle class="map-depth-3" cx="762" cy="448" r="11" />
              </g>
              <g transform="translate(0, 7)">
                <path class="map-depth-2" d="M 68 278 L 78 242 L 88 206 L 106 182 L 122 152 L 138 122 L 154 96 L 178 92 L 206 100 L 238 94 L 274 88 L 310 86 L 336 80 L 348 92 L 342 114 L 358 124 L 382 128 L 408 142 L 434 152 L 456 138 L 484 134 L 516 142 L 542 138 L 566 142 L 576 154 L 572 174 L 584 202 L 604 236 L 620 274 L 642 308 L 668 334 L 688 346 L 714 344 L 748 348 L 762 362 L 746 392 L 722 424 L 694 446 L 672 436 L 664 402 L 646 376 L 614 360 L 578 352 L 540 356 L 498 348 L 474 322 L 466 286 L 444 268 L 410 264 L 372 252 L 334 248 L 296 254 L 256 266 L 214 272 L 172 282 L 132 292 L 92 292 Z" />
                <path class="map-depth-2" d="M 576 152 L 584 136 L 592 116 L 602 96 L 624 88 L 654 88 L 684 86 L 712 96 L 724 122 L 732 146 L 744 164 L 758 178 L 774 192 L 792 204 L 818 202 L 838 214 L 866 238 L 874 256 L 856 280 L 826 300 L 792 316 L 754 328 L 716 336 L 688 332 L 676 312 L 664 282 L 644 252 L 622 222 L 604 192 L 590 168 Z" />
                <circle class="map-depth-2" cx="762" cy="448" r="11" />
              </g>
              <g transform="translate(0, 3)">
                <path class="map-depth-1" d="M 68 278 L 78 242 L 88 206 L 106 182 L 122 152 L 138 122 L 154 96 L 178 92 L 206 100 L 238 94 L 274 88 L 310 86 L 336 80 L 348 92 L 342 114 L 358 124 L 382 128 L 408 142 L 434 152 L 456 138 L 484 134 L 516 142 L 542 138 L 566 142 L 576 154 L 572 174 L 584 202 L 604 236 L 620 274 L 642 308 L 668 334 L 688 346 L 714 344 L 748 348 L 762 362 L 746 392 L 722 424 L 694 446 L 672 436 L 664 402 L 646 376 L 614 360 L 578 352 L 540 356 L 498 348 L 474 322 L 466 286 L 444 268 L 410 264 L 372 252 L 334 248 L 296 254 L 256 266 L 214 272 L 172 282 L 132 292 L 92 292 Z" />
                <path class="map-depth-1" d="M 576 152 L 584 136 L 592 116 L 602 96 L 624 88 L 654 88 L 684 86 L 712 96 L 724 122 L 732 146 L 744 164 L 758 178 L 774 192 L 792 204 L 818 202 L 838 214 L 866 238 L 874 256 L 856 280 L 826 300 L 792 316 L 754 328 L 716 336 L 688 332 L 676 312 L 664 282 L 644 252 L 622 222 L 604 192 L 590 168 Z" />
                <circle class="map-depth-1" cx="762" cy="448" r="11" />
              </g>

              <!-- Top 3D Relief Surface -->
              <path class="map-land-3d" d="M 68 278 L 78 242 L 88 206 L 106 182 L 122 152 L 138 122 L 154 96 L 178 92 L 206 100 L 238 94 L 274 88 L 310 86 L 336 80 L 348 92 L 342 114 L 358 124 L 382 128 L 408 142 L 434 152 L 456 138 L 484 134 L 516 142 L 542 138 L 566 142 L 576 154 L 572 174 L 584 202 L 604 236 L 620 274 L 642 308 L 668 334 L 688 346 L 714 344 L 748 348 L 762 362 L 746 392 L 722 424 L 694 446 L 672 436 L 664 402 L 646 376 L 614 360 L 578 352 L 540 356 L 498 348 L 474 322 L 466 286 L 444 268 L 410 264 L 372 252 L 334 248 L 296 254 L 256 266 L 214 272 L 172 282 L 132 292 L 92 292 Z" />
              <path class="map-land-3d" d="M 576 152 L 584 136 L 592 116 L 602 96 L 624 88 L 654 88 L 684 86 L 712 96 L 724 122 L 732 146 L 744 164 L 758 178 L 774 192 L 792 204 L 818 202 L 838 214 L 866 238 L 874 256 L 856 280 L 826 300 L 792 316 L 754 328 L 716 336 L 688 332 L 676 312 L 664 282 L 644 252 L 622 222 L 604 192 L 590 168 Z" />
              <circle class="map-land-3d" cx="762" cy="448" r="11" />

              ${pinsHtml}
            </svg>
          </div>
        </div>

        ${active ? `
          <div class="country-focus-card">
            <div class="country-focus-top">
              <div style="display:flex; align-items:center; gap:14px;">
                <img class="flag-img-lg" src="${active.flagUrl}" alt="${active.uz}" onerror="this.style.display='none'" />
                <img class="emblem-img-lg" src="${active.emblemUrl}" alt="${active.uz} gerbi" onerror="this.style.display='none'" />
                <div>
                  <div style="font-size:20px; font-weight:800;">${active.uz}</div>
                  <div style="font-size:12.5px; color:var(--text-secondary);">${active.region} • Poytaxti: <b>${active.capitalUz}</b></div>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="ar" style="font-size:28px; color:var(--gold); font-weight:700; line-height:1.2;">${active.ar}</div>
                <div class="ar" style="font-size:18px; color:var(--text-secondary);">${active.capitalAr}</div>
              </div>
            </div>
            <div class="country-focus-grid">
              <div class="cf-item"><span class="k">Gerbi</span><span class="v">${active.emblem}</span></div>
              <div class="cf-item"><span class="k">Aholisi</span><span class="v">${active.pop}</span></div>
              <div class="cf-item"><span class="k">Maydoni</span><span class="v">${active.area}</span></div>
              <div class="cf-item"><span class="k">Pul birligi</span><span class="v">${active.currency}</span></div>
              <div class="cf-item"><span class="k">Rasmiy tili</span><span class="v">${active.langs}</span></div>
            </div>
          </div>
        ` : ""}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div class="tabs-row" style="margin:0;">
            <button class="tab-btn ${this.ctState.region === "all" ? "active" : ""}" onclick="App.setCountryRegion('all')">Barçasi (22)</button>
            <button class="tab-btn ${this.ctState.region === "Osiyo" ? "active" : ""}" onclick="App.setCountryRegion('Osiyo')">Osiyo (12)</button>
            <button class="tab-btn ${this.ctState.region === "Afrika" ? "active" : ""}" onclick="App.setCountryRegion('Afrika')">Afrika (10)</button>
          </div>
          <input id="country-search-input" type="text" class="input-field" style="max-width:260px; padding:9px 14px; font-size:13.5px;"
            placeholder="Davlat yoki poytaxt qidiriş..." value="${this.ctState.query}"
            oninput="App.onCountrySearch(this.value)" />
        </div>

        <div class="countries-table-wrap">
          <table class="countries-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Bayroq va nomi</th>
                <th>Poytaxti</th>
                <th>Gerbi</th>
                <th>Aholisi</th>
                <th>Maydoni</th>
                <th>Pul birligi</th>
                <th>Rasmiy tili</th>
              </tr>
            </thead>
            <tbody id="countries-tbody">
              ${filtered.map((c, idx) => this.countryRowHtml(c, idx, active && active.id === c.id)).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  onCountrySearch(val) {
    this.ctState.query = val;
    const tbody = document.getElementById("countries-tbody");
    if (!tbody) return;
    const all = window.ARAB_COUNTRIES || [];
    const q = val.trim().toLowerCase();
    const filtered = all.filter((c) => {
      const regOk = this.ctState.region === "all" || c.region === this.ctState.region;
      const qOk = !q || c.uz.toLowerCase().includes(q) || c.capitalUz.toLowerCase().includes(q) || c.ar.includes(q);
      return regOk && qOk;
    });
    tbody.innerHTML = filtered.length
      ? filtered.map((c, idx) => this.countryRowHtml(c, idx, this.ctState.selectedId === c.id)).join("")
      : `<tr><td colspan="8" style="text-align:center; padding:22px; color:var(--text-muted);">Mos davlat topilmadi.</td></tr>`;
  },
  selectCountry(id) {
    this.ctState.selectedId = id;
    this.renderCountries(document.getElementById("view-container"));
  },
  setCountryRegion(reg) {
    this.ctState.region = reg;
    this.renderCountries(document.getElementById("view-container"));
  },

  /* ==================== 6. GAMES HUB ==================== */
  renderGamesHub(container, activeTab) {
    container.innerHTML = `
      <div class="module-header">
        <button class="btn btn-sm" onclick="App.navigate('dashboard')">← Boş sahifa</button>
        <h2 class="module-title">${ICONS.game} Arab tili öyinlari</h2>
      </div>
      <div class="tabs-row">
        <button class="tab-btn ${activeTab === "wordle" ? "active" : ""}" onclick="App.navigate('games', 'wordle')">${ICONS.grid} كلمة اليوم (Söztop)</button>
        <button class="tab-btn ${activeTab === "scramble" ? "active" : ""}" onclick="App.navigate('games', 'scramble')">${ICONS.shuffle} رتّب الكلمة</button>
        <button class="tab-btn ${activeTab === "match" ? "active" : ""}" onclick="App.navigate('games', 'match')">${ICONS.zap} طابق الكلمات (Juftini top)</button>
      </div>
      <div id="game-stage"></div>
    `;
    if (activeTab === "wordle") this.initWordle();
    else if (activeTab === "scramble") this.initScramble();
    else this.initMatchGame();
  },

  /* --- GAME 1: كلمة اليوم (EXACT CLASSIC WORDLE + PHYSICAL KEYBOARD) --- */
  wlState: { wordObj: null, guesses: [], current: "", done: false, won: false, keyColors: {} },

  bindWordlePhysicalKeyboard() {
    window.addEventListener("keydown", (e) => {
      if (this.currentView !== "games" || this.activeGameTab !== "wordle" || this.wlState.done) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "Backspace") { e.preventDefault(); this.wlBackspace(); }
      else if (e.key === "Enter") { e.preventDefault(); this.wlSubmit(); }
      else if (/^[\u0621-\u064A]$/.test(e.key)) { e.preventDefault(); this.wlKey(e.key); }
    });
  },

  evaluateWordleGuess(guess, target) {
    const res = ["absent", "absent", "absent", "absent", "absent"];
    const rem = {};
    for (let i = 0; i < 5; i++) {
      if (guess[i] === target[i]) res[i] = "correct";
      else rem[target[i]] = (rem[target[i]] || 0) + 1;
    }
    for (let i = 0; i < 5; i++) {
      if (res[i] === "correct") continue;
      if (rem[guess[i]] > 0) {
        res[i] = "present";
        rem[guess[i]]--;
      }
    }
    return res;
  },

  initWordle() {
    const today = getTodayKey();
    const idx = getDayNumber() % window.WORDLE_WORDS.length;
    const saved = this.state.wordleDaily?.[today];
    if (saved) {
      this.wlState = { wordObj: window.WORDLE_WORDS[idx], guesses: saved.guesses || [], current: "", done: !!saved.done, won: !!saved.won, keyColors: saved.keyColors || {} };
    } else {
      this.wlState = { wordObj: window.WORDLE_WORDS[idx], guesses: [], current: "", done: false, won: false, keyColors: {} };
    }
    this.drawWordle();
  },

  getTimeUntilTomorrow() {
    const now = new Date();
    const tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = Math.max(0, Math.floor((tom - now) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  },

  drawWordle() {
    const stage = document.getElementById("game-stage");
    if (!stage) return;
    const target = this.wlState.wordObj.w;

    let boardHtml = "";
    for (let r = 0; r < 6; r++) {
      let rowHtml = "";
      const guess = this.wlState.guesses[r] || (r === this.wlState.guesses.length ? this.wlState.current : "");
      const evaluated = r < this.wlState.guesses.length;
      const statuses = evaluated ? this.evaluateWordleGuess(guess, target) : null;
      for (let c = 0; c < 5; c++) {
        const ch = guess[c] || "";
        let cls = "wordle-cell";
        if (ch && !evaluated) cls += " filled";
        if (evaluated) cls += " " + statuses[c];
        rowHtml += `<div class="${cls}">${ch}</div>`;
      }
      boardHtml += `<div class="wordle-row">${rowHtml}</div>`;
    }

    const kbRows = [
      ["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج"],
      ["ش","س","ي","ب","ل","ا","ت","ن","م","ك","ط"],
      ["ذ","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","د","أ","إ"]
    ];

    stage.innerHTML = `
      <div class="card-box" style="text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span class="ar" style="font-size:26px; font-weight:700; color:var(--gold);">كلمة اليوم</span>
          <button class="btn btn-sm" onclick="App.openWordleHelp()">${ICONS.help} Qanday öynaladi?</button>
        </div>
        <p style="font-size:13px; color:var(--text-secondary);">Har kuni 1 ta yangi 5 harfli söz. Uni 6 ta urinişda toping.</p>

        <div class="wordle-board">${boardHtml}</div>

        ${this.wlState.done ? `
          <div style="margin:14px auto; max-width:380px; padding:16px; border-radius:16px; background:var(--amber-bg); border:1px solid var(--gold);">
            <div style="font-weight:800; margin-bottom:4px;">${this.wlState.won ? "Barakalla! Bugungi sözni topdingiz (+10 yulduzça)" : "Bugungi urinişlar tugadi"}</div>
            <div class="ar" style="font-size:32px; color:var(--gold);">${this.wlState.wordObj.v}</div>
            <div style="font-size:14px; margin-bottom:8px;">Ma’nosi: <b>${this.wlState.wordObj.uz}</b></div>
            <div style="font-size:12.5px; color:var(--text-secondary);">Keyingi sözgaça qolgan vaqt: <b id="wl-next-timer">${this.getTimeUntilTomorrow()}</b></div>
          </div>
        ` : ""}

        <div class="ar-keyboard">
          ${kbRows.map((row) => `
            <div class="kb-row">
              ${row.map((k) => `<button class="kb-key ${this.wlState.keyColors[k] || ""}" ${this.wlState.done ? "disabled" : ""} onclick="App.wlKey('${k}')">${k}</button>`).join("")}
            </div>
          `).join("")}
          <div class="kb-row">
            <button class="kb-key wide btn-gold" ${this.wlState.done ? "disabled" : ""} onclick="App.wlSubmit()">Tekşiriş</button>
            <button class="kb-key wide" ${this.wlState.done ? "disabled" : ""} onclick="App.wlBackspace()">⌫ Öçiriş</button>
          </div>
        </div>
      </div>
    `;

    if (this.wlState.done) {
      this.clearTimers();
      const t = setInterval(() => {
        const el = document.getElementById("wl-next-timer");
        if (el) el.textContent = this.getTimeUntilTomorrow();
      }, 1000);
      this.timers.push(t);
    }
  },

  wlKey(ch) {
    if (this.wlState.done || this.wlState.current.length >= 5) return;
    this.wlState.current += ch;
    this.drawWordle();
  },
  wlBackspace() {
    if (this.wlState.done) return;
    this.wlState.current = this.wlState.current.slice(0, -1);
    this.drawWordle();
  },
  wlSubmit() {
    if (this.wlState.done || this.wlState.current.length !== 5) return;
    const g = this.wlState.current;
    const target = this.wlState.wordObj.w;
    const statuses = this.evaluateWordleGuess(g, target);
    this.wlState.guesses.push(g);
    this.wlState.current = "";

    for (let i = 0; i < 5; i++) {
      const ch = g[i];
      const st = statuses[i];
      if (st === "correct") this.wlState.keyColors[ch] = "correct";
      else if (st === "present" && this.wlState.keyColors[ch] !== "correct") this.wlState.keyColors[ch] = "present";
      else if (!this.wlState.keyColors[ch]) this.wlState.keyColors[ch] = "absent";
    }

    if (g === target) {
      this.wlState.done = true;
      this.wlState.won = true;
      this.state.stats.wordleWon++;
      this.addStars(10);
      this.launchConfetti();
    } else if (this.wlState.guesses.length >= 6) {
      this.wlState.done = true;
    }

    if (!this.state.wordleDaily) this.state.wordleDaily = {};
    this.state.wordleDaily[getTodayKey()] = {
      guesses: this.wlState.guesses,
      done: this.wlState.done,
      won: this.wlState.won,
      keyColors: this.wlState.keyColors
    };
    this.saveState();
    this.drawWordle();
  },

  /* --- GAME 2: رتّب الكلمة (158 WORDS + STUDIO DIALOG) --- */
  scState: { mode: "calm", wordObj: null, tiles: [], picked: [], solved: false, timer: 60, score: 0, deck: [] },

  refillScrambleDeck() {
    const arr = window.SCRAMBLE_WORDS.map((_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.scState.deck = arr;
  },

  initScramble(mode) {
    this.clearTimers();
    this.scState.mode = mode || this.scState.mode || "calm";
    this.scState.score = 0;
    this.scState.timer = 60;
    if (!this.scState.deck || !this.scState.deck.length) this.refillScrambleDeck();
    this.nextScrambleWord();
    if (this.scState.mode === "speed") {
      const t = setInterval(() => {
        this.scState.timer--;
        const el = document.getElementById("sc-timer");
        if (el) el.innerHTML = `${ICONS.clock} ${this.scState.timer}s`;
        if (this.scState.timer <= 0) {
          clearInterval(t);
          const finalScore = this.scState.score;
          this.showDialog({
            icon: ICONS.trophyLg,
            title: "Tezkor raund yakunlandi",
            subtitle: "60 soniya içida yaxşi natija körsatdingiz.",
            stats: [
              { val: `${finalScore} ta`, lbl: "Topilgan sözlar" },
              { val: `+${finalScore * 3}`, lbl: "Yulduzçalar" }
            ],
            btnText: "Tinç rejimga qaytiş",
            onClose: () => this.initScramble("calm")
          });
        }
      }, 1000);
      this.timers.push(t);
    }
  },

  nextScrambleWord() {
    if (!this.scState.deck || !this.scState.deck.length) this.refillScrambleDeck();
    const obj = window.SCRAMBLE_WORDS[this.scState.deck.pop()];
    const letters = obj.w.split("");
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    this.scState.wordObj = obj;
    this.scState.tiles = letters.map((ch, idx) => ({ ch, idx, used: false }));
    this.scState.picked = [];
    this.scState.solved = false;
    this.drawScramble();
  },

  drawScramble() {
    const stage = document.getElementById("game-stage");
    if (!stage) return;
    const built = this.scState.picked.map((t) => t.ch).join("");

    stage.innerHTML = `
      <div class="card-box" style="text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <span class="ar" style="font-size:26px; font-weight:700; color:var(--gold);">رتّب الكلمة</span>
          <div style="display:flex; gap:8px;">
            <button class="tab-btn ${this.scState.mode === "calm" ? "active" : ""}" onclick="App.initScramble('calm')">Tinç rejim</button>
            <button class="tab-btn ${this.scState.mode === "speed" ? "active" : ""}" onclick="App.initScramble('speed')">${ICONS.zap} Tezkor (60s)</button>
          </div>
        </div>

        ${this.scState.mode === "speed" ? `<div style="font-weight:800; color:var(--gold); margin-bottom:10px; display:inline-flex; align-items:center; gap:10px;"><span id="sc-timer">${ICONS.clock} ${this.scState.timer}s</span><span>• Topilgan: ${this.scState.score}</span></div>` : ""}

        <p style="font-size:13.5px; color:var(--text-secondary);">Betartib harflarni töğri tartiblab arabça söz yasang.</p>

        <div class="scramble-display">${built || "..."}</div>

        <div class="scramble-tiles">
          ${this.scState.tiles.map((t, i) => `
            <button class="s-tile" ${t.used ? "disabled" : ""} onclick="App.pickScTile(${i})">${t.ch}</button>
          `).join("")}
        </div>

        ${this.scState.solved ? `
          <div style="margin:12px auto; max-width:360px; padding:14px; border-radius:16px; background:var(--emerald-bg); border:1px solid var(--emerald);">
            <div style="font-weight:800; color:var(--emerald); display:inline-flex; align-items:center; gap:6px;">${ICONS.checkCircle} Töğri! (+3 yulduzça)</div>
            <div class="ar" style="font-size:32px; margin:4px 0;">${this.scState.wordObj.v}</div>
            <div style="font-size:15px; margin-bottom:10px;">Ma’nosi: <b>${this.scState.wordObj.uz}</b></div>
            <button class="btn btn-gold btn-sm" onclick="App.nextScrambleWord()">Keyingi söz →</button>
          </div>
        ` : `
          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:10px;">
            <button class="btn btn-sm" onclick="App.scUndo()">⌫ Orqaga</button>
            <button class="btn btn-sm" onclick="App.scHint()">${ICONS.bulb} 1 harf oçiş</button>
            <button class="btn btn-sm" onclick="App.nextScrambleWord()">Ötkazib yuboriş →</button>
          </div>
        `}
      </div>
    `;
  },

  pickScTile(i) {
    if (this.scState.solved || this.scState.tiles[i].used) return;
    this.scState.tiles[i].used = true;
    this.scState.picked.push(this.scState.tiles[i]);
    const built = this.scState.picked.map((t) => t.ch).join("");
    if (built === this.scState.wordObj.w) {
      this.scState.solved = true;
      this.scState.score++;
      this.state.stats.scrambleWon++;
      this.addStars(3);
      this.launchConfetti();
    }
    this.drawScramble();
  },
  scUndo() {
    if (!this.scState.picked.length || this.scState.solved) return;
    const last = this.scState.picked.pop();
    const orig = this.scState.tiles.find((t) => t.idx === last.idx);
    if (orig) orig.used = false;
    this.drawScramble();
  },
  scHint() {
    if (this.scState.solved) return;
    const nextPos = this.scState.picked.length;
    const neededChar = this.scState.wordObj.w[nextPos];
    const tileIdx = this.scState.tiles.findIndex((t) => !t.used && t.ch === neededChar);
    if (tileIdx >= 0) this.pickScTile(tileIdx);
  },

  /* --- GAME 3: طابق الكلمات (JUFTINI TOP — ARABCHA-O'ZBEKCHA MOSLASH) --- */
  mtState: { pairs: [], arList: [], uzList: [], selAr: null, selUz: null, matched: [], wrongPair: null, combo: 0, mistakes: 0, round: 1, done: false },

  initMatchGame(nextRound = false) {
    this.clearTimers();
    const pool = [...(window.SCRAMBLE_WORDS || []), ...(window.WORDLE_WORDS || [])];
    const seen = new Set();
    const unique = [];
    for (const item of pool) {
      if (item && item.v && item.uz && !seen.has(item.w)) {
        seen.add(item.w);
        unique.push(item);
      }
    }
    for (let i = unique.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [unique[i], unique[j]] = [unique[j], unique[i]];
    }
    const picked = unique.slice(0, 6).map((x, idx) => ({ id: idx, ar: x.v, uz: x.uz }));
    const shuffleArr = (arr) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    this.mtState = {
      pairs: picked,
      arList: shuffleArr(picked),
      uzList: shuffleArr(picked),
      selAr: null,
      selUz: null,
      matched: [],
      wrongPair: null,
      combo: 0,
      mistakes: 0,
      round: nextRound ? (this.mtState.round || 1) + 1 : 1,
      done: false
    };
    this.drawMatchGame();
  },

  drawMatchGame() {
    const stage = document.getElementById("game-stage");
    if (!stage) return;
    const st = this.mtState;

    const btnStyle = (isMatched, isSelected, isWrong) => {
      if (isMatched) return "background:var(--emerald-bg); border:1.5px solid var(--emerald); color:var(--emerald); opacity:0.65; cursor:default;";
      if (isWrong) return "background:rgba(248,113,113,0.18); border:1.5px solid #f87171; color:#f87171;";
      if (isSelected) return "background:var(--amber-bg); border:1.5px solid var(--gold); color:var(--gold); transform:scale(1.02);";
      return "background:var(--bg-input); border:1.5px solid var(--border-subtle); color:var(--text-primary);";
    };

    stage.innerHTML = `
      <div class="card-box" style="text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span class="ar" style="font-size:26px; font-weight:700; color:var(--gold);">طابق الكلمات</span>
          <div style="display:flex; gap:8px; align-items:center; font-size:13px; font-weight:700;">
            <span style="color:var(--gold);">Raund #${st.round}</span>
            <span style="color:var(--emerald);">${st.matched.length} / ${st.pairs.length}</span>
            ${st.combo >= 2 ? `<span style="background:var(--amber-bg); color:var(--gold); padding:2px 8px; border-radius:999px;">🔥 ${st.combo}x</span>` : ""}
          </div>
        </div>
        <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:16px;">Har bir arabça sözni uning töğri özbekça tarjimasi bilan juftlang.</p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:560px; margin:0 auto 16px;">
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${st.arList.map((item) => {
              const isM = st.matched.includes(item.id);
              const isS = st.selAr === item.id;
              const isW = st.wrongPair && st.wrongPair.ar === item.id;
              return `<button type="button" ${isM ? "disabled" : ""} onclick="App.selectMatchAr(${item.id})"
                class="ar" style="padding:12px 10px; border-radius:14px; font-size:24px; font-weight:700; transition:all 0.18s; cursor:pointer; ${btnStyle(isM, isS, isW)}">
                ${item.ar}
              </button>`;
            }).join("")}
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${st.uzList.map((item) => {
              const isM = st.matched.includes(item.id);
              const isS = st.selUz === item.id;
              const isW = st.wrongPair && st.wrongPair.uz === item.id;
              return `<button type="button" ${isM ? "disabled" : ""} onclick="App.selectMatchUz(${item.id})"
                style="padding:12px 10px; border-radius:14px; font-size:14.5px; font-weight:700; min-height:54px; transition:all 0.18s; cursor:pointer; ${btnStyle(isM, isS, isW)}">
                ${item.uz}
              </button>`;
            }).join("")}
          </div>
        </div>

        ${st.done ? `
          <div style="margin:12px auto; max-width:380px; padding:16px; border-radius:16px; background:var(--emerald-bg); border:1px solid var(--emerald);">
            <div style="font-weight:800; color:var(--emerald); font-size:16px; margin-bottom:4px;">${ICONS.checkCircle} Barakalla! Barcha juftliklar topildi</div>
            <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:10px;">Xatolar: <b>${st.mistakes}</b> • Mukofot: <b style="color:var(--gold);">+${st.mistakes === 0 ? 6 : 4} yulduzça</b></div>
            <button class="btn btn-gold btn-sm" onclick="App.initMatchGame(true)">Keyingi raund →</button>
          </div>
        ` : `
          <button class="btn btn-sm" onclick="App.initMatchGame(false)">${ICONS.refresh} Yangi sözlar</button>
        `}
      </div>
    `;
  },

  selectMatchAr(id) {
    if (this.mtState.done || this.mtState.matched.includes(id)) return;
    this.mtState.selAr = id;
    this.mtState.wrongPair = null;
    this.checkMatchPair();
  },

  selectMatchUz(id) {
    if (this.mtState.done || this.mtState.matched.includes(id)) return;
    this.mtState.selUz = id;
    this.mtState.wrongPair = null;
    this.checkMatchPair();
  },

  checkMatchPair() {
    const st = this.mtState;
    if (st.selAr !== null && st.selUz !== null) {
      if (st.selAr === st.selUz) {
        st.matched.push(st.selAr);
        st.combo++;
        st.selAr = null;
        st.selUz = null;
        if (st.matched.length === st.pairs.length) {
          st.done = true;
          this.state.stats.scrambleWon = (this.state.stats.scrambleWon || 0) + 1;
          this.addStars(st.mistakes === 0 ? 6 : 4);
          this.launchConfetti();
        }
        this.drawMatchGame();
      } else {
        st.mistakes++;
        st.combo = 0;
        st.wrongPair = { ar: st.selAr, uz: st.selUz };
        st.selAr = null;
        st.selUz = null;
        this.drawMatchGame();
        setTimeout(() => {
          if (this.mtState.wrongPair) {
            this.mtState.wrongPair = null;
            this.drawMatchGame();
          }
        }, 650);
      }
    } else {
      this.drawMatchGame();
    }
  }
};

window.addEventListener("DOMContentLoaded", () => App.init());
