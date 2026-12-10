/* =========================================================
   Penaltı Macerası — Ana Sınıfı Eğitici Penaltı Oyunu
   Tamamen çevrimdışı çalışır (dosya:// üzerinden de açılır)
   ========================================================= */

(function () {
  "use strict";

  // -------------------- GÖRSEL ÖN YÜKLEME --------------------
  const PRELOAD_IMAGES = [
    "stadium_bg.jpg",
    "ball.png",
    "keeper_idle.png",
    "keeper_dive.png",
    "keeper_catch.png",
    "striker_straight_back.png",
    "striker_back.png",
    "striker_kick.png",
  ];
  PRELOAD_IMAGES.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  // -------------------- SVG ŞEKİL YARDIMCISI --------------------
  function makeShapeSVG(shape, fill) {
    const stroke = "rgba(0,0,0,0.18)";
    let inner = "";
    switch (shape) {
      case "circle":
        inner = `<circle cx="50" cy="50" r="40" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "square":
        inner = `<rect x="14" y="14" width="72" height="72" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "triangle":
        inner = `<polygon points="50,10 90,86 10,86" stroke-linejoin="round" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "rectangle":
        inner = `<rect x="8" y="25" width="84" height="50" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "star":
        inner = `<polygon points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36" stroke-linejoin="round" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "heart":
        inner = `<path d="M50 86 C20 66 10 46 10 31 C10 18 20 10 32 10 C40 10 46 14 50 21 C54 14 60 10 68 10 C80 10 90 18 90 31 C90 46 80 66 50 86 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      case "diamond":
        inner = `<polygon points="50,8 88,50 50,92 12,50" stroke-linejoin="round" fill="${fill}" stroke="${stroke}" stroke-width="4" />`;
        break;
      default:
        inner = `<circle cx="50" cy="50" r="40" fill="${fill}" />`;
    }
    return `<svg class="opt-shape-svg" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  }

  // -------------------- ANA SINIFI SORU BANKASI --------------------
  const CATEGORY_META = {
    colors: { label: "🎨 Renkler" },
    shapes: { label: "🔺 Şekiller" },
    numbers: { label: "🔢 Sayılar" },
    animals: { label: "🐾 Hayvanlar ve Kavramlar" },
    custom: { label: "👩‍🏫 Öğretmen Sorusu" },
  };

  const BUILTIN_QUESTIONS = [
    // ===== RENKLER =====
    {
      cat: "colors",
      text: "Hangisi KIRMIZI renk?",
      speak: "Hangisi kırmızı renk?",
      options: [
        { type: "color", color: "#ef4444", label: "Kırmızı" },
        { type: "color", color: "#3b82f6", label: "Mavi" },
        { type: "color", color: "#facc15", label: "Sarı" },
      ],
      answer: 0,
    },
    {
      cat: "colors",
      text: "Hangisi MAVİ renk?",
      speak: "Hangisi mavi renk?",
      options: [
        { type: "color", color: "#22c55e", label: "Yeşil" },
        { type: "color", color: "#2563eb", label: "Mavi" },
        { type: "color", color: "#f97316", label: "Turuncu" },
      ],
      answer: 1,
    },
    {
      cat: "colors",
      text: "Hangisi SARI renk?",
      speak: "Hangisi sarı renk?",
      options: [
        { type: "color", color: "#a855f7", label: "Mor" },
        { type: "color", color: "#ec4899", label: "Pembe" },
        { type: "color", color: "#facc15", label: "Sarı" },
      ],
      answer: 2,
    },
    {
      cat: "colors",
      text: "Hangisi YEŞİL renk?",
      speak: "Hangisi yeşil renk?",
      options: [
        { type: "color", color: "#22c55e", label: "Yeşil" },
        { type: "color", color: "#ef4444", label: "Kırmızı" },
        { type: "color", color: "#92400e", label: "Kahverengi" },
      ],
      answer: 0,
    },
    {
      cat: "colors",
      text: "Hangisi TURUNCU renk?",
      speak: "Hangisi turuncu renk?",
      options: [
        { type: "color", color: "#3b82f6", label: "Mavi" },
        { type: "color", color: "#f97316", label: "Turuncu" },
        { type: "color", color: "#111827", label: "Siyah" },
      ],
      answer: 1,
    },
    {
      cat: "colors",
      text: "Hangisi MOR renk?",
      speak: "Hangisi mor renk?",
      options: [
        { type: "color", color: "#facc15", label: "Sarı" },
        { type: "color", color: "#22c55e", label: "Yeşil" },
        { type: "color", color: "#9333ea", label: "Mor" },
      ],
      answer: 2,
    },
    {
      cat: "colors",
      text: "Hangisi PEMBE renk?",
      speak: "Hangisi pembe renk?",
      options: [
        { type: "color", color: "#f472b6", label: "Pembe" },
        { type: "color", color: "#2563eb", label: "Mavi" },
        { type: "color", color: "#f97316", label: "Turuncu" },
      ],
      answer: 0,
    },
    {
      cat: "colors",
      text: "Güneş hangi renktir?",
      speak: "Güneş hangi renktir?",
      visual: { type: "bigEmoji", emoji: "☀️" },
      options: [
        { type: "color", color: "#2563eb", label: "Mavi" },
        { type: "color", color: "#facc15", label: "Sarı" },
        { type: "color", color: "#9333ea", label: "Mor" },
      ],
      answer: 1,
    },
    {
      cat: "colors",
      text: "Ağaç yaprağı genelde hangi renktir?",
      speak: "Ağaç yaprağı genelde hangi renktir?",
      visual: { type: "bigEmoji", emoji: "🍃" },
      options: [
        { type: "color", color: "#22c55e", label: "Yeşil" },
        { type: "color", color: "#ec4899", label: "Pembe" },
        { type: "color", color: "#111827", label: "Siyah" },
      ],
      answer: 0,
    },
    {
      cat: "colors",
      text: "Çilek hangi renktir?",
      speak: "Çilek hangi renktir?",
      visual: { type: "bigEmoji", emoji: "🍓" },
      options: [
        { type: "color", color: "#3b82f6", label: "Mavi" },
        { type: "color", color: "#facc15", label: "Sarı" },
        { type: "color", color: "#ef4444", label: "Kırmızı" },
      ],
      answer: 2,
    },

    // ===== ŞEKİLLER =====
    {
      cat: "shapes",
      text: "Hangisi DAİRE (Yuvarlak)?",
      speak: "Hangisi daire, yani yuvarlak?",
      options: [
        { type: "shape", shape: "circle", color: "#3b82f6", label: "Daire" },
        { type: "shape", shape: "square", color: "#ef4444", label: "Kare" },
        { type: "shape", shape: "triangle", color: "#22c55e", label: "Üçgen" },
      ],
      answer: 0,
    },
    {
      cat: "shapes",
      text: "Hangisi ÜÇGEN?",
      speak: "Hangisi üçgen?",
      options: [
        { type: "shape", shape: "square", color: "#f97316", label: "Kare" },
        { type: "shape", shape: "triangle", color: "#a855f7", label: "Üçgen" },
        { type: "shape", shape: "circle", color: "#eab308", label: "Daire" },
      ],
      answer: 1,
    },
    {
      cat: "shapes",
      text: "Hangisi KARE?",
      speak: "Hangisi kare?",
      options: [
        { type: "shape", shape: "circle", color: "#22c55e", label: "Daire" },
        { type: "shape", shape: "star", color: "#facc15", label: "Yıldız" },
        { type: "shape", shape: "square", color: "#ef4444", label: "Kare" },
      ],
      answer: 2,
    },
    {
      cat: "shapes",
      text: "Hangisi YILDIZ?",
      speak: "Hangisi yıldız şekli?",
      options: [
        { type: "shape", shape: "star", color: "#facc15", label: "Yıldız" },
        { type: "shape", shape: "heart", color: "#ec4899", label: "Kalp" },
        { type: "shape", shape: "triangle", color: "#3b82f6", label: "Üçgen" },
      ],
      answer: 0,
    },
    {
      cat: "shapes",
      text: "Hangisi KALP?",
      speak: "Hangisi kalp şekli?",
      options: [
        { type: "shape", shape: "diamond", color: "#06b6d4", label: "Baklava" },
        { type: "shape", shape: "heart", color: "#ef4444", label: "Kalp" },
        { type: "shape", shape: "circle", color: "#a855f7", label: "Daire" },
      ],
      answer: 1,
    },
    {
      cat: "shapes",
      text: "Hangisi DİKDÖRTGEN?",
      speak: "Hangisi dikdörtgen?",
      options: [
        { type: "shape", shape: "triangle", color: "#f97316", label: "Üçgen" },
        { type: "shape", shape: "circle", color: "#22c55e", label: "Daire" },
        { type: "shape", shape: "rectangle", color: "#2563eb", label: "Dikdörtgen" },
      ],
      answer: 2,
    },
    {
      cat: "shapes",
      text: "Futbol topu hangi şekle benzer?",
      speak: "Futbol topu hangi şekle benzer?",
      visual: { type: "bigEmoji", emoji: "⚽" },
      options: [
        { type: "shape", shape: "circle", color: "#22c55e", label: "Daire" },
        { type: "shape", shape: "triangle", color: "#ef4444", label: "Üçgen" },
        { type: "shape", shape: "rectangle", color: "#3b82f6", label: "Dikdörtgen" },
      ],
      answer: 0,
    },
    {
      cat: "shapes",
      text: "Hangi şeklin 3 köşesi vardır?",
      speak: "Hangi şeklin üç köşesi vardır?",
      options: [
        { type: "shape", shape: "circle", color: "#3b82f6", label: "Daire" },
        { type: "shape", shape: "triangle", color: "#f97316", label: "Üçgen" },
        { type: "shape", shape: "square", color: "#a855f7", label: "Kare" },
      ],
      answer: 1,
    },

    // ===== SAYILAR VE SAYMA (1-10) =====
    {
      cat: "numbers",
      text: "Burada kaç tane ELMA var?",
      speak: "Resimde kaç tane elma var? Birlikte sayalım!",
      visual: { type: "count", emoji: "🍎", count: 3 },
      options: [
        { type: "number", num: 2 },
        { type: "number", num: 3 },
        { type: "number", num: 5 },
      ],
      answer: 1,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane TOP var?",
      speak: "Resimde kaç tane top var?",
      visual: { type: "count", emoji: "⚽", count: 2 },
      options: [
        { type: "number", num: 2 },
        { type: "number", num: 4 },
        { type: "number", num: 1 },
      ],
      answer: 0,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane YILDIZ var?",
      speak: "Resimde kaç tane yıldız var?",
      visual: { type: "count", emoji: "⭐", count: 4 },
      options: [
        { type: "number", num: 3 },
        { type: "number", num: 6 },
        { type: "number", num: 4 },
      ],
      answer: 2,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane ÖRDEK var?",
      speak: "Resimde kaç tane ördek var?",
      visual: { type: "count", emoji: "🐥", count: 5 },
      options: [
        { type: "number", num: 5 },
        { type: "number", num: 3 },
        { type: "number", num: 7 },
      ],
      answer: 0,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane KELEBEK var?",
      speak: "Resimde kaç tane kelebek var?",
      visual: { type: "count", emoji: "🦋", count: 6 },
      options: [
        { type: "number", num: 4 },
        { type: "number", num: 6 },
        { type: "number", num: 8 },
      ],
      answer: 1,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane ÇİLEK var?",
      speak: "Resimde kaç tane çilek var?",
      visual: { type: "count", emoji: "🍓", count: 7 },
      options: [
        { type: "number", num: 5 },
        { type: "number", num: 9 },
        { type: "number", num: 7 },
      ],
      answer: 2,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane ÇİÇEK var?",
      speak: "Resimde kaç tane çiçek var?",
      visual: { type: "count", emoji: "🌸", count: 8 },
      options: [
        { type: "number", num: 8 },
        { type: "number", num: 6 },
        { type: "number", num: 5 },
      ],
      answer: 0,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane ARABA var?",
      speak: "Resimde kaç tane araba var?",
      visual: { type: "count", emoji: "🚗", count: 1 },
      options: [
        { type: "number", num: 3 },
        { type: "number", num: 1 },
        { type: "number", num: 2 },
      ],
      answer: 1,
    },
    {
      cat: "numbers",
      text: "Burada kaç tane BALON var?",
      speak: "Resimde kaç tane balon var?",
      visual: { type: "count", emoji: "🎈", count: 9 },
      options: [
        { type: "number", num: 7 },
        { type: "number", num: 9 },
        { type: "number", num: 6 },
      ],
      answer: 1,
    },
    {
      cat: "numbers",
      text: "Hangisinde DAHA ÇOK elma var?",
      speak: "Hangisinde daha çok elma var?",
      options: [
        { type: "emoji", emoji: "🍎🍎", label: "2 Elma" },
        { type: "emoji", emoji: "🍎🍎🍎🍎🍎", label: "5 Elma" },
      ],
      answer: 1,
    },

    // ===== HAYVANLAR VE KAVRAMLAR =====
    {
      cat: "animals",
      text: "Hangi hayvan 'MİYAV' der?",
      speak: "Hangi hayvan miyav der?",
      options: [
        { type: "emoji", emoji: "🐱", label: "Kedi" },
        { type: "emoji", emoji: "🐶", label: "Köpek" },
        { type: "emoji", emoji: "🐮", label: "İnek" },
      ],
      answer: 0,
    },
    {
      cat: "animals",
      text: "Hangi hayvan 'HAV HAV' der?",
      speak: "Hangi hayvan hav hav der?",
      options: [
        { type: "emoji", emoji: "🐸", label: "Kurbağa" },
        { type: "emoji", emoji: "🐶", label: "Köpek" },
        { type: "emoji", emoji: "🐥", label: "Civciv" },
      ],
      answer: 1,
    },
    {
      cat: "animals",
      text: "Hangi hayvan 'MÖÖ' der ve bize süt verir?",
      speak: "Hangi hayvan möö der ve bize süt verir?",
      options: [
        { type: "emoji", emoji: "🐔", label: "Tavuk" },
        { type: "emoji", emoji: "🐟", label: "Balık" },
        { type: "emoji", emoji: "🐮", label: "İnek" },
      ],
      answer: 2,
    },
    {
      cat: "animals",
      text: "Hangi hayvan suda yüzer?",
      speak: "Hangi hayvan suda yüzer?",
      options: [
        { type: "emoji", emoji: "🐟", label: "Balık" },
        { type: "emoji", emoji: "🐦", label: "Kuş" },
        { type: "emoji", emoji: "🐘", label: "Fil" },
      ],
      answer: 0,
    },
    {
      cat: "animals",
      text: "Hangi hayvan gökyüzünde uçar?",
      speak: "Hangi hayvan gökyüzünde uçar?",
      options: [
        { type: "emoji", emoji: "🐢", label: "Kaplumbağa" },
        { type: "emoji", emoji: "🦋", label: "Kelebek" },
        { type: "emoji", emoji: "🐇", label: "Tavşan" },
      ],
      answer: 1,
    },
    {
      cat: "animals",
      text: "Hangi hayvan bal yapar?",
      speak: "Hangi hayvan bal yapar?",
      options: [
        { type: "emoji", emoji: "🐞", label: "Uğur Böceği" },
        { type: "emoji", emoji: "🐸", label: "Kurbağa" },
        { type: "emoji", emoji: "🐝", label: "Arı" },
      ],
      answer: 2,
    },
    {
      cat: "animals",
      text: "En uzun boyunlu hayvan hangisi?",
      speak: "En uzun boyunlu hayvan hangisi?",
      options: [
        { type: "emoji", emoji: "🦒", label: "Zürafa" },
        { type: "emoji", emoji: "🐧", label: "Penguen" },
        { type: "emoji", emoji: "🐭", label: "Fare" },
      ],
      answer: 0,
    },
    {
      cat: "animals",
      text: "Hangi hayvan havuç yemeyi çok sever?",
      speak: "Hangi hayvan havuç yemeyi çok sever?",
      visual: { type: "bigEmoji", emoji: "🥕" },
      options: [
        { type: "emoji", emoji: "🦁", label: "Aslan" },
        { type: "emoji", emoji: "🐇", label: "Tavşan" },
        { type: "emoji", emoji: "🐬", label: "Yunus" },
      ],
      answer: 1,
    },
    {
      cat: "animals",
      text: "Hangisi daha BÜYÜK?",
      speak: "Hangisi daha büyük?",
      options: [
        { type: "emojiSize", emoji: "🐘", size: "big", label: "Büyük" },
        { type: "emojiSize", emoji: "🐘", size: "small", label: "Küçük" },
      ],
      answer: 0,
    },
    {
      cat: "animals",
      text: "Hangisi daha KÜÇÜK?",
      speak: "Hangisi daha küçük?",
      options: [
        { type: "emojiSize", emoji: "⚽", size: "big", label: "Büyük" },
        { type: "emojiSize", emoji: "⚽", size: "small", label: "Küçük" },
      ],
      answer: 1,
    },
    {
      cat: "animals",
      text: "Hangisi GECE gökyüzünde görünür?",
      speak: "Hangisi gece gökyüzünde görünür?",
      options: [
        { type: "emoji", emoji: "☀️", label: "Güneş" },
        { type: "emoji", emoji: "🌙", label: "Ay" },
      ],
      answer: 1,
    },
    {
      cat: "animals",
      text: "Hangisi bir MEYVEDİR?",
      speak: "Hangisi bir meyvedir?",
      options: [
        { type: "emoji", emoji: "🍌", label: "Muz" },
        { type: "emoji", emoji: "🚗", label: "Araba" },
        { type: "emoji", emoji: "🪑", label: "Sandalye" },
      ],
      answer: 0,
    },
    {
      cat: "animals",
      text: "Kışın gökyüzünden hangisi yağar?",
      speak: "Kışın gökyüzünden hangisi yağar?",
      options: [
        { type: "emoji", emoji: "🍉", label: "Karpuz" },
        { type: "emoji", emoji: "❄️", label: "Kar" },
        { type: "emoji", emoji: "🌻", label: "Çiçek" },
      ],
      answer: 1,
    },
  ];

  // -------------------- SES EFEKT MOTORU (WEB AUDIO API) --------------------
  const AudioEngine = {
    ctx: null,
    sfxEnabled: true,
    voiceEnabled: true,

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    tone(freq, duration, type = "sine", vol = 0.18, delay = 0) {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    },

    playClick() {
      this.tone(540, 0.07, "triangle", 0.14);
    },

    playCorrect() {
      this.tone(523.25, 0.14, "triangle", 0.2, 0);
      this.tone(659.25, 0.14, "triangle", 0.2, 0.1);
      this.tone(783.99, 0.24, "triangle", 0.22, 0.2);
      this.tone(1046.5, 0.32, "sine", 0.2, 0.3);
    },

    playWrong() {
      this.tone(330, 0.18, "sine", 0.16, 0);
      this.tone(265, 0.26, "sine", 0.15, 0.16);
    },

    playWhistle() {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(2750, now);
      lfo.frequency.setValueAtTime(32, now);
      lfoGain.gain.setValueAtTime(110, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
      gain.gain.setValueAtTime(0.1, now + 0.24);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.38);
      lfo.stop(now + 0.38);
    },

    playKick() {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    },

    playGoal() {
      // Neşeli gol fanfarı
      const notes = [
        [523.25, 0.13, 0],
        [659.25, 0.13, 0.11],
        [783.99, 0.15, 0.22],
        [1046.5, 0.42, 0.34],
        [783.99, 0.14, 0.52],
        [1046.5, 0.55, 0.65],
      ];
      notes.forEach(([f, d, t]) => this.tone(f, d, "triangle", 0.22, t));
      // Yumuşak alkış/tezahürat gürültüsü
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const dur = 1.1;
      const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.12;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1100;
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    },

    playSave() {
      this.tone(240, 0.12, "triangle", 0.2, 0);
      this.tone(360, 0.18, "sine", 0.15, 0.12);
    },

    playNetSwish() {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const dur = 0.28;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1900, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(650, ctx.currentTime + dur);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.38, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    },

    playPostHit() {
      // Direğe çarpma metalik tınlaması
      this.tone(620, 0.28, "triangle", 0.24, 0);
      this.tone(940, 0.22, "sine", 0.16, 0.01);
      this.tone(310, 0.18, "square", 0.08, 0);
    },

    playVictory() {
      const melody = [
        [523.25, 0.15, 0],
        [587.33, 0.15, 0.14],
        [659.25, 0.15, 0.28],
        [783.99, 0.22, 0.42],
        [659.25, 0.14, 0.64],
        [1046.5, 0.55, 0.78],
      ];
      melody.forEach(([f, d, t]) => this.tone(f, d, "triangle", 0.22, t));
    },

    speak(text) {
      if (!this.voiceEnabled || !("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "tr-TR";
        utter.rate = 0.94;
        utter.pitch = 1.08;
        const voices = window.speechSynthesis.getVoices();
        const trVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("tr"));
        if (trVoice) utter.voice = trVoice;
        window.speechSynthesis.speak(utter);
      } catch (_) {
        // Konuşma sentezi desteklenmiyorsa sessizce geç
      }
    },

    stopSpeak() {
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    },
  };

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  // -------------------- KONFETİ EFEKTİ --------------------
  function launchConfetti(canvasEl, count = 90) {
    if (!canvasEl) return;
    const rect = canvasEl.getBoundingClientRect();
    canvasEl.width = rect.width || 960;
    canvasEl.height = rect.height || 540;
    const ctx = canvasEl.getContext("2d");
    const colors = ["#ffd13b", "#ff5252", "#22c55e", "#38bdf8", "#a855f7", "#ff8c24", "#ffffff"];

    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvasEl.width * (0.15 + Math.random() * 0.7),
        y: canvasEl.height * (0.1 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 7,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
      });
    }

    let frameId = null;
    function tick() {
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      let alive = 0;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.011;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (alive > 0) {
        frameId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      }
    }
    if (frameId) cancelAnimationFrame(frameId);
    tick();
  }

  // -------------------- ÖZEL ÖĞRETMEN SORULARI --------------------
  const STORAGE_KEY = "penalti_macerasi_custom_questions_v1";

  function loadCustomQuestions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomQuestions(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  // -------------------- GERÇEKÇİ SALLANAN KALE AĞI FİZİĞİ --------------------
  const NET_BOUNDS = {
    left: 25.8,
    top: 24.8,
    width: 48.4,
    height: 33.4,
  };

  const GoalNetAnimator = {
    COLS: 24,
    ROWS: 12,
    nodes: [],
    rafId: null,
    active: false,
    impactFlash: 0,
    impactU: 0.5,
    impactV: 0.5,

    initNodes() {
      this.nodes = [];
      for (let r = 0; r <= this.ROWS; r++) {
        const row = [];
        for (let c = 0; c <= this.COLS; c++) {
          const pinned = r === 0 || c === 0 || c === this.COLS;
          const bottomEdge = r === this.ROWS;
          row.push({
            u: c / this.COLS,
            v: r / this.ROWS,
            dx: 0,
            dy: 0,
            dz: 0,
            vx: 0,
            vy: 0,
            vz: 0,
            pinned,
            bottomEdge,
          });
        }
        this.nodes.push(row);
      }
    },

    clear() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.active = false;
      this.impactFlash = 0;
      [els.goalNetBackCanvas, els.goalNetFrontCanvas].forEach((cv) => {
        if (!cv) return;
        const ctx = cv.getContext("2d");
        ctx.clearRect(0, 0, cv.width, cv.height);
      });
    },

    ensureSized() {
      const rect = els.goalNetBackCanvas.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(180, Math.round(rect.height));
      if (els.goalNetBackCanvas.width !== w || els.goalNetBackCanvas.height !== h) {
        els.goalNetBackCanvas.width = w;
        els.goalNetBackCanvas.height = h;
      }
      if (els.goalNetFrontCanvas.width !== w || els.goalNetFrontCanvas.height !== h) {
        els.goalNetFrontCanvas.width = w;
        els.goalNetFrontCanvas.height = h;
      }
      return { w, h };
    },

    applyImpulse(stageX, stageY, strength = 1.0) {
      if (this.nodes.length === 0) this.initNodes();
      const u = Math.max(0.05, Math.min(0.95, (stageX - NET_BOUNDS.left) / NET_BOUNDS.width));
      const v = Math.max(0.08, Math.min(0.94, (stageY - NET_BOUNDS.top) / NET_BOUNDS.height));
      this.impactU = u;
      this.impactV = v;

      for (let r = 0; r <= this.ROWS; r++) {
        for (let c = 0; c <= this.COLS; c++) {
          const n = this.nodes[r][c];
          if (n.pinned) continue;
          const du = n.u - u;
          const dv = n.v - v;
          const dist2 = du * du + dv * dv;
          const falloff = Math.exp(-dist2 / 0.036);
          const edgeFactor = n.bottomEdge ? 0.35 : 1.0;

          // Çarpma noktasında ağ geriye ve hafifçe dışa/yukarı doğru şişer
          n.vz += 26 * strength * falloff * edgeFactor;
          n.vx += (du * 22 + (u - 0.5) * 6) * strength * falloff * edgeFactor;
          n.vy += (dv * 18 - 4.5) * strength * falloff * edgeFactor;
        }
      }
    },

    triggerImpact(stageX, stageY) {
      this.initNodes();
      this.ensureSized();
      this.impactFlash = 1.0;
      this.applyImpulse(stageX, stageY, 1.35);

      if (!this.active) {
        this.active = true;
        this.loop();
      }
    },

    brushDrop(stageX, stageY) {
      if (!this.active) return;
      this.applyImpulse(stageX, stageY, 0.22);
    },

    loop() {
      if (!this.active) return;
      const { w, h } = this.ensureSized();
      const backCtx = els.goalNetBackCanvas.getContext("2d");
      const frontCtx = els.goalNetFrontCanvas.getContext("2d");

      // Fizik adımı (yay + komşu dalga yayılımı)
      const stiffness = 0.085;
      const neighborPull = 0.14;
      const damping = 0.92;
      let totalEnergy = 0;

      for (let r = 1; r <= this.ROWS; r++) {
        for (let c = 1; c < this.COLS; c++) {
          const n = this.nodes[r][c];
          const restPull = n.bottomEdge ? stiffness * 2.2 : stiffness;

          let avgDx = 0;
          let avgDy = 0;
          let avgDz = 0;
          let count = 0;
          const dirs = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
          ];
          for (const [dr, dc] of dirs) {
            const rr = r + dr;
            const cc = c + dc;
            if (rr >= 0 && rr <= this.ROWS && cc >= 0 && cc <= this.COLS) {
              const nb = this.nodes[rr][cc];
              avgDx += nb.dx;
              avgDy += nb.dy;
              avgDz += nb.dz;
              count++;
            }
          }
          avgDx /= count;
          avgDy /= count;
          avgDz /= count;

          n.vx += -n.dx * restPull + (avgDx - n.dx) * neighborPull;
          n.vy += -n.dy * restPull + (avgDy - n.dy) * neighborPull;
          n.vz += -n.dz * restPull + (avgDz - n.dz) * neighborPull;

          n.vx *= damping;
          n.vy *= damping;
          n.vz *= damping;
        }
      }

      for (let r = 1; r <= this.ROWS; r++) {
        for (let c = 1; c < this.COLS; c++) {
          const n = this.nodes[r][c];
          n.dx += n.vx * 0.42;
          n.dy += n.vy * 0.42;
          n.dz += n.vz * 0.42;
          totalEnergy += Math.abs(n.dx) + Math.abs(n.dy) + Math.abs(n.dz) + Math.abs(n.vz);
        }
      }

      this.impactFlash = Math.max(0, this.impactFlash - 0.055);

      // Çizim 1: Arka katmanda stadyum ağ görüntüsünü hücre hücre dalgalandır
      backCtx.clearRect(0, 0, w, h);
      const bgImg = els.stadiumBgImg;
      const canWarpBg = bgImg && bgImg.complete && bgImg.naturalWidth > 0;
      const srcX0 = (NET_BOUNDS.left / 100) * (bgImg ? bgImg.naturalWidth : 0);
      const srcY0 = (NET_BOUNDS.top / 100) * (bgImg ? bgImg.naturalHeight : 0);
      const srcW = (NET_BOUNDS.width / 100) * (bgImg ? bgImg.naturalWidth : 0);
      const srcH = (NET_BOUNDS.height / 100) * (bgImg ? bgImg.naturalHeight : 0);

      if (canWarpBg) {
        const cellW = w / this.COLS;
        const cellH = h / this.ROWS;
        const sCellW = srcW / this.COLS;
        const sCellH = srcH / this.ROWS;

        for (let r = 0; r < this.ROWS; r++) {
          for (let c = 0; c < this.COLS; c++) {
            const n00 = this.nodes[r][c];
            const n10 = this.nodes[r][c + 1];
            const n01 = this.nodes[r + 1][c];
            const n11 = this.nodes[r + 1][c + 1];

            const avgDx = (n00.dx + n10.dx + n01.dx + n11.dx) * 0.25;
            const avgDy = (n00.dy + n10.dy + n01.dy + n11.dy) * 0.25;
            const avgDz = (n00.dz + n10.dz + n01.dz + n11.dz) * 0.25;

            const destX = c * cellW + avgDx * 0.65;
            const destY = r * cellH + avgDy * 0.65 - avgDz * 0.22;
            const stretch = 1 + Math.min(0.24, Math.abs(avgDz) * 0.008);

            backCtx.drawImage(
              bgImg,
              srcX0 + c * sCellW,
              srcY0 + r * sCellH,
              sCellW,
              sCellH,
              destX - (cellW * (stretch - 1)) * 0.5,
              destY - (cellH * (stretch - 1)) * 0.5,
              cellW * stretch + 1.2,
              cellH * stretch + 1.2
            );

            // Ağın geriye şiştiği cepte derinlik gölgesi
            if (Math.abs(avgDz) > 1.2) {
              const shade = Math.min(0.32, Math.abs(avgDz) * 0.011);
              backCtx.fillStyle = avgDz > 0 ? `rgba(10, 35, 18, ${shade})` : `rgba(255, 255, 255, ${shade * 0.7})`;
              backCtx.fillRect(destX, destY, cellW + 1, cellH + 1);
            }
          }
        }
      }

      // Çizim 2: Ön katmanda net, ışıldayan, dalgalanan beyaz kale ağı ipleri
      frontCtx.clearRect(0, 0, w, h);
      const motionNorm = Math.min(1, totalEnergy / 420);
      const baseAlpha = Math.min(0.92, 0.22 + motionNorm * 0.72);

      frontCtx.lineCap = "round";
      frontCtx.lineJoin = "round";

      // Yatay ağ ipleri
      for (let r = 1; r < this.ROWS; r++) {
        frontCtx.beginPath();
        for (let c = 0; c <= this.COLS; c++) {
          const n = this.nodes[r][c];
          const px = n.u * w + n.dx * 0.95;
          const py = n.v * h + n.dy * 0.95 - n.dz * 0.32;
          if (c === 0) frontCtx.moveTo(px, py);
          else frontCtx.lineTo(px, py);
        }
        frontCtx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha.toFixed(3)})`;
        frontCtx.lineWidth = 1.65;
        frontCtx.stroke();
      }

      // Dikey ağ ipleri
      for (let c = 1; c < this.COLS; c++) {
        frontCtx.beginPath();
        for (let r = 0; r <= this.ROWS; r++) {
          const n = this.nodes[r][c];
          const px = n.u * w + n.dx * 0.95;
          const py = n.v * h + n.dy * 0.95 - n.dz * 0.32;
          if (r === 0) frontCtx.moveTo(px, py);
          else frontCtx.lineTo(px, py);
        }
        frontCtx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha.toFixed(3)})`;
        frontCtx.lineWidth = 1.65;
        frontCtx.stroke();
      }

      // Çarpma anında ağ üzerinde net beyaz dalga halkası
      if (this.impactFlash > 0.02) {
        const cx = this.impactU * w;
        const cy = this.impactV * h;
        const radius = (1 - this.impactFlash) * (w * 0.26) + 12;
        frontCtx.beginPath();
        frontCtx.arc(cx, cy, radius, 0, Math.PI * 2);
        frontCtx.strokeStyle = `rgba(255, 250, 210, ${(this.impactFlash * 0.85).toFixed(3)})`;
        frontCtx.lineWidth = 4 * this.impactFlash + 1;
        frontCtx.stroke();
      }

      if (totalEnergy > 1.8 || this.impactFlash > 0.02) {
        this.rafId = requestAnimationFrame(() => this.loop());
      } else {
        this.clear();
      }
    },
  };

  // -------------------- KALE ALANI & KALECİ BÖLGELERİ --------------------
  const GOAL_MOUTH = {
    left: 26.8,
    right: 73.2,
    top: 26.0,
    bottom: 57.5,
  };

  const KEEPER_ZONES = [
    { id: "left-top", dive: "dive-left-top" },
    { id: "left-bottom", dive: "dive-left-bottom" },
    { id: "center", dive: "dive-center" },
    { id: "right-top", dive: "dive-right-top" },
    { id: "right-bottom", dive: "dive-right-bottom" },
  ];

  const GOAL_PRAISES = [
    "Harika bir gol! Süpersin!",
    "Muhteşem vuruş! Top ağlarda!",
    "Bravo! Fileler havalandı!",
    "Tebrikler! Çok güzel bir gol!",
  ];

  // -------------------- OYUN DURUMU --------------------
  const state = {
    mode: "single", // "single" | "teams"
    category: "mixed",
    totalQuestions: 10,
    difficulty: "medium", // "easy" | "medium" | "hard"
    teamNames: ["Sarı Aslanlar", "Mavi Yunuslar"],

    queue: [],
    currentIndex: 0,
    currentTurn: 0, // 0 veya 1 (2 takım modunda)
    recentShotSides: [], // Kaleci hafızası için son şut yönleri ("left" | "center" | "right")
    goalStreak: 0, // Üst üste gol serisi (kaleci daha fazla odaklanır)
    phase: "menu", // "menu" | "question" | "penalty" | "animating" | "end"

    stats: {
      single: { score: 0, goals: 0, correct: 0 },
      teams: [
        { score: 0, goals: 0, correct: 0 },
        { score: 0, goals: 0, correct: 0 },
      ],
    },
    currentQuestion: null,
    timers: [],
  };

  function setGameTimeout(fn, ms) {
    const id = setTimeout(fn, ms);
    state.timers.push(id);
    return id;
  }

  function clearGameTimers() {
    state.timers.forEach((id) => clearTimeout(id));
    state.timers = [];
  }

  // -------------------- DOM REFERANSLARI --------------------
  const $ = (id) => document.getElementById(id);

  const els = {
    screenMenu: $("screenMenu"),
    screenGame: $("screenGame"),
    screenEnd: $("screenEnd"),

    btnHome: $("btnHome"),
    btnRestart: $("btnRestart"),
    btnVoiceToggle: $("btnVoiceToggle"),
    btnSfxToggle: $("btnSfxToggle"),
    btnFullscreen: $("btnFullscreen"),

    hudContainer: $("hudContainer"),
    hudSingle: $("hudSingle"),
    hudTeams: $("hudTeams"),
    singleScore: $("singleScore"),
    singleGoals: $("singleGoals"),
    singleProgress: $("singleProgress"),
    teamCard0: $("teamCard0"),
    teamCard1: $("teamCard1"),
    hudTeamName0: $("hudTeamName0"),
    hudTeamName1: $("hudTeamName1"),
    hudTeamScore0: $("hudTeamScore0"),
    hudTeamScore1: $("hudTeamScore1"),
    teamProgress: $("teamProgress"),

    modeSelector: $("modeSelector"),
    teamNamesBox: $("teamNamesBox"),
    inputTeam0: $("inputTeam0"),
    inputTeam1: $("inputTeam1"),
    categorySelector: $("categorySelector"),
    countSelector: $("countSelector"),
    difficultySelector: $("difficultySelector"),
    btnStartGame: $("btnStartGame"),

    stadiumStage: $("stadiumStage"),
    stadiumBgImg: $("stadiumBgImg"),
    goalNetBackCanvas: $("goalNetBackCanvas"),
    goalNetFrontCanvas: $("goalNetFrontCanvas"),

    turnBanner: $("turnBanner"),
    turnBannerIcon: $("turnBannerIcon"),
    turnBannerText: $("turnBannerText"),

    keeperWrap: $("keeperWrap"),
    keeperImg: $("keeperImg"),
    strikerWrap: $("strikerWrap"),
    strikerImg: $("strikerImg"),
    ballWrap: $("ballWrap"),
    ballImg: $("ballImg"),
    ballShadow: $("ballShadow"),
    aimLayer: $("aimLayer"),
    aimGuidePath: $("aimGuidePath"),
    aimReticle: $("aimReticle"),
    penaltyPrompt: $("penaltyPrompt"),
    penaltyPromptText: $("penaltyPromptText"),

    resultOverlay: $("resultOverlay"),
    resultCard: $("resultCard"),
    resultEmoji: $("resultEmoji"),
    resultTitle: $("resultTitle"),
    resultSub: $("resultSub"),
    confettiCanvas: $("confettiCanvas"),

    questionOverlay: $("questionOverlay"),
    questionCatBadge: $("questionCatBadge"),
    questionTurnChip: $("questionTurnChip"),
    btnSpeakQuestion: $("btnSpeakQuestion"),
    questionText: $("questionText"),
    questionVisual: $("questionVisual"),
    optionsGrid: $("optionsGrid"),
    questionFeedback: $("questionFeedback"),
    qFeedbackText: $("qFeedbackText"),

    endConfettiCanvas: $("endConfettiCanvas"),
    endTrophy: $("endTrophy"),
    endTitle: $("endTitle"),
    endSubtitle: $("endSubtitle"),
    endStars: $("endStars"),
    endStatsSingle: $("endStatsSingle"),
    finalScore: $("finalScore"),
    finalCorrect: $("finalCorrect"),
    finalGoals: $("finalGoals"),
    endStatsTeams: $("endStatsTeams"),
    finalTeamBox0: $("finalTeamBox0"),
    finalTeamBox1: $("finalTeamBox1"),
    finalMedal0: $("finalMedal0"),
    finalMedal1: $("finalMedal1"),
    finalTeamName0: $("finalTeamName0"),
    finalTeamName1: $("finalTeamName1"),
    finalTeamScore0: $("finalTeamScore0"),
    finalTeamScore1: $("finalTeamScore1"),
    finalTeamDetail0: $("finalTeamDetail0"),
    finalTeamDetail1: $("finalTeamDetail1"),
    btnPlayAgain: $("btnPlayAgain"),
    btnBackMenu: $("btnBackMenu"),

    btnOpenTeacher: $("btnOpenTeacher"),
    customCountBadge: $("customCountBadge"),
    teacherModal: $("teacherModal"),
    btnCloseTeacher: $("btnCloseTeacher"),
    customQuestionForm: $("customQuestionForm"),
    cqText: $("cqText"),
    cqOpt0: $("cqOpt0"),
    cqOpt1: $("cqOpt1"),
    cqOpt2: $("cqOpt2"),
    cqAnswer: $("cqAnswer"),
    customListCount: $("customListCount"),
    customQuestionList: $("customQuestionList"),
    btnClearCustom: $("btnClearCustom"),
  };

  // -------------------- YARDIMCILAR --------------------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(name) {
    els.screenMenu.classList.toggle("active", name === "menu");
    els.screenGame.classList.toggle("active", name === "game");
    els.screenEnd.classList.toggle("active", name === "end");

    const inGame = name === "game";
    els.hudContainer.classList.toggle("hidden", !inGame);
    els.btnRestart.classList.toggle("hidden", name === "menu");
  }

  function popElement(el) {
    el.classList.remove("hud-pop");
    void el.offsetWidth;
    el.classList.add("hud-pop");
  }

  // -------------------- MENÜ AYARLARI --------------------
  function bindOptionSelector(container, attr, onSelect) {
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-pill");
      if (!btn) return;
      AudioEngine.playClick();
      container.querySelectorAll(".choice-pill").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      onSelect(btn.getAttribute(attr));
    });
  }

  bindOptionSelector(els.modeSelector, "data-mode", (val) => {
    state.mode = val;
    els.teamNamesBox.classList.toggle("hidden", val !== "teams");
  });

  bindOptionSelector(els.categorySelector, "data-cat", (val) => {
    state.category = val;
  });

  bindOptionSelector(els.countSelector, "data-count", (val) => {
    state.totalQuestions = parseInt(val, 10) || 10;
  });

  bindOptionSelector(els.difficultySelector, "data-diff", (val) => {
    state.difficulty = val || "medium";
  });

  // Üst bar butonları
  els.btnVoiceToggle.addEventListener("click", () => {
    AudioEngine.voiceEnabled = !AudioEngine.voiceEnabled;
    els.btnVoiceToggle.classList.toggle("muted", !AudioEngine.voiceEnabled);
    if (!AudioEngine.voiceEnabled) AudioEngine.stopSpeak();
    else AudioEngine.playClick();
  });

  els.btnSfxToggle.addEventListener("click", () => {
    AudioEngine.sfxEnabled = !AudioEngine.sfxEnabled;
    els.btnSfxToggle.classList.toggle("muted", !AudioEngine.sfxEnabled);
    if (AudioEngine.sfxEnabled) AudioEngine.playClick();
  });

  els.btnFullscreen.addEventListener("click", () => {
    AudioEngine.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  function goToMenu() {
    clearGameTimers();
    AudioEngine.stopSpeak();
    state.phase = "menu";
    showScreen("menu");
  }

  els.btnHome.addEventListener("click", goToMenu);
  els.btnRestart.addEventListener("click", goToMenu);
  els.btnBackMenu.addEventListener("click", () => {
    AudioEngine.playClick();
    goToMenu();
  });

  // -------------------- SORU HAVUZU OLUŞTURMA --------------------
  function buildQuestionQueue() {
    const custom = loadCustomQuestions();
    let pool = [];
    if (state.category === "mixed") {
      pool = [...BUILTIN_QUESTIONS, ...custom];
    } else {
      pool = BUILTIN_QUESTIONS.filter((q) => q.cat === state.category);
    }

    if (pool.length === 0) pool = BUILTIN_QUESTIONS.slice();

    const result = [];
    while (result.length < state.totalQuestions) {
      const batch = shuffle(pool);
      for (const q of batch) {
        if (result.length < state.totalQuestions) result.push(q);
      }
    }
    return result;
  }

  // -------------------- OYUN BAŞLATMA --------------------
  function startGame() {
    clearGameTimers();
    AudioEngine.stopSpeak();
    AudioEngine.playClick();

    state.teamNames = [
      (els.inputTeam0.value || "Sarı Aslanlar").trim(),
      (els.inputTeam1.value || "Mavi Yunuslar").trim(),
    ];

    state.queue = buildQuestionQueue();
    state.currentIndex = 0;
    state.currentTurn = 0;
    state.recentShotSides = [];
    state.goalStreak = 0;

    state.stats = {
      single: { score: 0, goals: 0, correct: 0 },
      teams: [
        { score: 0, goals: 0, correct: 0 },
        { score: 0, goals: 0, correct: 0 },
      ],
    };

    els.hudSingle.classList.toggle("hidden", state.mode !== "single");
    els.hudTeams.classList.toggle("hidden", state.mode !== "teams");
    els.hudTeamName0.textContent = state.teamNames[0];
    els.hudTeamName1.textContent = state.teamNames[1];

    showScreen("game");
    updateHUD();
    resetStadiumActors();
    showNextQuestion();
  }

  els.btnStartGame.addEventListener("click", startGame);
  els.btnPlayAgain.addEventListener("click", startGame);

  // -------------------- HUD GÜNCELLEME --------------------
  function updateHUD(popTarget = null) {
    const qNum = Math.min(state.currentIndex + 1, state.totalQuestions);
    if (state.mode === "single") {
      els.singleScore.textContent = state.stats.single.score;
      els.singleGoals.textContent = state.stats.single.goals;
      els.singleProgress.textContent = `${qNum} / ${state.totalQuestions}`;
      if (popTarget === "score") popElement(els.singleScore.parentElement);
      if (popTarget === "goals") popElement(els.singleGoals.parentElement);
    } else {
      els.hudTeamScore0.textContent = state.stats.teams[0].score;
      els.hudTeamScore1.textContent = state.stats.teams[1].score;
      els.teamProgress.textContent = `${qNum} / ${state.totalQuestions}`;
      els.teamCard0.classList.toggle("active-turn", state.currentTurn === 0);
      els.teamCard1.classList.toggle("active-turn", state.currentTurn === 1);
      if (popTarget === "team0") popElement(els.teamCard0);
      if (popTarget === "team1") popElement(els.teamCard1);
    }

    // Stadyum sıra bandı
    if (state.mode === "teams") {
      const isZero = state.currentTurn === 0;
      els.turnBanner.classList.remove("hidden", "team-yellow", "team-blue");
      els.turnBanner.classList.add(isZero ? "team-yellow" : "team-blue");
      els.turnBannerIcon.textContent = isZero ? "🦁" : "🐬";
      els.turnBannerText.textContent = `Sıra: ${state.teamNames[state.currentTurn]}`;
    } else {
      els.turnBanner.classList.add("hidden");
    }
  }

  // -------------------- STADYUM SAHNE SIFIRLAMA --------------------
  function resetStadiumActors() {
    GoalNetAnimator.clear();

    // Kaleci bekleme pozisyonu
    els.keeperWrap.className = "keeper-wrap state-idle";
    els.keeperWrap.style.left = "";
    els.keeperWrap.style.top = "";
    els.keeperImg.src = "keeper_idle.png";

    // Futbolcu bekleme pozisyonu
    els.strikerWrap.className = "striker-wrap state-idle";
    els.strikerImg.src = "striker_straight_back.png";

    // Top penaltı noktasında
    els.ballWrap.classList.remove("ball-in-net");
    els.ballWrap.style.left = "50%";
    els.ballWrap.style.top = "83.2%";
    els.ballWrap.style.transform = "translate(-50%, -50%) scale(1)";
    els.ballImg.style.transform = "rotate(0deg)";

    els.ballShadow.style.left = "50%";
    els.ballShadow.style.top = "86.2%";
    els.ballShadow.style.transform = "translate(-50%, -50%) scale(1)";
    els.ballShadow.style.opacity = "1";

    els.aimLayer.classList.add("hidden");
    els.aimReticle.classList.add("hidden");
    els.aimGuidePath.setAttribute("d", "");
    els.penaltyPrompt.classList.add("hidden");
    els.resultOverlay.classList.add("hidden");
  }

  // -------------------- SORU GÖSTERME --------------------
  function renderOptionVisual(opt) {
    if (opt.type === "color") {
      return `<div class="opt-swatch" style="background:${opt.color}"></div>`;
    }
    if (opt.type === "shape") {
      return makeShapeSVG(opt.shape, opt.color);
    }
    if (opt.type === "number") {
      const dots = Array.from({ length: opt.num }, () => `<span class="opt-dot"></span>`).join("");
      return `
        <span class="opt-number">${opt.num}</span>
        <div class="opt-dots" aria-hidden="true">${dots}</div>
      `;
    }
    if (opt.type === "emojiSize") {
      const cls = opt.size === "big" ? "opt-emoji-big" : "opt-emoji-small";
      return `<span class="${cls}">${opt.emoji}</span>`;
    }
    if (opt.type === "emoji") {
      return `<span class="opt-emoji">${opt.emoji}</span>`;
    }
    // Özel öğretmen sorusu (metin + isteğe bağlı emoji)
    return `<span class="opt-label" style="font-size:clamp(1.2rem,2.4vw,1.8rem)">${opt.label}</span>`;
  }

  function showNextQuestion() {
    if (state.currentIndex >= state.totalQuestions) {
      finishGame();
      return;
    }

    state.phase = "question";
    resetStadiumActors();
    updateHUD();

    const q = state.queue[state.currentIndex];
    state.currentQuestion = q;

    const meta = CATEGORY_META[q.cat] || { label: "🎲 Soru" };
    els.questionCatBadge.textContent = meta.label;

    if (state.mode === "teams") {
      const isZero = state.currentTurn === 0;
      els.questionTurnChip.classList.remove("hidden", "team-yellow", "team-blue");
      els.questionTurnChip.classList.add(isZero ? "team-yellow" : "team-blue");
      els.questionTurnChip.textContent = `${isZero ? "🦁" : "🐬"} ${state.teamNames[state.currentTurn]}`;
    } else {
      els.questionTurnChip.classList.add("hidden");
    }

    els.questionText.textContent = q.text;

    // Görsel ipucu / sayma alanı
    els.questionVisual.innerHTML = "";
    if (q.visual) {
      els.questionVisual.classList.remove("hidden");
      if (q.visual.type === "count") {
        for (let i = 0; i < q.visual.count; i++) {
          const span = document.createElement("span");
          span.className = "visual-count-item";
          span.style.animationDelay = `${i * 0.06}s`;
          span.textContent = q.visual.emoji;
          els.questionVisual.appendChild(span);
        }
      } else if (q.visual.type === "bigEmoji") {
        const span = document.createElement("span");
        span.className = "visual-big-icon";
        span.textContent = q.visual.emoji;
        els.questionVisual.appendChild(span);
      }
    } else {
      els.questionVisual.classList.add("hidden");
    }

    // Seçenekleri karıştırarak göster (doğru cevabın yerini takip et)
    const indexedOpts = q.options.map((opt, idx) => ({ opt, isCorrect: idx === q.answer }));
    const shuffledOpts = shuffle(indexedOpts);

    els.optionsGrid.innerHTML = "";
    els.optionsGrid.classList.toggle("two-cols", shuffledOpts.length === 2);

    shuffledOpts.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.correct = item.isCorrect ? "1" : "0";

      const visualHTML = `<div class="opt-visual">${renderOptionVisual(item.opt)}</div>`;
      const showLabel = item.opt.label && item.opt.type !== "customText";
      const labelHTML = showLabel ? `<span class="opt-label">${item.opt.label}</span>` : "";

      btn.innerHTML = visualHTML + labelHTML;
      btn.addEventListener("click", () => handleAnswer(btn, item, shuffledOpts));
      els.optionsGrid.appendChild(btn);
    });

    els.questionFeedback.classList.add("hidden");
    els.questionOverlay.classList.remove("hidden");

    // Sesli okuma
    const speakText = q.speak || q.text;
    setGameTimeout(() => {
      if (state.phase === "question") AudioEngine.speak(speakText);
    }, 240);
  }

  els.btnSpeakQuestion.addEventListener("click", () => {
    if (!state.currentQuestion) return;
    AudioEngine.playClick();
    AudioEngine.speak(state.currentQuestion.speak || state.currentQuestion.text);
  });

  function handleAnswer(clickedBtn, item, allOpts) {
    if (state.phase !== "question") return;
    state.phase = "answering";

    const allButtons = els.optionsGrid.querySelectorAll(".option-btn");
    allButtons.forEach((b) => (b.disabled = true));

    if (item.isCorrect) {
      clickedBtn.classList.add("correct");
      AudioEngine.playCorrect();

      if (state.mode === "single") {
        state.stats.single.correct += 1;
      } else {
        state.stats.teams[state.currentTurn].correct += 1;
      }

      els.questionFeedback.className = "question-feedback ok";
      els.qFeedbackText.textContent = "🎉 Aferin! Doğru bildin, penaltı hakkı kazandın!";
      AudioEngine.speak("Aferin! Doğru bildin, şimdi penaltı zamanı!");

      setGameTimeout(() => {
        els.questionOverlay.classList.add("hidden");
        startPenaltyPhase();
      }, 1350);
    } else {
      clickedBtn.classList.add("wrong");
      // Doğru cevabı da yeşil göstererek öğrenmeyi destekle
      allButtons.forEach((b) => {
        if (b.dataset.correct === "1") b.classList.add("correct");
      });

      AudioEngine.playWrong();
      const rightItem = allOpts.find((o) => o.isCorrect);
      const rightName = rightItem?.opt?.label || (rightItem?.opt?.num != null ? String(rightItem.opt.num) : "");

      els.questionFeedback.className = "question-feedback no";
      els.qFeedbackText.textContent = rightName
        ? `💪 Çok yaklaştın! Doğru cevap "${rightName}" idi. Sıradaki soruda şansın var!`
        : "💪 Çok yaklaştın! Sıradaki soruda penaltı şansın var!";
      AudioEngine.speak("Çok yaklaştın! Bir sonraki soruda başaracaksın!");

      setGameTimeout(() => {
        els.questionOverlay.classList.add("hidden");
        advanceToNextTurn();
      }, 2150);
    }
  }

  // -------------------- PENALTI AŞAMASI (SERBEST İMLEÇLE NİŞAN) --------------------
  function getStageCoords(evt) {
    const rect = els.stadiumStage.getBoundingClientRect();
    const x = ((evt.clientX - rect.left) / rect.width) * 100;
    const y = ((evt.clientY - rect.top) / rect.height) * 100;
    return {
      x: Math.max(4, Math.min(96, x)),
      y: Math.max(6, Math.min(82, y)),
    };
  }

  function classifyAimPoint(x, y) {
    // Küçük çocuklar kale çizgisinin hemen altına dokunursa yerden şut olarak kaleye al
    if (x >= GOAL_MOUTH.left && x <= GOAL_MOUTH.right && y > GOAL_MOUTH.bottom && y <= 65) {
      return { kind: "in_goal", x, y: 55.2 };
    }
    if (x >= GOAL_MOUTH.left && x <= GOAL_MOUTH.right && y >= GOAL_MOUTH.top && y <= GOAL_MOUTH.bottom) {
      return { kind: "in_goal", x, y };
    }
    // Direk veya üst direğe çarpma
    const hitLeftPost = x >= 24.8 && x < GOAL_MOUTH.left && y >= 24.2 && y <= 58.2;
    const hitRightPost = x > GOAL_MOUTH.right && x <= 75.2 && y >= 24.2 && y <= 58.2;
    const hitCrossbar = x >= 24.8 && x <= 75.2 && y >= 23.6 && y < GOAL_MOUTH.top;
    if (hitLeftPost || hitRightPost || hitCrossbar) {
      return { kind: "post", x, y };
    }
    return { kind: "miss", x, y: Math.min(y, 58) };
  }

  function updateAimVisual(x, y) {
    const info = classifyAimPoint(x, y);
    const outOfGoal = info.kind !== "in_goal";

    els.aimReticle.classList.remove("hidden");
    els.aimReticle.style.left = `${x}%`;
    els.aimReticle.style.top = `${y}%`;
    els.aimReticle.classList.toggle("out-of-goal", outOfGoal);

    // Top noktasından imlece hafif kavisli kesikli rehber çizgisi
    const ctrlX = (50 + x) * 0.5;
    const ctrlY = Math.min(83.2, y) - Math.max(4, (83.2 - y) * 0.16);
    els.aimGuidePath.setAttribute("d", `M 50 83.2 Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`);
    els.aimGuidePath.classList.toggle("out-of-goal", outOfGoal);
  }

  els.aimLayer.addEventListener("pointermove", (e) => {
    if (state.phase !== "penalty") return;
    const pt = getStageCoords(e);
    updateAimVisual(pt.x, pt.y);
  });

  els.aimLayer.addEventListener("pointerleave", () => {
    if (state.phase !== "penalty") return;
    els.aimReticle.classList.add("hidden");
    els.aimGuidePath.setAttribute("d", "");
  });

  els.aimLayer.addEventListener("pointerdown", (e) => {
    if (state.phase !== "penalty") return;
    e.preventDefault();
    const pt = getStageCoords(e);
    updateAimVisual(pt.x, pt.y);
    shootAtPoint(pt.x, pt.y);
  });

  function startPenaltyPhase() {
    state.phase = "penalty";
    resetStadiumActors();
    AudioEngine.playWhistle();

    els.aimLayer.classList.remove("hidden");

    const promptText =
      state.mode === "teams"
        ? `${state.teamNames[state.currentTurn]}: İmleci kalede istediğin yere götür ve tıklayıp şut çek!`
        : "İmleci kalede istediğin yere götür ve tıklayıp şut çek!";
    els.penaltyPromptText.textContent = promptText;
    els.penaltyPrompt.classList.remove("hidden");
  }

  function sideForX(x) {
    if (x < 43) return "left";
    if (x > 57) return "right";
    return "center";
  }

  function zoneForPoint(x, y) {
    if (x < 43) return y < 42 ? KEEPER_ZONES[0] : KEEPER_ZONES[1];
    if (x > 57) return y < 42 ? KEEPER_ZONES[3] : KEEPER_ZONES[4];
    return KEEPER_ZONES[2];
  }

  // Gerçekçi hafif şut sapması: direk dibine aşırı riskli atışlar bazen direğe çarpabilir
  function applyNaturalShotSpread(rawX, rawY) {
    const spreadByDiff = {
      easy: { dx: 1.2, dy: 1.0 },
      medium: { dx: 1.9, dy: 1.5 },
      hard: { dx: 2.5, dy: 2.0 },
    };
    const sp = spreadByDiff[state.difficulty] || spreadByDiff.medium;
    // İki rastgele sayının ortalaması (merkeze daha yakın çan eğrisi dağılımı)
    const randBell = () => (Math.random() + Math.random() - 1);
    const x = Math.max(4, Math.min(96, rawX + randBell() * sp.dx));
    const y = Math.max(6, Math.min(82, rawY + randBell() * sp.dy));
    return { x, y };
  }

  function pickKeeperDecision(shotInfo) {
    if (shotInfo.kind !== "in_goal") {
      const zone = zoneForPoint(shotInfo.x, shotInfo.y);
      return { saved: false, keeperZone: zone, saveReason: null };
    }

    const shotZone = zoneForPoint(shotInfo.x, shotInfo.y);
    const shotSide = sideForX(shotInfo.x);

    // 1. Zorluk seviyesine göre temel kurtarış olasılığı
    const baseByDiff = {
      easy: 0.34,
      medium: 0.48,
      hard: 0.62,
    };
    let saveProb = baseByDiff[state.difficulty] ?? 0.48;
    let saveReason = "reflex";

    // 2. Bölge faktörü: ortaya giden şutu kurtarmak kolay, uzak köşeleri kurtarmak zor
    if (shotSide === "center") {
      saveProb += 0.22;
      saveReason = "center";
    } else if ((shotInfo.x < 33 || shotInfo.x > 67) && shotInfo.y < 36) {
      // Doksan (üst köşe) vuruşu: daha zor kurtarılır ama yine de imkânsız değil
      saveProb -= 0.14;
    } else if (shotInfo.x < 33 || shotInfo.x > 67) {
      saveProb -= 0.08;
    }

    // 3. Kaleci hafızası: aynı tarafa üst üste şut atılırsa kaleci önceden sezer
    const hist = state.recentShotSides;
    const last1 = hist.length >= 1 ? hist[hist.length - 1] : null;
    const last2 = hist.length >= 2 ? hist[hist.length - 2] : null;
    if (last1 === shotSide && last2 === shotSide) {
      saveProb += 0.28;
      saveReason = "predicted";
    } else if (last1 === shotSide) {
      saveProb += 0.16;
      saveReason = "predicted";
    }

    // 4. Üst üste gol atıldıkça kaleci daha çok odaklanır
    if (state.goalStreak > 0) {
      saveProb += Math.min(0.18, state.goalStreak * 0.07);
    }

    // Hiçbir şut %0 kurtarış (garanti gol) veya %100 kurtarış (imkânsız) olmasın
    saveProb = Math.max(0.22, Math.min(0.88, saveProb));

    // Son 3 şut yönünü hafızada tut
    state.recentShotSides.push(shotSide);
    if (state.recentShotSides.length > 3) state.recentShotSides.shift();

    const saved = Math.random() < saveProb;
    if (saved) {
      state.goalStreak = 0;
      return { saved: true, keeperZone: shotZone, saveReason };
    }

    state.goalStreak += 1;
    // Kaleci farklı bir köşeye atlasın ki gol çok net görünsün
    const others = KEEPER_ZONES.filter((z) => {
      if (shotZone.id.startsWith("left")) return !z.id.startsWith("left");
      if (shotZone.id.startsWith("right")) return !z.id.startsWith("right");
      return z.id !== "center";
    });
    const keeperZone = others[Math.floor(Math.random() * others.length)];
    return { saved: false, keeperZone, saveReason: null };
  }

  function applyKeeperPose(zone, savedShot = null) {
    els.keeperWrap.className = "keeper-wrap diving";
    els.keeperWrap.style.left = "";
    els.keeperWrap.style.top = "";

    if (zone.dive === "dive-center") {
      els.keeperImg.src = "keeper_catch.png";
      els.keeperWrap.classList.add("dive-center");
      if (savedShot) {
        els.keeperWrap.style.left = `${Math.max(43, Math.min(57, savedShot.x))}%`;
      }
    } else if (zone.dive.startsWith("dive-left")) {
      els.keeperImg.src = "keeper_dive.png";
      els.keeperWrap.classList.add(zone.dive, "flip-x");
      if (savedShot) {
        els.keeperWrap.style.left = `${Math.max(32, Math.min(43, savedShot.x + 4))}%`;
        els.keeperWrap.style.top = `${Math.max(43, Math.min(59, savedShot.y + 8))}%`;
      }
    } else {
      els.keeperImg.src = "keeper_dive.png";
      els.keeperWrap.classList.add(zone.dive);
      if (savedShot) {
        els.keeperWrap.style.left = `${Math.max(57, Math.min(68, savedShot.x - 4))}%`;
        els.keeperWrap.style.top = `${Math.max(43, Math.min(59, savedShot.y + 8))}%`;
      }
    }
  }

  function animateBallFlight(targetX, targetY, duration, onComplete) {
    const startX = 50;
    const startY = 83.2;
    const arcLift = Math.max(10, (startY - targetY) * 0.36);
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 2.05);

      const x = startX + (targetX - startX) * ease;
      const linearY = startY + (targetY - startY) * ease;
      const y = linearY - Math.sin(t * Math.PI) * arcLift;

      const scale = 1 - 0.52 * ease;
      const spin = ease * 820 * (targetX < 50 ? -1 : 1);

      els.ballWrap.style.left = `${x}%`;
      els.ballWrap.style.top = `${y}%`;
      els.ballWrap.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      els.ballImg.style.transform = `rotate(${spin.toFixed(1)}deg)`;

      // Gölge zeminde doğrusal ilerler
      const shadowY = 86.2 + (57.5 - 86.2) * ease;
      const shadowScale = 1 - 0.5 * ease;
      els.ballShadow.style.left = `${x}%`;
      els.ballShadow.style.top = `${shadowY}%`;
      els.ballShadow.style.transform = `translate(-50%, -50%) scale(${shadowScale.toFixed(3)})`;
      els.ballShadow.style.opacity = `${Math.max(0.2, 1 - Math.sin(t * Math.PI) * 0.65)}`;

      if (t < 1) {
        requestAnimationFrame(step);
      } else if (onComplete) {
        onComplete();
      }
    }
    requestAnimationFrame(step);
  }

  function animateBallInNetDrop(fromX, fromY) {
    const startTime = performance.now();
    const duration = 560;
    // Ağın derinliğinde hafif geri esneme + yere düşüp zıplama
    const settleX = Math.max(29, Math.min(71, fromX + (fromX < 50 ? -1.4 : 1.4)));
    const groundY = 56.2;
    let brushed = false;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const x = fromX + (settleX - fromX) * t;

      // Düşüş ve küçük bir zıplama
      let y;
      if (t < 0.72) {
        const k = t / 0.72;
        y = fromY + (groundY - fromY) * (k * k);
      } else {
        const k = (t - 0.72) / 0.28;
        y = groundY - Math.sin(k * Math.PI) * 2.4;
      }

      if (!brushed && t > 0.35) {
        brushed = true;
        GoalNetAnimator.brushDrop(x, y);
      }

      els.ballWrap.style.left = `${x}%`;
      els.ballWrap.style.top = `${y}%`;
      els.ballWrap.style.transform = `translate(-50%, -50%) scale(0.46)`;
      els.ballShadow.style.left = `${x}%`;
      els.ballShadow.style.top = `57.8%`;
      els.ballShadow.style.opacity = "0.55";

      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function animateBallRebound(fromX, fromY, strongOut = false) {
    const startTime = performance.now();
    const duration = 540;
    const dir = fromX <= 50 ? -1 : 1;
    const endX = Math.max(8, Math.min(92, fromX + dir * (strongOut ? 20 : 14)));
    const endY = strongOut ? 62 : 68;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const x = fromX + (endX - fromX) * t;
      const y = fromY + (endY - fromY) * t - Math.sin(t * Math.PI) * (strongOut ? 13 : 9);
      const scale = 0.48 + 0.16 * t;

      els.ballWrap.style.left = `${x}%`;
      els.ballWrap.style.top = `${y}%`;
      els.ballWrap.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      els.ballShadow.style.left = `${x}%`;
      els.ballShadow.style.top = `${Math.min(74, y + 2)}%`;

      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function shootAtPoint(rawX, rawY) {
    if (state.phase !== "penalty") return;
    state.phase = "animating";

    els.aimLayer.classList.add("hidden");
    els.aimReticle.classList.add("hidden");
    els.aimGuidePath.setAttribute("d", "");
    els.penaltyPrompt.classList.add("hidden");

    const aimedPoint = applyNaturalShotSpread(rawX, rawY);
    const shotInfo = classifyAimPoint(aimedPoint.x, aimedPoint.y);
    const decision = pickKeeperDecision(shotInfo);

    // 1. Futbolcu koşu adımı
    els.strikerImg.src = "striker_back.png";
    els.strikerWrap.className = "striker-wrap state-runup";

    // 2. Şut anı + top uçuşu + kaleci dalışı
    setGameTimeout(() => {
      els.strikerImg.src = "striker_kick.png";
      els.strikerWrap.className = "striker-wrap state-kick";
      AudioEngine.playKick();

      setGameTimeout(() => {
        applyKeeperPose(decision.keeperZone, decision.saved ? shotInfo : null);
      }, 65);

      animateBallFlight(shotInfo.x, shotInfo.y, 520, () => {
        if (shotInfo.kind === "in_goal") {
          if (!decision.saved) {
            onGoalScored(shotInfo);
          } else {
            onShotSaved(shotInfo, decision.saveReason);
          }
        } else if (shotInfo.kind === "post") {
          onPostHit(shotInfo);
        } else {
          onShotMissed(shotInfo);
        }
      });
    }, 220);
  }

  function onGoalScored(shotInfo) {
    // 1. Top ağa çarptığı anda net ağ hışırtısı + 2D dalgalanan ağ fiziği!
    AudioEngine.playNetSwish();
    els.ballWrap.classList.add("ball-in-net");
    GoalNetAnimator.triggerImpact(shotInfo.x, shotInfo.y);
    animateBallInNetDrop(shotInfo.x, shotInfo.y);

    // 2. Kısa bir an sonra (topun ağları sallaması netçe görülünce) gol kutlaması & puan!
    setGameTimeout(() => {
      AudioEngine.playGoal();
      launchConfetti(els.confettiCanvas, 110);

      if (state.mode === "single") {
        state.stats.single.score += 10;
        state.stats.single.goals += 1;
        updateHUD("score");
        updateHUD("goals");
      } else {
        state.stats.teams[state.currentTurn].score += 10;
        state.stats.teams[state.currentTurn].goals += 1;
        updateHUD(state.currentTurn === 0 ? "team0" : "team1");
      }

      els.resultCard.className = "result-card is-goal";
      els.resultEmoji.textContent = "⚽🎉";
      els.resultTitle.textContent = "GOOOOL!";
      els.resultSub.textContent =
        state.mode === "teams"
          ? `${state.teamNames[state.currentTurn]} +10 Puan Kazandı! ⭐`
          : "+10 Puan Kazandın! ⭐";
      els.resultOverlay.classList.remove("hidden");

      const praise = GOAL_PRAISES[Math.floor(Math.random() * GOAL_PRAISES.length)];
      AudioEngine.speak(praise);
    }, 320);

    setGameTimeout(() => {
      els.resultOverlay.classList.add("hidden");
      advanceToNextTurn();
    }, 2550);
  }

  function onShotSaved(shotInfo, saveReason = "reflex") {
    AudioEngine.playSave();
    animateBallRebound(shotInfo.x, shotInfo.y, false);

    let subText = "Harika vuruştu, kaleci harika uzandı! 💪";
    let speakText = "Kaleci çok iyi uzandı ve kurtardı! Harika denedin!";
    if (saveReason === "predicted") {
      subText = "Kaleci aynı köşeyi tahmin etti! Farklı köşeye dene! 🧠";
      speakText = "Kaleci aynı köşeyi tahmin etti! Bir dahaki sefere farklı köşeye atalım!";
    } else if (saveReason === "center") {
      subText = "Kaleci ortayı kapattı! Köşelere nişan al! 🎯";
      speakText = "Kaleci ortayı kapattı! Bir dahaki sefere köşelere nişan al!";
    }

    els.resultCard.className = "result-card is-save";
    els.resultEmoji.textContent = "🧤";
    els.resultTitle.textContent = "Kaleci Kurtardı!";
    els.resultSub.textContent = subText;
    els.resultOverlay.classList.remove("hidden");

    AudioEngine.speak(speakText);

    setGameTimeout(() => {
      els.resultOverlay.classList.add("hidden");
      advanceToNextTurn();
    }, 2150);
  }

  function onPostHit(shotInfo) {
    state.goalStreak = 0;
    AudioEngine.playPostHit();
    animateBallRebound(shotInfo.x, shotInfo.y, true);

    els.resultCard.className = "result-card is-miss";
    els.resultEmoji.textContent = "🥅";
    els.resultTitle.textContent = "Direkten Döndü!";
    els.resultSub.textContent = "Az daha gol oluyordu, harika denedin! 💪";
    els.resultOverlay.classList.remove("hidden");

    AudioEngine.speak("Direkten döndü! Çok yaklaştın!");

    setGameTimeout(() => {
      els.resultOverlay.classList.add("hidden");
      advanceToNextTurn();
    }, 2050);
  }

  function onShotMissed(shotInfo) {
    state.goalStreak = 0;
    AudioEngine.playWrong();
    animateBallRebound(shotInfo.x, shotInfo.y, true);

    els.resultCard.className = "result-card is-miss";
    els.resultEmoji.textContent = "🎯";
    els.resultTitle.textContent = "Top Dışarı Gitti!";
    els.resultSub.textContent = "Bir dahaki sefere kalenin içine nişan alalım! 💪";
    els.resultOverlay.classList.remove("hidden");

    AudioEngine.speak("Top dışarı gitti! Bir dahaki sefere kalenin içine nişan alalım!");

    setGameTimeout(() => {
      els.resultOverlay.classList.add("hidden");
      advanceToNextTurn();
    }, 2050);
  }

  function advanceToNextTurn() {
    state.currentIndex += 1;
    if (state.mode === "teams") {
      state.currentTurn = state.currentTurn === 0 ? 1 : 0;
    }
    showNextQuestion();
  }

  // -------------------- OYUN SONU EKRANI --------------------
  function finishGame() {
    state.phase = "end";
    showScreen("end");
    AudioEngine.playVictory();
    launchConfetti(els.endConfettiCanvas, 130);

    if (state.mode === "single") {
      els.endStatsSingle.classList.remove("hidden");
      els.endStatsTeams.classList.add("hidden");

      const s = state.stats.single;
      els.finalScore.textContent = s.score;
      els.finalCorrect.textContent = `${s.correct} / ${state.totalQuestions}`;
      els.finalGoals.textContent = s.goals;

      const ratio = s.correct / Math.max(1, state.totalQuestions);
      let stars = "⭐";
      let title = "Harika Denedin!";
      if (ratio >= 0.75) {
        stars = "⭐⭐⭐";
        title = "Süper Şampiyon!";
      } else if (ratio >= 0.45) {
        stars = "⭐⭐";
        title = "Çok Güzel Oynadın!";
      }

      els.endTrophy.textContent = "🏆";
      els.endTitle.textContent = title;
      els.endSubtitle.textContent = `Toplam ${s.goals} gol attın ve ${s.score} puan topladın!`;
      els.endStars.textContent = stars;

      AudioEngine.speak(`Tebrikler! ${title} Toplam ${s.score} puan topladın!`);
    } else {
      els.endStatsSingle.classList.add("hidden");
      els.endStatsTeams.classList.remove("hidden");

      const t0 = state.stats.teams[0];
      const t1 = state.stats.teams[1];

      els.finalTeamName0.textContent = state.teamNames[0];
      els.finalTeamName1.textContent = state.teamNames[1];
      els.finalTeamScore0.textContent = t0.score;
      els.finalTeamScore1.textContent = t1.score;
      els.finalTeamDetail0.textContent = `${t0.goals} Gol • ${t0.correct} Doğru`;
      els.finalTeamDetail1.textContent = `${t1.goals} Gol • ${t1.correct} Doğru`;

      els.finalTeamBox0.classList.remove("winner");
      els.finalTeamBox1.classList.remove("winner");

      if (t0.score > t1.score) {
        els.endTitle.textContent = `Kazanan: ${state.teamNames[0]}!`;
        els.endSubtitle.textContent = "İki takım da harika yarıştı!";
        els.finalMedal0.textContent = "🥇";
        els.finalMedal1.textContent = "🥈";
        els.finalTeamBox0.classList.add("winner");
        AudioEngine.speak(`Tebrikler! Kazanan takım ${state.teamNames[0]}! İki takım da harika oynadı!`);
      } else if (t1.score > t0.score) {
        els.endTitle.textContent = `Kazanan: ${state.teamNames[1]}!`;
        els.endSubtitle.textContent = "İki takım da harika yarıştı!";
        els.finalMedal0.textContent = "🥈";
        els.finalMedal1.textContent = "🥇";
        els.finalTeamBox1.classList.add("winner");
        AudioEngine.speak(`Tebrikler! Kazanan takım ${state.teamNames[1]}! İki takım da harika oynadı!`);
      } else {
        els.endTitle.textContent = "Berabere! İki Takım da Şampiyon!";
        els.endSubtitle.textContent = "Herkes harika yarıştı!";
        els.finalMedal0.textContent = "🥇";
        els.finalMedal1.textContent = "🥇";
        els.finalTeamBox0.classList.add("winner");
        els.finalTeamBox1.classList.add("winner");
        AudioEngine.speak("Harika! Maç berabere bitti, iki takım da şampiyon!");
      }
      els.endStars.textContent = "⭐⭐⭐";
    }
  }

  // -------------------- ÖĞRETMEN SORU PANELİ --------------------
  function renderCustomQuestionList() {
    const list = loadCustomQuestions();
    els.customCountBadge.textContent = list.length;
    els.customListCount.textContent = list.length;
    els.btnClearCustom.classList.toggle("hidden", list.length === 0);

    if (list.length === 0) {
      els.customQuestionList.innerHTML = `<li class="empty-msg">Henüz özel soru eklenmedi.</li>`;
      return;
    }

    els.customQuestionList.innerHTML = "";
    list.forEach((q, idx) => {
      const li = document.createElement("li");
      li.className = "custom-q-item";
      const rightOpt = q.options[q.answer]?.label || "";
      li.innerHTML = `
        <span><strong>${idx + 1}.</strong> ${q.text} <em>(Doğru: ${rightOpt})</em></span>
        <button type="button" class="btn-del-one" title="Sil">Sil</button>
      `;
      li.querySelector(".btn-del-one").addEventListener("click", () => {
        const updated = loadCustomQuestions();
        updated.splice(idx, 1);
        saveCustomQuestions(updated);
        renderCustomQuestionList();
      });
      els.customQuestionList.appendChild(li);
    });
  }

  els.btnOpenTeacher.addEventListener("click", () => {
    AudioEngine.playClick();
    renderCustomQuestionList();
    els.teacherModal.classList.remove("hidden");
  });

  els.btnCloseTeacher.addEventListener("click", () => {
    els.teacherModal.classList.add("hidden");
  });

  els.teacherModal.addEventListener("click", (e) => {
    if (e.target === els.teacherModal) els.teacherModal.classList.add("hidden");
  });

  els.customQuestionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = els.cqText.value.trim();
    const o0 = els.cqOpt0.value.trim();
    const o1 = els.cqOpt1.value.trim();
    const o2 = els.cqOpt2.value.trim();
    const answer = parseInt(els.cqAnswer.value, 10) || 0;
    if (!text || !o0 || !o1 || !o2) return;

    const newQ = {
      cat: "custom",
      text,
      speak: text,
      options: [
        { type: "customText", label: o0 },
        { type: "customText", label: o1 },
        { type: "customText", label: o2 },
      ],
      answer,
    };

    const list = loadCustomQuestions();
    list.push(newQ);
    saveCustomQuestions(list);
    els.customQuestionForm.reset();
    renderCustomQuestionList();
    AudioEngine.playCorrect();
  });

  els.btnClearCustom.addEventListener("click", () => {
    saveCustomQuestions([]);
    renderCustomQuestionList();
  });

  // İlk yükleme
  renderCustomQuestionList();
  showScreen("menu");
})();
