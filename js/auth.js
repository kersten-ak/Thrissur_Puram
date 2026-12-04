/* Shared client-side logic for signin.html and signup.html.
   NOTE: There is no real backend. Forms are validated in the browser only and
   "submit" simulates a request, then shows a success state. Nothing is stored or sent. */
(function () {
  var form = document.getElementById('authForm');
  if (!form) return;
  var isSignup = form.dataset.mode === 'signup';
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function field(name) { return form.elements[name]; }
  function setError(input, msg) {
    var wrap = input.closest('.field');
    wrap.classList.toggle('invalid', !!msg);
    wrap.querySelector('.error').textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function strength(p) {
    var s = 0;
    if (p.length >= 8) s++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p) || p.length >= 14) s++;
    return s;
  }
  var rules = {
    name: function (v) { return v.trim().length < 2 ? 'Enter your full name' : ''; },
    email: function (v) { return !v.trim() ? 'Email is required' : !emailRe.test(v.trim()) ? 'Enter a valid email address' : ''; },
    phone: function (v) { return !/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? 'Enter a valid 10-digit mobile number' : ''; },
    password: function (v) {
      if (!v) return 'Password is required';
      if (isSignup && strength(v) < 2) return 'Use 8+ characters with letters and numbers';
      if (!isSignup && v.length < 6) return 'Password must be at least 6 characters';
      return '';
    },
    confirm: function (v) { return v !== field('password').value ? 'Passwords do not match' : ''; },
    terms: function () { return field('terms').checked ? '' : 'Please accept the terms to continue'; }
  };

  Array.prototype.forEach.call(form.querySelectorAll('input'), function (inp) {
    var rule = rules[inp.name];
    if (!rule) return;
    inp.addEventListener('blur', function () { if (inp.value || inp.type === 'checkbox') setError(inp, rule(inp.value)); });
    inp.addEventListener('input', function () {
      if (inp.closest('.field').classList.contains('invalid')) setError(inp, rule(inp.value));
      if (inp.name === 'password' && isSignup) meter(inp.value);
      if (inp.name === 'password' && isSignup && field('confirm').value) setError(field('confirm'), rules.confirm(field('confirm').value));
    });
    inp.addEventListener('change', function () { if (inp.type === 'checkbox') setError(inp, rule()); });
  });

  var colors = ['#ff7a8a', '#ffb066', '#f5e06e', '#6ee7a8'], labels = ['Too weak', 'Weak', 'Okay', 'Strong'];
  function meter(v) {
    var bars = document.querySelectorAll('.meter i'), lbl = document.getElementById('meterLabel');
    if (!bars.length) return;
    var s = v ? Math.max(1, strength(v)) : 0;
    bars.forEach(function (b, i) { b.style.background = i < s ? colors[s - 1] : ''; });
    lbl.textContent = v ? labels[s - 1] : 'Use 8+ characters with upper & lower case, numbers and a symbol';
  }

  document.querySelectorAll('.toggle').forEach(function (t) {
    t.addEventListener('click', function () {
      var inp = document.getElementById(t.dataset.target), show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      t.textContent = show ? 'Hide' : 'Show';
      t.setAttribute('aria-pressed', show);
    });
  });

  document.querySelectorAll('.social button').forEach(function (b) {
    b.addEventListener('click', function () { done('Signed in with ' + b.dataset.provider); });
  });

  function done(msg) {
    form.style.display = 'none';
    document.querySelectorAll('.pre-success').forEach(function (n) { n.style.display = 'none'; });
    var s = document.getElementById('success');
    if (msg) s.querySelector('p').textContent = msg + ' (demo only, no account was created).';
    s.classList.add('show');
    s.querySelector('h2').focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, first = null;
    Array.prototype.forEach.call(form.querySelectorAll('input'), function (inp) {
      var rule = rules[inp.name];
      if (!rule) return;
      if (!setError(inp, rule(inp.value))) { ok = false; first = first || inp; }
    });
    if (!ok) { first.focus(); return; }
    var btn = form.querySelector('.btn'), orig = btn.textContent;
    btn.disabled = true; btn.textContent = 'Please wait…';
    setTimeout(function () { btn.disabled = false; btn.textContent = orig; done(); }, 900); // simulated request
  });
})();
