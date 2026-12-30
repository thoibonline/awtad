/* ==========================================================================
   AWTAD Group — Custom Mouse-Follow Canvas Reticle (#awi-cur)
   Replicates awtadintl.com lagging dual-part reticle + particle dust trail
   tuned to luxury brushed gold & subtle maroon crimson sparks.
   ========================================================================== */
(function () {
  'use strict';

  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  var canvas = document.getElementById('awi-cur');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  var w = 0;
  var h = 0;
  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  document.documentElement.classList.add('awi-cur');

  var mx = w / 2;
  var my = h / 2;
  var rx = mx;
  var ry = my;
  var active = false;
  var hovering = false;
  var pressing = false;
  var ringR = 17;
  var targetR = 17;
  var angle = 0;
  var particles = [];
  var ripples = [];
  var lastEmit = 0;

  var INTERACTIVE = 'a, button, .aw-mq-card, .aw-swatch-btn, .aw-loc-item, .aw-partner-card, .aw-service-card, .aw-value-tile, .aw-vm-card, [role="button"]';
  var TEXT_INPUT = 'input, textarea, select, [contenteditable="true"]';
  var inTextInput = false;

  document.addEventListener('mousemove', function (e) {
    active = true;
    mx = e.clientX;
    my = e.clientY;

    var el = e.target;
    inTextInput = !!(el && el.closest && el.closest(TEXT_INPUT));
    hovering = !!(el && el.closest && el.closest(INTERACTIVE));

    var now = performance.now();
    if (!inTextInput && now - lastEmit > 18) {
      lastEmit = now;
      var count = hovering ? 2 : 1;
      for (var i = 0; i < count; i++) {
        var maroon = Math.random() < 0.28;
        particles.push({
          x: mx + (Math.random() - 0.5) * 6,
          y: my + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9 - 0.25,
          life: 1,
          decay: 0.018 + Math.random() * 0.022,
          size: 1 + Math.random() * 2.1,
          rgb: maroon ? '176, 30, 54' : '228, 203, 142'
        });
      }
      if (particles.length > 90) particles.splice(0, particles.length - 90);
    }
  }, { passive: true });

  document.addEventListener('mousedown', function () {
    pressing = true;
    if (!inTextInput && active) {
      ripples.push({ x: mx, y: my, r: 8, maxR: 48, life: 1 });
      for (var i = 0; i < 8; i++) {
        var a = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
        var spd = 1.2 + Math.random() * 1.4;
        particles.push({
          x: mx,
          y: my,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          decay: 0.03 + Math.random() * 0.02,
          size: 1.5 + Math.random() * 1.6,
          rgb: i % 3 === 0 ? '176, 30, 54' : '228, 203, 142'
        });
      }
    }
  });
  document.addEventListener('mouseup', function () { pressing = false; });
  document.addEventListener('mouseleave', function () { active = false; });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Smooth lag follow
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    targetR = pressing ? 13 : (hovering ? 29 : 18);
    ringR += (targetR - ringR) * 0.16;
    angle += hovering ? 0.035 : 0.014;

    // Click ripples
    for (var k = ripples.length - 1; k >= 0; k--) {
      var rp = ripples[k];
      rp.r += (rp.maxR - rp.r) * 0.14;
      rp.life -= 0.035;
      if (rp.life <= 0) {
        ripples.splice(k, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(228, 203, 142, ' + (rp.life * 0.65).toFixed(3) + ')';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Gold & maroon spark dust trail
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.rgb + ',' + (p.life * 0.85).toFixed(3) + ')';
      ctx.fill();
    }

    if (active && !inTextInput) {
      // Lagging outer golden ring with soft fill on hover
      ctx.save();
      ctx.beginPath();
      ctx.arc(rx, ry, ringR, 0, Math.PI * 2);
      if (hovering) {
        ctx.fillStyle = 'rgba(200, 164, 93, 0.16)';
        ctx.fill();
      }
      ctx.strokeStyle = hovering ? 'rgba(228, 203, 142, 0.95)' : 'rgba(200, 164, 93, 0.72)';
      ctx.lineWidth = hovering ? 1.8 : 1.3;
      ctx.stroke();

      // Rotating crescent/arc ticks matching awtadintl.com reticle detail
      ctx.translate(rx, ry);
      ctx.rotate(angle);
      ctx.strokeStyle = 'rgba(176, 30, 54, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, ringR + 4, -0.45, 0.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, ringR + 4, Math.PI - 0.45, Math.PI + 0.45);
      ctx.stroke();
      ctx.restore();

      // Crisp inner ivory dot
      ctx.beginPath();
      ctx.arc(mx, my, pressing ? 3 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff8e7';
      ctx.shadowColor = 'rgba(200, 164, 93, 0.9)';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();
