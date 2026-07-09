/* Progressive enhancement only — the site works fully without JS. */
(function () {
  'use strict';

  // 1. Nav bar gains a hairline separator + title once you scroll past the hero.
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 24) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // 2. Remember which day was last open on this page (per-page key).
  var days = Array.prototype.slice.call(document.querySelectorAll('details.day'));
  if (days.length) {
    var key = 'openDays:' + location.pathname.split('/').pop();
    var saved;
    try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { saved = null; }
    if (saved && Array.isArray(saved)) {
      days.forEach(function (d, i) { d.open = saved.indexOf(i) !== -1; });
    }
    var persist = function () {
      var open = [];
      days.forEach(function (d, i) { if (d.open) open.push(i); });
      try { localStorage.setItem(key, JSON.stringify(open)); } catch (e) {}
    };
    days.forEach(function (d) { d.addEventListener('toggle', persist); });
  }
})();
