/* ==========================================================================
   AWTAD Group — Interactive Website Application
   Zero heavy libraries · Pure Vanilla JS · Smooth & Responsive
   ========================================================================== */
(function () {
  'use strict';

  var toastEl = document.getElementById('aw-toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scroll Spy & Hero Parallax
     ------------------------------------------------------------------------ */
  var header = document.getElementById('top');
  var heroBg = document.querySelector('.aw-hero-bg');
  var pillLinks = Array.prototype.slice.call(document.querySelectorAll('.aw-pill-link[href^="#"]'));
  var spySections = pillLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 36);
    if (heroBg && y < window.innerHeight * 1.2) {
      var shift = y * 0.16;
      var rtl = document.documentElement.dir === 'rtl';
      heroBg.style.transform = (rtl ? 'scaleX(-1) ' : '') + 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
    }

    // Active section highlight
    var current = spySections[0];
    var probe = y + 180;
    for (var i = 0; i < spySections.length; i++) {
      if (spySections[i].offsetTop <= probe) current = spySections[i];
    }
    if (current) {
      var id = '#' + current.id;
      pillLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === id);
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Offcanvas Drawer
     ------------------------------------------------------------------------ */
  var burger = document.getElementById('aw-burger');
  var drawer = document.getElementById('aw-drawer');
  var drawerBackdrop = document.getElementById('aw-drawer-backdrop');
  var drawerClose = document.getElementById('aw-drawer-close');

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(true); });
  if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', function () { setDrawer(false); });
  document.querySelectorAll('.aw-drawer-links a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawer(false); });
  });

  /* ------------------------------------------------------------------------
     3. IntersectionObserver Scroll Reveals & Animated Number Counters
     ------------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.aw-js');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('aw-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });

    var countEls = document.querySelectorAll('[data-count]');
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        cio.unobserve(el);
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        var pad = parseInt(el.getAttribute('data-pad') || '0', 10);
        var comma = el.hasAttribute('data-comma');
        var dur = 1400;
        var t0 = performance.now();
        function step(now) {
          var p = Math.min(1, (now - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          var txt = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
          if (pad && decimals === 0) {
            while (txt.length < pad) txt = '0' + txt;
          }
          if (comma) {
            txt = Number(txt).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
          }
          el.textContent = txt + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });
    countEls.forEach(function (el) { cio.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('aw-in'); });
  }

  /* ------------------------------------------------------------------------
     4. Subsidiaries Interactive Showcase (5 Real Entities from PDF p.5)
     ------------------------------------------------------------------------ */
  var SUBSIDIARIES = {
    coating: {
      idx: '01 / 05 · FLAGSHIP FINISHING DIVISION',
      badge: 'QUALICOAT Certified Line',
      title: 'AWTAD Metal Coating',
      desc: 'Specialized coating services for aluminium profiles and wooden finishes. Powered by chemical pre-treatment tanks, automatic Gema powder application, and sublimation wood-grain lines built for regional durability.',
      img: 'assets/images/logo_plce.jpeg',
      points: [
        '40+ wood grain patterns and RAL / architectural colour combinations',
        'Automated Gema electrostatic powder coating & chemical pre-treatment',
        'Rigorous micron thickness testing (60–120 μm) under QUALICOAT standards',
        'Serving megaprojects, fabricators, and villas across Sharjah & the UAE'
      ]
    },
    furniture: {
      idx: '02 / 05 · PARENT MANUFACTURING ENTITY',
      badge: 'Head Office · Sharjah',
      title: 'AWTAD Kitchens Furniture Fix. & Metallic Const. Ind.',
      desc: 'The manufacturing backbone under which all AWTAD Group entities operate — producing bespoke aluminium doors, custom kitchens, metallic constructions, and integrated architectural systems.',
      img: 'assets/images/kitchen-luxury.jpg',
      points: [
        '14,137 m² total factory land area capable of bulk & mega project handling',
        '35+ independent in-house machines including Biesse CNC fabrication centers',
        'Certified under ISO 9001, ISO 14001, and ISO 45001 quality systems',
        'Complete concept-to-installation control without external dependency'
      ]
    },
    kitchens: {
      idx: '03 / 05 · SHOWROOM & TRADING',
      badge: 'Sharjah · Dubai · Abu Dhabi',
      title: 'AWTAD Kitchens',
      desc: 'Trading services and flagship showrooms showcasing modern, fully customized kitchen designs, marble and quartz surfaces, high-end built-in appliances, and luxury interior fittings.',
      img: 'assets/images/showroom.jpg',
      points: [
        'Interactive showroom displays across Sharjah, Dubai & Abu Dhabi',
        'Partnerships with Teka, Elba, Elica, Foster, Liebherr & Samsung',
        'Dedicated 4-member custom design team for residential & VIP spaces',
        'Seamless consultation, 3D detailing & after-sales care'
      ]
    },
    trading: {
      idx: '04 / 05 · SHOWROOM & SUPPLY',
      badge: 'Architectural Solutions',
      title: 'AWTAD Trading Establishment',
      desc: 'Dedicated trading and showroom arm supplying premium architectural materials, pergolas, doors, accessories, and turnkey residential/commercial finishing packages.',
      img: 'assets/images/pergola.jpg',
      points: [
        'Direct supply for developers, contractors & interior design studios',
        'Fleet of 08 trucks, pickups & forklifts for dependable UAE delivery',
        'Curated global hardware partners including GEZE, Roto & OTlav',
        'Transparent pricing delivering affordable luxury at every scale'
      ]
    },
    khaleej: {
      idx: '05 / 05 · DOORS, WINDOWS & GLASS',
      badge: 'Precision Engineering',
      title: 'AWTAD Al Khaleej',
      desc: 'Manufacturing and production of rigid, high-grade aluminium doors, sliding windows, curtain wall systems, and architectural glass works engineered for acoustic & thermal comfort.',
      img: 'assets/images/windows.jpg',
      points: [
        'Door series: Classic Door, DH-45, DP-45, HPL Doors, DH-85, DP-85, DP-115',
        'Pivot, hinged, and sliding mechanisms with feather-touch closing',
        'Glass partnerships with Guardian SunGuard, Saint-Gobain & Emirates Glass',
        'Trained specialist teams for site installation & maintenance'
      ]
    }
  };

  var subTabs = document.querySelectorAll('.aw-sub-tab');
  var subPanel = document.getElementById('aw-sub-panel');
  function renderSubsidiary(key) {
    var d = SUBSIDIARIES[key];
    if (!d || !subPanel) return;
    subPanel.classList.add('switching');
    setTimeout(function () {
      document.getElementById('aw-sub-img').src = d.img;
      document.getElementById('aw-sub-img').alt = d.title;
      document.getElementById('aw-sub-badge').textContent = d.badge;
      document.getElementById('aw-sub-idx').textContent = d.idx;
      document.getElementById('aw-sub-title').textContent = d.title;
      document.getElementById('aw-sub-desc').textContent = d.desc;
      var ul = document.getElementById('aw-sub-list');
      ul.innerHTML = d.points.map(function (pt) {
        return '<li><i class="fa fa-check"></i><span>' + pt + '</span></li>';
      }).join('');
      var cta = document.getElementById('aw-sub-cta');
      if (cta) cta.setAttribute('data-division', d.title);
      subPanel.classList.remove('switching');
    }, 180);
  }
  subTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      subTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      renderSubsidiary(tab.getAttribute('data-sub'));
    });
  });

  /* ------------------------------------------------------------------------
     5. Products & Portfolio Horizontal Drag Carousel + Filter + Detail Modal
     ------------------------------------------------------------------------ */
  var PRODUCTS = [
    {
      code: 'AW-01',
      cat: 'coating',
      status: 'QUALICOAT',
      live: true,
      title: 'Powder Coating & Wood Finish',
      catLabel: 'Surface Finishing',
      img: 'assets/images/booth.jpg',
      summary: 'Comprehensive surface finishing offering over 40 wood grain patterns and colour combinations under QUALICOAT standards.',
      specs: [
        'Automatic electrostatic powder application (Gema systems)',
        'Chemical pre-treatment tank line for optimal adhesion',
        'Over 40 wood-grain sublimation finishes & metallic RAL shades',
        'QUALICOAT compliant weather resistance, UV & corrosion protection'
      ],
      division: 'AWTAD Metal Coating'
    },
    {
      code: 'AW-02',
      cat: 'kitchens',
      status: 'Custom Made',
      live: false,
      title: 'Premium Luxury Kitchens',
      catLabel: 'Kitchens',
      img: 'assets/images/kitchen-luxury.jpg',
      summary: 'Modern, fully customized kitchen designs featuring super-durable powder-coated or wooden finishes, marble, quartz, and top appliances.',
      specs: [
        'Waterproof, fire-resistant super-durable aluminium cabinetry',
        'Premium marble & quartz countertops with waterfall islands',
        'Integrated appliances from Teka, Elba, Elica, Foster & Liebherr',
        'Soft-close precision fittings engineered for everyday durability'
      ],
      division: 'AWTAD Kitchens'
    },
    {
      code: 'AW-03',
      cat: 'doors',
      status: '7 Series',
      live: false,
      title: 'Super Durable Doors & Windows',
      catLabel: 'Doors & Windows',
      img: 'assets/images/door.jpg',
      summary: 'Rigid high-grade aluminium alloys delivering superior strength, feather-touch closing, soundproofing, and architectural elegance.',
      specs: [
        'Door models: Classic Door, DH-45, DP-45, HPL Doors, DH-85, DP-85, DP-115',
        'Available in pivot, hinged, and heavy-duty sliding mechanisms',
        'Sliding windows & curtain wall systems for modern architecture',
        'Installed & maintained by AWTAD trained specialist technicians'
      ],
      division: 'AWTAD Al Khaleej'
    },
    {
      code: 'AW-04',
      cat: 'interiors',
      status: 'Bespoke',
      live: false,
      title: 'Wash Counters & Wardrobes',
      catLabel: 'Interior Solutions',
      img: 'assets/images/wardrobe-luxury.jpg',
      summary: 'Tailor-made interiors combining luxury materials, sanitaryware, backlit mirrors, and smoked glass aluminium wardrobes.',
      specs: [
        'Minimalist, functional & illuminated vanity wash counters',
        'Walk-in wardrobes with smoked glass & slim dark aluminium frames',
        'Curated boards & veneers from Egger, Kronodesign, Polyrey & Cleaf',
        'Designed for both VIP private villas and commercial hospitality'
      ],
      division: 'AWTAD Kitchens Furniture Fix. & Metallic Const. Ind.'
    },
    {
      code: 'AW-05',
      cat: 'gates',
      status: 'Automated',
      live: true,
      title: 'Pergolas & Automatic Gates',
      catLabel: 'Outdoor & Metal Works',
      img: 'assets/images/projects-villa.jpg',
      summary: 'Custom-designed architectural aluminium pergolas and motorized metallic gates coated in long-lasting exterior finishes.',
      specs: [
        'Automatic or manual swing gates and heavy-duty sliding gate systems',
        'Weatherproof super-durable coated profiles for UAE climate',
        'Custom louvers, laser-cut decorative panels & wood-grain finishes',
        'Precision engineering balancing security, privacy & visual luxury'
      ],
      division: 'AWTAD Trading Establishment'
    },
    {
      code: 'AW-06',
      cat: 'gates',
      status: 'Heavy Duty',
      live: false,
      title: 'Architectural Entrance Gates',
      catLabel: 'Gates & Facades',
      img: 'assets/images/gates.jpg',
      summary: 'Statement villa and compound entrance gates crafted in architectural grey, maroon & gold metallic finishes.',
      specs: [
        'Rigid welded aluminium sub-frames with zero rust degradation',
        'Integrated pedestrian access doors & smart-lock readiness',
        'Wide range of powder-coated RAL, metallic & textured finishes',
        'Fabricated in-house at our Sharjah industrial complex'
      ],
      division: 'AWTAD Al Khaleej'
    },
    {
      code: 'AW-07',
      cat: 'coating',
      status: 'QC Tested',
      live: true,
      title: 'Profile Pre-Treatment & QC',
      catLabel: 'Industrial Processing',
      img: 'assets/images/line.jpg',
      summary: 'Multi-stage dipping pre-treatment line and digital coating thickness inspection ensuring consistent micron quality.',
      specs: [
        'Chemical degreasing, rinsing & chromate-free conversion baths',
        'Digital DFT micron verification (e.g. 108 μm architectural spec)',
        'Gloss, adhesion & cross-hatch compliance testing per batch',
        'Reliable turnaround for bulk developer & extrusion orders'
      ],
      division: 'AWTAD Metal Coating'
    }
  ];

  var mq = document.getElementById('aw-mq');
  var mqBar = document.getElementById('aw-mq-bar');
  var mqPrev = document.getElementById('aw-mq-prev');
  var mqNext = document.getElementById('aw-mq-next');

  function renderCarouselCards() {
    if (!mq) return;
    mq.innerHTML = PRODUCTS.map(function (p, i) {
      return ''
        + '<article class="aw-mq-card" data-cat="' + p.cat + '" data-idx="' + i + '" role="button" tabindex="0">'
        + '  <img src="' + p.img + '" alt="' + p.title + '" loading="lazy">'
        + '  <div class="aw-mq-top">'
        + '    <span class="aw-status-pill"><span class="aw-status-dot ' + (p.live ? '' : 'gold') + '"></span>' + p.status + '</span>'
        + '    <span class="aw-mq-code">' + p.code + '</span>'
        + '  </div>'
        + '  <div class="aw-mq-body">'
        + '    <div class="aw-mq-cat">' + p.catLabel + '</div>'
        + '    <h3>' + p.title + '</h3>'
        + '    <p>' + p.summary + '</p>'
        + '    <span class="aw-card-cta">View details <i class="fa fa-arrow-right"></i></span>'
        + '  </div>'
        + '</article>';
    }).join('');
  }
  renderCarouselCards();

  function updateMqBar() {
    if (!mq || !mqBar) return;
    var max = mq.scrollWidth - mq.clientWidth;
    if (max <= 4) {
      mqBar.style.width = '100%';
      return;
    }
    var ratio = Math.min(1, Math.max(0.18, Math.abs(mq.scrollLeft) / max));
    mqBar.style.width = (ratio * 100).toFixed(1) + '%';
  }

  if (mq) {
    mq.addEventListener('scroll', updateMqBar, { passive: true });
    window.addEventListener('resize', updateMqBar);
    setTimeout(updateMqBar, 250);

    // Grab-to-drag scrolling
    var isDown = false;
    var startX = 0;
    var startScroll = 0;
    var dragged = false;

    mq.addEventListener('mousedown', function (e) {
      isDown = true;
      dragged = false;
      startX = e.pageX;
      startScroll = mq.scrollLeft;
      mq.classList.add('is-drag');
    });
    window.addEventListener('mouseup', function () {
      isDown = false;
      if (mq) mq.classList.remove('is-drag');
    });
    mq.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      mq.scrollLeft = startScroll - dx * 1.25;
    });

    mq.addEventListener('click', function (e) {
      if (dragged) return;
      var card = e.target.closest('.aw-mq-card');
      if (card) openDetailModal(parseInt(card.getAttribute('data-idx'), 10));
    });
    mq.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var card = e.target.closest('.aw-mq-card');
        if (card) {
          e.preventDefault();
          openDetailModal(parseInt(card.getAttribute('data-idx'), 10));
        }
      }
    });
  }

  if (mqPrev && mq) {
    mqPrev.addEventListener('click', function () {
      var dir = document.documentElement.dir === 'rtl' ? 1 : -1;
      mq.scrollBy({ left: dir * 390, behavior: 'smooth' });
    });
  }
  if (mqNext && mq) {
    mqNext.addEventListener('click', function () {
      var dir = document.documentElement.dir === 'rtl' ? -1 : 1;
      mq.scrollBy({ left: dir * 390, behavior: 'smooth' });
    });
  }

  // Category filter pills
  var filterPills = document.querySelectorAll('.aw-filter-pill[data-filter]');
  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filterPills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');
      var f = pill.getAttribute('data-filter');
      document.querySelectorAll('.aw-mq-card').forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hidden', !show);
      });
      if (mq) mq.scrollTo({ left: 0, behavior: 'smooth' });
      setTimeout(updateMqBar, 320);
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive 40+ Finish Swatch Studio
     ------------------------------------------------------------------------ */
  var FINISHES = [
    { name: 'Royal Champagne Gold', code: 'AW-G01', group: 'metal', type: 'Metallic Powder Coat', micron: '80–100 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #f0dfa8 0%, #c8a45d 45%, #8f6d2c 100%)' },
    { name: 'AWTAD Velvet Maroon', code: 'AW-M07', group: 'maroon', type: 'Super-Durable Matte', micron: '70–95 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #a61e34 0%, #6e1122 55%, #3d0912 100%)' },
    { name: 'Anthracite Charcoal', code: 'RAL 7016', group: 'maroon', type: 'Fine Texture Matte', micron: '75–105 μm', grade: 'QUALICOAT Class 1/2', wood: false, bg: 'linear-gradient(135deg, #43454d 0%, #2b2c32 52%, #191a1f 100%)' },
    { name: 'Smoked Walnut Sublimation', code: 'AW-W12', group: 'wood', type: 'Wood Grain Transfer', micron: '90–120 μm', grade: 'QUALICOAT + UV Seal', wood: true, bg: 'linear-gradient(135deg, #7d5336 0%, #52331f 55%, #331e11 100%)' },
    { name: 'Brushed Bronze Titanium', code: 'AW-G04', group: 'metal', type: 'Anodized-Effect Coat', micron: '80–100 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #b89872 0%, #7d6246 50%, #4d3b29 100%)' },
    { name: 'Crimson Oxide Metallic', code: 'AW-M11', group: 'maroon', type: 'Metallic Satin', micron: '75–95 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #c2283d 0%, #861526 52%, #4a0b15 100%)' },
    { name: 'Golden Teak Heritage', code: 'AW-W04', group: 'wood', type: 'Wood Grain Transfer', micron: '90–120 μm', grade: 'QUALICOAT + UV Seal', wood: true, bg: 'linear-gradient(135deg, #c48e50 0%, #986531 55%, #69411b 100%)' },
    { name: 'Obsidian Jet Sand', code: 'RAL 9005', group: 'maroon', type: 'Super-Durable Sand', micron: '80–110 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #2d2d34 0%, #19191d 55%, #0c0c0f 100%)' },
    { name: 'Antique Brass Luster', code: 'AW-G09', group: 'metal', type: 'Metallic Pearl Coat', micron: '80–100 μm', grade: 'QUALICOAT Class 2', wood: false, bg: 'linear-gradient(135deg, #d7b971 0%, #9c7938 55%, #61481c 100%)' },
    { name: 'Silver Platinum Frost', code: 'RAL 9006', group: 'metal', type: 'Metallic Fine Satin', micron: '65–85 μm', grade: 'QUALICOAT Class 1', wood: false, bg: 'linear-gradient(135deg, #d8d9de 0%, #9a9da6 55%, #646770 100%)' },
    { name: 'Honey Oak Natural', code: 'AW-W18', group: 'wood', type: 'Wood Grain Transfer', micron: '90–120 μm', grade: 'QUALICOAT + UV Seal', wood: true, bg: 'linear-gradient(135deg, #cfa670 0%, #a47946 55%, #75522a 100%)' },
    { name: 'Dark Espresso Ebony', code: 'AW-W29', group: 'wood', type: 'Wood Grain Transfer', micron: '90–120 μm', grade: 'QUALICOAT + UV Seal', wood: true, bg: 'linear-gradient(135deg, #563e30 0%, #37261d 55%, #20150f 100%)' }
  ];

  var swatchGrid = document.getElementById('aw-swatch-tiles');
  var preview = document.getElementById('aw-swatch-preview');
  var sheen = document.getElementById('aw-swatch-sheen');
  var activeFinishName = FINISHES[0].name + ' (' + FINISHES[0].code + ')';

  function selectFinish(idx) {
    var f = FINISHES[idx];
    if (!f || !preview) return;
    activeFinishName = f.name + ' (' + f.code + ')';
    preview.style.background = f.bg;
    preview.classList.toggle('is-wood', f.wood);
    document.getElementById('aw-sw-name').textContent = f.name;
    document.getElementById('aw-sw-code').textContent = f.code;
    document.getElementById('aw-sw-type').textContent = f.type;
    document.getElementById('aw-sw-micron').textContent = f.micron;
    document.getElementById('aw-sw-grade').textContent = f.grade;
    document.querySelectorAll('.aw-swatch-btn').forEach(function (b) {
      b.classList.toggle('active', parseInt(b.getAttribute('data-fidx'), 10) === idx);
    });
  }

  function renderSwatches(group) {
    if (!swatchGrid) return;
    swatchGrid.innerHTML = FINISHES.map(function (f, i) {
      if (group !== 'all' && f.group !== group) return '';
      return ''
        + '<button type="button" class="aw-swatch-btn" data-fidx="' + i + '">'
        + '  <span class="aw-swatch-chip ' + (f.wood ? 'wood' : '') + '" style="background:' + f.bg + '"></span>'
        + '  <span>' + f.name + '</span>'
        + '  <small>' + f.code + '</small>'
        + '</button>';
    }).join('');
    swatchGrid.querySelectorAll('.aw-swatch-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectFinish(parseInt(btn.getAttribute('data-fidx'), 10));
      });
    });
    var first = swatchGrid.querySelector('.aw-swatch-btn');
    if (first) selectFinish(parseInt(first.getAttribute('data-fidx'), 10));
  }
  renderSwatches('all');

  document.querySelectorAll('[data-swgroup]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-swgroup]').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderSwatches(btn.getAttribute('data-swgroup'));
    });
  });

  // Live specular sheen following mouse over finish preview panel
  if (preview && sheen) {
    preview.addEventListener('mousemove', function (e) {
      var r = preview.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width) * 100;
      var y = ((e.clientY - r.top) / r.height) * 100;
      sheen.style.background = 'radial-gradient(circle at ' + x.toFixed(1) + '% ' + y.toFixed(1) + '%, rgba(255,255,255,0.42), transparent 55%)';
    });
  }

  /* ------------------------------------------------------------------------
     7. Showrooms & Head Office Hub (All 5 Real Locations from PDF p.13)
     ------------------------------------------------------------------------ */
  var LOCATIONS = [
    {
      tag: 'Head Office & Factories',
      title: 'AWTAD Group — Sharjah HQ',
      address: 'Bin Rasheed 3 Al Baghayeh, Sharjah, UAE',
      tel: '+971 6 538 5999',
      mob: '',
      wa: '',
      email: 'info@awtadgroup.net',
      web: 'www.awtaduae.com',
      division: 'AWTAD Group'
    },
    {
      tag: 'Specialized Surface Finishing',
      title: 'AWTAD Metal Coating',
      address: 'Bin Rasheed 3 Al Bathayeh, Sharjah, UAE',
      tel: '+971 6 538 5999',
      mob: '+971 50 646 4788',
      wa: '971506464788',
      email: 'metalcoatingsales@awtadgroup.net',
      email2: 'awtadmetalcoating@awtadgroup.net',
      division: 'AWTAD Metal Coating'
    },
    {
      tag: 'Retail & Project Showroom',
      title: 'Showroom — Sharjah',
      address: 'Shaikh Khalifa bin Zayed Al Nahyan Road, Industrial Area 12, Sharjah, UAE',
      tel: '+971 6 538 4888',
      mob: '+971 54 446 4928',
      wa: '971544464928',
      email: 'sales.shj@awtadgroup.net',
      division: 'AWTAD Kitchens'
    },
    {
      tag: 'Retail & Project Showroom',
      title: 'Showroom — Dubai',
      address: 'Shop no 50-51 Building Materials Mall, Al Warsan 3, Dubai, UAE',
      tel: '+971 4 283 1777',
      mob: '+971 56 412 3449',
      wa: '971564123449',
      email: 'sales.dxb@awtadgroup.net',
      division: 'AWTAD Kitchens'
    },
    {
      tag: 'Retail & Project Showroom',
      title: 'Showroom — Abu Dhabi',
      address: '9th Street Al Danah E-11, Abu Dhabi, UAE',
      tel: '+971 6 538 5999',
      mob: '',
      wa: '',
      email: 'sales.abd@awtadgroup.net',
      division: 'AWTAD Kitchens'
    }
  ];

  var locBtns = document.querySelectorAll('.aw-loc-item');
  function renderLocation(idx) {
    var l = LOCATIONS[idx];
    if (!l) return;
    document.getElementById('aw-loc-tag').textContent = l.tag;
    document.getElementById('aw-loc-title').textContent = l.title;
    document.getElementById('aw-loc-addr').textContent = l.address;
    var telEl = document.getElementById('aw-loc-tel');
    telEl.textContent = l.tel;
    telEl.href = 'tel:' + l.tel.replace(/\s+/g, '');
    var phoneLbl = document.getElementById('aw-loc-phone-lbl');
    var mobEl = document.getElementById('aw-loc-mob');
    if (l.mob) {
      if (phoneLbl) phoneLbl.textContent = 'Telephone & Mobile';
      mobEl.style.display = 'block';
      mobEl.textContent = l.mob;
      mobEl.href = 'tel:' + l.mob.replace(/\s+/g, '');
    } else {
      if (phoneLbl) phoneLbl.textContent = 'Telephone';
      mobEl.style.display = 'none';
      mobEl.textContent = '';
      mobEl.removeAttribute('href');
    }
    var emailEl = document.getElementById('aw-loc-email');
    emailEl.textContent = l.email + (l.email2 ? ' / ' + l.email2 : '');
    emailEl.href = 'mailto:' + l.email;
    var waEl = document.getElementById('aw-loc-wa');
    if (l.wa) {
      waEl.style.display = 'inline-flex';
      waEl.href = 'https://wa.me/' + l.wa + '?text=' + encodeURIComponent('Hello ' + l.title + ', I would like to inquire about your solutions.');
    } else {
      waEl.style.display = 'none';
      waEl.removeAttribute('href');
    }
    var copyBtn = document.getElementById('aw-loc-copy');
    copyBtn.setAttribute('data-copy', l.title + ' — ' + l.address);
    var quoteBtn = document.getElementById('aw-loc-quote');
    quoteBtn.setAttribute('data-division', l.division);

    locBtns.forEach(function (b, i) { b.classList.toggle('active', i === idx); });
  }
  locBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderLocation(parseInt(btn.getAttribute('data-loc'), 10));
    });
  });
  var copyBtnEl = document.getElementById('aw-loc-copy');
  if (copyBtnEl) {
    copyBtnEl.addEventListener('click', function () {
      var txt = copyBtnEl.getAttribute('data-copy') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          showToast('Address copied to clipboard');
        }).catch(function () { showToast(txt); });
      } else {
        showToast(txt);
      }
    });
  }
  renderLocation(0);

  /* ------------------------------------------------------------------------
     8. Partners Marquee (All Real Brands from PDF p.12)
     ------------------------------------------------------------------------ */
  var PARTNERS_ROW_1 = [
    ['DECORAL GROUP', 'Wood Finish Tech'], ['JOTUN', 'Powder Coatings'], ['AkzoNobel', 'Global Coatings'],
    ['Gema', 'Application Systems'], ['PULVER', 'Powder Coatings'], ['NATIONAL PAINTS', 'Coatings'],
    ['AXALTA', 'Industrial Coatings'], ['ALUMINCO', 'Aluminium Systems'], ['BIESSE', 'CNC Machinery'],
    ['EMIRATES EXTRUSION', 'Profiles'], ['AREXCO', 'Aluminium'], ['GULF EXTRUSIONS', 'Profiles'],
    ['ROTO', 'Window Tech'], ['OTLAV', 'Precision Hinges'], ['CLEAF', 'Italian Surfaces'],
    ['GEZE', 'Door Controls'], ['GUARDIAN SUNGUARD', 'Architectural Glass'], ['SAINT-GOBAIN', 'Glass Solutions']
  ];
  var PARTNERS_ROW_2 = [
    ['IDEK', 'Surface Design'], ['ALU FINISH', 'Coatings'], ['GGI', 'Gulf Glass'],
    ['EMIRATES GLASS', 'Glass'], ['BOSCO', 'Aluminium'], ['SAHARA GROUP', 'Architectural'],
    ['EGGER', 'Interior Boards'], ['KRONODESIGN', 'Panels'], ['POLYREY', 'Laminates'],
    ['PHILIPS', 'Lighting'], ['SAMSUNG', 'Appliances'], ['TEKA', 'Kitchen Tech'],
    ['MVP APPLIANCES', 'Kitchen'], ['ELBA', 'Italian Appliances'], ['ELICA', 'Hoods'],
    ['FOSTER', 'Sinks & Hobs'], ['LIEBHERR', 'Cooling'], ['GLAZE', 'Granite & Marble'],
    ['AL ASAL MARBLES', 'Natural Stone'], ['ASD LAMINAT', 'Surfaces'], ['AL WATHBA', 'Contracting']
  ];

  function fillMarquee(id, items) {
    var el = document.getElementById(id);
    if (!el) return;
    var markup = items.map(function (it) {
      return '<div class="aw-partner-card"><strong>' + it[0] + '</strong><span>' + it[1] + '</span></div>';
    }).join('');
    // Duplicate once for seamless 50% CSS infinite loop
    el.innerHTML = markup + markup;
  }
  fillMarquee('aw-marquee-1', PARTNERS_ROW_1);
  fillMarquee('aw-marquee-2', PARTNERS_ROW_2);

  /* ------------------------------------------------------------------------
     9. Detail Modal & Quote Inquiry Modal
     ------------------------------------------------------------------------ */
  var detailBackdrop = document.getElementById('aw-detail-backdrop');
  var detailClose = document.getElementById('aw-detail-close');

  function openDetailModal(idx) {
    var p = PRODUCTS[idx];
    if (!p || !detailBackdrop) return;
    document.getElementById('aw-det-img').src = p.img;
    document.getElementById('aw-det-img').alt = p.title;
    document.getElementById('aw-det-cat').textContent = p.code + ' · ' + p.catLabel;
    document.getElementById('aw-det-title').textContent = p.title;
    document.getElementById('aw-det-summary').textContent = p.summary;
    document.getElementById('aw-det-specs').innerHTML = p.specs.map(function (s) {
      return '<li><i class="fa fa-check-circle"></i><span>' + s + '</span></li>';
    }).join('');
    var detQuote = document.getElementById('aw-det-quote');
    detQuote.setAttribute('data-division', p.division);
    detQuote.setAttribute('data-subject', p.title);
    detailBackdrop.classList.add('open');
  }
  function closeDetailModal() {
    if (detailBackdrop) detailBackdrop.classList.remove('open');
  }
  if (detailClose) detailClose.addEventListener('click', closeDetailModal);
  if (detailBackdrop) {
    detailBackdrop.addEventListener('click', function (e) {
      if (e.target === detailBackdrop) closeDetailModal();
    });
  }

  var quoteBackdrop = document.getElementById('aw-quote-backdrop');
  var quoteClose = document.getElementById('aw-quote-close');
  var quoteForm = document.getElementById('aw-quote-form');
  var quoteMsg = document.getElementById('aw-form-msg');

  function openQuoteModal(division, subject) {
    if (!quoteBackdrop) return;
    closeDetailModal();
    if (division) {
      var sel = document.getElementById('qf-division');
      if (sel) sel.value = division;
    }
    if (subject) {
      var sub = document.getElementById('qf-subject');
      if (sub) sub.value = subject;
    }
    if (quoteMsg) {
      quoteMsg.className = 'aw-form-msg';
      quoteMsg.textContent = '';
    }
    quoteBackdrop.classList.add('open');
  }
  function closeQuoteModal() {
    if (quoteBackdrop) quoteBackdrop.classList.remove('open');
  }
  if (quoteClose) quoteClose.addEventListener('click', closeQuoteModal);
  if (quoteBackdrop) {
    quoteBackdrop.addEventListener('click', function (e) {
      if (e.target === quoteBackdrop) closeQuoteModal();
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-open-quote]');
    if (btn) {
      e.preventDefault();
      var div = btn.getAttribute('data-division') || 'AWTAD Metal Coating';
      var subj = btn.getAttribute('data-subject') || '';
      if (btn.id === 'aw-sw-quote') subj = 'Finish Sample: ' + activeFinishName;
      openQuoteModal(div, subj);
    }
    var rep = e.target.closest('[data-replay-intro]');
    if (rep) {
      e.preventDefault();
      setDrawer(false);
      if (typeof window.awiReplayIntro === 'function') window.awiReplayIntro();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeQuoteModal();
      setDrawer(false);
    }
  });

  if (quoteForm) {
    var ENQUIRY_EMAIL = 'thoibawtad@gmail.com';
    var FORMSUBMIT_URL = 'https://formsubmit.co/ajax/' + ENQUIRY_EMAIL;

    function buildMailtoUrl(data) {
      var subj = '[AWTAD Enquiry] ' + (data.get('division') || 'AWTAD Group') + ' — ' + (data.get('subject') || 'General Inquiry');
      var body = 'Name: ' + (data.get('name') || '') + '\n'
        + 'Phone / WhatsApp: ' + (data.get('phone') || '') + '\n'
        + 'Email: ' + (data.get('email') || '') + '\n'
        + 'Division: ' + (data.get('division') || '') + '\n'
        + 'Product / Finish: ' + (data.get('subject') || 'N/A') + '\n\n'
        + 'Project Details:\n' + (data.get('message') || '');
      return 'mailto:' + ENQUIRY_EMAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    }

    function sendViaFormSubmit(data, submitBtn) {
      var payload = new FormData();
      payload.append('name', data.get('name') || '');
      payload.append('phone', data.get('phone') || '');
      payload.append('email', data.get('email') || '');
      payload.append('division', data.get('division') || 'AWTAD Group');
      payload.append('subject', data.get('subject') || 'General Inquiry');
      payload.append('message', data.get('message') || '');
      payload.append('_subject', '[AWTAD Enquiry] ' + (data.get('division') || 'AWTAD Group') + ' — ' + (data.get('subject') || 'General Inquiry'));
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');

      return fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: payload
      })
        .then(function (res) { return res.json(); })
        .then(function (json) {
          if (json && (json.success === 'true' || json.success === true)) {
            quoteMsg.className = 'aw-form-msg ok';
            quoteMsg.textContent = 'Thank you! Your enquiry has been sent to ' + ENQUIRY_EMAIL + '. (If this is the first submission on a new host, please confirm the activation email sent to ' + ENQUIRY_EMAIL + '.)';
            quoteForm.reset();
            showToast('Enquiry sent successfully');
          } else {
            throw new Error('FormSubmit failed');
          }
        })
        .catch(function () {
          var mailHref = buildMailtoUrl(data);
          quoteMsg.className = 'aw-form-msg ok';
          quoteMsg.innerHTML = 'Ready to send! <a href="' + mailHref + '" style="color:#fff8e7; text-decoration:underline; font-weight:600;">Click here to send via your email app to ' + ENQUIRY_EMAIL + '</a>.';
          showToast('Click link to send via email');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa fa-paper-plane"></i> Submit Inquiry';
          }
        });
    }

    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(quoteForm);
      if (!data.get('name') || !data.get('phone') || !data.get('email') || !data.get('message')) {
        quoteMsg.className = 'aw-form-msg err';
        quoteMsg.textContent = 'Please complete all required fields.';
        return;
      }

      var submitBtn = quoteForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending...';
      }

      if (location.protocol === 'file:') {
        sendViaFormSubmit(data, submitBtn);
        return;
      }

      fetch('contact.php', { method: 'POST', body: data })
        .then(function (res) {
          var ct = res.headers.get('content-type') || '';
          if (!res.ok || ct.indexOf('application/json') === -1) {
            throw new Error('PHP handler unavailable');
          }
          return res.json();
        })
        .then(function (json) {
          if (json.ok) {
            quoteMsg.className = 'aw-form-msg ok';
            quoteMsg.textContent = json.message;
            quoteForm.reset();
            showToast('Enquiry sent successfully');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = '<i class="fa fa-paper-plane"></i> Submit Inquiry';
            }
          } else {
            throw new Error(json.message || 'Server mail failed');
          }
        })
        .catch(function () {
          // Graceful fallback when running on static hosting or local preview without PHP
          sendViaFormSubmit(data, submitBtn);
        });
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle 3D Mouse-Tilt on Luxury Feature Cards
     ------------------------------------------------------------------------ */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.aw-vm-card, .aw-founder-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateY(' + (px * 5).toFixed(2) + 'deg) rotateX(' + (-py * 4).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Bilingual English / Arabic RTL Toggle (like awtadintl.com)
     ------------------------------------------------------------------------ */
  var I18N = {
    en: {
      langLabel: 'العربية',
      nav_home: 'Home', nav_about: 'About', nav_subs: 'Entities', nav_products: 'Products', nav_finishes: 'Finishes', nav_contact: 'Contact',
      nav_quote: 'Get Quote',
      hero_eyebrow: 'EST. 2002 · SHARJAH, UAE · 25 YEARS OF EXCELLENCE',
      hero_l1: 'Work of Art',
      hero_l2: 'engineered to endure',
      hero_lead: 'Founded in 2002 in Sharjah, AWTAD Group delivers bespoke aluminium doors, luxury kitchens, interior solutions, and QUALICOAT-standard metal coating across the UAE and 11 regional markets.',
      hero_cta: 'Explore our craft',
      hero_iso_sub: 'QUALICOAT Certified Finishing',
      hero_replay: 'Replay 2002→2027',
      hero_seal_sub: 'Years Strong',
      stat_1: '25 years of craftsmanship & growth',
      stat_2: 'Satisfied regional & VIP clients',
      stat_3: 'Total factory land area in Sharjah',
      stat_4: 'Specialized group business entities',
      about_eyebrow: 'WHO WE ARE · 2002 — 2027',
      about_title: 'Two decades of <span class="maroon">craftsmanship</span> & regional trust',
      subs_eyebrow: 'GROUP ENTITIES',
      subs_title: 'Five specialized entities, <span class="maroon">one unified standard</span>',
      prod_eyebrow: 'SELECTED WORK & PRODUCT LINES',
      prod_title: 'Signature collections <span class="gold">crafted in-house</span>',
      fin_eyebrow: 'INTERACTIVE FINISH STUDIO',
      fin_title: 'Explore <span class="gold">40+ powder coat</span> & wood-grain finishes',
      srv_eyebrow: 'CAPABILITIES & SERVICES',
      srv_title: 'End-to-end <span class="maroon">in-house</span> execution',
      clients_eyebrow: 'CLIENTS & GLOBAL PARTNERS',
      clients_title: 'Trusted alongside <span class="maroon">world-leading brands</span>',
      loc_eyebrow: 'SHOWROOMS & FACTORIES',
      loc_title: 'Visit our UAE <span class="gold">factories & showrooms</span>'
    },
    ar: {
      langLabel: 'English',
      nav_home: 'الرئيسية', nav_about: 'من نحن', nav_subs: 'الشركات', nav_products: 'المنتجات', nav_finishes: 'الألوان', nav_contact: 'تواصل معنا',
      nav_quote: 'اطلب عرض سعر',
      hero_eyebrow: 'تأسست 2002 · الشارقة، الإمارات · 25 عاماً من التميز',
      hero_l1: 'عمل فني متقن',
      hero_l2: 'مصمم ليدوم طويلاً',
      hero_lead: 'تأسست مجموعة أوتاد عام 2002 في الشارقة، وتقدم حلول أبواب الألمنيوم والمطابخ الفاخرة والديكور الداخلي وخدمات طلاء المعادن المعتمدة بمعايير QUALICOAT في الإمارات و11 سوقاً إقليمياً.',
      hero_cta: 'استكشف أعمالنا',
      hero_iso_sub: 'طلاء معتمد بمعيار QUALICOAT',
      hero_replay: 'إعادة عرض 2002→2027',
      hero_seal_sub: 'عاماً من التميز',
      stat_1: '25 عاماً من الحرفية والنمو',
      stat_2: 'عميل راضٍ في المنطقة وكبار الشخصيات',
      stat_3: 'إجمالي مساحة المصانع بالشارقة',
      stat_4: 'شركات متخصصة ضمن المجموعة',
      about_eyebrow: 'من نحن · 2002 — 2027',
      about_title: 'أكثر من عقدين من <span class="maroon">الحرفية</span> والثقة الإقليمية',
      subs_eyebrow: 'شركات المجموعة',
      subs_title: 'خمس شركات متخصصة، <span class="maroon">ومعيار واحد للجودة</span>',
      prod_eyebrow: 'المنتجات وخطوط الأعمال',
      prod_title: 'تشكيلات فاخرة <span class="gold">مصنعة داخل مصانعنا</span>',
      fin_eyebrow: 'مختبر الألوان التفاعلي',
      fin_title: 'اكتشف <span class="gold">أكثر من 40 لوناً</span> ونقشة خشبية فاخرة',
      srv_eyebrow: 'الخدمات والقدرات',
      srv_title: 'تنفيذ متكامل <span class="maroon">من التصميم للتسليم</span>',
      clients_eyebrow: 'العملاء والشركاء العالميون',
      clients_title: 'شراكات راسخة مع <span class="maroon">أبرز العلامات العالمية</span>',
      loc_eyebrow: 'المعارض والمصانع',
      loc_title: 'تفضل بزيارة <span class="gold">مصانعنا ومعارضنا</span> في الإمارات'
    }
  };

  var currentLang = 'en';
  function toggleLang() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    var dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.aw-lang-label').forEach(function (el) {
      el.textContent = dict.langLabel;
    });
    onScroll();
    showToast(currentLang === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English');
  }
  document.querySelectorAll('[data-toggle-lang]').forEach(function (btn) {
    btn.addEventListener('click', toggleLang);
  });
})();
