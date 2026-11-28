/* DataNusa — grafik SVG buatan sendiri dari data situs.
   Tanpa pustaka, tanpa jaringan: semua titik dihitung dari DATA. */
'use strict';

var Charts = (function () {
  function fmt(n, decimals) {
    return n.toFixed(decimals == null ? 1 : decimals).replace('.', ',');
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  /* Grafik garis sederhana dengan label nilai di tiap titik. */
  function lineChart(series, opts) {
    opts = opts || {};
    var w = opts.width || 640, h = opts.height || 260;
    var padL = 46, padR = 16, padT = 26, padB = 34;
    var vals = series.map(function (p) { return p.value; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (min > 0) min = Math.min(0, min);
    var span = (max - min) || 1;
    var iw = w - padL - padR, ih = h - padT - padB;
    function x(i) { return padL + (series.length === 1 ? iw / 2 : (i * iw) / (series.length - 1)); }
    function y(v) { return padT + ih - ((v - min) / span) * ih; }
    var points = series.map(function (p, i) { return x(i).toFixed(1) + ',' + y(p.value).toFixed(1); }).join(' ');
    var dots = series.map(function (p, i) {
      return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) +
        '" r="4.5" fill="#e8a33d" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 11).toFixed(1) +
        '" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2420">' + fmt(p.value, 2) + '</text>';
    }).join('');
    var labels = series.map(function (p, i) {
      return '<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="#5a6b63">' + p.year + '</text>';
    }).join('');
    var grid = [0, 0.5, 1].map(function (f) {
      var gy = padT + ih * (1 - f);
      var gv = min + span * f;
      var label = f === 1 ? '' :
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6b63">' + fmt(gv, 0) + '</text>';
      return '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) +
        '" stroke="#dfe7e2" stroke-width="1"/>' + label;
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.label || 'Grafik garis') +
      '" class="chart-svg">' + grid +
      '<polyline points="' + points + '" fill="none" stroke="#0f4c4c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
      dots + labels + '</svg>';
  }

  /* Grafik batang horizontal dengan nilai di ujung batang. */
  function barChart(items, opts) {
    opts = opts || {};
    var w = opts.width || 640;
    var rowH = opts.rowHeight || 34, padL = opts.labelWidth || 210, padR = 64, padT = 8;
    var h = padT + items.length * rowH + 12;
    var max = Math.max.apply(null, items.map(function (d) { return d.value; })) || 1;
    var bars = items.map(function (d, i) {
      var y0 = padT + i * rowH;
      var bw = ((d.value / max) * (w - padL - padR)).toFixed(1);
      return '<text x="' + (padL - 10) + '" y="' + (y0 + 21) + '" text-anchor="end" font-size="13" fill="#1c2420">' + esc(d.name) + '</text>' +
        '<rect x="' + padL + '" y="' + (y0 + 6) + '" width="' + bw + '" height="20" rx="4" fill="' + (d.color || '#0f4c4c') + '"/>' +
        '<text x="' + (padL + Number(bw) + 8) + '" y="' + (y0 + 21) + '" font-size="13" font-weight="700" fill="#1c2420">' + fmt(d.value, opts.decimals == null ? 1 : opts.decimals) + (opts.unit || '') + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.label || 'Grafik batang') +
      '" class="chart-svg">' + bars + '</svg>';
  }

  /* Donat dengan legenda di bawah: tiap irisan + persen. */
  function donutChart(items, opts) {
    opts = opts || {};
    var size = opts.size || 220, cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
    var total = items.reduce(function (a, d) { return a + d.value; }, 0) || 1;
    var colors = ['#0f4c4c', '#e8a33d', '#7fb069', '#3e7cb1', '#c96f4a', '#8a6fb8'];
    var start = -Math.PI / 2, slices = '';
    items.forEach(function (d, i) {
      var frac = d.value / total;
      var a0 = start, a1 = start + frac * Math.PI * 2;
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
      var xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
      slices += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' +
        x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) +
        ' A ' + ir + ' ' + ir + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + colors[i % colors.length] + '"/>';
      start = a1;
    });
    var legend = items.map(function (d, i) {
      return '<li><span class="swatch" style="background:' + colors[i % colors.length] + '"></span>' +
        esc(d.name) + ' — <strong>' + fmt(d.value, 1) + '%</strong></li>';
    }).join('');
    return '<div class="donut-wrap"><svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' +
      esc(opts.label || 'Grafik donat') + '" class="chart-svg donut">' + slices +
      '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#1c2420">' + fmt(total, 0) + '%</text>' +
      '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="12" fill="#5a6b63">total</text></svg>' +
      '<ul class="legend">' + legend + '</ul></div>';
  }

  return { lineChart: lineChart, barChart: barChart, donutChart: donutChart, fmt: fmt, esc: esc };
})();
