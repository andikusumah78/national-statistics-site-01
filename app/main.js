/* DataNusa — router hash dan pengikat kontrol halaman.
   Rute: #/overview, #/population, #/economy, #/health, #/education, #/regions.
   Semua kontrol (tab, pencarian, saring, urut, banding) bekerja tanpa jaringan. */
'use strict';

(function () {
  var app = document.getElementById('app');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  var routes = {
    overview: { title: 'Ringkasan — DataNusa', render: Views.overview },
    population: { title: 'Penduduk — DataNusa', render: Views.population },
    economy: { title: 'Ekonomi — DataNusa', render: Views.economy },
    health: { title: 'Kesehatan — DataNusa', render: Views.health },
    education: { title: 'Pendidikan — DataNusa', render: Views.education },
    regions: { title: 'Daerah — DataNusa', render: Views.regions }
  };

  function currentRoute() {
    var hash = (window.location.hash || '#/overview').replace(/^#\/?/, '');
    return routes[hash] ? hash : 'overview';
  }

  function render() {
    var key = currentRoute();
    document.title = routes[key].title;
    app.innerHTML = routes[key].render();
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-route') === key;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    bindControls();
    window.scrollTo(0, 0);
  }

  function bindControls() {
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (btn) {
      btn.addEventListener('click', function () {
        Views.setEconomyTab(btn.getAttribute('data-tab'));
        render();
      });
    });
    var search = document.getElementById('region-search');
    if (search) {
      search.addEventListener('input', function () {
        Views.setRegionQuery(search.value);
        render();
        var again = document.getElementById('region-search');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    var island = document.getElementById('region-island');
    if (island) island.addEventListener('change', function () { Views.setRegionIsland(island.value); render(); });
    Array.prototype.forEach.call(document.querySelectorAll('.sort'), function (btn) {
      btn.addEventListener('click', function () { Views.setRegionSort(btn.getAttribute('data-sort')); render(); });
    });
    var cmpA = document.getElementById('cmp-a');
    if (cmpA) cmpA.addEventListener('change', function () { Views.setCompare('a', cmpA.value); render(); });
    var cmpB = document.getElementById('cmp-b');
    if (cmpB) cmpB.addEventListener('change', function () { Views.setCompare('b', cmpB.value); render(); });
  }

  window.addEventListener('hashchange', render);
  render();
})();
