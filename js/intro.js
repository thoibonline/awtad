/* ==========================================================================
   AWTAD Group — Opening Preloader Animation (2002 → 2027 Journey)
   Matches awtadintl.com custom Canvas dial, starfield, rolling year stack,
   progress bar, Skip button & dramatic scale-zoom exit.
   ========================================================================== */
(function () {
  'use strict';

  var START_YEAR = 2002;
  var END_YEAR = 2027;
  var TOTAL_YEARS = END_YEAR - START_YEAR; // 25 years
  var DURATION_MS = 4600;
  var HOLD_MS = 700;

  var introEl = document.getElementById('awi-intro');
  if (!introEl) {
    document.body.classList.add('aw-ready');
    return;
  }

  var canvas = document.getElementById('awi-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var yearsWrap = document.getElementById('awi-yrs');
  var cntNum = document.getElementById('awi-cnt-num');
  var barFill = document.getElementById('awi-trk-fill');
  var skipBtn = document.getElementById('awi-skip');
  var dialEl = document.querySelector('.awi-dial');

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rafId = null;
  var done = false;
  var startTime = 0;
  var lastYear = -1;
  var stars = [];
  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    if (!canvas) return;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initStars() {
    stars = [];
    var count = Math.min(130, Math.floor((window.innerWidth * window.innerHeight) / 11000));
    for (var i = 0; i < count; i++) {
      var isMaroon = Math.random() < 0.22;
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -Math.random() * 0.26 - 0.05,
        a: Math.random() * 0.65 + 0.2,
        phase: Math.random() * Math.PI * 2,
        color: isMaroon ? '194, 48, 72' : '228, 203, 142'
      });
    }
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function renderYearStack(activeYear) {
    if (!yearsWrap || activeYear === lastYear) return;
    lastYear = activeYear;
    var trailCount = 5;
    var html = '';
    for (var i = trailCount; i >= 1; i--) {
      var y = activeYear - i;
      if (y >= START_YEAR) {
        var op = Math.max(0.08, 0.55 - i * 0.1);
        html += '<div class="awi-yr-item awi-yr-trail" style="opacity:' + op.toFixed(2) + '">' + y + '</div>';
      }
    }
    html += '<div class="awi-yr-item awi-yr-active">' + activeYear + '</div>';
    yearsWrap.innerHTML = html;
  }

  function drawScene(progress, now) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Subtle floating gold & maroon ambient particles
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.x += s.vx;
      s.y += s.vy;
      if (s.y < -10) { s.y = height + 10; s.x = Math.random() * width; }
      if (s.x < -10) s.x = width + 10;
      if (s.x > width + 10) s.x = -10;
      var tw = 0.65 + 0.35 * Math.sin(now * 0.002 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + s.color + ',' + (s.a * tw).toFixed(3) + ')';
      ctx.fill();
    }

    // Center dial arc synced with actual DOM dial element
    var cx = width / 2;
    var cy = height / 2;
    var radius = Math.min(width * 0.21, 225);
    if (dialEl) {
      var rect = dialEl.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
      radius = rect.width * 0.49;
    }

    // Track ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(200, 164, 93, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Tick marks (25 ticks for 25 years)
    for (var t = 0; t < TOTAL_YEARS; t++) {
      var ang = -Math.PI / 2 + (t / TOTAL_YEARS) * Math.PI * 2;
      var reached = t / TOTAL_YEARS <= progress;
      var inner = radius - (t % 5 === 0 ? 12 : 7);
      var outer = radius - 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
      ctx.strokeStyle = reached
        ? (t % 5 === 0 ? 'rgba(228, 203, 142, 0.95)' : 'rgba(176, 30, 54, 0.85)')
        : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = t % 5 === 0 ? 2 : 1;
      ctx.stroke();
    }

    // Sweeping gradient progress arc
    var startA = -Math.PI / 2;
    var endA = startA + Math.max(0.002, progress) * Math.PI * 2;
    var grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    grad.addColorStop(0, '#b01e36');
    grad.addColorStop(0.55, '#c8a45d');
    grad.addColorStop(1, '#fff1cf');

    ctx.beginPath();
    ctx.arc(cx, cy, radius, startA, endA);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(228, 203, 142, 0.65)';
    ctx.shadowBlur = 14;
    ctx.stroke();

    // Glowing leading tip comet
    var tx = cx + Math.cos(endA) * radius;
    var ty = cy + Math.sin(endA) * radius;
    ctx.shadowBlur = 22;
    ctx.shadowColor = '#fff1cf';
    ctx.beginPath();
    ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8e7';
    ctx.fill();

    ctx.restore();
  }

  function finishIntro() {
    if (done) return;
    done = true;
    if (rafId) cancelAnimationFrame(rafId);
    introEl.classList.add('awi-out');
    document.documentElement.classList.remove('awi-lock');
    document.body.classList.add('aw-ready');
    setTimeout(function () {
      if (done) introEl.classList.add('awi-gone');
    }, 1550);
  }

  function tick(now) {
    if (done) return;
    var elapsed = now - startTime;
    var raw = Math.min(1, elapsed / DURATION_MS);
    var p = easeInOutQuart(raw);
    var yearP = easeOutCubic(Math.min(1, elapsed / (DURATION_MS * 0.94)));

    var activeYear = Math.min(END_YEAR, Math.floor(START_YEAR + yearP * TOTAL_YEARS + 0.001));
    var countVal = Math.min(TOTAL_YEARS, Math.floor(yearP * TOTAL_YEARS + 0.001));

    renderYearStack(activeYear);
    if (cntNum) {
      cntNum.innerHTML = countVal + (countVal === TOTAL_YEARS ? '<span class="plus">+</span>' : '');
    }
    if (barFill) {
      barFill.style.width = (p * 100).toFixed(2) + '%';
    }

    drawScene(p, now);

    if (elapsed >= DURATION_MS + HOLD_MS) {
      finishIntro();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function startIntro() {
    done = false;
    lastYear = -1;
    introEl.classList.remove('awi-gone', 'awi-out');
    document.documentElement.classList.add('awi-lock');
    resize();
    initStars();

    if (reduced) {
      renderYearStack(END_YEAR);
      if (cntNum) cntNum.innerHTML = TOTAL_YEARS + '<span class="plus">+</span>';
      if (barFill) barFill.style.width = '100%';
      setTimeout(finishIntro, 450);
      return;
    }

    startTime = performance.now();
    renderYearStack(START_YEAR);
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', function () {
    if (!done) {
      resize();
      initStars();
    }
  });

  if (skipBtn) {
    skipBtn.addEventListener('click', finishIntro);
  }
  document.addEventListener('keydown', function (e) {
    if (!done && (e.key === 'Escape' || e.key === 'Enter')) {
      finishIntro();
    }
  });

  // Expose replay function for the "Replay 2002→2027 Intro" buttons
  window.awiReplayIntro = function () {
    window.scrollTo({ top: 0, behavior: 'auto' });
    startIntro();
  };

  startIntro();
})();
