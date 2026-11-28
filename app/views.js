/* DataNusa — halaman-halaman situs, dirender dari DATA.
   Setiap halaman menampilkan sumber + tahun pada tiap angka. */
'use strict';

var Views = (function () {
  function card(item) {
    return '<article class="kpi"><p class="kpi-label">' + Charts.esc(item.label) + '</p>' +
      '<p class="kpi-value">' + Charts.esc(item.value) + '</p>' +
      '<p class="kpi-sub">' + Charts.esc(item.sub) + '</p>' +
      '<p class="kpi-src">Sumber: ' + Charts.esc(item.source) + '</p></article>';
  }

  function sectionHead(title, intro, source) {
    return '<header class="page-head"><h1>' + title + '</h1><p>' + intro + '</p>' +
      (source ? '<p class="page-src">Sumber data: ' + source + '</p>' : '') + '</header>';
  }

  function chartBox(title, note, inner) {
    return '<section class="chart-box"><h2>' + title + '</h2><p class="chart-note">' + note + '</p>' + inner + '</section>';
  }

  function overview() {
    var cards = DATA.overview.map(card).join('');
    var growth = Charts.lineChart(DATA.growth, { label: 'Pertumbuhan ekonomi Indonesia 2019 sampai 2024' });
    var poverty = Charts.lineChart(DATA.poverty, { label: 'Tingkat kemiskinan Indonesia 2019 sampai 2024' });
    var facts = DATA.facts.map(function (f) {
      return '<li><span>' + Charts.esc(f.label) + '</span><strong>' + Charts.esc(f.value) + '</strong>' +
        '<em>' + Charts.esc(f.source) + '</em></li>';
    }).join('');
    return sectionHead('Indonesia dalam angka',
        'Gambaran ringkas Indonesia: penduduk, ekonomi, kemiskinan, dan kualitas hidup — ' +
        'semua angka di halaman ini berasal dari publikasi resmi dan mencantumkan sumber serta tahunnya.',
        'Badan Pusat Statistik (BPS), 2024') +
      '<div class="kpi-grid">' + cards + '</div>' +
      '<div class="chart-grid">' +
      chartBox('Pertumbuhan ekonomi, 2019–2024', 'PDB tumbuh 5,03% pada 2024 setelah kontraksi pandemi 2020.', growth) +
      chartBox('Tingkat kemiskinan, 2019–2024', 'Kemiskinan September 2024 mencapai 8,57% — terendah sejak data kemiskinan dicatat.', poverty) +
      '</div>' +
      '<section class="facts"><h2>Sekilas Indonesia</h2><ul class="fact-list">' + facts + '</ul>' +
      '<p class="fineprint">Angka penduduk dan PDB mengacu pada publikasi BPS 2024. ' +
      'Jelajahi halaman lain untuk rincian penduduk, ekonomi, kesehatan, pendidikan, dan perbandingan antardaerah.</p></section>';
  }

  function population() {
    var trend = [
      { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
      { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
      { year: 2024, value: 281.6 }
    ];
    var islands = DATA.islands.map(function (d) {
      return { name: d.name, value: d.population };
    }).sort(function (a, b) { return b.value - a.value; });
    var donut = Charts.donutChart(
      DATA.ageGroups.map(function (d) { return { name: d.name, value: d.share }; }),
      { label: 'Penduduk menurut kelompok umur, 2024' });
    return sectionHead('Penduduk',
        '281,6 juta jiwa pada pertengahan 2024 — negara keempat terpadat di dunia. ' +
        'Lebih dari separuh penduduk tinggal di Jawa, dan hampir 7 dari 10 penduduk berada pada usia kerja.',
        'BPS, 2024') +
      '<div class="chart-grid">' +
      chartBox('Jumlah penduduk, 2020–2024 (juta jiwa)',
        'Sensus Penduduk 2020 mencatat 270,2 juta jiwa; proyeksi pertengahan 2024 mencapai 281,6 juta jiwa.', Charts.lineChart(trend, { label: 'Jumlah penduduk Indonesia 2020 sampai 2024' })) +
      chartBox('Penduduk menurut kelompok umur, 2024',
        'Bonus demografi: 69,0% penduduk berusia 15–64 tahun.', donut) +
      '</div>' +
      chartBox('Penduduk menurut pulau, 2024 (juta jiwa)',
        'Jawa menampung 55,7% penduduk; Maluku dan Papua 3,3%. Angka dibulatkan ke 0,1 juta jiwa.',
        Charts.barChart(islands, { label: 'Penduduk menurut pulau 2024', unit: ' jt' })) +
      '<section class="facts"><h2>Catatan demografi</h2><ul class="fact-list">' +
      '<li><span>Usia median</span><strong>30,7 tahun</strong><em>BPS, 2024</em></li>' +
      '<li><span>Rasio jenis kelamin</span><strong>101,4</strong><em>BPS, 2024</em></li>' +
      '<li><span>Kepadatan penduduk</span><strong>148 jiwa/km²</strong><em>BPS, 2024</em></li>' +
      '<li><span>Laju pertumbuhan penduduk</span><strong>1,04% per tahun</strong><em>BPS, 2024</em></li>' +
      '</ul><p class="fineprint">Laju pertumbuhan penduduk dihitung dari proyeksi pertengahan tahun BPS 2023–2024.</p></section>';
  }

  var economyTab = 'growth';
  function economy() {
    var tabs = [
      { id: 'growth', label: 'Pertumbuhan PDB' },
      { id: 'inflation', label: 'Inflasi' },
      { id: 'trade', label: 'Perdagangan & kerja' }
    ].map(function (t) {
      return '<button type="button" class="tab' + (economyTab === t.id ? ' active' : '') +
        '" data-tab="' + t.id + '" aria-pressed="' + (economyTab === t.id) + '">' + t.label + '</button>';
    }).join('');
    var panel = '';
    if (economyTab === 'growth') {
      panel = chartBox('Pertumbuhan ekonomi, 2019–2024 (% y-on-y)',
        'Ekonomi tumbuh 5,03% pada 2024; PDB atas dasar harga berlaku Rp22.139 triliun, PDB per kapita Rp78,6 juta.',
        Charts.lineChart(DATA.growth, { label: 'Pertumbuhan ekonomi 2019 sampai 2024' }));
    } else if (economyTab === 'inflation') {
      panel = chartBox('Inflasi, 2019–2024 (% y-on-y)',
        'Inflasi 2024 sebesar 1,57% — terendah dalam enam tahun terakhir dan di dalam sasaran 2,5% ± 1%.',
        Charts.lineChart(DATA.inflation, { label: 'Inflasi 2019 sampai 2024' }));
    } else {
      panel = '<div class="kpi-grid">' + DATA.trade.map(card).join('') + '</div>' +
        '<p class="fineprint">Ekspor 2024 mencapai US$264,7 miliar dan impor US$233,7 miliar, ' +
        'sehingga neraca perdagangan surplus US$31,0 miliar (BPS, 2024).</p>';
    }
    var sectors = DATA.gdpSectors.map(function (d) {
      return { name: d.name, value: d.share };
    });
    return sectionHead('Ekonomi',
        'Ekonomi terbesar di Asia Tenggara: PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. ' +
        'Industri pengolahan menjadi penyumbang terbesar terhadap PDB.',
        'BPS, 2024') +
      '<div class="tabs" role="tablist">' + tabs + '</div><div id="economy-panel">' + panel + '</div>' +
      chartBox('Kontribusi sektor terhadap PDB, 2024 (% dari PDB)',
        'Lima sektor teratas menyumbang lebih dari 62% PDB. “Sektor lainnya” menggabungkan 10 lapangan usaha sisanya.',
        Charts.barChart(sectors, { label: 'Kontribusi sektor terhadap PDB 2024', unit: '%', decimals: 2 })) +
      '<section class="facts"><h2>Tenaga kerja</h2><ul class="fact-list">' +
      '<li><span>Tingkat pengangguran terbuka</span><strong>4,91%</strong><em>BPS, Sakernas Agu 2024</em></li>' +
      '<li><span>Angkatan kerja</span><strong>152,1 jt jiwa</strong><em>BPS, Sakernas Agu 2024</em></li>' +
      '<li><span>Penduduk bekerja</span><strong>144,6 jt jiwa</strong><em>BPS, Sakernas Agu 2024</em></li>' +
      '<li><span>Pekerja informal</span><strong>59,2%</strong><em>BPS, Sakernas Agu 2024</em></li>' +
      '</ul></section>';
  }

  function setEconomyTab(id) { economyTab = id; }

  function health() {
    return sectionHead('Kesehatan',
        'Angka harapan hidup mencapai 74,23 tahun pada 2024. Stunting balita turun ke 19,8%, ' +
        'namun masih menjadi pekerjaan rumah besar bagi pembangunan manusia Indonesia.',
        'BPS 2024; Kemenkes / SKI 2024; BPJS Kesehatan 2024') +
      '<div class="kpi-grid">' + DATA.health.map(card).join('') + '</div>' +
      '<section class="facts"><h2>Apa artinya</h2>' +
      '<p class="explain">Angka harapan hidup naik seiring membaiknya layanan kesehatan dasar. ' +
      'Prevalensi stunting 19,8% (2024) berarti hampir satu dari lima balita mengalami gangguan tumbuh kembang — ' +
      'indikator yang dipantau pemerintah lewat Survei Kesehatan Indonesia. ' +
      'Cakupan Jaminan Kesehatan Nasional (JKN) mencapai sekitar 98% penduduk pada 2024.</p>' +
      '<p class="fineprint">Angka kematian ibu 189 per 100.000 kelahiran hidup mengacu pada Sensus Penduduk 2020 (BPS).</p></section>';
  }

  function education() {
    return sectionHead('Pendidikan',
        'Rata-rata lama sekolah 9,05 tahun dan harapan lama sekolah 13,21 tahun pada 2024. ' +
        'Angka melek huruf penduduk usia 15 tahun ke atas mencapai 96,36%.',
        'BPS, 2024; Kemenkeu, APBN 2024') +
      '<div class="kpi-grid">' + DATA.education.map(card).join('') + '</div>' +
      '<section class="facts"><h2>Apa artinya</h2>' +
      '<p class="explain">Harapan lama sekolah 13,21 tahun berarti anak usia 7 tahun diperkirakan menempuh pendidikan ' +
      'hingga jenjang SMA. Anggaran pendidikan 2024 sebesar Rp665 triliun memenuhi mandat 20% dari APBN. ' +
      'Tantangan utamanya bukan lagi akses, melainkan mutu: rata-rata lama sekolah 9,05 tahun setara kelas 9 — ' +
      'di bawah target wajib belajar 12 tahun.</p>' +
      '<p class="fineprint">Angka melek huruf dan lama sekolah bersumber dari Susenas dan publikasi IPM BPS 2024.</p></section>';
  }

  var regionQuery = '', regionIsland = 'Semua', regionSort = 'pop', regionSortDir = -1;
  var compareA = 'Jawa Barat', compareB = 'DKI Jakarta';

  function sortedProvinces() {
    var list = DATA.provinces.filter(function (p) {
      var q = regionQuery.trim().toLowerCase();
      var okQ = !q || p.name.toLowerCase().indexOf(q) !== -1;
      var okI = regionIsland === 'Semua' || p.island === regionIsland;
      return okQ && okI;
    });
    var dir = regionSortDir;
    list.sort(function (a, b) {
      if (regionSort === 'name') return dir * a.name.localeCompare(b.name, 'id');
      if (regionSort === 'island') return dir * a.island.localeCompare(b.island, 'id');
      return dir * (a.pop - b.pop);
    });
    return list;
  }

  function regions() {
    var total = DATA.provinces.reduce(function (a, p) { return a + p.pop; }, 0);
    var list = sortedProvinces();
    var rows = list.map(function (p, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + Charts.esc(p.name) + '</td><td>' +
        Charts.esc(p.island) + '</td><td class="num">' + Charts.fmt(p.pop, 1) + '</td>' +
        '<td class="num">' + Charts.fmt((p.pop / total) * 100, 1) + '%</td></tr>';
    }).join('');
    var islands = ['Semua'].concat(DATA.islands.map(function (d) { return d.name; }));
    var options = islands.map(function (n) {
      return '<option value="' + Charts.esc(n) + '"' + (regionIsland === n ? ' selected' : '') + '>' + Charts.esc(n) + '</option>';
    }).join('');
    function compareOptions(selected) {
      return DATA.provinces.map(function (p) {
        return '<option value="' + Charts.esc(p.name) + '"' + (p.name === selected ? ' selected' : '') + '>' + Charts.esc(p.name) + '</option>';
      }).join('');
    }
    var a = DATA.provinces.filter(function (p) { return p.name === compareA; })[0];
    var b = DATA.provinces.filter(function (p) { return p.name === compareB; })[0];
    var top = DATA.provinces.slice().sort(function (x, y) { return y.pop - x.pop; }).slice(0, 10)
      .map(function (p) { return { name: p.name, value: p.pop }; });
    var cmpBar = '';
    if (a && b) {
      var max = Math.max(a.pop, b.pop);
      cmpBar = '<div class="compare-bars">' +
        [['A', a], ['B', b]].map(function (pair) {
          var p = pair[1];
          var pct = Math.round((p.pop / max) * 100);
          return '<div class="compare-row"><span class="compare-name">' + Charts.esc(p.name) + '</span>' +
            '<div class="compare-track"><div class="compare-fill ' + (pair[0] === 'A' ? 'fill-a' : 'fill-b') +
            '" style="width:' + pct + '%"></div></div>' +
            '<strong>' + Charts.fmt(p.pop, 1) + ' jt (' + Charts.fmt((p.pop / total) * 100, 1) + '%)</strong></div>';
        }).join('') + '</div>' +
        '<p class="fineprint">' + Charts.esc(a.name) + ' berpenduduk ' +
        Charts.fmt(a.pop / b.pop, 1) + ' kali ' + Charts.esc(b.name) + '.</p>';
    }
    return sectionHead('Daerah',
        '38 provinsi, dari Jawa Barat (50,3 juta jiwa) hingga Papua Selatan (0,6 juta jiwa). ' +
        'Cari provinsi, saring menurut pulau, urutkan tabel, atau bandingkan dua provinsi.',
        'BPS, 2024 — populasi dibulatkan ke 0,1 juta jiwa') +
      chartBox('10 provinsi terpadat, 2024 (juta jiwa)',
        'Lima provinsi teratas semuanya berada di Jawa, kecuali Sumatera Utara.',
        Charts.barChart(top, { label: 'Sepuluh provinsi terpadat 2024', unit: ' jt' })) +
      '<section class="compare"><h2>Bandingkan dua provinsi</h2>' +
      '<div class="compare-controls"><label>Provinsi A <select id="cmp-a">' + compareOptions(compareA) + '</select></label>' +
      '<label>Provinsi B <select id="cmp-b">' + compareOptions(compareB) + '</select></label></div>' +
      cmpBar + '</section>' +
      '<section class="table-wrap"><h2>Semua provinsi</h2>' +
      '<div class="table-controls"><label>Cari <input id="region-search" type="search" placeholder="Nama provinsi…" value="' +
      Charts.esc(regionQuery) + '"></label>' +
      '<label>Pulau <select id="region-island">' + options + '</select></label></div>' +
      '<p class="table-count">' + list.length + ' dari 38 provinsi · total ' + Charts.fmt(total, 1) + ' juta jiwa (jumlah dibulatkan)</p>' +
      '<div class="table-scroll"><table><thead><tr>' +
      '<th>#</th><th><button type="button" class="sort" data-sort="name">Provinsi</button></th>' +
      '<th><button type="button" class="sort" data-sort="island">Pulau</button></th>' +
      '<th><button type="button" class="sort" data-sort="pop">Penduduk (jt)</button></th>' +
      '<th>Pangsa</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="fineprint">Sumber: BPS, proyeksi penduduk pertengahan tahun 2024, dibulatkan ke 0,1 juta jiwa. ' +
      'Pangsa dihitung dari jumlah tabel ini.</p></section>';
  }

  function setRegionQuery(v) { regionQuery = v; }
  function setRegionIsland(v) { regionIsland = v; }
  function setRegionSort(k) {
    if (regionSort === k) regionSortDir = -regionSortDir; else { regionSort = k; regionSortDir = k === 'name' ? 1 : -1; }
  }
  function setCompare(which, v) { if (which === 'a') compareA = v; else compareB = v; }

  return {
    overview: overview, population: population, economy: economy, setEconomyTab: setEconomyTab,
    health: health, education: education, regions: regions,
    setRegionQuery: setRegionQuery, setRegionIsland: setRegionIsland, setRegionSort: setRegionSort,
    setCompare: setCompare
  };
})();
