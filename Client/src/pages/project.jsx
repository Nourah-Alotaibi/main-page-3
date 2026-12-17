import "../charts/projects-data.js";
import "../charts/gantt.js";
import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useLayoutEffect } from "react";

export default function ProjectPage() {
  useLayoutEffect(() => {
    (function () {
      var D = window.PORTFOLIO,
        P = D.projects;
      var id = new URLSearchParams(location.search).get("id");
      var p =
        P.find(function (x) {
          return x.id === id;
        }) || P[0];
      function esc(t) {
        var x = document.createElement("div");
        x.textContent = t;
        return x.innerHTML;
      }
      function money(n) {
        return n.toLocaleString("en-US");
      }
      function dmy(s) {
        return s.split("-").reverse().join("/");
      }
      var HL = { green: "على المسار", yellow: "معرض للخطر", red: "متأخر" };
      var HC = { green: "#10B981", yellow: "#F5A600", red: "#DC2626" };
      document.title = p.name + " • البوابة الداخلية للموظفين";
      document.getElementById("crumb").textContent = p.name;

      var sw = document.getElementById("switch");
      sw.innerHTML = P.map(function (x) {
        return (
          '<option value="' + x.id + '"' + (x.id === p.id ? " selected" : "") + ">" + esc(x.name) + "</option>"
        );
      }).join("");
      sw.addEventListener("change", function () {
        location.search = "?id=" + sw.value;
      });

      document.getElementById("head").innerHTML =
        '<div style="flex:1;min-width:280px"><div class="pj-meta"><span class="h-pill ' +
        p.health +
        '"><span class="h-dot h-' +
        p.health +
        '"></span>' +
        HL[p.health] +
        "</span>" +
        "<span>" +
        esc(p.dept) +
        "</span><span>•</span><span>مدير المشروع: <b>" +
        esc(p.manager) +
        "</b></span></div>" +
        "<h1>" +
        esc(p.name) +
        "</h1><p>" +
        esc(p.desc) +
        "</p></div>" +
        '<div class="ring" style="--p:' +
        p.progress +
        ";--c:" +
        HC[p.health] +
        '"><b>' +
        p.progress +
        "%</b><small>نسبة الإنجاز</small></div>";

      document.getElementById("dates").textContent = dmy(p.start) + " ← " + dmy(p.end);
      renderGantt(
        document.getElementById("gantt"),
        p.phases.map(function (ph) {
          var c =
            ph.done === 100
              ? "green"
              : ph.end < D.today && ph.done < 100
                ? "red"
                : ph.start <= D.today
                  ? "yellow"
                  : "navy";
          return { label: ph.name, start: ph.start, end: ph.end, pct: ph.done, color: c };
        }),
        { today: D.today, labelTitle: "المرحلة" },
      );

      var pct = Math.round((p.spent / p.budget) * 100);
      var bc = pct > p.progress + 15 ? "red" : pct > p.progress ? "yellow" : "green";
      document.getElementById("budget").innerHTML =
        '<div class="money"><div><small>الميزانية المعتمدة</small><b>' +
        money(p.budget) +
        '</b> <small style="display:inline">د.ك</small></div><div><small>المصروف</small><b>' +
        money(p.spent) +
        '</b> <small style="display:inline">د.ك</small></div></div>' +
        '<div class="pf-row" style="margin-bottom:6px"><span>نسبة الصرف</span><b>' +
        pct +
        '%</b></div><div class="pbar ' +
        bc +
        '"><span style="width:' +
        Math.min(pct, 100) +
        '%"></span></div>' +
        '<p class="empty-note" style="margin-top:10px">' +
        (bc === "green"
          ? "الصرف متوافق مع نسبة الإنجاز."
          : "الصرف أعلى من نسبة الإنجاز (" + p.progress + "%) — يحتاج متابعة.") +
        "</p>";

      var LV = { high: "عالية", medium: "متوسطة", low: "منخفضة" };
      document.getElementById("risks").innerHTML = p.risks.length
        ? p.risks
            .map(function (r) {
              return (
                '<li><span class="lvl ' +
                r.level +
                '">' +
                LV[r.level] +
                "</span><span>" +
                esc(r.text) +
                "</span></li>"
              );
            })
            .join("")
        : '<li><span class="empty-note">لا توجد مخاطر مسجلة.</span></li>';

      document.getElementById("team").innerHTML = p.team
        .map(function (t) {
          var num = t[0].match(/\d+/);
          var ini = num
            ? num[0]
            : t[0]
                .replace(/^(أ\.|م\.)\s*/, "")
                .trim()
                .charAt(0);
          return (
            '<li><span class="avatar">' +
            esc(ini) +
            "</span><span><b>" +
            esc(t[0]) +
            "</b><small>" +
            esc(t[1]) +
            "</small></span></li>"
          );
        })
        .join("");

      document.getElementById("updates").innerHTML = p.updates
        .map(function (u) {
          return "<li><small>" + esc(u[0]) + "</small>" + esc(u[1]) + "</li>";
        })
        .join("");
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
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"صفحة المشروع"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="portfolio.html">
                {"لوحة المحفظة"}
              </a>
            </div>
          </header>
          <main className="content" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <nav className="crumbs2" aria-label="مسار الصفحة">
                <a href="index.html">{"الرئيسية"}</a>
                <span>{"/"}</span>
                <a href="portfolio.html">{"لوحة المحفظة"}</a>
                <span>{"/"}</span>
                <b style={{ color: "var(--text)" }} id="crumb" />
              </nav>
              <label>
                <span className="sr-only">{"تبديل المشروع"}</span>
                <select className="pj-switch" id="switch" />
              </label>
            </div>
            <section className="card pj-head" id="head" />
            <div className="pj-grid">
              <div className="pj-col">
                <section className="card panel" aria-labelledby="pg-h">
                  <h2 id="pg-h">
                    {"مراحل المشروع "}
                    <small id="dates" />
                  </h2>
                  <div className="gantt" id="gantt" />
                </section>
                <section className="card panel" aria-labelledby="up-h">
                  <h2 id="up-h">{"آخر التحديثات"}</h2>
                  <ul className="updates" id="updates" />
                </section>
              </div>
              <div className="pj-col">
                <section className="card panel" aria-labelledby="b-h">
                  <h2 id="b-h">{"الميزانية"}</h2>
                  <div id="budget" />
                </section>
                <section className="card panel" aria-labelledby="r-h">
                  <h2 id="r-h">{"المخاطر"}</h2>
                  <ul className="risks" id="risks" />
                </section>
                <section className="card panel" aria-labelledby="t-h">
                  <h2 id="t-h">{"فريق المشروع"}</h2>
                  <ul className="team" id="team" />
                </section>
              </div>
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
