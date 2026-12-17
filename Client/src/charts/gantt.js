// Small dependency-free Gantt chart. Bars are placed with inset-inline-start,
// so the timeline runs right-to-left on Arabic pages and left-to-right on English ones.
(function () {
  "use strict";
  var MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  function d(s) { var p = s.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function esc(t) { var x = document.createElement("div"); x.textContent = t == null ? "" : String(t); return x.innerHTML; }

  // rows: [{ label, href?, dot?, start, end, pct, color }]
  window.renderGantt = function (el, rows, opts) {
    opts = opts || {};
    var minS = rows.reduce(function (m, r) { return r.start < m ? r.start : m; }, rows[0].start);
    var maxE = rows.reduce(function (m, r) { return r.end > m ? r.end : m; }, rows[0].end);
    var from = d(minS), to = d(maxE);
    from = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), 1));
    to = new Date(Date.UTC(to.getUTCFullYear(), to.getUTCMonth() + 1, 1));
    var span = to - from;
    var months = [];
    for (var m = new Date(from); m < to; m = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1))) months.push(new Date(m));
    var cols = "repeat(" + months.length + ", 1fr)";
    function pos(s) { return Math.max(0, Math.min(100, (d(s) - from) / span * 100)); }

    var head = '<div class="g-head"><div class="g-label"><span class="t" style="color:var(--text-2);font-size:11px">' + esc(opts.labelTitle || "") + '</span></div>' +
      '<div class="g-months" style="grid-template-columns:' + cols + '">' +
      months.map(function (mm) { return '<span>' + MONTHS_AR[mm.getUTCMonth()] + ' <span class="mono" style="border:0;padding:0">' + String(mm.getUTCFullYear()).slice(2) + '</span></span>'; }).join("") +
      '</div></div>';

    var grid = '<div class="g-grid" style="grid-template-columns:' + cols + '">' + months.map(function () { return "<span></span>"; }).join("") + '</div>';
    var body = rows.map(function (r) {
      var a = pos(r.start), b = pos(r.end), w = Math.max(b - a, 0.8);
      var label = r.href ? '<a href="' + esc(r.href) + '" title="' + esc(r.label) + '">' + esc(r.label) + '</a>' : '<span class="t" title="' + esc(r.label) + '">' + esc(r.label) + '</span>';
      var tag = r.href ? "a" : "div";
      var bar = '<' + tag + (r.href ? ' href="' + esc(r.href) + '"' : '') + ' class="g-bar ' + (r.color || "navy") + '" style="inset-inline-start:' + a + '%;width:' + w + '%" title="' + esc(r.label) + ' • ' + esc(r.start) + ' ← ' + esc(r.end) + ' • ' + r.pct + '%">' +
        '<i style="width:' + r.pct + '%"></i><b>' + r.pct + '%</b></' + tag + '>';
      return '<div class="g-row"><div class="g-label">' + (r.dot ? '<span class="h-dot h-' + r.dot + '"></span>' : '') + label + '</div><div class="g-track">' + grid + bar + '</div></div>';
    }).join("");

    el.innerHTML = '<div class="gantt__inner">' + head + '<div class="g-lane">' + body + '</div></div>';

    if (opts.today) {
      var t = (d(opts.today) - from) / span * 100;
      if (t >= 0 && t <= 100) {
        var lane = el.querySelector(".g-lane");
        var labelW = el.querySelector(".g-row .g-label").getBoundingClientRect().width;
        var line = document.createElement("div");
        line.className = "g-today";
        line.style.insetInlineStart = "calc(" + labelW + "px + (100% - " + labelW + "px) * " + (t / 100) + ")";
        lane.appendChild(line);
      }
    }
  };
})();
