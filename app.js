/* =========================================================
   Bakan Kapmaca — CTP–TDP Koalisyon Çekilişi
   Eğlence amaçlı rastgele bakanlık dağıtım oyunu.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Veriler (6 Aralık 2026 KKTC erken genel seçimi) ---------- */

  const PARTIES = {
    CTP: { name: 'CTP', long: 'Cumhuriyetçi Türk Partisi' },
    TDP: { name: 'TDP', long: 'Toplumcu Demokrasi Partisi' },
  };

  const PM = { name: 'Sıla Usar İncirli', party: 'CTP', photo: 'foto/sila-usar.jpg' };

  // Başbakan Sıla Usar İncirli kura dışı; CTP'nin bakanlık havuzu 24 kişi.
  // Fotoğraflar resmî CTP aday/vekil sitesinden (milletvekili.ctpkibris.org) alındı.
  const CTP_MPS = [
    { name: 'Devrim Barçın', district: 'Lefkoşa', photo: 'foto/devrim-barcin.jpg' },
    { name: 'Sami Özuslu', district: 'Lefkoşa', photo: 'foto/sami-ozuslu.jpg' },
    { name: 'Doğuş Derya', district: 'Lefkoşa', photo: 'foto/dogus-derya.jpg' },
    { name: 'Emine Dizdarlı', district: 'Lefkoşa', photo: 'foto/emine-dizdarli.jpg' },
    { name: 'Ürün Solyalı', district: 'Lefkoşa', photo: 'foto/urun-solyali.jpg' },
    { name: 'Filiz Besim', district: 'Lefkoşa', photo: 'foto/filiz-besim.jpg' },
    { name: 'Asım Akansoy', district: 'Gazimağusa', photo: 'foto/asim-akansoy.jpg' },
    { name: 'Erkut Şahali', district: 'Gazimağusa', photo: 'foto/erkut-sahali.jpg' },
    { name: 'Teberrüken Uluçay', district: 'Gazimağusa', photo: 'foto/teberruken-ulucay.jpg' },
    { name: 'Şifa Çolakoğlu', district: 'Gazimağusa', photo: 'foto/sifa-colakoglu.jpg' },
    { name: 'Ayşegül Baybars', district: 'Gazimağusa', photo: 'foto/aysegul-baybars.jpg' },
    { name: 'Mine Karaca', district: 'Gazimağusa', photo: 'foto/mine-karaca.jpg' },
    { name: 'Ongun Talat', district: 'Girne', photo: 'foto/ongun-talat.jpg' },
    { name: 'Mehmet Kale Kişi', district: 'Girne', photo: 'foto/mehmet-kale-kisi.jpg' },
    { name: 'Fazilet Özdenefe', district: 'Girne', photo: 'foto/fazilet-ozdenefe.jpg' },
    { name: 'Fikri Toros', district: 'Girne', photo: 'foto/fikri-toros.jpg' },
    { name: 'Jale Refik Rogers', district: 'Girne', photo: 'foto/jale-refik-rogers.jpg' },
    { name: 'Tunç Adanır', district: 'Girne', photo: 'foto/tunc-adanir.jpg' },
    { name: 'Aslı Murat', district: 'Güzelyurt', photo: 'foto/asli-murat.jpg' },
    { name: 'Armağan Candan', district: 'Güzelyurt', photo: 'foto/armagan-candan.jpg' },
    { name: 'Fide Kürşat', district: 'İskele', photo: 'foto/fide-kursat.jpg' },
    { name: 'Hamit Caner', district: 'İskele', photo: 'foto/hamit-caner.jpg' },
    { name: 'Biray Hamzaoğulları', district: 'İskele', photo: 'foto/biray-hamzaogullari.jpg' },
    { name: 'Salahi Şahiner', district: 'Lefke', photo: 'foto/salahi-sahiner.jpg' },
  ];

  // Fotoğraflar resmî TDP sitesinden (tdpkibris.org) alındı.
  const TDP_MPS = [
    { name: 'Zeki Çeler', district: 'Lefkoşa', photo: 'foto/zeki-celer.jpg' },
    { name: 'Tacan Reynar', district: 'Gazimağusa', photo: 'foto/tacan-reynar.jpg' },
    { name: 'Ayşe Öztabay', district: 'Girne', photo: 'foto/ayse-oztabay.jpg' },
  ];

  const MINISTRIES = [
    {
      id: 'turizm',
      icon: '🏖️',
      title: 'Turizm, Kültür, Gençlik ve Çevre Bakanlığı',
      desc: 'Başbakan yardımcılığı dahil: plajlar, müzeler, festivaller ve gençlik.',
    },
    {
      id: 'ulastirma',
      icon: '🚧',
      title: 'Bayındırlık ve Ulaştırma Bakanlığı',
      desc: 'Yollar, limanlar, köprüler ve bitmeyen asfalt mesaisi.',
    },
    {
      id: 'disisleri',
      icon: '🌍',
      title: 'Dışişleri Bakanlığı',
      desc: 'Adanın dünyadaki sesi; pasaportta en çok sayfa burada.',
    },
    {
      id: 'maliye',
      icon: '💰',
      title: 'Maliye Bakanlığı',
      desc: 'Devletin kasası, vergiler ve her ayın bütçe bilmecesi.',
    },
    {
      id: 'icisleri',
      icon: '🚔',
      title: 'İçişleri Bakanlığı',
      desc: 'Asayiş, belediyeler ve memleketin huzuru emanet.',
    },
    {
      id: 'egitim',
      icon: '🎓',
      title: 'Milli Eğitim Bakanlığı',
      desc: 'Okullar, öğretmenler ve yarının bakanları.',
    },
    {
      id: 'ekonomi',
      icon: '⚡',
      title: 'Ekonomi ve Enerji Bakanlığı',
      desc: 'Kesintisiz elektrik, bereketli ticaret; umut burada.',
    },
    {
      id: 'tarim',
      icon: '🌾',
      title: 'Tarım ve Doğal Kaynaklar Bakanlığı',
      desc: 'Toprak, su, patates ve bereketin anahtarı.',
    },
    {
      id: 'saglik',
      icon: '🏥',
      title: 'Sağlık Bakanlığı',
      desc: 'Hastaneler, sağlık ocakları ve nöbetçi eczaneler.',
    },
    {
      id: 'calisma',
      icon: '👷',
      title: 'Çalışma ve Sosyal Güvenlik Bakanlığı',
      desc: 'İşçinin hakkı, emeklinin maaşı, herkesin güvencesi.',
    },
  ];

  const QUOTAS = { CTP: 8, TDP: 2 }; // toplam 10 bakanlık

  /* ---------- Kısa yollar ---------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const grid = $('#ministryGrid');
  const drawBtn = $('#drawBtn');
  const resetBtn = $('#resetBtn');
  const soundToggle = $('#soundToggle');
  const resultPanel = $('#resultPanel');
  const copyBtn = $('#copyBtn');
  const againBtn = $('#againBtn');
  const tdpLoserName = $('#tdpLoserName');
  const tdpLoserPhoto = $('#tdpLoserPhoto');
  const tickerText = $('#tickerText');
  const toastEl = $('#toast');
  const copyModal = $('#copyModal');
  const copyText = $('#copyText');
  const copyModalSelect = $('#copyModalSelect');
  const copyModalClose = $('#copyModalClose');
  const srLive = $('#srLive');
  const confettiCanvas = $('#confetti');

  const hasOwnCrypto = typeof window.crypto !== 'undefined' && typeof window.crypto.getRandomValues === 'function';

  /** [0, n) aralığında yanlısız rastgele tam sayı */
  function randInt(n) {
    if (n <= 0) return 0;
    if (!hasOwnCrypto) return Math.floor(Math.random() * n);
    const limit = Math.floor(0x100000000 / n) * n;
    const buf = new Uint32Array(1);
    let v;
    do {
      window.crypto.getRandomValues(buf);
      v = buf[0];
    } while (v >= limit);
    return v % n;
  }

  /** Math.random (sadece görsel efektler için) */
  const fxRand = () => Math.random();

  /** Fisher–Yates ile karıştırılmış yeni dizi */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function initials(name) {
    const parts = name.trim().split(/\s+/);
    const raw = parts.length >= 2 ? parts[0][0] + parts[1][0] : name.slice(0, 2);
    return raw.toLocaleUpperCase('tr-TR');
  }

  /** Avatar kutusuna gerçek fotoğrafı (yoksa baş harfleri) yerleştirir. */
  function setAvatar(el, person, party) {
    if (!person) {
      const oldImg = el.querySelector('img');
      if (oldImg) oldImg.remove();
      el.textContent = '?';
      el.classList.remove('has-photo', 'is-ctp', 'is-tdp');
      return;
    }
    let img = el.querySelector('img');
    if (!img) {
      el.textContent = '';
      img = document.createElement('img');
      img.alt = '';
      img.width = 480;
      img.height = 600;
      img.decoding = 'async';
      img.draggable = false;
      img.addEventListener('error', () => {
        img.remove();
        el.classList.remove('has-photo', 'is-ctp', 'is-tdp');
        el.textContent = initials(person.name);
      });
      el.appendChild(img);
    }
    if (img.getAttribute('src') !== person.photo) img.src = person.photo;
    el.classList.add('has-photo');
    el.classList.remove('is-ctp', 'is-tdp');
    if (party) el.classList.add(party === 'CTP' ? 'is-ctp' : 'is-tdp');
  }

  const reduceMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Durum ---------- */

  const state = {
    phase: 'idle', // idle | drawing | done
    fast: false,
    startedAt: 0,
    counts: { CTP: 0, TDP: 0 },
    assignment: new Map(), // ministryId -> { mp, party }
    tdpLoser: null,
  };

  const ALL_CANDIDATES = [
    ...CTP_MPS.map((mp) => ({ mp, party: 'CTP' })),
    ...TDP_MPS.map((mp) => ({ mp, party: 'TDP' })),
  ];

  const ALL_PEOPLE = [PM, ...CTP_MPS, ...TDP_MPS];

  /* ---------- Kartların oluşturulması ---------- */

  function buildGrid() {
    const frag = document.createDocumentFragment();
    MINISTRIES.forEach((m) => {
      const card = document.createElement('article');
      card.className = 'ministry-card';
      card.dataset.id = m.id;
      card.innerHTML = `
        <div class="ministry-head">
          <span class="ministry-icon" aria-hidden="true">${m.icon}</span>
          <div class="ministry-title">
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
          </div>
        </div>
        <div class="slot">
          <span class="avatar" aria-hidden="true">?</span>
          <div class="slot-info">
            <p class="slot-name">Bakan bekleniyor…</p>
            <p class="slot-meta">Kura henüz çekilmedi</p>
          </div>
          <span class="party-pill">—</span>
        </div>`;
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  const cardById = (id) => grid.querySelector(`.ministry-card[data-id="${id}"]`);

  function renderRosters() {
    const ctpList = $('#rosterCtp');
    const tdpList = $('#rosterTdp');

    const addRosterItem = (list, mp, badge, isPm) => {
      const li = document.createElement('li');
      if (isPm) li.className = 'is-pm';
      const img = document.createElement('img');
      img.className = 'roster-photo';
      img.src = mp.photo;
      img.alt = '';
      img.width = 480;
      img.height = 600;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      const name = document.createElement('span');
      name.className = 'roster-name';
      name.textContent = mp.name;
      const dist = document.createElement('span');
      dist.className = 'roster-district';
      dist.textContent = badge || mp.district;
      li.append(img, name, dist);
      list.appendChild(li);
    };

    addRosterItem(ctpList, PM, 'Başbakan', true);
    CTP_MPS.forEach((mp) => addRosterItem(ctpList, mp));
    TDP_MPS.forEach((mp) => addRosterItem(tdpList, mp));
  }

  /** Kartlarda dönerken fotoğrafların gecikmemesi için önden yükle. */
  function preloadPhotos() {
    ALL_PEOPLE.forEach((p) => {
      const img = new Image();
      img.src = p.photo;
    });
  }

  /* ---------- Kontenjan göstergeleri ---------- */

  const quotaRefs = {
    CTP: { count: $('#ctpCount'), bar: $('#ctpBar'), wrap: $('#ctpBarWrap'), box: $('#quotaCtp') },
    TDP: { count: $('#tdpCount'), bar: $('#tdpBar'), wrap: $('#tdpBarWrap'), box: $('#quotaTdp') },
  };

  function updateQuotaUI(party, animate = false) {
    const parties = party ? [party] : ['CTP', 'TDP'];
    parties.forEach((p) => {
      const n = state.counts[p];
      const target = QUOTAS[p];
      const ref = quotaRefs[p];
      ref.count.textContent = String(n);
      ref.bar.style.width = `${Math.min(100, (n / target) * 100)}%`;
      ref.wrap.setAttribute('aria-valuenow', String(n));
      ref.wrap.setAttribute('aria-valuetext', `${n}/${target} bakanlık`);
      ref.box.classList.toggle('is-full', n >= target);
      if (animate) {
        ref.count.classList.remove('bump');
        void ref.count.offsetWidth;
        ref.count.classList.add('bump');
      }
    });
  }

  /* ---------- Ses (WebAudio, dosyasız) ---------- */

  let audioCtx = null;
  let soundOn = true;

  function ensureAudio() {
    if (!soundOn) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (err) {
      audioCtx = null;
      return null;
    }
  }

  function beep(freq, dur, type = 'sine', gain = 0.05, when = 0, slideTo = null) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (err) {
      /* ses çalınamazsa sessizce devam et */
    }
  }

  const playClick = () => beep(440, 0.07, 'triangle', 0.05, 0, 620);
  const playTick = () => beep(520 + randInt(420), 0.035, 'triangle', 0.016);

  function playDing(party) {
    const base = party === 'TDP' ? 523.25 : 587.33;
    beep(base, 0.16, 'sine', 0.075);
    beep(base * 1.5, 0.24, 'sine', 0.062, 0.07);
    beep(base * 2, 0.3, 'triangle', 0.028, 0.07);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => beep(n, 0.22, 'sine', 0.075, i * 0.11));
    const start = notes.length * 0.11;
    beep(1046.5, 0.75, 'triangle', 0.05, start);
    beep(1318.51, 0.75, 'sine', 0.045, start);
    beep(1567.98, 0.75, 'sine', 0.038, start);
  }

  /* ---------- Konfeti ---------- */

  const confettiCtx = confettiCanvas.getContext('2d');
  let particles = [];
  let confettiRaf = null;
  let dpr = 1;

  const ALL_CONFETTI = ['#d62839', '#5b3cc4', '#ffc531', '#25b39c', '#ff7a45', '#4f8ef7', '#ffffff'];
  const CTP_CONFETTI = ['#d62839', '#ff8a95', '#ffc531', '#ffffff'];
  const TDP_CONFETTI = ['#5b3cc4', '#a390ff', '#ffc531', '#ffffff'];

  function resizeConfetti() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    confettiCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle(x, y, vx, vy, palette, decay, gravity) {
    return {
      x,
      y,
      vx,
      vy,
      g: gravity,
      w: 6 + fxRand() * 7,
      h: 4 + fxRand() * 5,
      rot: fxRand() * Math.PI * 2,
      vr: (fxRand() - 0.5) * 0.4,
      color: palette[Math.floor(fxRand() * palette.length)],
      life: 1,
      decay,
      shape: Math.floor(fxRand() * 3),
      drag: 0.992,
    };
  }

  function startConfettiLoop() {
    if (confettiRaf === null) confettiRaf = requestAnimationFrame(tickConfetti);
  }

  function burstConfetti(x, y, count, palette) {
    if (reduceMotion) return;
    const pal = palette || ALL_CONFETTI;
    for (let i = 0; i < count; i++) {
      const angle = fxRand() * Math.PI * 2;
      const speed = 2.4 + fxRand() * 5.6;
      particles.push(
        makeParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed - 2,
          pal,
          0.009 + fxRand() * 0.006,
          0.16 + fxRand() * 0.07
        )
      );
    }
    startConfettiLoop();
  }

  function finaleConfetti() {
    if (reduceMotion) return;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Yukarıdan yağmur
    for (let i = 0; i < 150; i++) {
      particles.push(
        makeParticle(
          fxRand() * w,
          -20 - fxRand() * h * 0.45,
          (fxRand() - 0.5) * 2.2,
          1.6 + fxRand() * 3.0,
          ALL_CONFETTI,
          0.0042 + fxRand() * 0.0022,
          0.03 + fxRand() * 0.02
        )
      );
    }

    // İki yandan konfeti topları
    const cannons = [
      { x: 10, y: h * 0.92, dir: -1 },
      { x: w - 10, y: h * 0.92, dir: 1 },
    ];
    cannons.forEach((c) => {
      for (let i = 0; i < 46; i++) {
        const angle = -Math.PI / 2 + c.dir * (0.15 + fxRand() * 0.55);
        const speed = 9 + fxRand() * 8;
        const p = makeParticle(
          c.x,
          c.y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          ALL_CONFETTI,
          0.006 + fxRand() * 0.002,
          0.24
        );
        p.drag = 0.985;
        particles.push(p);
      }
    });

    startConfettiLoop();
  }

  function drawParticle(p) {
    const c = confettiCtx;
    c.save();
    c.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
    c.translate(p.x, p.y);
    c.rotate(p.rot);
    c.fillStyle = p.color;
    if (p.shape === 0) {
      c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    } else if (p.shape === 1) {
      c.beginPath();
      c.arc(0, 0, p.w / 2, 0, Math.PI * 2);
      c.fill();
    } else {
      c.beginPath();
      c.moveTo(0, -p.h);
      c.lineTo(p.w / 2, p.h / 2);
      c.lineTo(-p.w / 2, p.h / 2);
      c.closePath();
      c.fill();
    }
    c.restore();
  }

  function tickConfetti() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    confettiCtx.clearRect(0, 0, w, h);

    const alive = [];
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.vy += p.g;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life > 0 && p.y < h + 50 && p.x > -60 && p.x < w + 60) {
        alive.push(p);
        drawParticle(p);
      }
    }
    particles = alive;

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(tickConfetti);
    } else {
      confettiRaf = null;
      confettiCtx.clearRect(0, 0, w, h);
    }
  }

  function clearConfetti() {
    particles = [];
    if (confettiRaf !== null) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  /* ---------- Ticker (alt yazı) ---------- */

  const IDLE_QUIPS = [
    'Hazırsan başla: 10 bakanlık, 28 vekil, tek kural TDP’ye tam 2 bakanlık!',
    'TDP kontenjanı: 2 bakanlık. Bir eksik, bir fazla yok!',
    'Başbakanlık pazarlık dışı: Sıla Usar İncirli.',
    'Kura %100 adil(!), torba yok, pazarlık yok.',
    '3 TDP vekilinden biri bugün koltuk kaptıramayacak. Kader.',
    'Her vekil en fazla bir bakanlık alabilir; çoklu görev yasak!',
    'Çekiliş bitince “Kabineyi Kopyala” ile sonucu paylaşabilirsin.',
    'Bu bir oyun: gerçek kabineyle ilgisi yok, gönül rahatlığıyla gül.',
  ];

  const DONE_QUIPS = [
    'Kabine kuruldu! Koltuğu kapan bakan, kaptıramayan vekil.',
    'TDP kontenjanını doldurdu: tam 2 bakanlık. Kural kuraldır.',
    'Bakanlar Kurulu hazır. Hayırlı olsun (!)',
    'Bir dahaki çekilişte koltuklar yeniden dağıtılır.',
    'Bakanlıklar hayırlı olsun; makam araçları kuyruğa girebilir.',
  ];

  let idleIdx = 0;
  let doneIdx = 0;

  function setTicker(text, animate = true) {
    if (tickerText.textContent === text) return;
    tickerText.textContent = text;
    if (animate) {
      tickerText.classList.remove('swap');
      void tickerText.offsetWidth;
      tickerText.classList.add('swap');
    }
  }

  function rotateTicker() {
    if (state.phase === 'idle') {
      idleIdx = (idleIdx + 1) % IDLE_QUIPS.length;
      setTicker(IDLE_QUIPS[idleIdx]);
    } else if (state.phase === 'done') {
      doneIdx = (doneIdx + 1) % DONE_QUIPS.length;
      setTicker(DONE_QUIPS[doneIdx]);
    }
  }

  /* ---------- Toast ---------- */

  let toastTimer = null;

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- Kura mantığı ---------- */

  /**
   * 10 bakanlığı 8 CTP + 2 TDP olacak şekilde rastgele eşler.
   * - Bakanlıklar karıştırılır; ilk 2 sıra TDP'ye, kalan 8 sıra CTP'ye gider.
   * - TDP'nin 3 vekilinden rastgele 2'si, CTP'nin 24 vekilinden rastgele 8'i seçilir.
   * - Her vekil en fazla 1 bakanlık alır, tüm bakanlıklar dağıtılır.
   */
  function pickAssignment() {
    const order = shuffle(MINISTRIES.map((m) => m.id));
    const tdpPicked = shuffle(TDP_MPS).slice(0, QUOTAS.TDP);
    const ctpPicked = shuffle(CTP_MPS).slice(0, QUOTAS.CTP);

    const assignment = new Map();
    tdpPicked.forEach((mp, i) => {
      assignment.set(order[i], { mp, party: 'TDP' });
    });
    ctpPicked.forEach((mp, i) => {
      assignment.set(order[QUOTAS.TDP + i], { mp, party: 'CTP' });
    });

    const tdpLoser = TDP_MPS.find((mp) => !tdpPicked.includes(mp)) || null;
    return { assignment, revealOrder: shuffle(order), tdpLoser };
  }

  function ministryTitle(id) {
    const m = MINISTRIES.find((x) => x.id === id);
    return m ? m.title : id;
  }

  function spinAndLock(id, winner, party, palette) {
    return new Promise((resolve) => {
      const card = cardById(id);
      const nameEl = card.querySelector('.slot-name');
      const metaEl = card.querySelector('.slot-meta');
      const avatarEl = card.querySelector('.avatar');
      const pillEl = card.querySelector('.party-pill');

      card.classList.remove('is-locked', 'by-ctp', 'by-tdp');
      card.classList.add('is-spinning');

      const duration = state.fast || reduceMotion ? 0 : 850 + randInt(360);
      let elapsed = 0;

      const lock = () => {
        card.classList.remove('is-spinning');
        card.classList.add('is-locked', party === 'CTP' ? 'by-ctp' : 'by-tdp');

        nameEl.textContent = winner.name;
        metaEl.textContent = `${winner.district} milletvekili`;
        setAvatar(avatarEl, winner, party);
        pillEl.textContent = party;
        pillEl.className = `party-pill ${party.toLowerCase()}`;

        if (!state.fast && !reduceMotion) {
          const rect = card.getBoundingClientRect();
          burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 24, palette);
        } else if (state.fast && !reduceMotion) {
          const rect = card.getBoundingClientRect();
          burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 8, palette);
        }
        playDing(party);
        srLive.textContent = `${winner.name}, ${PARTIES[party].long} kontenjanından ${ministryTitle(id)} bakanı oldu.`;
        setTimeout(resolve, state.fast || reduceMotion ? 10 : 140);
      };

      if (duration === 0) {
        lock();
        return;
      }

      const spinStep = () => {
        const c = ALL_CANDIDATES[randInt(ALL_CANDIDATES.length)];
        nameEl.textContent = c.mp.name;
        metaEl.textContent = `${c.mp.district} milletvekili`;
        setAvatar(avatarEl, c.mp, c.party);
        pillEl.textContent = c.party;
        pillEl.className = `party-pill ${c.party.toLowerCase()}`;
        playTick();

        elapsed += 70;
        if (state.fast || elapsed >= duration) {
          lock();
        } else {
          setTimeout(spinStep, 70);
        }
      };

      spinStep();
    });
  }

  async function startDraw() {
    // Çekiliş sırasında butona basılırsa: hızlı bitir
    // (çift tıklamayla yanlışlıkla atlanmasın diye ilk 400 ms'de yok sayılır)
    if (state.phase === 'drawing') {
      const justStarted = performance.now() - state.startedAt < 400;
      if (!state.fast && !justStarted) {
        state.fast = true;
        drawBtn.textContent = '⏩ Bitiriliyor…';
      }
      return;
    }

    if (state.phase === 'done') {
      resetBoard(false);
    }

    if (resetBtn.disabled) return;

    ensureAudio();
    playClick();

    state.phase = 'drawing';
    state.fast = false;
    state.startedAt = performance.now();
    idleIdx = 0;

    drawBtn.classList.remove('is-idle');
    drawBtn.classList.add('is-fast');
    drawBtn.textContent = '⏩ Hızlı Bitir';
    resetBtn.disabled = true;
    resultPanel.hidden = true;

    const { assignment, revealOrder, tdpLoser } = pickAssignment();
    state.assignment = assignment;
    state.tdpLoser = tdpLoser;

    setTicker('Kura çekiliyor… Heyecan dorukta!', true);

    for (let i = 0; i < revealOrder.length; i++) {
      const id = revealOrder[i];
      const { mp, party } = assignment.get(id);
      if (i > 0 && !state.fast) {
        await sleep(40 + randInt(80));
      }
      await spinAndLock(id, mp, party, party === 'CTP' ? CTP_CONFETTI : TDP_CONFETTI);

      state.counts[party] += 1;
      updateQuotaUI(party, !state.fast);
    }

    finishDraw();
  }

  function finishDraw() {
    state.phase = 'done';
    state.fast = false;

    drawBtn.disabled = false;
    drawBtn.classList.remove('is-fast', 'is-idle');
    drawBtn.textContent = '🔁 Yeniden Çek';
    resetBtn.disabled = false;

    if (tdpLoserName) {
      tdpLoserName.textContent = state.tdpLoser ? state.tdpLoser.name : 'bir TDP vekili';
    }
    if (tdpLoserPhoto) {
      if (state.tdpLoser) {
        tdpLoserPhoto.src = state.tdpLoser.photo;
        tdpLoserPhoto.alt = `${state.tdpLoser.name} fotoğrafı`;
        tdpLoserPhoto.hidden = false;
      } else {
        tdpLoserPhoto.hidden = true;
      }
    }

    resultPanel.hidden = false;
    doneIdx = 0;
    setTicker(DONE_QUIPS[0], true);
    srLive.textContent = 'Çekiliş tamamlandı. CTP 8, TDP 2 bakanlık kazandı. Yeni kabine hazır.';

    if (!reduceMotion) {
      finaleConfetti();
    }
    playFanfare();

    setTimeout(() => {
      try {
        resultPanel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      } catch (err) {
        /* eski tarayıcılar için sessizce geç */
      }
    }, 160);
  }

  function resetBoard(silent = false) {
    state.phase = 'idle';
    state.fast = false;
    state.counts = { CTP: 0, TDP: 0 };
    state.assignment = new Map();
    state.tdpLoser = null;

    $$('.ministry-card', grid).forEach((card) => {
      card.classList.remove('is-locked', 'by-ctp', 'by-tdp', 'is-spinning');
      card.querySelector('.slot-name').textContent = 'Bakan bekleniyor…';
      card.querySelector('.slot-meta').textContent = 'Kura henüz çekilmedi';
      const avatar = card.querySelector('.avatar');
      setAvatar(avatar, null);
      const pill = card.querySelector('.party-pill');
      pill.textContent = '—';
      pill.className = 'party-pill';
    });

    updateQuotaUI(null, false);
    clearConfetti();
    resultPanel.hidden = true;
    if (tdpLoserPhoto) {
      tdpLoserPhoto.hidden = true;
      tdpLoserPhoto.removeAttribute('src');
    }

    drawBtn.disabled = false;
    drawBtn.classList.remove('is-fast');
    drawBtn.classList.add('is-idle');
    drawBtn.textContent = '🎰 Hükümeti Kur!';
    resetBtn.disabled = false;

    idleIdx = 0;
    setTicker(IDLE_QUIPS[0], true);

    if (!silent) playClick();
  }

  /* ---------- Sonucu kopyalama ---------- */

  function buildResultText() {
    const lines = [
      '🏛️ KKTC Koalisyon Kabinesi — Bakan Kapmaca çekilişi',
      '',
      `👑 Başbakan: ${PM.name} (CTP)`,
      '',
    ];
    MINISTRIES.forEach((m) => {
      const a = state.assignment.get(m.id);
      if (!a) return;
      lines.push(`${m.icon} ${m.title}: ${a.mp.name} (${a.party})`);
    });
    if (state.tdpLoser) {
      lines.push('', `😅 TDP kontenjanı doldu; ${state.tdpLoser.name} bu sefer koltuk kaptıramadı.`);
    }
    lines.push('', 'Bu tamamen eğlence amaçlı bir kura oyunudur.');
    return lines.join('\n');
  }

  function openCopyModal(text) {
    copyText.value = text;
    copyModal.hidden = false;
    setTimeout(() => {
      copyText.focus();
      copyText.select();
    }, 30);
  }

  function closeCopyModal() {
    copyModal.hidden = true;
    copyBtn.focus();
  }

  async function copyResult() {
    const text = buildResultText();
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (err) {
      copied = false;
    }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        ta.remove();
      } catch (err) {
        copied = false;
      }
    }
    if (copied) {
      toast('Kabine listesi kopyalandı! 📋');
    } else {
      openCopyModal(text);
    }
  }

  /* ---------- Olay bağlantıları ---------- */

  drawBtn.addEventListener('click', startDraw);
  againBtn.addEventListener('click', startDraw);
  copyBtn.addEventListener('click', copyResult);

  copyModalSelect.addEventListener('click', () => {
    copyText.focus();
    copyText.select();
    try {
      copyText.setSelectionRange(0, copyText.value.length);
    } catch (err) {
      /* seçim zaten yapıldı */
    }
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    toast(ok ? 'Kabine listesi kopyalandı! 📋' : 'Metin seçildi; Ctrl+C ile kopyalayabilirsin.');
  });

  copyModalClose.addEventListener('click', closeCopyModal);

  copyModal.addEventListener('click', (ev) => {
    if (ev.target === copyModal) closeCopyModal();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !copyModal.hidden) closeCopyModal();
  });

  resetBtn.addEventListener('click', () => {
    if (state.phase === 'drawing') return;
    resetBoard(false);
    drawBtn.focus();
  });

  soundToggle.addEventListener('click', () => {
    soundOn = !soundOn;
    soundToggle.textContent = soundOn ? '🔊' : '🔇';
    soundToggle.setAttribute('aria-pressed', String(soundOn));
    soundToggle.title = soundOn ? 'Sesi kapat' : 'Sesi aç';
    if (soundOn) {
      ensureAudio();
      playClick();
    }
  });

  window.addEventListener('resize', resizeConfetti);

  // Sekme arka plana geçince kuyruğu değil sadece sesi boş ver; ekstra işlem yok.

  /* ---------- Başlat ---------- */

  preloadPhotos();
  buildGrid();
  renderRosters();
  resizeConfetti();
  resetBoard(true);
  setInterval(rotateTicker, 5000);
})();
