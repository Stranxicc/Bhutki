(function () {
  // ===== YAHAN CODE KE ANDAR NAAM AUR LETTER EDIT KARO =====
  const CONFIG = {
    bestieName: 'Meri Bestie',
    senderName: 'Tumhara Bestie',
    letterText:
      'Pata nahi kaise shuru karun, kyunki jab baat tumhari hoti hai toh shabd hamesha kam pad jaate hain.\n\n' +
      'Tum sirf meri bestie nahi ho — tum woh sukoon ho jo din bhar ki thakaan ke baad chahiye hota hai, woh hasi ho jo sabse boring din ko bhi yaadgaar bana deti hai, aur woh safe space ho jahan mujhe kabhi dikhawa nahi karna padta.\n\n' +
      'Aaj koi special date nahi hai, par mujhe bas itna kehna tha: thank you meri life mein rehne ke liye, meri har bakwas sunne ke liye, aur bina kahe mujhe samajh jaane ke liye. Tum jaisi ho, bilkul perfect ho — kabhi mat badalna. ✨'
  };

  const REASONS = [
    {
      id: 1,
      num: '01',
      emoji: '😊',
      title: 'Tumhari Hasi',
      back: 'Tumhari ek chhoti si smile poora mood theek kar deti hai. Sach mein, duniya ki sabse pyaari cheez hai.'
    },
    {
      id: 2,
      num: '02',
      emoji: '🌙',
      title: 'Late Night Baatein',
      back: 'Chahe 2 baje random gossips hon ya deep life talks — tumhare saath har conversation effortless lagti hai.'
    },
    {
      id: 3,
      num: '03',
      emoji: '🛡️',
      title: 'Mera Safe Space',
      back: 'Tumhare saamne mujhe kabhi judge hone ka darr nahi lagta. Jo main hoon, waisa hi reh sakta hoon.'
    },
    {
      id: 4,
      num: '04',
      emoji: '☕',
      title: 'Chhoti Khushiyan',
      back: 'Ek cup chai, ek random walk, ya bina wajah hasna — tumhare saath har simple cheez special ban jaati hai.'
    },
    {
      id: 5,
      num: '05',
      emoji: '✨',
      title: 'Bina Kahe Samajhna',
      back: 'Jab main kuch bolta bhi nahi hoon, tab bhi tum meri awaaz ya text se samajh jaati ho ki kya chal raha hai.'
    },
    {
      id: 6,
      num: '06',
      emoji: '💖',
      title: 'Bas Tumhara Hona',
      back: 'Koi badi wajah nahi chahiye — sirf itna kaafi hai ki meri zindagi mein tum ho, aur mujhe aur kuch nahi chahiye.'
    }
  ];

  const JAR_NOTES = [
    '"Tumhare saath har boring din bhi ek khoobsurat kahani ban jaata hai."',
    '"Duniya mein hazaaron log milte hain, par tumhare jaisa sukoon sirf ek baar milta hai."',
    '"Reminder: Tum bahut pyaari ho, aur aaj bhi tumne kisi ka din bright bana diya hai ✨"',
    '"Agar waqt rokne ka koi button hota, toh main tumhare saath bitaye har pal pe usse daba deta."',
    '"Kabhi bhi low feel ho toh yaad rakhna — ek insaan hamesha tumhare liye cheer kar raha hai."',
    '"Tumhari baatein, tumhara gussa, tumhari hasi — sab kuch mera favourite hai."',
    '"Bestie bolna toh bas ek word hai, sach toh yeh hai ki tum meri poori vibe ho 💖"',
    '"Chahe kitni bhi doori ya busy schedule ho, tumhare liye mere paas hamesha waqt hai."'
  ];

  const PLAYFUL_NO_LABELS = [
    'Sochna Padega 🙈',
    'Pakka? Dobara socho! 🥺',
    'Itna bhav mat khao 😂',
    'Chai + Chocolate bhi dunga! 🍫',
    'Arey haan bol do na 💕'
  ];

  const state = {
    flippedIds: new Set(),
    jarIndex: 0,
    hugCount: 0,
    noDodgeCount: 0,
    musicPlaying: false,
    typewriterTimer: null
  };

  // Built-in Canvas Confetti
  let confettiParticles = [];
  let confettiFrame = null;

  function fireRomanticConfetti(count) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f43f5e', '#fb7185', '#fbcfe8', '#fbbf24', '#ffffff'];

    for (let i = 0; i < (count || 55); i++) {
      const angle = (Math.random() * Math.PI * 1.2) - Math.PI * 1.1;
      const speed = 4 + Math.random() * 8;
      confettiParticles.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 140,
        y: canvas.height * 0.62,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
        alpha: 1
      });
    }

    if (!confettiFrame) {
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = confettiParticles.filter((p) => p.alpha > 0.02);
        confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.18;
          p.rot += p.vrot;
          p.alpha -= 0.012;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        });
        if (confettiParticles.length > 0) {
          confettiFrame = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          confettiFrame = null;
        }
      };
      confettiFrame = requestAnimationFrame(tick);
    }
  }

  // Soft Web Audio Music Box
  let audioCtx = null;
  let musicInterval = null;
  const MELODY = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99];
  let noteStep = 0;

  function playChime(freq, duration, volume) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq || 784, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume || 0.035, audioCtx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (duration || 0.35));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (duration || 0.35) + 0.05);
    } catch (e) {
      // Ignore audio restrictions
    }
  }

  function updateMusicUI() {
    const icon = document.getElementById('music-icon');
    const label = document.getElementById('music-label');
    if (icon) icon.textContent = state.musicPlaying ? '🔊' : '🔇';
    if (label) label.textContent = state.musicPlaying ? 'Music On' : 'Music Off';
  }

  function startMusic() {
    if (state.musicPlaying) return;
    state.musicPlaying = true;
    if (musicInterval) clearInterval(musicInterval);
    playChime(MELODY[noteStep % MELODY.length], 1.1, 0.035);
    noteStep += 1;
    musicInterval = setInterval(() => {
      if (!state.musicPlaying) return;
      playChime(MELODY[noteStep % MELODY.length], 1.2, 0.03);
      noteStep += 1;
    }, 720);
    updateMusicUI();
  }

  function stopMusic() {
    state.musicPlaying = false;
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
    updateMusicUI();
  }

  function toggleMusic() {
    if (state.musicPlaying) {
      stopMusic();
      showToast('Soft music paused');
    } else {
      startMusic();
      showToast('Soft music playing 🎵');
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toast-message');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  function applyConfig() {
    document.querySelectorAll('.bestie-name-slot').forEach((el) => {
      el.textContent = CONFIG.bestieName;
    });
    document.querySelectorAll('.sender-name-slot').forEach((el) => {
      el.textContent = CONFIG.senderName;
    });
    const letterBody = document.getElementById('letter-body');
    if (letterBody) {
      letterBody.textContent = CONFIG.letterText;
    }
  }

  function initPetals() {
    const container = document.getElementById('petals-layer');
    if (!container) return;
    container.innerHTML = '';
    const symbols = ['🌸', '✨', '🤍', '🌷'];
    for (let i = 0; i < 14; i++) {
      const span = document.createElement('span');
      span.className = 'petal';
      span.textContent = symbols[i % symbols.length];
      span.style.left = Math.random() * 100 + 'vw';
      span.style.animationDuration = 12 + Math.random() * 12 + 's';
      span.style.animationDelay = Math.random() * 10 + 's';
      container.appendChild(span);
    }
  }

  function renderReasons() {
    const grid = document.getElementById('reasons-grid');
    if (!grid) return;
    grid.innerHTML = '';

    REASONS.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'flip-card' + (state.flippedIds.has(item.id) ? ' is-flipped' : '');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', item.title + ' — tap to reveal');

      card.innerHTML =
        '<div class="flip-card-inner">' +
        '  <div class="flip-card-front">' +
        '    <span class="card-num">' + item.num + '</span>' +
        '    <div class="card-icon-wrap" style="font-size:1.5rem;">' + item.emoji + '</div>' +
        '    <h3 class="font-serif-display card-title">' + item.title + '</h3>' +
        '    <span class="card-hint">Tap to open ✨</span>' +
        '  </div>' +
        '  <div class="flip-card-back">' +
        '    <span style="font-size:1.25rem;">💖</span>' +
        '    <p class="card-back-text">' + item.back + '</p>' +
        '  </div>' +
        '</div>';

      const toggleFlip = () => {
        card.classList.toggle('is-flipped');
        if (card.classList.contains('is-flipped')) {
          state.flippedIds.add(item.id);
          playChime(659.25 + item.id * 45, 0.35, 0.035);
        } else {
          state.flippedIds.delete(item.id);
        }
        updateFlipProgress();
      };

      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleFlip();
        }
      });

      grid.appendChild(card);
    });
  }

  function updateFlipProgress() {
    const count = state.flippedIds.size;
    const progressEl = document.getElementById('flip-progress');
    const banner = document.getElementById('all-flipped-banner');
    if (progressEl) {
      progressEl.textContent = count + ' / ' + REASONS.length + ' Cards Opened';
    }
    if (banner && count === REASONS.length && banner.classList.contains('hidden')) {
      banner.classList.remove('hidden');
      fireRomanticConfetti(45);
    }
  }

  function openSurprise() {
    const envelope = document.getElementById('envelope-box');
    const overlay = document.getElementById('intro-overlay');
    if (envelope) envelope.classList.add('envelope-open');
    playChime(523.25, 0.5, 0.05);
    setTimeout(() => playChime(659.25, 0.5, 0.05), 140);
    setTimeout(() => playChime(783.99, 0.7, 0.05), 280);
    fireRomanticConfetti(80);
    startMusic();

    setTimeout(() => {
      if (overlay) {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.classList.add('hidden'), 650);
      }
    }, 450);
  }

  function triggerVirtualHug(sourceBtn) {
    state.hugCount += 1;
    const hugCountEl = document.getElementById('hug-count');
    if (hugCountEl) hugCountEl.textContent = String(state.hugCount);
    playChime(880, 0.4, 0.04);
    fireRomanticConfetti(30);
    showToast('Ek bada sa warm hug bheja gaya for ' + CONFIG.bestieName + '! 🫂💖');

    if (sourceBtn) {
      const heart = document.createElement('span');
      heart.textContent = '💖';
      heart.className = 'floating-heart-pop';
      sourceBtn.style.position = 'relative';
      sourceBtn.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }
  }

  function replayTypewriter() {
    const letterBody = document.getElementById('letter-body');
    if (!letterBody) return;
    if (state.typewriterTimer) {
      clearInterval(state.typewriterTimer);
      state.typewriterTimer = null;
    }
    const fullText = CONFIG.letterText;
    let idx = 0;
    letterBody.textContent = '';
    state.typewriterTimer = setInterval(() => {
      idx += 2;
      letterBody.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(state.typewriterTimer);
        state.typewriterTimer = null;
      }
    }, 22);
  }

  function init() {
    initPetals();
    applyConfig();
    renderReasons();
    updateMusicUI();

    const openBtn = document.getElementById('open-surprise-btn');
    const envelopeBox = document.getElementById('envelope-box');
    if (openBtn) openBtn.addEventListener('click', openSurprise);
    if (envelopeBox) envelopeBox.addEventListener('click', openSurprise);

    const musicBtn = document.getElementById('music-toggle-btn');
    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);

    const heroHugBtn = document.getElementById('hero-hug-btn');
    const jarHugBtn = document.getElementById('jar-hug-btn');
    if (heroHugBtn) heroHugBtn.addEventListener('click', () => triggerVirtualHug(heroHugBtn));
    if (jarHugBtn) jarHugBtn.addEventListener('click', () => triggerVirtualHug(jarHugBtn));

    const pullNoteBtn = document.getElementById('pull-note-btn');
    const jarNoteText = document.getElementById('jar-note-text');
    const jarNoteCard = document.getElementById('jar-note-card');
    if (pullNoteBtn && jarNoteText && jarNoteCard) {
      pullNoteBtn.addEventListener('click', () => {
        state.jarIndex = (state.jarIndex + 1) % JAR_NOTES.length;
        jarNoteCard.classList.add('switching');
        playChime(740, 0.35, 0.035);
        setTimeout(() => {
          jarNoteText.textContent = JAR_NOTES[state.jarIndex];
          jarNoteCard.classList.remove('switching');
        }, 180);
      });
    }

    const replayBtn = document.getElementById('replay-letter-btn');
    if (replayBtn) replayBtn.addEventListener('click', replayTypewriter);

    const yesBtn = document.getElementById('yes-forever-btn');
    const noBtn = document.getElementById('playful-no-btn');
    const questionView = document.getElementById('finale-question-view');
    const acceptedView = document.getElementById('finale-accepted-view');
    const celebrateAgainBtn = document.getElementById('celebrate-again-btn');

    if (yesBtn && questionView && acceptedView) {
      yesBtn.addEventListener('click', () => {
        questionView.classList.add('hidden');
        acceptedView.classList.remove('hidden');
        fireRomanticConfetti(110);
        playChime(523.25, 0.5, 0.05);
        setTimeout(() => playChime(659.25, 0.5, 0.05), 120);
        setTimeout(() => playChime(783.99, 0.5, 0.05), 240);
        setTimeout(() => playChime(1046.5, 0.8, 0.05), 360);
      });
    }

    if (noBtn) {
      const dodge = () => {
        state.noDodgeCount += 1;
        const x = (Math.random() - 0.5) * 140;
        const y = (Math.random() - 0.5) * 55;
        noBtn.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
        noBtn.textContent = PLAYFUL_NO_LABELS[state.noDodgeCount % PLAYFUL_NO_LABELS.length];
        playChime(440, 0.2, 0.025);
      };
      noBtn.addEventListener('mouseenter', dodge);
      noBtn.addEventListener('click', dodge);
    }

    if (celebrateAgainBtn) {
      celebrateAgainBtn.addEventListener('click', () => {
        fireRomanticConfetti(90);
        playChime(880, 0.5, 0.04);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
