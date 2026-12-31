/* ==========================================================================
   AWTAD Group — Opening Preloader Animation (2002 → 2027 Dubai & UAE)
   Pixel-locked panoramic artwork sequence with smooth crossfades, subtle
   parallax drift, auto-aligned landmark pins, interactive era scrubber,
   English/Arabic RTL support, Skip/Enter controls & Replay hook.
   ========================================================================== */
(function () {
  'use strict';

  var START_YEAR = 2002;
  var END_YEAR = 2027;
  var TOTAL_YEARS = END_YEAR - START_YEAR;
  var DURATION_MS = 6800;
  var HOLD_MS = 1100;
  var IMG_ASPECT = 16 / 9;

  var introEl = document.getElementById('awi-intro');
  if (!introEl) {
    document.body.classList.add('aw-ready');
    return;
  }

  var layers = [
    document.getElementById('awi-layer-2002'),
    document.getElementById('awi-layer-2010'),
    document.getElementById('awi-layer-2022'),
    document.getElementById('awi-layer-2027')
  ];
  var pinStage = document.getElementById('awi-pin-stage');
  var atmosphere = document.getElementById('awi-atmosphere');
  var yearEl = document.getElementById('awi-year-num');
  var kickerEl = document.getElementById('awi-era-kicker');
  var titleEl = document.getElementById('awi-era-title');
  var subEl = document.getElementById('awi-era-sub');
  var milestoneTagEl = document.getElementById('awi-milestone-tag');
  var uaeEl = document.getElementById('awi-milestone-uae');
  var awtadEl = document.getElementById('awi-milestone-awtad');
  var originRefEl = document.getElementById('awi-origin-ref');
  var barFill = document.getElementById('awi-trk-fill');
  var scrubber = document.getElementById('awi-scrubber');
  var skipBtn = document.getElementById('awi-skip');
  var skipLabel = document.getElementById('awi-skip-label');
  var playBtn = document.getElementById('awi-play-toggle');
  var playIcon = document.getElementById('awi-play-icon');
  var playLabel = document.getElementById('awi-play-label');
  var ticks = [
    document.getElementById('awi-tick-0'),
    document.getElementById('awi-tick-1'),
    document.getElementById('awi-tick-2'),
    document.getElementById('awi-tick-3')
  ];
  var yearBtns = Array.prototype.slice.call(document.querySelectorAll('[data-awi-jump]'));
  var pins = Array.prototype.slice.call(document.querySelectorAll('.awi-pin'));

  var COPY = {
    en: {
      origin: 'Sharjah · UAE',
      milestoneTag: 'UAE & AWTAD Milestone',
      skip: 'Skip',
      enter: 'Enter Site',
      pause: 'Pause',
      play: 'Play',
      eras: [
        {
          kicker: 'Chapter I · Desert Horizon',
          title: 'Foundations in the Desert',
          sub: 'Modest roads, open sand dunes & the dawn of a modern UAE.',
          uae: 'Free-zone growth, Emirates Towers & early Sheikh Zayed Road frame a rising regional hub.',
          awtad: '2002: AWTAD Group founded in Sharjah — a vision of art & quality begins.'
        },
        {
          kicker: 'Chapter II · Rising Skyline',
          title: 'Burj Khalifa & Connected Transit',
          sub: 'Glass towers emerge as the desert corridor becomes a metropolis.',
          uae: 'Dubai Metro Red Line (2009) & Burj Khalifa (Jan 2010) reshape the global skyline.',
          awtad: 'Scaling aluminium fabrication, doors, kitchens & surface finishing across the UAE.'
        },
        {
          kicker: 'Chapter III · Global Crossroads',
          title: 'Expo Legacy & Museum of the Future',
          sub: 'Iconic engineering defines an ambitious, interconnected city.',
          uae: 'Expo 2020 legacy & Museum of the Future (2022) cement Dubai as an innovation capital.',
          awtad: 'Expanding across 12 regional markets serving 5k+ residential & VIP clients.'
        },
        {
          kicker: 'Chapter IV · 25-Year Milestone',
          title: 'Sustainable Smart Future',
          sub: 'Emerald parkways, bronze facades & golden light of a new era.',
          uae: 'Green urban terraces & smart corridors align with Dubai’s 2030 sustainable vision.',
          awtad: '2027: 25 Years of Excellence · 14,137 m² facility · 5 specialized entities.'
        }
      ],
      pins: {
        '0a': ['Emirates Towers', 'Early Sheikh Zayed Rd corridor'],
        '0b': ['Burj Al Arab', 'Iconic Arabian Gulf coast'],
        '1a': ['Burj Khalifa · 2010', 'World’s tallest architectural milestone'],
        '1b': ['Dubai Metro Red Line', 'Expanded highway & transit spine'],
        '2a': ['Museum of the Future · 2022', 'Architectural & innovation landmark'],
        '2b': ['Global Crossroads', 'Expo 2020 legacy skyline'],
        '3a': ['Sustainable Facades', 'Green terraces & bronze finishes'],
        '3b': ['Dubai 2030 Vision Ready', 'Smart parkways & pedestrian links']
      }
    },
    ar: {
      origin: 'الشارقة · الإمارات',
      milestoneTag: 'إنجازات الإمارات وأوتاد',
      skip: 'تخطي',
      enter: 'دخول الموقع',
      pause: 'إيقاف',
      play: 'تشغيل',
      eras: [
        {
          kicker: 'الفصل الأول · أفق الصحراء',
          title: 'البدايات في قلب الإمارات',
          sub: 'طرق هادئة وكثبان ذهبية وبداية نهضة عمرانية حديثة.',
          uae: 'نمو المناطق الحرة وأبراج الإمارات وبدايات شارع الشيخ زايد ترسم ملامح مركز إقليمي صاعد.',
          awtad: '2002: تأسيس مجموعة أوتاد في الشارقة برؤية تجمع الفن والجودة.'
        },
        {
          kicker: 'الفصل الثاني · أفق متصاعد',
          title: 'برج خليفة وشبكة النقل الحديثة',
          sub: 'أبراج زجاجية ترتفع مع تحوّل الصحراء إلى مدينة عالمية.',
          uae: 'افتتاح مترو دبي (2009) وبرج خليفة (يناير 2010) يعيدان تشكيل أفق العالم.',
          awtad: 'توسيع مصانع الألمنيوم والأبواب والمطابخ وخدمات طلاء المعادن في الإمارات.'
        },
        {
          kicker: 'الفصل الثالث · ملتقى العالم',
          title: 'إرث إكسبو ومتحف المستقبل',
          sub: 'هندسة أيقونية تصنع مدينة طموحة ومتصلة بالعالم.',
          uae: 'إرث إكسبو 2020 ومتحف المستقبل (2022) يرسّخان دبي عاصمة للابتكار.',
          awtad: 'الوصول إلى 12 سوقاً إقليمياً وخدمة أكثر من 5,000 عميل.'
        },
        {
          kicker: 'الفصل الرابع · يوبيل 25 عاماً',
          title: 'مستقبل ذكي ومستدام',
          sub: 'حدائق خضراء وواجهات برونزية ونور ذهبي لمرحلة جديدة.',
          uae: 'تصاميم خضراء وممرات ذكية تنسجم مع رؤية دبي 2030 للاستدامة.',
          awtad: '2027: 25 عاماً من التميز · منشأة بمساحة 14,137 م² · 5 شركات متخصصة.'
        }
      ],
      pins: {
        '0a': ['أبراج الإمارات', 'بدايات شارع الشيخ زايد'],
        '0b': ['برج العرب', 'أيقونة ساحل الخليج العربي'],
        '1a': ['برج خليفة · 2010', 'أعلى صرح معماري في العالم'],
        '1b': ['الخط الأحمر لمترو دبي', 'توسعة الطرق والبنية التحتية'],
        '2a': ['متحف المستقبل · 2022', 'معلم معماري ومركز للابتكار'],
        '2b': ['ملتقى عالمي', 'أفق إرث إكسبو 2020'],
        '3a': ['واجهات مستدامة', 'شرفات خضراء وتشطيبات برونزية'],
        '3b': ['جاهزية رؤية دبي 2030', 'مسارات ذكية وجسور مشاة']
      }
    }
  };

  var IMAGE_URLS = [
    'assets/images/intro/dubai-2002.jpg',
    'assets/images/intro/dubai-2010.jpg',
    'assets/images/intro/dubai-2022.jpg',
    'assets/images/intro/dubai-2027.jpg'
  ];

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rafId = null;
  var done = false;
  var playing = true;
  var userInteracted = false;
  var progress = 0;
  var holdElapsed = 0;
  var lastTs = null;
  var lastEraIdx = -1;
  var lastLang = '';

  function getLang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function smoothstep(a, b, x) {
    var t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  // Match the pin overlay box exactly to the rendered background-size:cover rectangle
  function alignPinStage() {
    if (!pinStage) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var viewAspect = vw / Math.max(1, vh);
    var w, h, left, top;
    if (viewAspect > IMG_ASPECT) {
      w = vw;
      h = vw / IMG_ASPECT;
      left = 0;
      top = (vh - h) / 2;
    } else {
      h = vh;
      w = vh * IMG_ASPECT;
      top = 0;
      left = (vw - w) / 2;
    }
    pinStage.style.width = w + 'px';
    pinStage.style.height = h + 'px';
    pinStage.style.left = left + 'px';
    pinStage.style.top = top + 'px';
    pinStage.style.right = 'auto';
    pinStage.style.bottom = 'auto';
  }

  function syncLocaleChrome() {
    var lang = getLang();
    var dict = COPY[lang];
    if (originRefEl) originRefEl.textContent = dict.origin;
    if (milestoneTagEl) milestoneTagEl.textContent = dict.milestoneTag;
    if (skipLabel) skipLabel.textContent = userInteracted ? dict.enter : dict.skip;
    if (playLabel) playLabel.textContent = playing ? dict.pause : dict.play;
    if (playIcon) {
      playIcon.className = playing ? 'fa fa-pause' : 'fa fa-play';
    }
    if (playBtn) {
      playBtn.setAttribute('aria-label', playing ? dict.pause : dict.play);
    }

    if (lang !== lastLang) {
      lastLang = lang;
      pins.forEach(function (pin) {
        var titleNode = pin.querySelector('[data-pin-title]');
        var subNode = pin.querySelector('[data-pin-sub]');
        if (titleNode) {
          var key = titleNode.getAttribute('data-pin-title');
          if (dict.pins[key]) titleNode.textContent = dict.pins[key][0];
        }
        if (subNode) {
          var skey = subNode.getAttribute('data-pin-sub');
          if (dict.pins[skey]) subNode.textContent = dict.pins[skey][1];
        }
      });
      lastEraIdx = -1; // refresh era copy immediately
    }
  }

  function renderFrame(p) {
    var clamped = Math.max(0, Math.min(1, p));
    var yr = Math.round(START_YEAR + clamped * TOTAL_YEARS);
    if (yearEl) yearEl.textContent = yr;
    if (barFill) barFill.style.width = (clamped * 100).toFixed(2) + '%';
    if (scrubber) scrubber.value = Math.round(clamped * 1000);

    var w1 = smoothstep(0.06, 0.30, clamped);
    var w2 = smoothstep(0.42, 0.76, clamped);
    var w3 = smoothstep(0.82, 0.99, clamped);

    var scale = 1.0 + clamped * 0.05;
    var shiftY = -clamped * 1.1;
    var tf = 'scale(' + scale.toFixed(4) + ') translate3d(0, ' + shiftY.toFixed(2) + '%, 0)';

    if (layers[0]) { layers[0].style.opacity = '1'; layers[0].style.transform = tf; }
    if (layers[1]) { layers[1].style.opacity = w1.toFixed(3); layers[1].style.transform = tf; }
    if (layers[2]) { layers[2].style.opacity = w2.toFixed(3); layers[2].style.transform = tf; }
    if (layers[3]) { layers[3].style.opacity = w3.toFixed(3); layers[3].style.transform = tf; }
    if (pinStage) pinStage.style.transform = tf;
    if (atmosphere) atmosphere.style.opacity = (0.35 + clamped * 0.65).toFixed(2);

    if (ticks[0]) ticks[0].classList.toggle('is-reached', clamped >= 0);
    if (ticks[1]) ticks[1].classList.toggle('is-reached', clamped >= 0.31);
    if (ticks[2]) ticks[2].classList.toggle('is-reached', clamped >= 0.79);
    if (ticks[3]) ticks[3].classList.toggle('is-reached', clamped >= 0.99);

    var idx = 0;
    if (clamped >= 0.88) idx = 3;
    else if (clamped >= 0.56) idx = 2;
    else if (clamped >= 0.18) idx = 1;

    if (idx !== lastEraIdx) {
      lastEraIdx = idx;
      var dict = COPY[getLang()];
      var era = dict.eras[idx];
      if (kickerEl) kickerEl.textContent = era.kicker;
      if (titleEl) titleEl.textContent = era.title;
      if (subEl) subEl.textContent = era.sub;
      if (uaeEl) uaeEl.textContent = era.uae;
      if (awtadEl) awtadEl.textContent = era.awtad;

      pins.forEach(function (pin) {
        pin.classList.toggle('is-active', Number(pin.getAttribute('data-era')) === idx);
      });
      yearBtns.forEach(function (btn, bi) {
        btn.classList.toggle('is-active', bi === idx);
      });
    }
  }

  function finishIntro() {
    if (done) return;
    done = true;
    playing = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    introEl.classList.add('awi-out');
    document.documentElement.classList.remove('awi-lock');
    document.body.classList.add('aw-ready');
    setTimeout(function () {
      if (done) introEl.classList.add('awi-gone');
    }, 1200);
  }

  function tick(ts) {
    if (done) return;
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(80, Math.max(0, ts - lastTs));
    lastTs = ts;

    if (playing) {
      if (progress < 1) {
        progress = Math.min(1, progress + dt / DURATION_MS);
        renderFrame(progress);
        if (progress >= 1) holdElapsed = 0;
      } else {
        holdElapsed += dt;
        if (holdElapsed >= HOLD_MS) {
          finishIntro();
          return;
        }
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function preloadImages(cb) {
    var remaining = IMAGE_URLS.length;
    var finished = false;
    var timer = setTimeout(function () {
      if (!finished) {
        finished = true;
        cb();
      }
    }, 1400);

    IMAGE_URLS.forEach(function (src) {
      var img = new Image();
      function settle() {
        remaining -= 1;
        if (remaining <= 0 && !finished) {
          finished = true;
          clearTimeout(timer);
          cb();
        }
      }
      img.onload = settle;
      img.onerror = settle;
      img.src = src;
    });
  }

  function startIntro() {
    done = false;
    playing = true;
    userInteracted = false;
    progress = 0;
    holdElapsed = 0;
    lastTs = null;
    lastEraIdx = -1;
    lastLang = '';

    introEl.classList.remove('awi-gone', 'awi-out');
    document.documentElement.classList.add('awi-lock');
    alignPinStage();
    syncLocaleChrome();
    renderFrame(0);

    if (reduced) {
      renderFrame(1);
      setTimeout(finishIntro, 650);
      return;
    }

    if (rafId) cancelAnimationFrame(rafId);
    preloadImages(function () {
      if (done) return;
      lastTs = null;
      rafId = requestAnimationFrame(tick);
    });
  }

  // Interactive controls
  if (skipBtn) {
    skipBtn.addEventListener('click', finishIntro);
  }
  if (playBtn) {
    playBtn.addEventListener('click', function () {
      playing = !playing;
      if (playing && progress >= 1) {
        progress = 0;
        holdElapsed = 0;
      }
      lastTs = null;
      syncLocaleChrome();
    });
  }
  if (scrubber) {
    scrubber.addEventListener('input', function (e) {
      userInteracted = true;
      playing = false;
      progress = Number(e.target.value) / 1000;
      syncLocaleChrome();
      renderFrame(progress);
    });
  }
  yearBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      userInteracted = true;
      playing = false;
      progress = Number(btn.getAttribute('data-awi-jump'));
      syncLocaleChrome();
      renderFrame(progress);
    });
  });

  window.addEventListener('resize', function () {
    if (!done) alignPinStage();
  });
  document.addEventListener('keydown', function (e) {
    if (!done && (e.key === 'Escape' || e.key === 'Enter')) {
      finishIntro();
    }
  });

  // Expose replay hook used by "Replay 2002→2027" buttons
  window.awiReplayIntro = function () {
    window.scrollTo({ top: 0, behavior: 'auto' });
    startIntro();
  };

  startIntro();
})();
