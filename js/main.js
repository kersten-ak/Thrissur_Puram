/* Nexora. Behaviour: 3D hero carousel, marquees, scroll reveal, progress bar, department tiles */
(function () {
  'use strict';

  var PHOTO = function (id, w) {
    return 'https://images.unsplash.com/' + id + '?w=' + (w || 900) + '&q=80&fm=jpg';
  };

  var CATS = [
    { name: 'Smartphones',  color: '#b9a4f5', head: 'Pocket-sized flagship',     sub: 'Flagship cameras, titanium frames, all-day silicon.',   photo: 'photo-1480694313141-fce5e697ee25', count: 6, icon: 'phone' },
    { name: 'Laptops',      color: '#7cc4f8', head: 'Silicon that thinks faster', sub: 'Workstation power that still fits in a backpack.',      photo: 'photo-1515803171005-2d5e90f7b4d3', count: 2, icon: 'laptop' },
    { name: 'Headphones',   color: '#ffd94a', head: 'Silence, engineered',        sub: 'Quiet when you want it. Details when you need it.',     photo: 'photo-1520170350707-b2da59970118', count: 5, icon: 'headphones' },
    { name: 'Smartwatches', color: '#5be08a', head: 'Time, reimagined',           sub: 'Health sensors and notifications, on your wrist.',      photo: 'photo-1579586337278-3befd40fd17a', count: 2, icon: 'watch' },
    { name: 'Tablets',      color: '#ff8fc7', head: 'Canvas meets compute',       sub: 'A sketchbook, a studio and a second screen.',           photo: 'photo-1542751110-97427bbecf20',    count: 2, icon: 'tablet' },
    { name: 'Accessories',  color: '#2ec4b6', head: 'Details that matter',        sub: 'Chargers, cables and everything in between.',           photo: 'photo-1572721546624-05bf65ad7679', count: 7, icon: 'plug' }
  ];

  var ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.2h2"/>',
    laptop: '<rect x="4.5" y="5" width="15" height="11" rx="1.6"/><path d="M2.5 19.5h19"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.6"/><rect x="17" y="14" width="4" height="6.5" rx="1.6"/>',
    watch: '<rect x="7" y="6.5" width="10" height="11" rx="3"/><path d="M9 6.5 9.8 2.8h4.4L15 6.5M9 17.5l.8 3.7h4.4l.8-3.7"/>',
    tablet: '<rect x="5" y="3" width="14" height="18" rx="2.2"/><path d="M11 18h2"/>',
    plug: '<path d="M9 2.5v5M15 2.5v5M6 7.5h12v3.5a6 6 0 0 1-12 0z M12 17v4.5"/>'
  };
  var icon = function (name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  };

  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  var N = CATS.length;
  var DURATION = 6000;

  /* ------------------------------------------------------------------
     Layout scale (design is 1920 wide)
     ------------------------------------------------------------------ */
  function setScale() {
    var w = root.clientWidth || window.innerWidth;
    var s = w >= 900 ? w / 1920 : 1;
    root.style.setProperty('--s', s.toFixed(5));
    root.style.setProperty('--m', (Math.min(w, 600) / 1100).toFixed(5));
    root.style.setProperty('--H', Math.max(1080, Math.round(window.innerHeight / (w / 1920))) + 'px');
  }
  setScale();
  window.addEventListener('resize', function () { setScale(); onScroll(); });

  /* ------------------------------------------------------------------
     Hero: build the cylinder ring (6 cards x 6 strips)
     ------------------------------------------------------------------ */
  var rings = Array.prototype.slice.call(document.querySelectorAll('[data-ring]'));
  function buildRing(ring) {
    var frag = document.createDocumentFragment();
    CATS.forEach(function (c, ci) {
      for (var k = 0; k < 6; k++) {
        var slot = document.createElement('div');
        slot.className = 'slot';
        slot.style.transform = 'rotateY(' + (ci * 60 - 20 + k * 8) + 'deg)';
        var strip = document.createElement('div');
        strip.className = 'strip';
        var face = document.createElement('div');
        face.className = 'face';
        face.style.left = (-k * 69) + 'px';
        face.style.setProperty('--c', c.color);
        var photo = document.createElement('div');
        photo.className = 'face__photo';
        photo.style.setProperty('--img', 'url("' + PHOTO(c.photo, 900) + '")');
        face.appendChild(photo);
        strip.appendChild(face);
        slot.appendChild(strip);
        frag.appendChild(slot);
      }
    });
    ring.appendChild(frag);
  }
  rings.forEach(buildRing);

  /* Category nav */
  var catnav = $('catnav');
  var navItems = CATS.map(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'catnav__item';
    b.style.left = (i * 240) + 'px';
    b.innerHTML = '<span class="catnav__track"><span class="catnav__fill"></span></span>' +
      '<span class="catnav__num">0' + (i + 1) + '</span><span class="catnav__name">' + c.name + '</span>';
    b.addEventListener('click', function () { go(i, true); });
    catnav.appendChild(b);
    return b;
  });
  var fills = navItems.map(function (b) { return b.querySelector('.catnav__fill'); });
  if (window.matchMedia('(max-width: 899px)').matches) {
    navItems.forEach(function (b) { b.style.left = ''; });
  }
  window.matchMedia('(max-width: 899px)').addEventListener('change', function (e) {
    navItems.forEach(function (b, i) { b.style.left = e.matches ? '' : (i * 240) + 'px'; });
  });

  /* ------------------------------------------------------------------
     Hero: state, text change animation, auto-advance
     ------------------------------------------------------------------ */
  var idx = 0;
  var angle = 0;            // cumulative ring angle (so we always take the short way round)
  var elapsed = 0;
  var changeToken = 0;

  var elLabel = $('heroLabel'), elHead = $('heroHeadline'), elSub = $('heroSub'),
      elCta = $('heroCta'), elShopText = $('shopText');
  var textEls = [elLabel, elHead, elSub, elCta];

  function applyText(i) {
    var c = CATS[i];
    elLabel.textContent = '0' + (i + 1) + ' — ' + c.name.toUpperCase();
    elHead.textContent = c.head;
    elSub.textContent = c.sub;
    elShopText.textContent = 'Shop ' + c.name;
  }

  function animateIn() {
    textEls.forEach(function (el, k) {
      el.animate(
        [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 600, delay: k * 80, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'backwards' }
      );
    });
  }

  function go(i, user) {
    i = (i + N) % N;
    if (i === idx && user) { elapsed = 0; return; }
    var token = ++changeToken;
    var prev = idx;
    idx = i;
    elapsed = 0;

    // ring: shortest rotation
    var delta = ((i - prev) % N + N) % N;
    if (delta > N / 2) delta -= N;
    angle -= delta * 60;
    rings.forEach(function (r) { r.style.transform = 'rotateY(' + angle + 'deg)'; });

    root.style.setProperty('--accent', CATS[i].color);
    navItems.forEach(function (b, k) { b.classList.toggle('is-active', k === i); fills[k].style.transform = 'scaleX(0)'; });
    if (window.matchMedia('(max-width: 899px)').matches) {
      navItems[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }

    // old texts slide out, new ones slide in with a stagger
    var outs = textEls.map(function (el) {
      return el.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-16px)' }],
        { duration: 250, easing: 'ease-in', fill: 'forwards' }).finished;
    });
    Promise.all(outs).then(function () {
      if (token !== changeToken) return;
      applyText(i);
      textEls.forEach(function (el) { el.getAnimations().forEach(function (a) { a.cancel(); }); });
      animateIn();
    });
  }

  /* 3D hover: the scene tilts and drifts toward the pointer (rotateY 8deg, rotateX 5deg, up to 20px), eased.
     When the pointer is below the ring, the ring lifts on that side. */
  var tilts = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
  var scene = $('scene'), hero = $('top');
  var tx = 0, ty = 0, cx = 0, cy = 0, lt = 0, lc = 0;
  var wide = window.matchMedia('(min-width: 900px)');
  window.addEventListener('mousemove', function (e) {
    var r = hero.getBoundingClientRect();
    if (!wide.matches || e.clientY < r.top || e.clientY > r.bottom) return;
    var s = r.width / 1920;
    var oy = r.top + ((r.height / s - 1080) / 2) * s;           // top of the 1080px scene area
    var nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + 1250 * s)) / (960 * s)));
    var ny = Math.max(-1, Math.min(1, (e.clientY - (oy + 500 * s)) / (540 * s)));
    tx = nx; ty = ny;
    lt = (e.clientY - oy) / s > 715 ? 1 : 0;
  });
  hero.addEventListener('mouseleave', function () { tx = 0; ty = 0; lt = 0; });

  /* Magnetic shop button */
  function magnetic(el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      var clamp = function (v) { return Math.max(-12, Math.min(12, v)); };
      el.style.transition = 'transform 0.15s ease-out';
      el.style.transform = 'translate(' + clamp(dx * 0.3) + 'px,' + clamp(dy * 0.3) + 'px)';
    });
    el.addEventListener('mouseleave', function () {
      el.style.transition = '';
      el.style.transform = '';
    });
  }
  magnetic($('shopBtn'));
  magnetic($('browseAll'));

  /* Frame loop: parallax easing + auto-advance progress */
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(now - last, 100);
    last = now;
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    lc += (lt - lc) * 0.08;
    var tf = 'translate(' + (cx * 20).toFixed(2) + 'px,' + (cy * 20).toFixed(2) + 'px) rotateX(' + (-cy * 5).toFixed(3) + 'deg) rotateY(' + (cx * 8).toFixed(3) + 'deg)';
    for (var q = 0; q < tilts.length; q++) tilts[q].style.transform = tf;
    scene.style.setProperty('--lift', lc.toFixed(3));
    if (!document.hidden) {
      elapsed += dt;
      if (elapsed >= DURATION) go(idx + 1);
      fills[idx].style.transform = 'scaleX(' + Math.min(elapsed / DURATION, 1).toFixed(4) + ')';
    }
    requestAnimationFrame(frame);
  }

  /* Keyboard arrows + swipe */
  window.addEventListener('keydown', function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') go(idx + 1, true);
    if (e.key === 'ArrowLeft') go(idx - 1, true);
  });
  var sx = null;
  hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var d = e.changedTouches[0].clientX - sx;
    sx = null;
    if (Math.abs(d) > 50) go(idx + (d < 0 ? 1 : -1), true);
  }, { passive: true });

  /* ------------------------------------------------------------------
     Marquees (list rendered twice, translated by -50%)
     ------------------------------------------------------------------ */
  var PHRASES = ['Ships in 24 hours', 'No cost EMI on cards', 'Sealed manufacturer warranty',
    'Free express delivery over ₹5000', '7 days replacement', 'Genuine serial number'];
  var PLUS = '<svg class="marquee__plus" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 0c1.6 13 11 22.4 24 24-13 1.6-22.4 11-24 24C22.4 35 13 25.6 0 24 13 22.4 22.4 13 24 0Z" fill="#2B59FF"/></svg>';
  Array.prototype.forEach.call(document.querySelectorAll('[data-marquee]'), function (track) {
    var start = parseInt(track.getAttribute('data-marquee'), 10) || 0;
    var one = '';
    for (var i = 0; i < PHRASES.length; i++) {
      one += '<span class="marquee__item">' + PHRASES[(start + i) % PHRASES.length] + '</span>' + PLUS;
    }
    track.innerHTML = one + one;
  });

  /* ------------------------------------------------------------------
     Why Nexora: scroll-scrubbed word reveal
     ------------------------------------------------------------------ */
  var statement = $('statement');
  var words = statement.textContent.trim().split(/\s+/);
  statement.setAttribute('aria-label', words.join(' '));
  statement.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + w + '</span>'; }).join(' ');
  var wordEls = statement.querySelectorAll('.w');
  var lit = -1;

  function reveal() {
    var vh = window.innerHeight;
    var top = statement.getBoundingClientRect().top;
    var p = (vh * 0.85 - top) / (vh * 0.5);
    p = Math.max(0, Math.min(1, p));
    var n = Math.round(p * wordEls.length);
    if (n === lit) return;
    for (var i = 0; i < wordEls.length; i++) wordEls[i].classList.toggle('on', i < n);
    lit = n;
  }

  /* ------------------------------------------------------------------
     Scroll progress bar
     ------------------------------------------------------------------ */
  var fill = $('progressFill');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.style.clipPath = 'inset(0 ' + ((1 - p) * 100).toFixed(2) + '% 0 0)';
      reveal();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------
     Departments bento
     ------------------------------------------------------------------ */
  var ARROW = '<svg viewBox="0 0 26 26" fill="none" stroke="#0B0B0F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19 19 7M9 7h10v10"/></svg>';
  var CLASSES = ['tile--phone', 'tile--wide', 'tile--wide', 'tile--third', 'tile--third', 'tile--third'];
  $('bento').innerHTML = CATS.map(function (c, i) {
    return '<a class="tile ' + CLASSES[i] + '" href="#' + c.name.toLowerCase() + '" aria-label="' + c.name + ', ' + c.count + ' devices">' +
      '<img class="tile__img" src="' + PHOTO(c.photo, 1200) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="tile__shade"></span>' +
      '<span class="tile__icon">' + icon(c.icon) + '</span>' +
      '<span class="tile__go">' + ARROW + '</span>' +
      '<span class="tile__num">0' + (i + 1) + '</span>' +
      '<span class="tile__label"><span class="tile__count">' + c.count + ' devices</span>' +
      '<span class="tile__name">' + c.name + '</span></span></a>';
  }).join('');

  /* ------------------------------------------------------------------
     The Edit: tab switcher (sliding black pill) + panel
     ------------------------------------------------------------------ */
  var tabsEl = $('editTabs'), pill = $('tabsPill'), panel = $('editPanel');
  var tabBtns = Array.prototype.slice.call(tabsEl.querySelectorAll('.tabs__btn'));
  function movePill() {
    var a = tabsEl.querySelector('.is-active');
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  function selectTab(b, focus) {
    tabBtns.forEach(function (t) {
      var on = t === b;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', b.id);
    movePill();
    if (focus) b.focus();
    // swap the panel (same empty state for every tab, for now)
    panel.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 350, easing: 'ease-out' });
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { selectTab(b); });
    b.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); e.stopPropagation(); selectTab(tabBtns[(i + n + tabBtns.length) % tabBtns.length], true); }
    });
  });
  var pillBase = pill.style.transition;
  pill.style.transition = 'none';
  movePill();
  requestAnimationFrame(function () { pill.style.transition = pillBase; });
  window.addEventListener('resize', function () { pill.style.transition = 'none'; movePill(); requestAnimationFrame(function () { pill.style.transition = pillBase; }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { pill.style.transition = 'none'; movePill(); requestAnimationFrame(function () { pill.style.transition = pillBase; }); });

  /* ------------------------------------------------------------------
     Scroll reveal: fade in + slide up, staggered within a section.
     The hero is excluded (it has its own animations).
     ------------------------------------------------------------------ */
  (function () {
    var groups = [
      ['.marquees', '.why__left', '#statement', '.stat'],
      ['.depts__title', '.depts__note', '.tile'],
      ['.edit__head', '.tabs', '.edit__panel', '.edit__cta']
    ];
    var targets = [];
    groups.forEach(function (sels) {
      var k = 0;
      sels.forEach(function (sel) {
        Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
          el.setAttribute('data-reveal', '');
          el.style.setProperty('--d', (Math.min(k, 6) * 0.1).toFixed(2) + 's');
          k++;
          targets.push(el);
        });
      });
    });
    if (!('IntersectionObserver' in window)) return;
    root.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------
     Go
     ------------------------------------------------------------------ */
  navItems[0].classList.add('is-active');
  applyText(0);
  animateIn();
  onScroll();
  requestAnimationFrame(function (t) { last = t; frame(t); });
})();
