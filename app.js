(() => {
  const quotes = [
    "إنت مش مجرد صديق، إنت أخ اختارتهولي الأيام ❤️",
    "في فرق كبير بين إنك تعرف ناس كتير، وإنك تلاقي شخص تقدر تكون معاه على طبيعتك.",
    "إنت من الناس اللي وجودها في الحياة مكسب حقيقي.",
    "مش كل صاحب ينفع يتقال عليه أخ، بس إنت من الناس اللي الكلمة دي اتخلقت عشانهم.",
    "أجمل حاجة في صداقتنا إني مش محتاج أشرح نفسي كتير، إنت فاهمني من غير كلام.",
    "فيه أشخاص بنفتخر إننا عرفناهم، وإنت واحد من الناس دي.",
    "الصداقة مش صور وضحك وخروجات وبس، الصداقة مواقف بتثبت مين يستاهل يفضل.",
    "إنت مش جزء من وقت حلو عدى، إنت جزء من ذكريات نفسي تفضل مكملة معايا.",
    "مهما قابلت ناس جديدة، هتفضل من الناس اللي ليهم مكانة مختلفة عندي.",
    "فيه ناس بتدخل حياتنا عادي، وبعد فترة بنكتشف إنها بقت جزء مهم منها.",
    "مش لازم نتكلم كل يوم عشان نثبت إننا قريبين، فيه ناس مكانتها ثابتة مهما غبنا.",
    "إنت صاحب المواقف قبل ما تكون صاحب الكلام.",
    "بعض العلاقات مش محتاجة كلام كتير، لأن المواقف قالت كل حاجة.",
    "لو هتكلم عن الناس اللي ليها بصمة حلوة في حياتي، اسمك هيكون من أول الأسماء.",
    "إنت من الناس اللي الواحد بيكون فخور إنهم جزء من حياته.",
    "مش كل العلاقات بتعيش بالعمر، فيه علاقات بتعيش بالصدق والمواقف والجدعنة.",
    "أتمنى نفضل نشوف بعض بنحقق أحلامنا، ونفتكر كل اللي عدّى علينا ونضحك.",
    "مهما الأيام اتغيرت، فيه ذكريات وأشخاص بيفضلوا مميزين مهما مر الوقت.",
    "وجودك في حياتي مش حاجة عادية، وصداقتنا من الحاجات اللي بعتز بيها.",
    "إنت مش مجرد صاحب اتعرفت عليه، إنت أخ أتمنى تفضل الأيام تجمعني بيه."
  ];
  const experience = document.querySelector('#experience');
  const intro = document.querySelector('#intro-panel');
  const quotesPanel = document.querySelector('#quotes-panel');
  const letter = document.querySelector('#letter-panel');
  const ending = document.querySelector('#ending-panel');
  const quoteText = document.querySelector('#quote-text');
  const quoteCount = document.querySelector('#quote-count');
  const progressFill = document.querySelector('#progress-fill');
  let quoteTimer;
  let musicOn = false;
  let experienceStarted = false;
  let activeQuote = -1;
  const soundtrack = new Audio(encodeURI('./اغنيه صاحبي يا صحبي.mp3'));
  soundtrack.preload = 'auto';

  function showStage(name, panel) {
    [intro, quotesPanel, letter, ending].forEach(section => { section.hidden = section !== panel; });
    experience.dataset.stage = name;
  }
  function showQuote(index) {
    if (index === activeQuote) return;
    activeQuote = index;
    quoteText.classList.remove('swap-in', 'swap-out');
    quoteText.classList.add('swap-in');
    quoteText.textContent = quotes[index];
    quoteCount.textContent = `${String(index + 1).padStart(2, '0')} / ${quotes.length} رسالة من القلب`;
  }
  function runQuotes(index = 0) {
    if (index >= quotes.length) {
      showStage('letter', letter);
      return;
    }
    showQuote(index);
    quoteTimer = window.setTimeout(() => {
      quoteText.classList.remove('swap-in');
      quoteText.classList.add('swap-out');
      quoteTimer = window.setTimeout(() => runQuotes(index + 1), 390);
    }, 2750);
  }
  function syncToSong() {
    if (!experienceStarted || !Number.isFinite(soundtrack.duration) || soundtrack.duration <= 0) return;
    const progress = soundtrack.currentTime / soundtrack.duration;
    const quotesEnd = 0.72;
    const letterEnd = 0.92;
    progressFill.style.width = `${Math.min(100, progress * 100)}%`;
    if (progress < quotesEnd) {
      showStage('quotes', quotesPanel);
      const index = Math.min(quotes.length - 1, Math.floor((progress / quotesEnd) * quotes.length));
      showQuote(index);
    } else if (progress < letterEnd) {
      showStage('letter', letter);
    } else {
      if (experience.dataset.stage !== 'ending') {
        showStage('ending', ending);
        burstHearts();
      }
    }
  }
  soundtrack.addEventListener('timeupdate', syncToSong);
  soundtrack.addEventListener('loadedmetadata', syncToSong);
  soundtrack.addEventListener('ended', () => {
    if (experienceStarted) {
      showStage('ending', ending);
      burstHearts();
      musicOn = false;
      soundButton.setAttribute('aria-pressed', 'false');
    }
  });

  document.querySelector('#open-message').addEventListener('click', async () => {
    window.clearTimeout(quoteTimer);
    experienceStarted = true;
    activeQuote = -1;
    soundtrack.currentTime = 0;
    showStage('quotes', quotesPanel);
    showQuote(0);
    try {
      await soundtrack.play();
      musicOn = true;
      soundButton.setAttribute('aria-pressed', 'true');
      soundButton.setAttribute('aria-label', 'إيقاف الموسيقى');
    } catch (_) {
      // Keep the message experience usable if the browser cannot play the local song.
      experienceStarted = false;
      runQuotes();
    }
  });
  document.querySelector('#to-ending').addEventListener('click', () => {
    experienceStarted = false;
    showStage('ending', ending);
    burstHearts();
  });
  document.querySelector('#restart').addEventListener('click', () => {
    window.clearTimeout(quoteTimer);
    experienceStarted = false;
    soundtrack.pause();
    soundtrack.currentTime = 0;
    musicOn = false;
    soundButton.setAttribute('aria-pressed', 'false');
    showStage('intro', intro);
  });

  const soundButton = document.querySelector('#sound-toggle');
  function stopMusic() {
    soundtrack.pause();
    musicOn = false;
    soundButton.setAttribute('aria-pressed', 'false');
    soundButton.setAttribute('aria-label', 'تشغيل الموسيقى الهادئة');
  }
  async function startMusic() {
    try {
      await soundtrack.play();
      musicOn = true;
      soundButton.setAttribute('aria-pressed', 'true');
      soundButton.setAttribute('aria-label', 'إيقاف الموسيقى');
    } catch (_) {
      musicOn = false;
    }
  }
  soundButton.addEventListener('click', () => musicOn ? stopMusic() : startMusic());

  const canvas = document.querySelector('#particles');
  const ctx = canvas.getContext('2d');
  const particles = [];
  let width = 0, height = 0, pixelRatio = 1;
  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * pixelRatio; canvas.height = height * pixelRatio;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }
  function seedParticles() {
    particles.length = 0;
    const count = Math.min(48, Math.max(22, Math.round(width / 26)));
    for (let i = 0; i < count; i++) particles.push({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.5 + .35, speed: Math.random() * .25 + .08, drift: (Math.random() - .5) * .24, phase: Math.random() * 6.28, alpha: Math.random() * .36 + .1 });
  }
  function drawParticles(time = 0) {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.speed; p.x += p.drift;
      if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;
      const shimmer = .64 + Math.sin(time * .0008 + p.phase) * .36;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(238, 204, 143, ${p.alpha * shimmer})`;
      ctx.shadowColor = '#e9c783'; ctx.shadowBlur = p.r * 7; ctx.fill();
    }
    ctx.shadowBlur = 0;
    window.requestAnimationFrame(drawParticles);
  }
  function burstHearts() {
    for (let i = 0; i < 17; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart-particle'; heart.textContent = i % 4 === 0 ? '♡' : '✦';
      heart.style.left = `${24 + Math.random() * 52}%`;
      heart.style.setProperty('--drift', `${(Math.random() - .5) * 150}px`);
      heart.style.setProperty('--duration', `${2.4 + Math.random() * 2.4}s`);
      ending.appendChild(heart);
      window.setTimeout(() => heart.remove(), 5000);
    }
  }
  const heartStyle = document.createElement('style');
  heartStyle.textContent = '.heart-particle{position:absolute;bottom:8%;color:#e9c783;font-size:17px;pointer-events:none;text-shadow:0 0 14px #e9c783;animation:heart-rise var(--duration) ease-out forwards}@keyframes heart-rise{to{opacity:0;transform:translate(var(--drift),-55vh) rotate(35deg)}}';
  document.head.appendChild(heartStyle);
  window.addEventListener('resize', () => { resizeCanvas(); seedParticles(); });
  resizeCanvas(); seedParticles(); window.requestAnimationFrame(drawParticles);
})();
