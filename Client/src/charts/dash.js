// Small SVG donut and pie charts for the dashboards (no libraries).
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs) { var e = document.createElementNS(NS, name); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  // segments: [{ key, label, value, color }]
  // opts: { center: el for big number, sub: el for label, gap: degrees, total label }
  window.drawDonut = function (svg, segments, opts) {
    opts = opts || {};
    var size = 200, r = 78, w = 30, c = 2 * Math.PI * r;
    var total = segments.reduce(function (s, x) { return s + x.value; }, 0) || 1;
    svg.setAttribute("viewBox", "0 0 " + size + " " + size);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.appendChild(el("circle", { cx: 100, cy: 100, r: r, fill: "none", stroke: "#EEF0F6", "stroke-width": w }));
    var gap = segments.filter(function (s) { return s.value > 0; }).length > 1 ? 3 : 0;
    var offset = 0, arcs = [];
    segments.forEach(function (s) {
      if (!s.value) return;
      var len = s.value / total * c;
      var a = el("circle", { cx: 100, cy: 100, r: r, fill: "none", stroke: s.color, "stroke-width": w,
        "stroke-dasharray": Math.max(len - gap, 1) + " " + (c - Math.max(len - gap, 1)),
        "stroke-dashoffset": -offset, transform: "rotate(-90 100 100)", "data-key": s.key, tabindex: 0, role: "img" });
      a.style.transition = "stroke-width 150ms ease, opacity 150ms ease";
      a.style.cursor = "pointer";
      var t = el("title", {}); t.textContent = s.label + ": " + s.value; a.appendChild(t);
      svg.appendChild(a); arcs.push({ s: s, a: a });
      offset += len;
    });
    function show(s) {
      arcs.forEach(function (x) { x.a.style.opacity = s && x.s !== s ? ".35" : "1"; x.a.setAttribute("stroke-width", s && x.s === s ? w + 8 : w); });
      if (opts.center) opts.center.textContent = s ? s.value : total;
      if (opts.sub) opts.sub.textContent = s ? s.label + " " + Math.round(s.value / total * 100) + "%" : (opts.totalLabel || "الإجمالي");
      if (opts.onFocus) opts.onFocus(s ? s.key : null);
    }
    arcs.forEach(function (x) {
      x.a.addEventListener("mouseenter", function () { show(x.s); });
      x.a.addEventListener("focus", function () { show(x.s); });
      x.a.addEventListener("mouseleave", function () { show(null); });
      x.a.addEventListener("blur", function () { show(null); });
    });
    show(null);
    return { highlight: function (key) { show(segments.find(function (s) { return s.key === key; }) || null); } };
  };

  // Simple pie with a dotted outer ring.
  window.drawPie = function (svg, segments) {
    var total = segments.reduce(function (s, x) { return s + x.value; }, 0) || 1;
    svg.setAttribute("viewBox", "0 0 200 200");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.appendChild(el("circle", { cx: 100, cy: 100, r: 96, fill: "none", stroke: "#D5D9E6", "stroke-width": 1.5, "stroke-dasharray": "2 4" }));
    var start = -Math.PI / 2;
    segments.forEach(function (s) {
      if (!s.value) return;
      var ang = s.value / total * Math.PI * 2, end = start + ang, R = 84;
      var x1 = 100 + R * Math.cos(start), y1 = 100 + R * Math.sin(start), x2 = 100 + R * Math.cos(end), y2 = 100 + R * Math.sin(end);
      var d = ang >= Math.PI * 2 - 0.0001
        ? "M100 16 A84 84 0 1 1 99.99 16 Z"
        : "M100 100 L" + x1 + " " + y1 + " A" + R + " " + R + " 0 " + (ang > Math.PI ? 1 : 0) + " 1 " + x2 + " " + y2 + " Z";
      var p = el("path", { d: d, fill: s.color, stroke: "#fff", "stroke-width": 2.5 });
      var t = el("title", {}); t.textContent = s.label + ": " + s.value; p.appendChild(t);
      svg.appendChild(p);
      start = end;
    });
  };
})();
