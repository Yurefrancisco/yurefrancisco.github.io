(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- tema claro / escuro ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  function paintTheme() {
    var t = root.getAttribute('data-theme');
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#061312' : '#f3faf8');
  }
  function setTheme(t, save) {
    if (!reduce) {
      root.classList.add('theme-anim');
      setTimeout(function () { root.classList.remove('theme-anim'); }, 400);
    }
    root.setAttribute('data-theme', t);
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
    paintTheme();
  }
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var follow = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) {}
      if (saved !== 'light' && saved !== 'dark') setTheme(e.matches ? 'light' : 'dark', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
  }
  paintTheme();

  /* ---------- menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  var links = menu.querySelectorAll('a');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  if ('IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove('is-active'); });
          map[e.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* ---------- barra de progresso da rolagem ---------- */
  var prog = document.querySelector('.scrollbar span');
  var ticking = false;
  function paintProgress() {
    var h = root.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    prog.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paintProgress); }
  }, { passive: true });
  window.addEventListener('resize', paintProgress);
  paintProgress();

  /* ---------- digitação no rótulo do Hero ---------- */
  var tag = document.getElementById('hero-tag');
  if (tag && !reduce) {
    var full = tag.textContent;
    tag.setAttribute('aria-label', full);
    tag.textContent = '';
    var cur = document.createElement('span');
    cur.className = 'cursor';
    cur.setAttribute('aria-hidden', 'true');
    cur.textContent = '|';
    tag.appendChild(cur);
    var i = 0;
    (function type() {
      if (i < full.length) {
        tag.insertBefore(document.createTextNode(full.charAt(i++)), cur);
        setTimeout(type, 45 + Math.random() * 30);
      } else {
        setTimeout(function () { cur.style.opacity = '0'; cur.style.animation = 'none'; }, 2000);
      }
    })();
  }

  /* ---------- tags aparecem uma a uma ---------- */
  document.querySelectorAll('.skill .tags').forEach(function (ul) {
    ul.querySelectorAll('.tag').forEach(function (t, n) { t.style.setProperty('--i', n); });
  });

  /* ---------- entrada em cascata ao rolar ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sib = Array.prototype.slice.call(e.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        setTimeout(function () { e.target.classList.add('visible'); }, Math.max(0, sib.indexOf(e.target)) * 90);
        ro.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { ro.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- brilho que segue o mouse nos cartões ---------- */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    var FX = '.skill,.study,.badge>a,.badge>div,.contact__list li';
    var active = null;
    function clear() {
      if (active) { active.style.removeProperty('--mx'); active.style.removeProperty('--my'); active = null; }
    }
    document.addEventListener('pointermove', function (e) {
      var t = e.target.closest ? e.target.closest(FX) : null;
      if (t !== active) clear();
      if (!t) return;
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      t.style.setProperty('--my', (e.clientY - r.top) + 'px');
      active = t;
    }, { passive: true });
    document.addEventListener('mouseleave', clear);
  }
})();
