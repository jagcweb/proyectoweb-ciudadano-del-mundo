/* ===========================================================
   TEMPLATE BASE — restaurantes — interacciones

   Este archivo normalmente NO hace falta tocarlo: es igual en todas las
   landings de restaurante. Solo cambiar si el negocio necesita algo
   distinto (por ejemplo, más filtros de carta con lógica propia).

   El scroll se agrupa en requestAnimationFrame y solo se escribe en el DOM
   cuando el estado cambia de verdad: hacerlo en cada evento provoca un
   recalculo de estilos continuo y la pagina va a tirones.
   =========================================================== */

(function () {
  'use strict';

  /* ---------- Barra fija y botones flotantes ---------- */
  var nav = document.getElementById('nav');
  var fab = document.querySelector('.fab');

  var ticking = false;
  var stuck = null;
  var fabShown = null;

  function onFrame() {
    ticking = false;
    var y = window.scrollY;

    var nowStuck = y > 40;
    if (nowStuck !== stuck) {
      stuck = nowStuck;
      nav.classList.toggle('is-stuck', nowStuck);
    }

    var nowFab = y > 500;
    if (nowFab !== fabShown) {
      fabShown = nowFab;
      fab.classList.toggle('is-visible', nowFab);
    }
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onFrame);
  }, { passive: true });

  onFrame();

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById('navBurger');
  var links = document.getElementById('navLinks');

  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Filtro de la carta ---------- */
  var tabs = document.getElementById('tabs');
  var cats = document.querySelectorAll('.menu__cat');

  if (tabs) {
    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('.tab');
      if (!btn) return;

      var cat = btn.dataset.cat;

      tabs.querySelectorAll('.tab').forEach(function (t) {
        var on = t === btn;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });

      cats.forEach(function (c) {
        c.hidden = !(cat === 'todo' || c.dataset.cat === cat);
      });
    });
  }

  /* ---------- Botón subir arriba ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Año del footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
