(function () {
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sib = Array.prototype.slice.call(e.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        setTimeout(function () { e.target.classList.add('visible'); }, sib.indexOf(e.target) * 80);
        ro.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { ro.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }
})();
