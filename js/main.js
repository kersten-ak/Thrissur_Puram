/* Nexora. Behaviour: header, 3D hero carousel + snow, marquees, scroll reveal, departments,
   The Edit, Spotlight, Launch countdown + coupon, partners, customers */
(function () {
  'use strict';

  var PHOTO = function (id, w) { if (/^https?:/.test(id)) return id; if (id.indexOf('assets/') === 0) return new URL(id, document.baseURI).href; return 'https://images.unsplash.com/' + id + '?w=' + (w || 900) + '&q=80&fm=jpg'; };
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var CATS = [
    { name: 'Smartphones',  color: '#9464d9', tint: '#9464D9', head: 'Pocket-sized <em>flagship</em>',  sub: 'Flagship cameras, titanium frames, all-day silicon.', photo: 'photo-1511707171634-5f897ff02aa9', count: 6, icon: 'phone' },
    { name: 'Laptops',      color: '#7cc4f8', tint: '#b7defb', head: 'Silicon that <em>thinks</em> faster', sub: 'Workstation power that still fits in a backpack.', photo: 'https://www.hindustantimes.com/ht-img/img/2025/11/06/cropped/1-1/Macbook_1762400175629_1762400176119.jpg', count: 2, icon: 'laptop' },
    { name: 'Headphones',   color: '#ffd94a', tint: '#ffea9c', head: 'Silence, <em>engineered</em>',   sub: 'Quiet when you want it. Details when you need it.', photo: 'photo-1505740420928-5e560c06d30e', count: 5, icon: 'headphones' },
    { name: 'Smartwatches', color: '#5be08a', tint: '#a5eebf', head: 'Time,<br><em>reimagined</em>',  sub: 'Health sensors and notifications, on your wrist.', photo: 'assets/smartwatches.webp', count: 2, icon: 'watch' },
    { name: 'Tablets',      color: '#ff8fc7', tint: '#ffc2e0', head: 'Canvas meets <em>compute</em>',  sub: 'A sketchbook, a studio and a second screen.', photo: 'photo-1544244015-0df4b3ffc6b0', count: 2, icon: 'tablet' },
    { name: 'Accessories',  color: '#2ec4b6', tint: '#8cded7', head: 'The <em>details</em> that matter', sub: 'Chargers, cables and everything in between.', photo: 'assets/accessories.jpg', count: 7, icon: 'plug' }
  ];
  var ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.2h2"/>',
    laptop: '<rect x="4.5" y="5" width="15" height="11" rx="1.6"/><path d="M2.5 19.5h19"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.6"/><rect x="17" y="14" width="4" height="6.5" rx="1.6"/>',
    watch: '<rect x="7" y="6.5" width="10" height="11" rx="3"/><path d="M9 6.5 9.8 2.8h4.4L15 6.5M9 17.5l.8 3.7h4.4l.8-3.7"/>',
    tablet: '<rect x="5" y="3" width="14" height="18" rx="2.2"/><path d="M11 18h2"/>',
    plug: '<path d="M9 2.5v5M15 2.5v5M6 7.5h12v3.5a6 6 0 0 1-12 0z M12 17v4.5"/>'
  };
  var icon = function (n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>'; };
  var N = CATS.length, DURATION = 6000, R = 668, STRIPS = 12, STEP = 4, CHORD = 46.6;

  /* ---------------- Scale ---------------- */
  function setScale() {
    var w = root.clientWidth || window.innerWidth, h = window.innerHeight;
    root.style.setProperty('--s', w >= 900 ? (w / 1920).toFixed(5) : '1');
    root.style.setProperty('--s2', w >= 900 ? (w / 1440).toFixed(5) : '1');
    root.style.setProperty('--hs', Math.min(w / 1440, h / 900).toFixed(5));
    root.style.setProperty('--m', (Math.min(w, 720) / 720).toFixed(5));
  }
  setScale();

  /* ---------------- Header: theme + hide on scroll ---------------- */
  var header = $('header');
  var themed = Array.prototype.slice.call(document.querySelectorAll('[data-theme]'));
  var lastY = window.scrollY, headerTick = false;
  function headerUpdate() {
    headerTick = false;
    var y = window.scrollY, dy = y - lastY;
    var focused = document.activeElement && header.contains(document.activeElement) && /input/i.test(document.activeElement.tagName);
    if (y < 10) header.classList.remove('is-hidden');
    else if (dy > 0 && y > 80 && !focused) header.classList.add('is-hidden');
    else if (dy < -3) header.classList.remove('is-hidden');
    if (Math.abs(dy) > 0) lastY = y;
    var probe = 56, light = false;
    for (var i = 0; i < themed.length; i++) {
      var r = themed[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { light = themed[i].getAttribute('data-theme') === 'light'; break; }
    }
    header.classList.toggle('is-light', light);
  }

  /* ---------------- Hero: ring ---------------- */
  var rings = Array.prototype.slice.call(document.querySelectorAll('[data-ring]'));
  var faces = []; // faces[ringIdx][cardIdx] -> array of 6 face elements
  rings.forEach(function (ring, ri) {
    var frag = document.createDocumentFragment();
    faces[ri] = [];
    CATS.forEach(function (c, ci) {
      faces[ri][ci] = [];
      for (var k = 0; k < STRIPS; k++) {
        var slot = document.createElement('div');
        slot.className = 'slot';
        slot.style.transform = 'rotateY(' + (ci * 60 - (STRIPS - 1) * STEP / 2 + k * STEP) + 'deg)';
        var strip = document.createElement('div');
        strip.className = 'strip' + (k === 0 ? ' k0' : k === STRIPS - 1 ? ' k11' : '');
        var face = document.createElement('div');
        face.className = 'face';
        face.style.left = (-k * CHORD) + 'px';
        face.style.setProperty('--t', c.tint);
        var photo = document.createElement('div');
        photo.className = 'face__photo';
        photo.style.setProperty('--img', 'url("' + PHOTO(c.photo, 900) + '")');
        face.appendChild(photo);
        strip.appendChild(face);
        slot.appendChild(strip);
        frag.appendChild(slot);
        faces[ri][ci].push(face);
        if (ri === 1) face.addEventListener('click', function () { var d = ((ci - idx) % N + N) % N; if (d === 1 || d === N - 1) go(ci, true); });
      }
    });
    ring.appendChild(frag);
  });
  var DEPTH = [1, 0.92, 0.84, 0.76];
  function setDepth(idx) {
    faces.forEach(function (ringFaces) {
      ringFaces.forEach(function (arr, ci) {
        var d = ((ci - idx) % N + N) % N; if (d > 3) d = N - d;
        arr.forEach(function (f) { f.style.opacity = DEPTH[d]; f.classList.toggle('is-front', ci === idx); f.classList.toggle('is-side', d === 1); });
      });
    });
  }

  var catnav = $('catnav');
  var navItems = CATS.map(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'catnav__item'; b.style.left = (i * 180) + 'px';
    b.innerHTML = '<span class="catnav__track"><span class="catnav__fill"></span></span><span class="catnav__num">0' + (i + 1) + '</span><span class="catnav__name">' + c.name + '</span>';
    b.addEventListener('click', function () { if (i === idx) location.href = 'shop.html?category=' + encodeURIComponent(c.name); else go(i, true); });
    catnav.appendChild(b);
    return b;
  });
  var fills = navItems.map(function (b) { return b.querySelector('.catnav__fill'); });

  var idx = 0, angle = 0, elapsed = 0, changeToken = 0;
  var elHead = $('heroHeadline'), elSub = $('heroSub'), elCta = $('heroCta'), elShopText = $('shopText');
  var lbNum = $('lbNum'), lbName = $('lbName');
  var textEls = [elHead, elSub, elCta];
  var EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

  function applyText(i) {
    var c = CATS[i];
    lbNum.textContent = '0' + (i + 1) + ' / 06';
    lbName.textContent = c.name.toUpperCase();
    elHead.innerHTML = c.head;
    elSub.textContent = c.sub;
    elShopText.textContent = 'Shop ' + c.name;
    $('shopBtn').href = 'shop.html?category=' + encodeURIComponent(c.name);
  }
  function animateIn(withLabel) {
    textEls.forEach(function (el, k) {
      el.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, delay: k * 80, easing: EASE, fill: 'backwards' });
    });
    if (withLabel) lbName.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 500, easing: 'ease-out', fill: 'backwards' });
  }

  /* platform shares the cylinder's centre and turns the opposite way (same duration/easing) */
  var platform = $('platform');
  var shown = 0; // angle currently drawn; eases toward `angle` every frame (JS-driven, so rapid clicks retarget smoothly)
  function spinFloor() {
    var t = 'translateZ(-' + R + 'px) rotateY(' + shown.toFixed(3) + 'deg)';
    rings.forEach(function (r) { r.style.transform = t; });
    if (platform) platform.style.transform = 'translateZ(-' + R + 'px) rotateY(' + (-shown).toFixed(3) + 'deg)';
  }
  function easeAngle(dt) {
    var diff = angle - shown;
    if (diff === 0) return;
    shown = Math.abs(diff) < 0.01 ? angle : shown + diff * (1 - Math.exp(-dt / 280));
    spinFloor();
  }

  function go(i, user) {
    i = (i + N) % N;
    if (i === idx && user) { elapsed = 0; return; }
    var token = ++changeToken, prev = idx;
    idx = i; elapsed = 0;
    var delta = ((i - prev) % N + N) % N;
    if (delta > N / 2) delta -= N;
    angle -= delta * 60; // next category: front card exits left, new card enters from the right
    setDepth(i);
    root.style.setProperty('--accent', CATS[i].color);
    navItems.forEach(function (b, k) { b.classList.toggle('is-active', k === i); fills[k].style.transform = 'scaleX(0)'; });
    if (window.matchMedia('(max-width: 899px)').matches) navItems[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });

    var outs = textEls.map(function (el) {
      return el.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-16px)' }], { duration: 250, easing: 'ease-in', fill: 'forwards' }).finished;
    });
    outs.push(lbName.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { duration: 250, easing: 'ease-in', fill: 'forwards' }).finished);
    Promise.all(outs).then(function () {
      if (token !== changeToken) return;
      applyText(i);
      textEls.concat([lbName]).forEach(function (el) { el.getAnimations().forEach(function (a) { a.cancel(); }); });
      animateIn(true);
    });
  }

  /* 3D hover: whole carousel tilts AWAY from the cursor; ring lifts when pointer is below */
  var tilts = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
  var scene = $('scene'), hero = $('top'), stage = $('stage');
  var tx = 0, ty = 0, cx = 0, cy = 0, lt = 0, lc = 0;
  var wide = window.matchMedia('(min-width: 900px)');
  window.addEventListener('mousemove', function (e) {
    var hr = hero.getBoundingClientRect();
    if (!wide.matches || e.clientY < hr.top || e.clientY > hr.bottom) return;
    var r = stage.getBoundingClientRect(), s = r.width / 1440;
    var x = (e.clientX - r.left) / s, y = (e.clientY - r.top) / s;
    tx = clamp((x - 830) / 720, -1, 1);
    ty = clamp((y - 420) / 450, -1, 1);
    lt = y > 705 ? 1 : 0;
  });
  hero.addEventListener('mouseleave', function () { tx = 0; ty = 0; lt = 0; });
  var TILT_MAX = 10, noTilt = window.matchMedia('(prefers-reduced-motion: reduce)'), fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var ex = 0, ey = 0;
  function applyTilt() {
    var on = wide.matches && fine.matches && !noTilt.matches;
    ex += ((on ? tx : 0) - ex) * 0.08; ey += ((on ? ty : 0) - ey) * 0.08;
    if (Math.abs(ex) < 0.0005 && Math.abs(ey) < 0.0005) ex = ey = 0;
    var ry = ex * TILT_MAX, rx = ey * TILT_MAX;
    tilts.forEach(function (t) {
      var disc = t.getAttribute('data-tilt') === 'disc';
      // carousel: side nearest the cursor dips away; disc: side nearest the cursor lifts toward the viewer
      var k = disc ? -1 : 1;
      t.style.transform = ex || ey ? 'rotateX(' + (-k * rx).toFixed(3) + 'deg) rotateY(' + (k * ry).toFixed(3) + 'deg)' : '';
    });
  }

  function magnetic(el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.transition = 'transform 0.15s ease-out';
      el.style.transform = 'translate(' + clamp(dx * 0.3, -12, 12) + 'px,' + clamp(dy * 0.3, -12, 12) + 'px)';
    });
    el.addEventListener('mouseleave', function () { el.style.transition = ''; el.style.transform = ''; });
  }
  magnetic($('shopBtn')); magnetic($('browseAll'));

  var heroVisible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }, { threshold: 0 }).observe(hero);

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(now - last, 100); last = now;
    applyTilt();
    easeAngle(dt);
    if (heroVisible) {
            if (!document.hidden) {
        elapsed += dt;
        if (elapsed >= DURATION) go(idx + 1);
        fills[idx].style.transform = 'scaleX(' + Math.min(elapsed / DURATION, 1).toFixed(4) + ')';
      }
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener('keydown', function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (!heroVisible) return;
    if (e.key === 'ArrowRight') go(idx + 1, true);
    if (e.key === 'ArrowLeft') go(idx - 1, true);
  });
  var sx = null;
  hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var d = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(d) > 50) go(idx + (d < 0 ? 1 : -1), true);
  }, { passive: true });

  /* ---------------- Snow (hero only) ---------------- */
  (function () {
    var cv = $('snow'), ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, ps = [], run = false, prev = 0, vis = true;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function mk(top) {
      var r = 1 + Math.random() * 3;
      return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: r, v: 12 + (r / 4) * 28, a: 0.6 + Math.random() * 0.4,
        amp: 10 + Math.random() * 14, per: 6 + Math.random() * 6, ph: Math.random() * 6.28, t: 0, b: r > 2.6 };
    }
    function draw(dt) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; p.t += dt; p.y -= p.v * dt; p.x += p.v * 0.6 * dt;
        if (p.y < -10 || p.x > W + 10) { ps[i] = p = mk(true); if (Math.random() < 0.5) { p.x = -10; p.y = Math.random() * H; } else { p.x = Math.random() * W; p.y = H + 10; } }
        var x = p.x + Math.sin(p.t * 6.283 / p.per + p.ph) * p.amp;
        ctx.globalAlpha = p.a;
        ctx.fillStyle = '#fff';
        if (p.b) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 2; } else ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function loop(now) {
      if (!run) return;
      var dt = Math.min((now - prev) / 1000, 0.1); prev = now;
      draw(dt);
      requestAnimationFrame(loop);
    }
    function start() { if (run || reduce || !vis || document.hidden) return; run = true; prev = performance.now(); requestAnimationFrame(loop); }
    function stop() { run = false; }
    size();
    for (var i = 0; i < 60; i++) ps.push(mk(false));
    draw(0);
    window.addEventListener('resize', function () { size(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; vis ? start() : stop(); }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    start();
  })();

  /* ---------------- Marquees ---------------- */
  var PHRASES = ['Ships in 24 hours', 'No cost EMI on cards', 'Sealed manufacturer warranty', 'Free express delivery over ₹5000', '7 days replacement', 'Genuine serial number'];
  var PLUS = '<svg class="marquee__plus" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 0c1.6 13 11 22.4 24 24-13 1.6-22.4 11-24 24C22.4 35 13 25.6 0 24 13 22.4 22.4 13 24 0Z" fill="#2B59FF"/></svg>';
  Array.prototype.forEach.call(document.querySelectorAll('[data-marquee]'), function (track) {
    var start = parseInt(track.getAttribute('data-marquee'), 10) || 0, one = '';
    for (var i = 0; i < PHRASES.length; i++) one += '<span class="marquee__item">' + PHRASES[(start + i) % PHRASES.length] + '</span>' + PLUS;
    track.innerHTML = one + one;
  });

  /* ---------------- Why Nexora: scroll-scrubbed word reveal ---------------- */
  var statement = $('statement');
  var words = statement.textContent.trim().split(/\s+/);
  statement.setAttribute('aria-label', words.join(' '));
  statement.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + w + '</span>'; }).join(' ');
  var wordEls = statement.querySelectorAll('.w');
  var G = [184, 184, 189], K = [11, 11, 15];
  function reveal() {
    var vh = window.innerHeight, rect = statement.getBoundingClientRect();
    var p = clamp((vh - rect.top) / (vh * 1.1), 0, 1);
    var n = wordEls.length, edge = p * (n + 3);
    for (var i = 0; i < n; i++) {
      var t = i < edge - 1 ? 1 : 0; /* word by word, no gradient */
      var c = 'rgb(' + Math.round(G[0] + (K[0] - G[0]) * t) + ',' + Math.round(G[1] + (K[1] - G[1]) * t) + ',' + Math.round(G[2] + (K[2] - G[2]) * t) + ')';
      if (wordEls[i]._c !== c) { wordEls[i].style.color = c; wordEls[i]._c = c; }
    }
  }

  /* ---------------- Departments ---------------- */
  var ARROW = '<svg viewBox="0 0 26 26" fill="none" stroke="#0B0B0F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19 19 7M9 7h10v10"/></svg>';
  var CLASSES = ['tile--phone', 'tile--wide', 'tile--wide', 'tile--third', 'tile--third', 'tile--third'];
  var NAMES = ['Smartphones', 'Laptops', 'Headphones', 'Smart&shy;watches', 'Tablets', 'Accessories'];
  $('bento').innerHTML = CATS.map(function (c, i) {
    return '<a class="tile ' + CLASSES[i] + '" style="--tint:' + c.color + '" href="shop.html?category=' + encodeURIComponent(c.name) + '" aria-label="' + c.name + ', ' + c.count + ' devices">' +
      '<img class="tile__img" src="' + PHOTO(c.photo, 1200) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="tile__shade"></span><span class="tile__icon">' + icon(c.icon) + '</span><span class="tile__go">' + ARROW + '</span>' +
      '<span class="tile__num">0' + (i + 1) + '</span>' +
      '<span class="tile__label"><span class="tile__count">' + c.count + ' devices</span><span class="tile__name">' + NAMES[i] + '</span></span></a>';
  }).join('');
  if (!reduce && window.matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (t) {
      t.addEventListener('mousemove', function (e) {
        var r = t.getBoundingClientRect();
        var nx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), ny = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
        t.classList.add('is-tilting');
        t.style.transform = 'rotateY(' + (nx * 3).toFixed(2) + 'deg) rotateX(' + (-ny * 3).toFixed(2) + 'deg) scale(1.03)';
      });
      t.addEventListener('mouseleave', function () { t.classList.remove('is-tilting'); t.style.transform = ''; });
    });
  }

  /* ---------------- Why Nexora: stat count-up ---------------- */
  (function () {
    var nums = Array.prototype.slice.call(document.querySelectorAll('.stat b'));
    function run(el) {
      var m = /^(\d+)(.*)$/.exec(el.getAttribute('data-final')); if (!m) return;
      var to = +m[1], suf = m[2], t0 = null;
      if (reduce) { el.textContent = m[0]; return; }
      function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    nums.forEach(function (el) { el.setAttribute('data-final', el.textContent); if (!reduce) el.textContent = el.textContent.replace(/^\d+/, '0'); });
    if (!('IntersectionObserver' in window)) { nums.forEach(function (el) { el.textContent = el.getAttribute('data-final'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { threshold: 0.6 });
    nums.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- The Edit: tabs ---------------- */
  var tabsEl = $('editTabs'), pill = $('tabsPill'), panel = $('editPanel');
  var tabBtns = Array.prototype.slice.call(tabsEl.querySelectorAll('.tabs__btn'));
  function movePill() { var a = tabsEl.querySelector('.is-active'); pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }
  function selectTab(b, focus) {
    tabBtns.forEach(function (t) { var on = t === b; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', b.id); movePill(); if (focus) b.focus();
    panel.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350, easing: 'ease-out' });
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { selectTab(b); });
    b.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); e.stopPropagation(); selectTab(tabBtns[(i + n + tabBtns.length) % tabBtns.length], true); }
    });
  });
  var pillBase = pill.style.transition;
  function snapPill() { pill.style.transition = 'none'; movePill(); requestAnimationFrame(function () { pill.style.transition = pillBase; }); }
  snapPill(); window.addEventListener('resize', snapPill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(snapPill);

  /* ---------------- Spotlight ---------------- */
  var SPOT = [
    { cat: 'Smartphone', brand: 'Apple', name: 'iPhone 16 Pro Max', chips: ['A18 Pro', '6.9" Super Retina XDR', '8GB RAM'], price: '₹1,44,900', photo: CATS[0].photo },
    { cat: 'Laptop', brand: 'Apple', name: 'MacBook Pro 16" M4 Max', chips: ['M4 Max', '16.2" Liquid Retina XDR', '36GB RAM'], price: '₹3,99,900', photo: CATS[1].photo },
    { cat: 'Tablet', brand: 'Apple', name: 'iPad Pro M4 12.9"', chips: ['M4', 'Ultra Retina XDR', '8GB RAM'], price: '₹1,29,900', photo: CATS[4].photo },
    { cat: 'TV', brand: 'Sony', name: '65" Bravia XR A95K OLED', chips: ['QD-OLED', '4K HDR 120Hz', 'Cognitive Processor XR'], price: '₹3,99,990', photo: CATS[5].photo },
    { cat: 'Headphones', brand: 'Sony', name: 'WH-1000XM6', chips: ['40mm HD driver', '4Hz–40,000Hz', '30 hours (ANC on)'], price: '₹39,990', photo: CATS[2].photo },
    { cat: 'Smartwatch', brand: 'Apple', name: 'Watch Series 10', chips: ['46mm LTPO OLED Retina', 'Apple S10', 'Up to 18 hours'], price: '₹46,900', photo: CATS[3].photo }
  ];
  var SPOTCAT = { Smartphone: 'Smartphones', Laptop: 'Laptops', Tablet: 'Tablets', Headphones: 'Headphones', Smartwatch: 'Smartwatches' };
  var spotTrack = $('spotTrack');
  var spotHtml = SPOT.map(function (p, i) {
    return '<a class="scard" href="shop.html' + (SPOTCAT[p.cat] ? '?category=' + SPOTCAT[p.cat] : '') + '" style="left:' + (520 + i * 774) + 'px" aria-label="' + p.brand + ' ' + p.name.replace(/"/g, '') + '">' +
      '<img class="scard__img" src="' + PHOTO(p.photo, 1200) + '" alt="" loading="lazy" decoding="async"><span class="scard__shade"></span>' +
      '<span class="scard__idx">0' + (i + 1) + '</span><span class="scard__pill">' + p.cat + '</span>' +
      '<span class="scard__stack"><span class="scard__brand" style="display:block">' + p.brand + '</span><span class="scard__name" style="display:block">' + p.name.replace(/&/g, '&amp;') + '</span>' +
      '<span class="scard__chips">' + p.chips.map(function (c) { return '<span>' + c.replace(/"/g, '&quot;') + '</span>'; }).join('') + '</span><span class="scard__price" style="display:block">' + p.price + '</span></span>' +
      '<span class="scard__go"><svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>';
  }).join('');
  spotTrack.insertAdjacentHTML('beforeend', spotHtml);

  var spot = $('spotlight'), spotFrame = $('spotFrame'), spotProg = $('spotProg'), spotFade = $('spotFade');
  var spotS = 1, spotTravel = 0, TRACK_END = 5140 + 80;
  function spotLayout() {
    var vw = root.clientWidth || window.innerWidth, vh = window.innerHeight;
    spotS = vw >= 900 ? vw / 1440 : vw / 860;
    var vu = vw / spotS;
    spotTravel = Math.max(0, TRACK_END - vu);
    spotFrame.style.width = vu + 'px';
    spotFrame.style.transform = 'translateY(' + (-450 * spotS) + 'px) scale(' + spotS + ')';
    spotFrame.style.setProperty('--vu', vu);
    spot.style.height = (vh + spotTravel * spotS) + 'px';
  }
  function spotUpdate() {
    var r = spot.getBoundingClientRect(), range = spot.offsetHeight - window.innerHeight;
    var p = range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    spotTrack.style.transform = 'translateX(' + (-p * spotTravel) + 'px)';
    spotProg.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    spotFade.style.opacity = (clamp(p * 8, 0, 1) * (1 - clamp((p - 0.1) / 0.12, 0, 1))).toFixed(3);
  }

  /* ---------------- Launch: countdown + coupon ---------------- */
  var LAUNCH_END = Date.parse('2027-01-10T23:59:59+05:30');
  var tEls = [$('tD'), $('tH'), $('tM'), $('tS')];
  function tick() {
    var ms = Math.max(0, LAUNCH_END - Date.now()), s = Math.floor(ms / 1000);
    var v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    v.forEach(function (n, i) { var t = (n < 10 ? '0' : '') + n; if (tEls[i].textContent !== t) tEls[i].textContent = t; });
  }
  tick(); setInterval(tick, 1000);

  var coupon = $('coupon'), cTimer;
  coupon.addEventListener('click', function () {
    function done() {}
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('NEXORA10').then(done, done); else done();
  });

  /* ---------------- Partners ---------------- */
  var BRANDS = ['Apple', 'Samsung', 'Sony', 'Dell', 'Lenovo', 'ASUS', 'HP', 'OnePlus', 'Bose', 'Google'];
  var pone = BRANDS.map(function (b) { return '<span class="pbrand" role="button" tabindex="0" data-b="' + b + '">' + b + '</span>' + PLUS; }).join('');
  var ptrack = $('ptrack'); ptrack.innerHTML = pone + pone;
  var hint = $('partnersHint'), curBrand = '';
  function pickBrand(el) {
    var b = el.getAttribute('data-b'); curBrand = curBrand === b ? '' : b;
    Array.prototype.forEach.call(ptrack.querySelectorAll('.pbrand'), function (x) { x.classList.toggle('is-on', curBrand && x.getAttribute('data-b') === curBrand); });
    if (curBrand) setTimeout(function () { location.href = 'shop.html?brand=' + encodeURIComponent(curBrand); }, 250);
    hint.textContent = curBrand ? 'Showing ' + curBrand + '. Tap again to clear.' : 'Tap a brand to filter the catalogue.';
  }
  ptrack.addEventListener('click', function (e) { var t = e.target.closest('.pbrand'); if (t) pickBrand(t); });
  ptrack.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('pbrand')) { e.preventDefault(); pickBrand(e.target); } });

  /* ---------------- Customers ---------------- */
  var CUST = [
    { n: 'Priya Mehta', i: 'P', b: 'SONY WH-1000XM6', t: 'Ordered the XM6 at 11 pm, and it was on my desk before lunch the next day. Seal intact, serial matched Sony’s site.' },
    { n: 'Arjun Sharma', i: 'A', b: 'MAC PRO M4', t: 'I asked support whether the M4 Max was overkill for Lightroom. They talked me down to the Pro and saved me forty thousand.' },
    { n: 'Rahul Verma', i: 'R', b: 'APPLE WATCH SERIES 10', t: 'My watch strap arrived scratched. Replacement shipped the same afternoon — I didn’t even have to send a photo twice.' }
  ];
  var custList = $('custList'), custReview = $('custReview'), custText = $('custText'), custBy = $('custBy');
  var rows = CUST.map(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'crow'; b.setAttribute('role', 'tab');
    b.innerHTML = '<span class="crow__av">' + c.i + '</span><span class="crow__nm">' + c.n + '</span>';
    b.addEventListener('click', function () { showCust(i); });
    custList.appendChild(b); return b;
  });
  var curC = -1;
  function showCust(i, instant) {
    if (i === curC) return; curC = i;
    rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); r.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    function fill() {
      custText.textContent = CUST[i].t;
      custBy.innerHTML = '<i></i><b>' + CUST[i].n.toUpperCase() + '</b><em>&nbsp;&nbsp;·&nbsp;BOUGHT ' + CUST[i].b + '</em>';
    }
    if (instant) { fill(); return; }
    custReview.classList.add('is-fading');
    setTimeout(function () { fill(); custReview.classList.remove('is-fading'); }, 200);
  }
  showCust(0, true);

  /* ---------------- Progress bar + scroll ---------------- */
  var fill = $('progressFill'), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      fill.style.clipPath = 'inset(0 ' + ((1 - p) * 100).toFixed(2) + '% 0 0)';
      reveal(); spotUpdate(); headerUpdate();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { setScale(); spotLayout(); onScroll(); });

  /* ---------------- Reveal on scroll ---------------- */
  (function () {
    var groups = [
      ['.marquees', '.why__left', '#statement', '.stat'],
      ['.depts__title', '.depts__note', '.tile'],
      ['.edit__head', '.tabs', '.edit__panel', '.edit__cta'],
      ['.spot__intro'],
      ['.banner'], ['.trust', '.partners'], ['.cust__inner']
    ];
    var targets = [];
    groups.forEach(function (sels) {
      var k = 0;
      sels.forEach(function (sel) {
        Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
          el.setAttribute('data-reveal', ''); el.style.setProperty('--d', (Math.min(k, 6) * 0.1).toFixed(2) + 's'); k++; targets.push(el);
        });
      });
    });
    if (!('IntersectionObserver' in window) || reduce) return;
    root.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- Go ---------------- */
  navItems[0].classList.add('is-active');
  ring0();
  function ring0() { rings.forEach(function (r) { r.style.transform = 'translateZ(-' + R + 'px) rotateY(0deg)'; }); spinFloor(); setDepth(0); }
  applyText(0); animateIn(false);
  spotLayout(); onScroll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { spotLayout(); onScroll(); });
  requestAnimationFrame(function (t) { last = t; frame(t); });
})();
