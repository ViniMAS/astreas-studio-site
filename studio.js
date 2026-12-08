// Astreas Studio — petits comportements de l'accueil.
// Tout le contenu reste lisible sans ce script (la classe .js n'est posée que s'il tourne).
(function () {
  var header = document.querySelector('.s-header');
  var btn = document.querySelector('.s-menu-btn');
  var nav = document.getElementById('s-nav');

  // Année du pied de page
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // En-tête : fond translucide et fine bordure dès qu'on fait défiler
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobile : bouton, Échap, clic sur un lien ou hors du menu
  function setMenu(open, focusBack) {
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.s-visually-hidden').textContent = open ? 'Fermer le menu' : 'Menu';
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    if (open) {
      var first = nav.querySelector('a');
      if (first) first.focus();
    } else if (focusBack) {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () {
    setMenu(btn.getAttribute('aria-expanded') !== 'true', false);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  document.addEventListener('click', function (e) {
    if (btn.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) setMenu(false, false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', function (m) {
    if (m.matches) setMenu(false, false);
  });

  // Passage entre pages : le téléphone d'Ignite ne « glisse » que s'il est visible des deux côtés,
  // sinon simple fondu (évite qu'il traverse l'écran depuis une zone hors champ).
  function namePhone() {
    var phone = document.querySelector('.s-phone');
    if (!phone) return;
    var r = phone.getBoundingClientRect();
    var visible = r.bottom > 0 && r.top < window.innerHeight;
    phone.style.viewTransitionName = visible ? 'ignite-phone' : 'none';
  }
  window.addEventListener('pageswap', namePhone);
  window.addEventListener('pagereveal', namePhone);

  // Révélation des sections : une seule fois, puis on arrête d'observer
  var items = document.querySelectorAll('.s-reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px 12% 0px', threshold: 0 }); // révèle juste avant l'arrivée à l'écran : pas d'écran vide en défilant vite
  items.forEach(function (el) { io.observe(el); });
})();
