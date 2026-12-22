/* =========================================================
   Yurt Dışı Öğretmenlik Labirenti - Oyun Motoru & Çizici
   ========================================================= */

(() => {
  'use strict';

  const LEVEL_MAPS = window.LEVEL_MAPS;
  const QUESTION_BANK = window.QUESTION_BANK;
  const MAX_LIVES = 3;

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionOptions(q) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex
    }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      options: shuffled.map(item => item.text),
      correctIndex: shuffled.findIndex(item => item.isCorrect)
    };
  }

  function buildShuffledLevels(prevFirstId = null) {
    let ortaPool = shuffleArray(QUESTION_BANK.filter(q => q.difficulty === 'Orta'));
    let zorPool = shuffleArray(QUESTION_BANK.filter(q => q.difficulty === 'Zor'));

    // Yeni oyunda ilk sorunun bir önceki oyunla aynı olmamasını garantile
    if (prevFirstId && ortaPool.length > 1 && ortaPool[0].id === prevFirstId) {
      const swapIdx = 1 + Math.floor(Math.random() * (ortaPool.length - 1));
      [ortaPool[0], ortaPool[swapIdx]] = [ortaPool[swapIdx], ortaPool[0]];
    }

    let ortaCursor = 0;
    let zorCursor = 0;

    return LEVEL_MAPS.map(map => {
      // Her seviyenin zorluk dağılımına göre soruları çek ve seviye içi sırayı da karıştır
      const levelSlots = shuffleArray(map.difficultyPool);
      const questionNodes = map.questionCoords.map((coord, idx) => {
        const wanted = levelSlots[idx] || 'Orta';
        let picked = null;
        if (wanted === 'Zor' && zorCursor < zorPool.length) {
          picked = zorPool[zorCursor++];
        } else if (ortaCursor < ortaPool.length) {
          picked = ortaPool[ortaCursor++];
        } else if (zorCursor < zorPool.length) {
          picked = zorPool[zorCursor++];
        }
        const randomized = shuffleQuestionOptions(picked);
        return {
          x: coord.x,
          y: coord.y,
          ...randomized
        };
      });

      return {
        ...map,
        questionNodes
      };
    });
  }

  let lastFirstQuestionId = null;
  try {
    lastFirstQuestionId = sessionStorage.getItem('ydo_last_first_q');
  } catch (_) {}

  let LEVELS = buildShuffledLevels(lastFirstQuestionId);
  if (LEVELS[0] && LEVELS[0].questionNodes[0]) {
    lastFirstQuestionId = LEVELS[0].questionNodes[0].id;
    try {
      sessionStorage.setItem('ydo_last_first_q', lastFirstQuestionId);
    } catch (_) {}
  }

  const TOTAL_QUESTIONS = LEVELS.reduce((sum, lvl) => sum + lvl.questionNodes.length, 0);

  // ---------- DOM Öğeleri ----------
  const canvas = document.getElementById('maze-canvas');
  const ctx = canvas.getContext('2d');
  const stageContainer = document.getElementById('stage-container');

  const heartsContainer = document.getElementById('hearts-container');
  const livesCountEl = document.getElementById('lives-count');
  const scoreCountEl = document.getElementById('score-count');
  const levelCountEl = document.getElementById('level-count');
  const progressTrackEl = document.getElementById('progress-track');
  const progressFillEl = document.getElementById('progress-fill');
  const progressLabelEl = document.getElementById('progress-label');
  const levelTopicPill = document.getElementById('level-topic-pill');
  const levelTopicText = document.getElementById('level-topic-text');
  const stageToast = document.getElementById('stage-toast');

  const addressTitleEl = document.getElementById('address-title');
  const overlayWelcome = document.getElementById('overlay-welcome');
  const overlayProfile = document.getElementById('overlay-profile');
  const overlayHow = document.getElementById('overlay-how');
  const overlayQuiz = document.getElementById('overlay-quiz');
  const overlayResult = document.getElementById('overlay-result');

  const playerNameInput = document.getElementById('player-name-input');
  const profileErrorEl = document.getElementById('profile-error');
  const genderCards = document.querySelectorAll('.gender-card');
  const btnProfileBack = document.getElementById('btn-profile-back');
  const btnProfileConfirm = document.getElementById('btn-profile-confirm');

  const quizBadgeEl = document.getElementById('quiz-badge');
  const quizDifficultyBadgeEl = document.getElementById('quiz-difficulty-badge');
  const quizPointsBadgeEl = document.getElementById('quiz-points-badge');
  const quizQuestionEl = document.getElementById('quiz-question-text');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const feedbackTitleEl = document.getElementById('feedback-title');
  const feedbackBodyEl = document.getElementById('feedback-body');
  const btnQuizContinue = document.getElementById('btn-quiz-continue');

  const resultEmojiEl = document.getElementById('result-emoji');
  const resultTitleEl = document.getElementById('result-title');
  const resultMessageEl = document.getElementById('result-message');
  const resultStatsEl = document.getElementById('result-stats');
  const btnResultPrimary = document.getElementById('btn-result-primary');
  const btnResultSecondary = document.getElementById('btn-result-secondary');

  const btnMainMenu = document.getElementById('btn-main-menu');
  const btnHowToPlay = document.getElementById('btn-how-to-play');
  const btnStartGame = document.getElementById('btn-start-game');
  const startBtnIcon = document.getElementById('start-btn-icon');
  const startBtnLabel = document.getElementById('start-btn-label');

  const btnWelcomeStart = document.getElementById('btn-welcome-start');
  const btnWelcomeHow = document.getElementById('btn-welcome-how');
  const btnCloseHow = document.getElementById('btn-close-how');
  const btnHowReady = document.getElementById('btn-how-ready');

  const btnSoundToggle = document.getElementById('btn-sound-toggle');
  const iconSoundOn = document.getElementById('icon-sound-on');
  const iconSoundOff = document.getElementById('icon-sound-off');
  const btnDpadToggle = document.getElementById('btn-dpad-toggle');
  const touchDpad = document.getElementById('touch-dpad');

  // ---------- Oyun Durumu ----------
  const state = {
    screen: 'welcome', // 'welcome' | 'profile' | 'playing' | 'quiz' | 'level_clear' | 'game_over' | 'victory'
    playerName: '',
    playerGender: '', // 'female' | 'male'
    soundEnabled: true,
    dpadVisible: false,
    levelIndex: 0,
    lives: MAX_LIVES,
    score: 0,
    totalAnswered: 0,
    firstTryCorrectCount: 0,
    totalWrongAttempts: 0,

    // Seviye bazlı veriler
    pathSet: new Set(),
    solvedNodes: new Set(), // "x,y"
    player: {
      gx: 1,
      gy: 4,
      rx: 1, // render x (interpolated)
      ry: 4, // render y (interpolated)
      facing: 1, // 1: sağ, -1: sol
      stepPhase: 0
    },
    moveQueue: [],
    isMoving: false,
    moveStart: null,
    moveTarget: null,
    moveProgress: 0,

    // Quiz durumu
    activeQuestionNode: null,
    questionHadWrong: false,
    questionSolved: false,

    // Görsel efektler
    particles: [],
    toastTimer: null,
    flagPulse: 0,
    animTime: 0,
    grassTufts: []
  };

  // ---------- Web Audio Ses Motoru ----------
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0) {
    const ac = ensureAudio();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const SFX = {
    step() {
      playTone(320, 0.055, 'triangle', 0.05);
    },
    openCard() {
      playTone(440, 0.08, 'sine', 0.07, 0);
      playTone(587.3, 0.11, 'sine', 0.07, 0.06);
    },
    correct() {
      playTone(523.25, 0.11, 'triangle', 0.09, 0);
      playTone(659.25, 0.11, 'triangle', 0.09, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.1, 0.18);
    },
    wrong() {
      playTone(260, 0.14, 'sawtooth', 0.05, 0);
      playTone(210, 0.2, 'sawtooth', 0.05, 0.11);
    },
    levelClear() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.18, 'triangle', 0.09, i * 0.1));
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.1, i * 0.11));
    },
    bump() {
      playTone(180, 0.08, 'sine', 0.05);
    }
  };

  // ---------- Yardımcı Fonksiyonlar ----------
  function keyOf(x, y) {
    return `${x},${y}`;
  }

  function currentLevel() {
    return LEVELS[state.levelIndex];
  }

  function generateGrassTufts(level) {
    const tufts = [];
    // Deterministik sevimli çim tutamları ve minik çiçekler
    for (let y = 0; y < level.rows; y++) {
      for (let x = 0; x < level.cols; x++) {
        if (state.pathSet.has(keyOf(x, y))) continue;
        const hash = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + level.id * 37.7) * 43758.5453;
        const frac = hash - Math.floor(hash);
        if (frac > 0.48) {
          tufts.push({
            x: x + 0.2 + ((frac * 7) % 0.6),
            y: y + 0.25 + ((frac * 13) % 0.55),
            hasFlower: frac > 0.88,
            flowerColor: frac > 0.94 ? '#fff59d' : '#ffffff'
          });
        }
      }
    }
    state.grassTufts = tufts;
  }

  function spawnSparkles(gx, gy, color = '#ffd43b', count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 1.2 + Math.random() * 2.2;
      state.particles.push({
        x: gx + 0.5,
        y: gy + 0.5,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 1,
        size: 3 + Math.random() * 4,
        color
      });
    }
  }

  function showToast(msg, duration = 2600) {
    stageToast.textContent = msg;
    stageToast.classList.remove('hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      stageToast.classList.add('hidden');
    }, duration);
  }

  // ---------- HUD Güncelleme ----------
  function renderHearts(animatePop = false) {
    heartsContainer.innerHTML = '';
    for (let i = 0; i < MAX_LIVES; i++) {
      const isAlive = i < state.lives;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 28 28');
      svg.classList.add('heart-svg');
      if (!isAlive) svg.classList.add('lost');
      if (animatePop && isAlive) svg.classList.add('pop');
      svg.innerHTML = `
        <path d="M14 24.2s-9.2-5.7-10.8-11.4C2 8.6 4.7 4.5 8.8 4.5c2.3 0 4.2 1.2 5.2 3 1-1.8 2.9-3 5.2-3 4.1 0 6.8 4.1 5.6 8.3C23.2 18.5 14 24.2 14 24.2z"
              fill="${isAlive ? '#ef4d56' : '#cbd5e1'}"
              stroke="#253042"
              stroke-width="2.4"
              stroke-linejoin="round"/>
        ${isAlive ? '<ellipse cx="9.2" cy="9.4" rx="2.1" ry="1.3" transform="rotate(-30 9.2 9.4)" fill="#ff9ea4"/>' : ''}
      `;
      heartsContainer.appendChild(svg);
    }
    livesCountEl.textContent = String(state.lives);
  }

  function updateHUD() {
    renderHearts();
    scoreCountEl.textContent = String(state.score);
    levelCountEl.textContent = `${state.levelIndex + 1}/${LEVELS.length}`;

    const pct = Math.round((state.totalAnswered / TOTAL_QUESTIONS) * 100);
    progressFillEl.style.width = `${pct}%`;
    progressTrackEl.setAttribute('aria-valuenow', String(pct));
    progressLabelEl.textContent = `${state.totalAnswered}/${TOTAL_QUESTIONS} Görev`;

    levelTopicText.textContent = currentLevel().title;
    if (addressTitleEl) {
      addressTitleEl.textContent = state.playerName
        ? `Yurt Dışı Öğretmenlik Labirenti • ${state.playerName}`
        : 'Yurt Dışı Öğretmenlik Labirenti';
    }
    if (state.screen === 'playing') {
      levelTopicPill.classList.remove('hidden');
      startBtnIcon.textContent = '↻';
      startBtnLabel.textContent = 'Yeniden Başla';
    } else if (state.screen === 'welcome' || state.screen === 'profile') {
      levelTopicPill.classList.add('hidden');
      startBtnIcon.textContent = '▶';
      startBtnLabel.textContent = 'Oyuna Başla';
    }
  }

  // ---------- Seviye Yükleme ----------
  function loadLevel(index, keepProgressCount = true) {
    state.levelIndex = index;
    const lvl = currentLevel();
    state.pathSet = new Set(lvl.path.map(([x, y]) => keyOf(x, y)));
    state.solvedNodes = new Set();

    state.player.gx = lvl.start.x;
    state.player.gy = lvl.start.y;
    state.player.rx = lvl.start.x;
    state.player.ry = lvl.start.y;
    state.player.facing = 1;
    state.player.stepPhase = 0;

    state.moveQueue = [];
    state.isMoving = false;
    state.moveStart = null;
    state.moveTarget = null;
    state.moveProgress = 0;

    if (!keepProgressCount) {
      // Seviye yeniden başlatılırken önceki seviyelerin soru sayısı korunur
      let prevSolved = 0;
      for (let i = 0; i < index; i++) {
        prevSolved += LEVELS[i].questionNodes.length;
      }
      state.totalAnswered = prevSolved;
    }

    generateGrassTufts(lvl);
    updateHUD();
  }

  function openProfileModal() {
    hideAllOverlays();
    state.screen = 'profile';
    profileErrorEl.classList.add('hidden');
    overlayProfile.classList.remove('hidden');
    updateHUD();
    setTimeout(() => {
      if (playerNameInput) playerNameInput.focus();
    }, 60);
  }

  function startNewGame() {
    // Oyuncu bilgisi henüz girilmediyse önce profil ekranını aç
    if (!state.playerName || !state.playerGender) {
      openProfileModal();
      return;
    }

    // Her yeni oyunda tüm soru sırasını ve şık dizilimini yeniden karıştır
    LEVELS = buildShuffledLevels(lastFirstQuestionId);
    if (LEVELS[0] && LEVELS[0].questionNodes[0]) {
      lastFirstQuestionId = LEVELS[0].questionNodes[0].id;
      try {
        sessionStorage.setItem('ydo_last_first_q', lastFirstQuestionId);
      } catch (_) {}
    }

    state.lives = MAX_LIVES;
    state.score = 0;
    state.totalAnswered = 0;
    state.firstTryCorrectCount = 0;
    state.totalWrongAttempts = 0;
    state.screen = 'playing';
    hideAllOverlays();
    loadLevel(0, false);
    showToast(`Hoş geldin ${state.playerName}! Sarı (?) kartlara ilerle!`, 3200);
    SFX.openCard();
  }

  function hideAllOverlays() {
    overlayWelcome.classList.add('hidden');
    overlayProfile.classList.add('hidden');
    overlayHow.classList.add('hidden');
    overlayQuiz.classList.add('hidden');
    overlayResult.classList.add('hidden');
  }

  // ---------- BFS En Kısa Yol Bulma (Dokunmatik / Tıklama) ----------
  function findPathBFS(startX, startY, targetX, targetY) {
    const startKey = keyOf(startX, startY);
    const targetKey = keyOf(targetX, targetY);
    if (!state.pathSet.has(targetKey) || startKey === targetKey) return [];

    const queue = [[startX, startY]];
    const parent = new Map();
    parent.set(startKey, null);

    const dirs = [
      [1, 0], [-1, 0], [0, 1], [0, -1]
    ];

    while (queue.length > 0) {
      const [cx, cy] = queue.shift();
      if (cx === targetX && cy === targetY) {
        const result = [];
        let cur = targetKey;
        while (cur && cur !== startKey) {
          const [px, py] = cur.split(',').map(Number);
          result.push({ x: px, y: py });
          cur = parent.get(cur);
        }
        return result.reverse();
      }
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        const nk = keyOf(nx, ny);
        if (state.pathSet.has(nk) && !parent.has(nk)) {
          parent.set(nk, keyOf(cx, cy));
          queue.push([nx, ny]);
        }
      }
    }
    return [];
  }

  // ---------- Hareket Kontrolü ----------
  function tryStepDirection(dx, dy) {
    if (state.screen !== 'playing') return;

    // Eğer karakter şu an hareket ediyorsa, hedef kareden sonraki adımı kuyruğa ekle
    const baseX = state.isMoving && state.moveTarget ? state.moveTarget.x : state.player.gx;
    const baseY = state.isMoving && state.moveTarget ? state.moveTarget.y : state.player.gy;
    const nx = baseX + dx;
    const ny = baseY + dy;

    if (state.pathSet.has(keyOf(nx, ny))) {
      state.moveQueue = [{ x: nx, y: ny }];
      if (!state.isMoving) {
        beginNextStep();
      }
    } else {
      SFX.bump();
    }
  }

  function beginNextStep() {
    if (state.moveQueue.length === 0) {
      state.isMoving = false;
      return;
    }
    const next = state.moveQueue.shift();
    state.moveStart = { x: state.player.gx, y: state.player.gy };
    state.moveTarget = next;
    state.moveProgress = 0;
    state.isMoving = true;

    if (next.x > state.player.gx) state.player.facing = 1;
    else if (next.x < state.player.gx) state.player.facing = -1;

    SFX.step();
  }

  function onArriveTile(x, y) {
    const lvl = currentLevel();
    const k = keyOf(x, y);

    // 1. Çözülmemiş (?) görev kartı mı?
    const qNode = lvl.questionNodes.find(q => q.x === x && q.y === y);
    if (qNode && !state.solvedNodes.has(k)) {
      state.moveQueue = [];
      state.isMoving = false;
      openQuestionModal(qNode);
      return;
    }

    // 2. Kırmızı bayrak mı?
    if (x === lvl.flag.x && y === lvl.flag.y) {
      state.moveQueue = [];
      state.isMoving = false;
      const remaining = lvl.questionNodes.length - state.solvedNodes.size;
      if (remaining > 0) {
        state.flagPulse = 1.2;
        SFX.bump();
        showToast(`Bayrağa ulaşmadan önce kalan ${remaining} adet (?) görev kartını tamamlamalısın!`, 3200);
      } else {
        handleLevelComplete();
      }
    }
  }

  // ---------- Görev Kartı (Quiz) Akışı ----------
  function pointsForNode(qNode, isRetry) {
    const isHard = qNode && qNode.difficulty === 'Zor';
    if (isRetry) return isHard ? 25 : 20;
    return isHard ? 50 : 40;
  }

  function openQuestionModal(qNode) {
    state.screen = 'quiz';
    state.activeQuestionNode = qNode;
    state.questionHadWrong = false;
    state.questionSolved = false;

    const lvl = currentLevel();
    const qIndex = lvl.questionNodes.indexOf(qNode) + 1;
    const isHard = qNode.difficulty === 'Zor';

    quizBadgeEl.textContent = `Görev ${qIndex}/${lvl.questionNodes.length} • ${qNode.category}`;
    quizDifficultyBadgeEl.textContent = isHard ? '🔥 Zor' : '⚡ Orta';
    quizDifficultyBadgeEl.classList.toggle('diff-zor', isHard);
    quizDifficultyBadgeEl.classList.toggle('diff-orta', !isHard);
    quizPointsBadgeEl.textContent = `+${pointsForNode(qNode, false)} Puan`;
    quizQuestionEl.textContent = qNode.question;

    quizFeedbackEl.classList.add('hidden');
    quizFeedbackEl.classList.remove('is-correct', 'is-wrong');
    btnQuizContinue.classList.add('hidden');

    const letters = ['A', 'B', 'C', 'D'];
    quizOptionsEl.innerHTML = '';

    qNode.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <span class="option-letter">${letters[idx]}</span>
        <span class="option-text">${optText}</span>
      `;
      btn.addEventListener('click', () => handleAnswerChoice(idx, btn));
      quizOptionsEl.appendChild(btn);
    });

    overlayQuiz.classList.remove('hidden');
    SFX.openCard();
  }

  function handleAnswerChoice(idx, btnEl) {
    if (state.screen !== 'quiz' || state.questionSolved) return;
    const qNode = state.activeQuestionNode;
    if (!qNode) return;

    if (idx === qNode.correctIndex) {
      // DOĞRU YANIT
      state.questionSolved = true;
      btnEl.classList.add('correct');

      const allBtns = quizOptionsEl.querySelectorAll('.option-btn');
      allBtns.forEach(b => { b.disabled = true; });

      const earned = pointsForNode(qNode, state.questionHadWrong);
      state.score += earned;
      state.totalAnswered += 1;
      if (!state.questionHadWrong) {
        state.firstTryCorrectCount += 1;
      }

      state.solvedNodes.add(keyOf(qNode.x, qNode.y));
      spawnSparkles(qNode.x, qNode.y, '#61c446', 18);

      quizFeedbackEl.classList.remove('hidden', 'is-wrong');
      quizFeedbackEl.classList.add('is-correct');
      feedbackTitleEl.textContent = `🌟 Harika! Doğru Yanıt (+${earned} Puan)`;
      feedbackBodyEl.textContent = qNode.correctFeedback;
      btnQuizContinue.classList.remove('hidden');

      updateHUD();
      SFX.correct();
    } else {
      // YANLIŞ YANIT
      state.questionHadWrong = true;
      state.totalWrongAttempts += 1;
      state.lives = Math.max(0, state.lives - 1);

      btnEl.classList.add('wrong');
      btnEl.disabled = true;
      quizPointsBadgeEl.textContent = `+${pointsForNode(qNode, true)} Puan`;

      quizFeedbackEl.classList.remove('hidden', 'is-correct');
      quizFeedbackEl.classList.add('is-wrong');
      feedbackTitleEl.textContent = '💡 Yol Gösterici İpucu';
      feedbackBodyEl.textContent = qNode.wrongFeedback;

      updateHUD();
      SFX.wrong();

      if (state.lives <= 0) {
        const allBtns = quizOptionsEl.querySelectorAll('.option-btn');
        allBtns.forEach(b => { b.disabled = true; });
        setTimeout(() => {
          showGameOverModal();
        }, 1200);
      }
    }
  }

  function closeQuestionAndResume() {
    overlayQuiz.classList.add('hidden');
    state.screen = 'playing';
    state.activeQuestionNode = null;

    const lvl = currentLevel();
    if (state.solvedNodes.size === lvl.questionNodes.length) {
      spawnSparkles(lvl.flag.x, lvl.flag.y, '#ffd43b', 22);
      showToast('Tüm görevler tamamlandı! Şimdi kırmızı bayrağa ilerle 🚩', 3200);
    }
  }

  // ---------- Seviye Tamamlama / Oyun Bitti / Zafer ----------
  function handleLevelComplete() {
    spawnSparkles(currentLevel().flag.x, currentLevel().flag.y, '#ffd43b', 28);

    if (state.levelIndex < LEVELS.length - 1) {
      state.screen = 'level_clear';
      SFX.levelClear();

      let bonusLifeText = '';
      if (state.lives < MAX_LIVES) {
        state.lives += 1;
        bonusLifeText = ' (+1 Can yenilendi!)';
        updateHUD();
      }

      const nextLevelNum = state.levelIndex + 2;
      resultEmojiEl.textContent = '🚩';
      resultTitleEl.textContent = `Seviye ${state.levelIndex + 1} Tamamlandı!`;
      resultMessageEl.textContent = `Tebrikler! ${currentLevel().title} bölümündeki tüm görevleri başarıyla çözdünüz.${bonusLifeText} Sıradaki bölüm: ${LEVELS[state.levelIndex + 1].title}.`;
      resultStatsEl.innerHTML = `
        <div class="stat-pill">⭐ Puan: ${state.score}</div>
        <div class="stat-pill">❤️ Kalan Can: ${state.lives}/${MAX_LIVES}</div>
        <div class="stat-pill">🧭 İlerleme: ${state.totalAnswered}/${TOTAL_QUESTIONS}</div>
      `;
      const nextSuffix = nextLevelNum === 2 ? "'ye" : "'e";
      btnResultPrimary.textContent = `Seviye ${nextLevelNum}${nextSuffix} Geç ▶`;
      btnResultSecondary.textContent = 'Ana Menü';
      overlayResult.classList.remove('hidden');
    } else {
      state.screen = 'victory';
      SFX.victory();

      resultEmojiEl.textContent = '🏆';
      resultTitleEl.textContent = `Tebrikler ${state.playerName}! 5 Seviyeyi Tamamladınız!`;
      resultMessageEl.textContent = 'Yurt Dışı Öğretmenlik Labirentindeki 5 seviyeyi ve orta–zor düzeydeki 15 soruyu başarıyla geçtiniz. Sınav yolculuğunuzda üstün başarılar dileriz!';
      resultStatsEl.innerHTML = `
        <div class="stat-pill">⭐ Toplam Puan: ${state.score}</div>
        <div class="stat-pill">🎯 İlk Denemede Doğru: ${state.firstTryCorrectCount}/${TOTAL_QUESTIONS}</div>
        <div class="stat-pill">❤️ Kalan Can: ${state.lives}/${MAX_LIVES}</div>
      `;
      btnResultPrimary.textContent = '↻ Yeni Karışık Oyun';
      btnResultSecondary.textContent = 'Ana Menü';
      overlayResult.classList.remove('hidden');
    }
  }

  function showGameOverModal() {
    overlayQuiz.classList.add('hidden');
    state.screen = 'game_over';

    resultEmojiEl.textContent = '🧭';
    resultTitleEl.textContent = 'Canların Bitti, Ama Harika Öğrendin!';
    resultMessageEl.textContent = 'Öğrendiğin ipuçlarıyla bu seviyeyi yeniden deneyebilir veya oyuna baştan başlayabilirsin.';
    resultStatsEl.innerHTML = `
      <div class="stat-pill">⭐ Puan: ${state.score}</div>
      <div class="stat-pill">✅ Çözülen Görev: ${state.totalAnswered}/${TOTAL_QUESTIONS}</div>
    `;
    btnResultPrimary.textContent = '↻ Seviyeyi Tekrar Dene';
    btnResultSecondary.textContent = 'Baştan Başla';
    overlayResult.classList.remove('hidden');
  }

  // ---------- Canvas Boyutlandırma ----------
  function resizeCanvas() {
    const rect = stageContainer.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // ---------- Referans Stili Çizim Yardımcıları ----------
  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawMeadowBackground(w, h, cellW, cellH) {
    // Ana çimen gradyanı (referanstaki sıcak canlı yeşil)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#96d857');
    grad.addColorStop(0.5, '#8fd151');
    grad.addColorStop(1, '#7fc245');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Üst arka plan yumuşak tepeler & çalı siluetleri
    ctx.fillStyle = '#79be42';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.16);
    ctx.quadraticCurveTo(w * 0.18, h * 0.02, w * 0.36, h * 0.14);
    ctx.quadraticCurveTo(w * 0.54, h * 0.04, w * 0.72, h * 0.13);
    ctx.quadraticCurveTo(w * 0.88, h * 0.03, w, h * 0.15);
    ctx.lineTo(w, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    // Yumuşak açık yeşil çim lekeleri
    ctx.fillStyle = 'rgba(181, 232, 108, 0.42)';
    const patches = [
      [0.2, 0.35, 0.14, 0.09],
      [0.52, 0.62, 0.16, 0.1],
      [0.82, 0.44, 0.13, 0.08],
      [0.36, 0.82, 0.12, 0.07]
    ];
    for (const [px, py, rx, ry] of patches) {
      ctx.beginPath();
      ctx.ellipse(w * px, h * py, w * rx, h * ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Minik çim tutamları ve çiçekler
    for (const t of state.grassTufts) {
      const tx = t.x * cellW;
      const ty = t.y * cellH;
      ctx.strokeStyle = '#5da432';
      ctx.lineWidth = Math.max(1.5, cellW * 0.035);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 4, ty);
      ctx.lineTo(tx - 6, ty - 6);
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx, ty - 8);
      ctx.moveTo(tx + 4, ty);
      ctx.lineTo(tx + 6, ty - 5);
      ctx.stroke();

      if (t.hasFlower) {
        ctx.fillStyle = t.flowerColor;
        ctx.beginPath();
        ctx.arc(tx, ty - 9, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawCartoonBush(cx, cy, r) {
    // Gölge
    ctx.fillStyle = 'rgba(37, 68, 22, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.48, r * 1.15, r * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Koyu çalı gövdesi + kalın çizgi roman konturu
    const puffs = [
      { dx: -r * 0.55, dy: r * 0.08, rad: r * 0.58 },
      { dx: r * 0.55, dy: r * 0.1, rad: r * 0.55 },
      { dx: 0, dy: -r * 0.18, rad: r * 0.68 }
    ];

    ctx.fillStyle = '#2b392c';
    for (const p of puffs) {
      ctx.beginPath();
      ctx.arc(cx + p.dx, cy + p.dy, p.rad + 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#4e9b39';
    for (const p of puffs) {
      ctx.beginPath();
      ctx.arc(cx + p.dx, cy + p.dy, p.rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Üst ışık vurgusu
    ctx.fillStyle = '#73c652';
    ctx.beginPath();
    ctx.arc(cx - r * 0.15, cy - r * 0.32, r * 0.42, 0, Math.PI * 2);
    ctx.arc(cx - r * 0.55, cy - r * 0.02, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCartoonTree(cx, cy, scale, cellW) {
    const r = cellW * 0.68 * scale;
    // Gölge
    ctx.fillStyle = 'rgba(37, 68, 22, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.92, r * 0.85, r * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gövde
    const tw = r * 0.34;
    const th = r * 0.72;
    ctx.fillStyle = '#8b5a2b';
    ctx.strokeStyle = '#2b3445';
    ctx.lineWidth = 2.6;
    roundRectPath(ctx, cx - tw / 2, cy + r * 0.2, tw, th, 4);
    ctx.fill();
    ctx.stroke();

    // Yaprak tacı
    drawCartoonBush(cx, cy - r * 0.1, r * 0.92);
  }

  function drawStone(cx, cy, r) {
    ctx.fillStyle = 'rgba(37, 68, 22, 0.2)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.32, r * 0.95, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#9aa8b6';
    ctx.strokeStyle = '#2b3445';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.82, r * 0.54, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#c5d0da';
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.18, cy - r * 0.14, r * 0.38, r * 0.18, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSeamlessPath(level, cellW, cellH) {
    const padX = cellW * 0.1;
    const padY = cellH * 0.1;
    const pathW = cellW - padX * 2;
    const pathH = cellH - padY * 2;
    const rad = Math.min(cellW, cellH) * 0.22;

    // Tüm yol karelerini ve aralarındaki bağlantıları 4 katmanda çiz:
    // 1) Dış gölge, 2) Koyu dış çerçeve, 3) 3B alt kenar, 4) Sıcak krem taş zemin
    const drawAllCells = (expand, offsetY, fillStyle) => {
      ctx.fillStyle = fillStyle;
      for (const [gx, gy] of level.path) {
        const x = gx * cellW + padX - expand;
        const y = gy * cellH + padY - expand + offsetY;
        roundRectPath(ctx, x, y, pathW + expand * 2, pathH + expand * 2, rad + expand * 0.5);
        ctx.fill();

        // Sağ ve alt komşularla tam kesintisiz (dikişsiz) birleştirme
        if (state.pathSet.has(keyOf(gx + 1, gy))) {
          ctx.fillRect(
            gx * cellW + cellW * 0.5,
            gy * cellH + padY - expand + offsetY,
            cellW,
            pathH + expand * 2
          );
        }
        if (state.pathSet.has(keyOf(gx, gy + 1))) {
          ctx.fillRect(
            gx * cellW + padX - expand,
            gy * cellH + cellH * 0.5 + offsetY,
            pathW + expand * 2,
            cellH
          );
        }
      }
    };

    // 1. Çim üzerine düşen gölge
    drawAllCells(3.5, 5, 'rgba(42, 74, 24, 0.24)');
    // 2. Kalın koyu çizgi roman kenarlığı
    drawAllCells(3, 0, '#364438');
    // 3. Alt 3B taş kalınlığı
    drawAllCells(0, 2.5, '#d5bf99');
    // 4. Sıcak krem yol yüzeyi
    drawAllCells(0, -1.5, '#f6ebd2');

    // Taş/kaldırım doku çizgileri (hafif el çizimi hissi)
    ctx.strokeStyle = 'rgba(155, 134, 102, 0.35)';
    ctx.lineWidth = 1.6;
    for (const [gx, gy] of level.path) {
      const cx = gx * cellW + cellW * 0.5;
      const cy = gy * cellH + cellH * 0.5 - 1;
      if ((gx + gy) % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(cx - cellW * 0.24, cy - cellH * 0.14);
        ctx.lineTo(cx + cellW * 0.18, cy - cellH * 0.14);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(cx - cellW * 0.16, cy + cellH * 0.16);
        ctx.lineTo(cx + cellW * 0.22, cy + cellH * 0.16);
        ctx.stroke();
      }
    }

    // Başlangıç ve Bitiş dairesel zemin pedleri
    const drawPad = (gx, gy) => {
      const cx = (gx + 0.5) * cellW;
      const cy = (gy + 0.5) * cellH;
      const rx = cellW * 0.44;
      const ry = cellH * 0.32;
      ctx.fillStyle = '#e7d4b1';
      ctx.strokeStyle = '#364438';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy + cellH * 0.12, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };
    drawPad(level.flag.x, level.flag.y);
  }

  function drawQuestionBlocks(level, cellW, cellH) {
    const bob = Math.sin(state.animTime * 3.4) * 2.5;
    const size = Math.min(cellW, cellH) * 0.78;

    for (const q of level.questionNodes) {
      const solved = state.solvedNodes.has(keyOf(q.x, q.y));
      const cx = (q.x + 0.5) * cellW;
      const cy = (q.y + 0.5) * cellH + (solved ? 0 : bob);

      // Gölge
      ctx.fillStyle = 'rgba(37, 48, 66, 0.22)';
      roundRectPath(ctx, cx - size / 2 + 2, (q.y + 0.5) * cellH - size / 2 + 5, size, size, 10);
      ctx.fill();

      // Kutu gövdesi
      const grad = ctx.createLinearGradient(cx, cy - size / 2, cx, cy + size / 2);
      if (solved) {
        grad.addColorStop(0, '#8ce871');
        grad.addColorStop(1, '#4db83b');
      } else {
        grad.addColorStop(0, '#fff08a');
        grad.addColorStop(0.55, '#fde058');
        grad.addColorStop(1, '#f4c430');
      }

      ctx.fillStyle = grad;
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 2.8;
      roundRectPath(ctx, cx - size / 2, cy - size / 2, size, size, 10);
      ctx.fill();
      ctx.stroke();

      // İç parlama çizgisi
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      roundRectPath(ctx, cx - size / 2 + 3.5, cy - size / 2 + 3.5, size - 7, size - 7, 7);
      ctx.stroke();

      // Simge (? veya ✓)
      ctx.fillStyle = solved ? '#ffffff' : '#253042';
      ctx.font = `700 ${Math.round(size * 0.62)}px 'Fredoka', 'Nunito', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(solved ? '✓' : '?', cx, cy + 1.5);
    }
  }

  function drawGoalFlag(level, cellW, cellH) {
    const cx = (level.flag.x + 0.5) * cellW;
    const baseY = (level.flag.y + 0.62) * cellH;
    const poleH = cellH * 0.98;
    const allSolved = state.solvedNodes.size === level.questionNodes.length;

    // Tüm görevler bitince bayrak etrafında altın hale
    if (allSolved) {
      const pulse = 0.8 + Math.sin(state.animTime * 5) * 0.2;
      ctx.save();
      ctx.fillStyle = `rgba(255, 224, 102, ${0.35 * pulse})`;
      ctx.beginPath();
      ctx.arc(cx, baseY - poleH * 0.45, Math.min(cellW, cellH) * 0.58 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Direk tabanı
    ctx.fillStyle = '#5c4033';
    ctx.strokeStyle = '#253042';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(cx, baseY, cellW * 0.14, cellH * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ahşap bayrak direği
    ctx.fillStyle = '#a47148';
    roundRectPath(ctx, cx - 3.2, baseY - poleH, 6.4, poleH, 3);
    ctx.fill();
    ctx.stroke();

    // Dalgalanan kırmızı bayrak
    const wave = Math.sin(state.animTime * (allSolved ? 6 : 3)) * 4;
    const flagW = cellW * 0.62;
    const flagH = cellH * 0.44;
    const fy = baseY - poleH + 3;

    ctx.fillStyle = '#e74c3c';
    ctx.strokeStyle = '#253042';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + 2, fy);
    ctx.quadraticCurveTo(cx + flagW * 0.5, fy + wave * 0.5, cx + flagW, fy + flagH * 0.45 + wave);
    ctx.quadraticCurveTo(cx + flagW * 0.5, fy + flagH + wave * 0.3, cx + 2, fy + flagH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bayrak üst ışık
    ctx.strokeStyle = '#ff8a80';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + 6, fy + 6);
    ctx.lineTo(cx + flagW * 0.55, fy + flagH * 0.32 + wave * 0.4);
    ctx.stroke();

    // Direk tepesi altın topuz
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#253042';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, baseY - poleH, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawCharacter(cellW, cellH) {
    const cx = (state.player.rx + 0.5) * cellW;
    const baseY = (state.player.ry + 0.72) * cellH;
    const bounce = state.isMoving ? Math.abs(Math.sin(state.player.stepPhase)) * 5 : Math.sin(state.animTime * 2.5) * 1.2;
    const s = Math.min(cellW, cellH) / 56;
    const isFemale = state.playerGender === 'female';

    ctx.save();
    ctx.translate(cx, baseY);

    // Gölge
    ctx.fillStyle = 'rgba(37, 48, 66, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 2 * s, 16 * s, 6 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -bounce);
    ctx.scale(state.player.facing * s, s);

    ctx.strokeStyle = '#253042';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const legSwing = state.isMoving ? Math.sin(state.player.stepPhase) * 5 : 0;

    if (isFemale) {
      // ---------- BAYAN ÖĞRETMEN KARAKTERİ ----------
      const hairSway = state.isMoving ? Math.sin(state.player.stepPhase) * 2.4 : Math.sin(state.animTime * 2.4) * 1.1;

      // Arka uzun saç / at kuyruğu
      ctx.fillStyle = '#5c3520';
      ctx.beginPath();
      ctx.moveTo(-12, -46);
      ctx.quadraticCurveTo(-22 - hairSway, -36, -19 - hairSway, -23);
      ctx.quadraticCurveTo(-14 - hairSway * 0.5, -19, -9, -26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Saç tokası (sarı)
      ctx.fillStyle = '#fde058';
      ctx.beginPath();
      ctx.ellipse(-13, -44, 3.6, 4.4, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Sırt çantası (mavi)
      ctx.fillStyle = '#4a8fe7';
      roundRectPath(ctx, -18, -32, 12, 18, 5);
      ctx.fill();
      ctx.stroke();

      // Arka bacak + ayakkabı
      ctx.fillStyle = '#334e7b';
      roundRectPath(ctx, -6 - legSwing * 0.5, -15, 6.5, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#be185d';
      roundRectPath(ctx, -7 - legSwing * 0.5, -5, 10.5, 5.8, 3);
      ctx.fill();
      ctx.stroke();

      // Ön bacak + ayakkabı
      ctx.fillStyle = '#3f5f94';
      roundRectPath(ctx, 1 + legSwing * 0.5, -15, 6.5, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#db2777';
      roundRectPath(ctx, 1 + legSwing * 0.5, -5, 10.5, 5.8, 3);
      ctx.fill();
      ctx.stroke();

      // Gövde (Pembe/fuşya öğretmen tunik elbise)
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(-10, -33);
      ctx.quadraticCurveTo(0, -35, 10, -33);
      ctx.lineTo(13, -13);
      ctx.quadraticCurveTo(0, -10, -13, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Beyaz yaka detayı
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-4, -33);
      ctx.lineTo(1, -27);
      ctx.lineTo(6, -33);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ön kol
      ctx.fillStyle = '#f472b6';
      roundRectPath(ctx, 3, -30, 7.5, 13, 4);
      ctx.fill();
      ctx.stroke();

      // Kafa
      ctx.fillStyle = '#ffdbb5';
      ctx.beginPath();
      ctx.arc(0, -45, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Üst saç ve kakül
      ctx.fillStyle = '#5c3520';
      ctx.beginPath();
      ctx.arc(0, -46, 14.5, Math.PI * 0.96, Math.PI * 2.04);
      ctx.quadraticCurveTo(9, -51, 2, -49);
      ctx.quadraticCurveTo(-5, -52, -14.5, -45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gözler ve kirpikler
      ctx.fillStyle = '#253042';
      ctx.beginPath();
      ctx.arc(3.5, -44, 1.9, 0, Math.PI * 2);
      ctx.arc(9.5, -44, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(1.5, -46.2);
      ctx.lineTo(3.5, -45.3);
      ctx.moveTo(9.5, -45.3);
      ctx.lineTo(11.8, -46.2);
      ctx.stroke();

      // Yanak allığı
      ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
      ctx.beginPath();
      ctx.ellipse(1.5, -40.5, 2.6, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gülümseme
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(6.3, -40.5, 3.2, 0.15, Math.PI - 0.15);
      ctx.stroke();
    } else {
      // ---------- ERKEK ÖĞRETMEN KARAKTERİ ----------
      // Sırt çantası (mavi-lacivert)
      ctx.fillStyle = '#4a8fe7';
      roundRectPath(ctx, -18, -32, 12, 18, 5);
      ctx.fill();
      ctx.stroke();

      // Arka bacak + ayakkabı
      ctx.fillStyle = '#3b6ea5';
      roundRectPath(ctx, -6 - legSwing * 0.5, -15, 7, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      roundRectPath(ctx, -7 - legSwing * 0.5, -5, 11, 6, 3);
      ctx.fill();
      ctx.stroke();

      // Ön bacak + ayakkabı
      ctx.fillStyle = '#4a85c5';
      roundRectPath(ctx, 1 + legSwing * 0.5, -15, 7, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      roundRectPath(ctx, 1 + legSwing * 0.5, -5, 11, 6, 3);
      ctx.fill();
      ctx.stroke();

      // Gövde (sıcak kırmızı/mercan kazak)
      ctx.fillStyle = '#e85d56';
      roundRectPath(ctx, -10, -33, 20, 20, 7);
      ctx.fill();
      ctx.stroke();

      // Çanta askısı
      ctx.strokeStyle = '#2d5a9e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-4, -32);
      ctx.lineTo(-2, -16);
      ctx.stroke();

      // Ön kol
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 2.5;
      ctx.fillStyle = '#f36d66';
      roundRectPath(ctx, 3, -30, 8, 13, 4);
      ctx.fill();
      ctx.stroke();

      // Kafa
      ctx.fillStyle = '#ffdbb5';
      ctx.beginPath();
      ctx.arc(0, -45, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Saçlar (koyu kahverengi dalgalı karikatür saç)
      ctx.fillStyle = '#6f4228';
      ctx.beginPath();
      ctx.arc(-1, -48, 14.5, Math.PI * 0.88, Math.PI * 2.05);
      ctx.quadraticCurveTo(10, -54, 4, -50);
      ctx.quadraticCurveTo(-2, -55, -8, -48);
      ctx.quadraticCurveTo(-15, -45, -13, -39);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gözler
      ctx.fillStyle = '#253042';
      ctx.beginPath();
      ctx.arc(3.5, -44, 1.9, 0, Math.PI * 2);
      ctx.arc(9.5, -44, 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Yanak allığı
      ctx.fillStyle = 'rgba(239, 108, 108, 0.35)';
      ctx.beginPath();
      ctx.ellipse(1.5, -40.5, 2.5, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gülümseme
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(6.2, -40.5, 3.2, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawParticles(cellW, cellH) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#253042';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(p.x * cellW, p.y * cellH, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---------- Ana Oyun Döngüsü ----------
  let lastFrameTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    state.animTime += dt;

    // Hareket enterpolasyonu
    if (state.isMoving && state.moveStart && state.moveTarget) {
      const speed = 6.2; // kare / saniye
      state.moveProgress += dt * speed;
      state.player.stepPhase += dt * 18;

      if (state.moveProgress >= 1) {
        state.player.gx = state.moveTarget.x;
        state.player.gy = state.moveTarget.y;
        state.player.rx = state.player.gx;
        state.player.ry = state.player.gy;
        state.isMoving = false;

        onArriveTile(state.player.gx, state.player.gy);
        if (state.screen === 'playing' && state.moveQueue.length > 0) {
          beginNextStep();
        }
      } else {
        const t = state.moveProgress;
        state.player.rx = state.moveStart.x + (state.moveTarget.x - state.moveStart.x) * t;
        state.player.ry = state.moveStart.y + (state.moveTarget.y - state.moveStart.y) * t;
      }
    }

    // Parçacık güncelleme
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 3.8 * dt;
      p.life -= dt * 1.4;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    render();
    requestAnimationFrame(tick);
  }

  function render() {
    const rect = stageContainer.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;

    const lvl = currentLevel();
    const cellW = w / lvl.cols;
    const cellH = h / lvl.rows;

    drawMeadowBackground(w, h, cellW, cellH);

    // Üst çalılar ve taşlar (yolun arkasında kalanlar)
    for (const st of lvl.scenery.stones) {
      drawStone(st.x * cellW, st.y * cellH, Math.min(cellW, cellH) * 0.28 * st.scale);
    }

    // Labirent yolu
    drawSeamlessPath(lvl, cellW, cellH);

    // Görev blokları (?) ve Bayrak
    drawQuestionBlocks(lvl, cellW, cellH);
    drawGoalFlag(lvl, cellW, cellH);

    // Karakter
    drawCharacter(cellW, cellH);

    // Ön plan ağaç ve çalılar (referanstaki gibi köşeleri çerçeveleyen)
    for (const b of lvl.scenery.bushes) {
      drawCartoonBush(b.x * cellW, b.y * cellH, Math.min(cellW, cellH) * 0.56 * b.scale);
    }
    for (const tr of lvl.scenery.trees) {
      drawCartoonTree(tr.x * cellW, tr.y * cellH, tr.scale, Math.min(cellW, cellH));
    }

    drawParticles(cellW, cellH);
  }

  // ---------- Girdi Dinleyicileri (Klavye, Fare, Dokunmatik, Kaydırma) ----------
  window.addEventListener('keydown', (e) => {
    if (state.screen === 'playing') {
      const keyMap = {
        ArrowUp: [0, -1],
        KeyW: [0, -1],
        ArrowDown: [0, 1],
        KeyS: [0, 1],
        ArrowLeft: [-1, 0],
        KeyA: [-1, 0],
        ArrowRight: [1, 0],
        KeyD: [1, 0]
      };
      if (keyMap[e.code]) {
        e.preventDefault();
        const [dx, dy] = keyMap[e.code];
        tryStepDirection(dx, dy);
      }
    } else if (state.screen === 'quiz') {
      if (state.questionSolved && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        closeQuestionAndResume();
        return;
      }
      const optMap = {
        Digit1: 0, KeyA: 0,
        Digit2: 1, KeyB: 1,
        Digit3: 2, KeyC: 2,
        Digit4: 3, KeyD: 3
      };
      if (optMap[e.code] !== undefined) {
        const idx = optMap[e.code];
        const btn = quizOptionsEl.querySelector(`.option-btn[data-index="${idx}"]`);
        if (btn && !btn.disabled) {
          btn.click();
        }
      }
    } else if (!overlayHow.classList.contains('hidden') && e.code === 'Escape') {
      overlayHow.classList.add('hidden');
    }
  });

  // Canvas tıklama / dokunma ile akıllı yol bulma + kaydırma desteği
  let pointerStart = null;

  canvas.addEventListener('pointerdown', (e) => {
    if (state.screen !== 'playing') return;
    pointerStart = { x: e.clientX, y: e.clientY, time: performance.now() };
  });

  canvas.addEventListener('pointerup', (e) => {
    if (state.screen !== 'playing' || !pointerStart) return;
    const dxPx = e.clientX - pointerStart.x;
    const dyPx = e.clientY - pointerStart.y;
    const dist = Math.hypot(dxPx, dyPx);
    pointerStart = null;

    // 1. Kaydırma (swipe) algılama
    if (dist > 34) {
      if (Math.abs(dxPx) > Math.abs(dyPx)) {
        tryStepDirection(dxPx > 0 ? 1 : -1, 0);
      } else {
        tryStepDirection(0, dyPx > 0 ? 1 : -1);
      }
      return;
    }

    // 2. Dokunulan / tıklanan kareye en kısa yoldan yürüme
    const rect = canvas.getBoundingClientRect();
    const lvl = currentLevel();
    const gx = Math.floor(((e.clientX - rect.left) / rect.width) * lvl.cols);
    const gy = Math.floor(((e.clientY - rect.top) / rect.height) * lvl.rows);

    const startX = state.isMoving && state.moveTarget ? state.moveTarget.x : state.player.gx;
    const startY = state.isMoving && state.moveTarget ? state.moveTarget.y : state.player.gy;
    const route = findPathBFS(startX, startY, gx, gy);

    if (route.length > 0) {
      state.moveQueue = route;
      if (!state.isMoving) {
        beginNextStep();
      }
    }
  });

  // Dokunmatik D-Pad düğmeleri
  touchDpad.querySelectorAll('.dpad-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir;
      if (dir === 'up') tryStepDirection(0, -1);
      if (dir === 'down') tryStepDirection(0, 1);
      if (dir === 'left') tryStepDirection(-1, 0);
      if (dir === 'right') tryStepDirection(1, 0);
    });
  });

  // ---------- Arayüz Düğme Olayları ----------
  let selectedGenderDraft = '';

  genderCards.forEach(card => {
    card.addEventListener('click', () => {
      selectedGenderDraft = card.dataset.gender;
      genderCards.forEach(c => {
        const active = c === card;
        c.classList.toggle('selected', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      profileErrorEl.classList.add('hidden');
      SFX.step();
    });
  });

  function confirmProfileAndStart() {
    const cleanName = (playerNameInput.value || '').trim();
    if (!cleanName) {
      profileErrorEl.textContent = 'Lütfen devam etmek için adınızı yazınız.';
      profileErrorEl.classList.remove('hidden');
      playerNameInput.focus();
      SFX.bump();
      return;
    }
    if (!selectedGenderDraft) {
      profileErrorEl.textContent = 'Lütfen cinsiyet / karakter seçiminizi yapınız.';
      profileErrorEl.classList.remove('hidden');
      SFX.bump();
      return;
    }

    state.playerName = cleanName;
    state.playerGender = selectedGenderDraft;
    profileErrorEl.classList.add('hidden');
    startNewGame();
  }

  btnProfileConfirm.addEventListener('click', confirmProfileAndStart);
  playerNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      confirmProfileAndStart();
    }
  });

  btnProfileBack.addEventListener('click', () => {
    hideAllOverlays();
    state.screen = 'welcome';
    overlayWelcome.classList.remove('hidden');
    updateHUD();
  });

  btnWelcomeStart.addEventListener('click', openProfileModal);

  btnStartGame.addEventListener('click', () => {
    if (state.screen === 'welcome' || state.screen === 'profile') {
      openProfileModal();
    } else {
      startNewGame();
    }
  });

  btnMainMenu.addEventListener('click', () => {
    hideAllOverlays();
    state.screen = 'welcome';
    overlayWelcome.classList.remove('hidden');
    updateHUD();
  });

  function openHowModal() {
    overlayHow.classList.remove('hidden');
  }

  function closeHowModal() {
    overlayHow.classList.add('hidden');
  }

  btnHowToPlay.addEventListener('click', openHowModal);
  btnWelcomeHow.addEventListener('click', openHowModal);
  btnCloseHow.addEventListener('click', closeHowModal);
  btnHowReady.addEventListener('click', closeHowModal);

  btnQuizContinue.addEventListener('click', closeQuestionAndResume);

  btnResultPrimary.addEventListener('click', () => {
    overlayResult.classList.add('hidden');
    if (state.screen === 'level_clear') {
      state.screen = 'playing';
      loadLevel(state.levelIndex + 1, true);
      showToast(`${currentLevel().title} başladı!`, 2800);
    } else if (state.screen === 'game_over') {
      state.lives = MAX_LIVES;
      state.screen = 'playing';
      loadLevel(state.levelIndex, false);
      showToast('Canların yenilendi! Bu seviyeyi başarabilirsin!', 2800);
    } else {
      startNewGame();
    }
  });

  btnResultSecondary.addEventListener('click', () => {
    overlayResult.classList.add('hidden');
    if (state.screen === 'game_over') {
      startNewGame();
    } else {
      state.screen = 'welcome';
      overlayWelcome.classList.remove('hidden');
      updateHUD();
    }
  });

  btnSoundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    iconSoundOn.classList.toggle('hidden', !state.soundEnabled);
    iconSoundOff.classList.toggle('hidden', state.soundEnabled);
    if (state.soundEnabled) SFX.step();
  });

  btnDpadToggle.addEventListener('click', () => {
    state.dpadVisible = !state.dpadVisible;
    touchDpad.classList.toggle('hidden', !state.dpadVisible);
    btnDpadToggle.classList.toggle('active', state.dpadVisible);
  });

  // Dokunmatik cihazlarda yön tuşlarını isteğe bağlı otomatik açma (dar ekran)
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    state.dpadVisible = true;
    touchDpad.classList.remove('hidden');
    btnDpadToggle.classList.add('active');
  }

  // ---------- Başlatma ----------
  window.addEventListener('resize', resizeCanvas);
  loadLevel(0, false);
  resizeCanvas();
  requestAnimationFrame(tick);
})();
