// Nav highlight
var links = document.querySelectorAll('.site-header nav a');
var navSections = ['work', 'about', 'story', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
function highlightNav() {
  var y = scrollY + innerHeight * 0.38, current = '';
  navSections.forEach(function (s) {
    if (s.getBoundingClientRect().top + scrollY <= y) current = s.id;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
  links.forEach(function (a) {
    var on = a.getAttribute('href') === '#' + current;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
}

// Growing plant: scroll scales the complete seedling up from the ground
var clamp = function (n) { return Math.min(1, Math.max(0, n)); };
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero = document.querySelector('.hero-scroll'), gl = document.querySelector('.gl');
var plantEl = document.querySelector('.plant'), bar = document.querySelector('.progress');
var header = document.querySelector('.site-header'), stageEl = document.querySelector('.stage'), intro = reduced ? 1 : 0;
var bloom = document.querySelectorAll('.bloom .g2'), bc = document.querySelector('.bloom .c'), contact = document.getElementById('contact');
function setDash(el, p) {
  var k = clamp((p - el.dataset.s) / (el.dataset.e - el.dataset.s));
  el.style.strokeDashoffset = 1 - k; el.style.opacity = k > 0 ? 1 : 0;
}
function draw() {
  var r = hero.getBoundingClientRect();
  var p = reduced ? 1 : Math.max(clamp(-r.top / (r.height - innerHeight)), intro);
  gl.style.transform = 'scaleX(' + clamp(p / 0.1) + ')';
  plantEl.style.transform = 'scale(' + (0.24 + 0.76 * p).toFixed(4) + ')';
  var q = reduced ? 1 : clamp((innerHeight - contact.getBoundingClientRect().top) / (innerHeight * 0.5));
  bloom.forEach(function (el) { setDash(el, q); });
  bc.style.opacity = clamp((q - 0.9) / 0.1);
  var sb = document.querySelector('.story-body'), vi = document.querySelector('.vine i');
  var sr = sb.getBoundingClientRect();
  vi.style.height = (reduced ? 100 : clamp((innerHeight * 0.65 - sr.top) / sr.height) * 100) + '%';
  bar.style.transform = 'scaleX(' + clamp(scrollY / (document.documentElement.scrollHeight - innerHeight)) + ')';
  header.classList.toggle('small', scrollY > 60);
  stageEl.classList.toggle('scrolled', scrollY > 30);
  highlightNav();
}
addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
addEventListener('resize', draw);
draw();
if (!reduced) { var t0 = performance.now(); (function tick(t) {
  var k = clamp((t - t0) / 1600); intro = 0.4 * (1 - Math.pow(1 - k, 3)); draw(); if (k < 1) requestAnimationFrame(tick);
})(t0); }

// Plant leans gently toward the pointer (desktop only)
var sway = document.querySelector('.sway');
if (!reduced && matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', function (e) {
    sway.style.transform = 'rotate(' + ((e.clientX / innerWidth - 0.5) * 5).toFixed(2) + 'deg)';
  });
}

// Copy email address with inline confirmation
var copyBtn = document.querySelector('[data-copy]');
if (copyBtn) {
  var copyLabel = copyBtn.querySelector('span'), copyTimer;
  var legacyCopy = function (text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    copyBtn.focus({ preventScroll: true });
    return ok;
  };
  var copyDone = function (ok) {
    copyLabel.textContent = ok ? 'Copied!' : 'Copy failed';
    copyBtn.classList.toggle('copied', ok);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () { copyLabel.textContent = 'Copy address'; copyBtn.classList.remove('copied'); }, 1800);
  };
  copyBtn.addEventListener('click', function () {
    var text = copyBtn.getAttribute('data-copy');
    var fallback = function () { copyDone(legacyCopy(text)); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { copyDone(true); }, fallback);
    else fallback();
  });
}
