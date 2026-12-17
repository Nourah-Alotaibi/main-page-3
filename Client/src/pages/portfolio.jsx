import "../charts/projects-data.js";
import "../charts/gantt.js";
import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useLayoutEffect } from "react";

export default function PortfolioPage() {
  useLayoutEffect(() => {
    (function () {
      var D = window.PORTFOLIO,
        P = D.projects;
      function money(n) {
        return n.toLocaleString("en-US");
      }
      function esc(t) {
        var x = document.createElement("div");
        x.textContent = t;
        return x.innerHTML;
      }
      var c = { green: 0, yellow: 0, red: 0 },
        budget = 0,
        spent = 0,
        avg = 0;
      P.forEach(function (p) {
        c[p.health]++;
        budget += p.budget;
        spent += p.spent;
        avg += p.progress;
      });
      avg = Math.round(avg / P.length);
      var k = [
        ["إجمالي المشاريع", P.length, "account_tree", "var(--primary-container)"],
        ["على المسار", c.green, "check_circle", "#D1FAE5"],
        ["معرضة للخطر", c.yellow, "error", "#FEF3C7"],
        ["متأخرة", c.red, "warning", "#FEE2E2"],
        [
          "الميزانية المصروفة",
          money(spent) + ' <em style="display:block;margin-top:2px">من ' + money(budget) + " د.ك</em>",
          "payments",
          "var(--tertiary-container)",
        ],
      ];
      document.getElementById("kpis").innerHTML = k
        .map(function (x) {
          return (
            '<div class="card pf-kpi"><div><small>' +
            x[0] +
            "</small><strong>" +
            x[1] +
            '</strong></div><span class="pf-ic" style="background:' +
            x[3] +
            '"><span class="icon">' +
            x[2] +
            "</span></span></div>"
          );
        })
        .join("");

      renderGantt(
        document.getElementById("gantt"),
        P.map(function (p) {
          return {
            label: p.name,
            href: "project.html?id=" + p.id,
            dot: p.health,
            start: p.start,
            end: p.end,
            pct: p.progress,
            color: p.health,
          };
        }),
        { today: D.today, labelTitle: "المشروع" },
      );

      var HL = { green: "على المسار", yellow: "معرض للخطر", red: "متأخر" };
      document.getElementById("cards").innerHTML = P.map(function (p) {
        return (
          '<a class="card pf-card ' +
          p.health +
          '" href="project.html?id=' +
          p.id +
          '">' +
          '<div class="pf-row"><span class="h-pill ' +
          p.health +
          '"><span class="h-dot h-' +
          p.health +
          '"></span>' +
          HL[p.health] +
          '</span><span class="mono">' +
          p.end.split("-").reverse().join("/") +
          "</span></div>" +
          "<h3>" +
          esc(p.name) +
          '</h3><span class="sub">' +
          esc(p.dept) +
          " • " +
          esc(p.manager) +
          "</span>" +
          '<div class="pf-row"><span>الإنجاز</span><b>' +
          p.progress +
          '%</b></div><div class="pbar ' +
          p.health +
          '"><span style="width:' +
          p.progress +
          '%"></span></div>' +
          '<div class="pf-row"><span>المصروف من الميزانية</span><b>' +
          money(p.spent) +
          " من " +
          money(p.budget) +
          "</b></div></a>"
        );
      }).join("");

      var dep = {};
      P.forEach(function (p) {
        (dep[p.dept] = dep[p.dept] || []).push(p.progress);
      });
      document.getElementById("depts").innerHTML =
        Object.keys(dep)
          .map(function (n) {
            var a = Math.round(
              dep[n].reduce(function (s, v) {
                return s + v;
              }, 0) / dep[n].length,
            );
            return (
              '<div class="dept-row"><div class="top"><span>' +
              esc(n) +
              "</span><span>" +
              a +
              "% • " +
              dep[n].length +
              ' مشروع</span></div><div class="pbar navy"><span style="width:' +
              a +
              '%"></span></div></div>'
            );
          })
          .join("") +
        '<p class="empty-note" style="margin-top:6px">متوسط إنجاز المحفظة: <b class="mono">' +
        avg +
        "%</b></p>";
    })();
  }, []);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"لوحة المحفظة"} expanded={[19]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"لوحة محفظة المشاريع"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="projects.html">
                {"لوحة مكتب المشاريع"}
              </a>
            </div>
          </header>
          <main className="content" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <nav className="crumbs2" aria-label="مسار الصفحة">
              <a href="index.html">{"الرئيسية"}</a>
              <span>{"/"}</span>
              <span>{"إدارة المشاريع"}</span>
              <span>{"/"}</span>
              <b style={{ color: "var(--text)" }}>{"لوحة المحفظة"}</b>
            </nav>
            <section className="pf-kpis" aria-label="ملخص المحفظة" id="kpis" />
            <section className="card panel" aria-labelledby="g-h">
              <h2 id="g-h">
                {"الجدول الزمني للمشاريع "}
                <span className="legend">
                  <span>
                    <span className="h-dot h-green" />
                    {"على المسار"}
                  </span>
                  <span>
                    <span className="h-dot h-yellow" />
                    {"معرض للخطر"}
                  </span>
                  <span>
                    <span className="h-dot h-red" />
                    {"متأخر"}
                  </span>
                </span>
              </h2>
              <div className="gantt" id="gantt" />
            </section>
            <div className="pj-grid">
              <section className="card panel" aria-labelledby="c-h" style={{ minWidth: "0" }}>
                <h2 id="c-h">
                  {"حالة المشاريع "}
                  <small>{"اضغط على أي مشروع لعرض صفحته"}</small>
                </h2>
                <div className="pf-cards" id="cards" />
              </section>
              <section className="card panel" aria-labelledby="d-h">
                <h2 id="d-h">{"الإنجاز حسب الإدارة"}</h2>
                <div className="dept-rows" id="depts" />
              </section>
            </div>
          </main>
          <footer className="footer">
            <span>{"© 2026 جامعة عبدالله السالم — للاستخدام الداخلي"}</span>
            <span className="mono" dir="ltr">
              {"+965 24637000 • info@aasu.edu.kw"}
            </span>
          </footer>
        </div>
      </Portal>
    </>
  );
}
