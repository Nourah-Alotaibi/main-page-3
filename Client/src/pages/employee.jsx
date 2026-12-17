import "../charts/dash.js";
import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useState, useEffect, useLayoutEffect } from "react";

function timeNow() {
  const d = new Date();
  return [d.getHours(), d.getMinutes()]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}
export default function EmployeePage() {
  const [time, setTime] = useState(timeNow);
  const [attendance, setAttendance] = useState(null);
  useEffect(() => {
    const timer = setInterval(() => setTime(timeNow()), 30000);
    return () => clearInterval(timer);
  }, []);

  useLayoutEffect(() => {
    (function () {
      function esc(t) {
        var x = document.createElement("div");
        x.textContent = t;
        return x.innerHTML;
      }
      // Collapse buttons
      document.querySelectorAll("[data-collapse]").forEach(function (b) {
        b.addEventListener("click", function () {
          var body = b.closest(".dcard").querySelector(".dcard__body");
          var open = b.getAttribute("aria-expanded") === "true";
          body.hidden = open;
          b.setAttribute("aria-expanded", String(!open));
          b.querySelector(".icon").textContent = open
            ? "expand_less"
            : "expand_more";
        });
      });

      // Attendance donut
      var A = [
        {
          key: "p",
          label: "حضور",
          value: 14,
          color: "#179A7A",
          cls: "c-green",
        },
        {
          key: "l",
          label: "تأخير",
          value: 7,
          color: "#8B6BD6",
          cls: "c-purple",
        },
        { key: "a", label: "غياب", value: 1, color: "#E0546A", cls: "c-red" },
      ];
      var at = A.reduce(function (s, x) {
        return s + x.value;
      }, 0);
      drawDonut(document.getElementById("att-donut"), A, {
        center: document.getElementById("att-c"),
        sub: document.getElementById("att-s"),
        totalLabel: "يوم عمل",
      });
      document.getElementById("att-legend").innerHTML = A.map(function (x) {
        return (
          '<li class="' +
          x.cls +
          '"><i style="background:' +
          x.color +
          '"></i><span>' +
          x.label +
          "</span><b>" +
          x.value +
          "</b><span>" +
          Math.round((x.value / at) * 100) +
          "%</span></li>"
        );
      }).join("");

      // Delays by month
      var M = [
        {
          name: "نوفمبر 2026",
          min: 80,
          allow: 105,
          times: 3,
          weeks: [20, 35, 15, 10],
        },
        {
          name: "ديسمبر 2026",
          min: 200,
          allow: 105,
          times: 7,
          weeks: [45, 60, 40, 55],
        },
      ];
      var mi = 1;
      function delays() {
        var m = M[mi],
          over = m.min - m.allow,
          ok = over <= 0,
          top = Math.max.apply(null, m.weeks);
        document.getElementById("m-name").textContent = m.name;
        document.getElementById("m-prev").disabled = mi === 0;
        document.getElementById("m-next").disabled = mi === M.length - 1;
        var dm = document.getElementById("d-min");
        dm.textContent = m.min;
        dm.classList.toggle("ok", ok);
        document.getElementById("d-allow").textContent = m.allow;
        var bar = document.getElementById("d-bar");
        bar.style.width = Math.min((m.min / m.allow) * 100, 100) + "%";
        bar.classList.toggle("ok", ok);
        var badge = document.getElementById("d-badge");
        badge.textContent = ok ? "ضمن الحد المسموح" : "تجاوز الحد المسموح";
        badge.classList.toggle("ok", ok);
        document.getElementById("d-over").textContent = ok
          ? "متبقي " + -over + " دقيقة من الحد"
          : "تجاوز الحد بـ " + over + " دقيقة";
        document.getElementById("d-times").textContent = m.times;
        document.getElementById("weeks").innerHTML = m.weeks
          .map(function (v, i) {
            var t = v === top ? " top" : "";
            return (
              '<div class="week"><span class="v' +
              t +
              '">' +
              v +
              '</span><span class="col' +
              t +
              '" style="height:' +
              (v / 70) * 80 +
              'px"></span><small>الأسبوع ' +
              (i + 1) +
              "</small></div>"
            );
          })
          .join("");
      }
      document.getElementById("m-prev").addEventListener("click", function () {
        if (mi > 0) {
          mi--;
          delays();
        }
      });
      document.getElementById("m-next").addEventListener("click", function () {
        if (mi < M.length - 1) {
          mi++;
          delays();
        }
      });
      delays();

      // Tasks: rings + vertical bars
      var T = {
        this: {
          status: [
            ["لم تبدأ", 4, "#8B6BD6", "c-purple"],
            ["قيد التنفيذ", 6, "#3B6FE0", "c-blue"],
            ["مكتمل", 10, "#179A7A", "c-green"],
          ],
          types: [
            ["المراسلات", 9, "#3B6FE0"],
            ["طلب مساعدة", 5, "#8B6BD6"],
            ["طلب خدمة", 6, "#179A7A"],
          ],
        },
        last: {
          status: [
            ["لم تبدأ", 2, "#8B6BD6", "c-purple"],
            ["قيد التنفيذ", 3, "#3B6FE0", "c-blue"],
            ["مكتمل", 13, "#179A7A", "c-green"],
          ],
          types: [
            ["المراسلات", 7, "#3B6FE0"],
            ["طلب مساعدة", 4, "#8B6BD6"],
            ["طلب خدمة", 7, "#179A7A"],
          ],
        },
      };
      var NS = "http://www.w3.org/2000/svg";
      function rings(st) {
        var svg = document.getElementById("rings"),
          total = st.reduce(function (s, x) {
            return s + x[1];
          }, 0);
        svg.setAttribute("viewBox", "0 0 200 200");
        svg.innerHTML = "";
        st.forEach(function (x, i) {
          var r = 88 - i * 20,
            c = 2 * Math.PI * r,
            len = (x[1] / total) * c;
          var tr = document.createElementNS(NS, "circle");
          tr.setAttribute("cx", 100);
          tr.setAttribute("cy", 100);
          tr.setAttribute("r", r);
          tr.setAttribute("fill", "none");
          tr.setAttribute("stroke", "#EEF0F6");
          tr.setAttribute("stroke-width", 12);
          svg.appendChild(tr);
          var a = document.createElementNS(NS, "circle");
          a.setAttribute("cx", 100);
          a.setAttribute("cy", 100);
          a.setAttribute("r", r);
          a.setAttribute("fill", "none");
          a.setAttribute("stroke", x[2]);
          a.setAttribute("stroke-width", 12);
          a.setAttribute("stroke-linecap", "round");
          a.setAttribute("stroke-dasharray", len + " " + c);
          a.setAttribute("transform", "rotate(-90 100 100)");
          var t = document.createElementNS(NS, "title");
          t.textContent = x[0] + ": " + x[1];
          a.appendChild(t);
          svg.appendChild(a);
        });
        document.getElementById("t-total").textContent = total;
        document.getElementById("t-legend").innerHTML = st
          .map(function (x) {
            return (
              '<li class="' +
              x[3] +
              '"><i></i><span>' +
              x[0] +
              "</span><b>" +
              x[1] +
              "</b><span>" +
              Math.round((x[1] / total) * 100) +
              "%</span></li>"
            );
          })
          .join("");
      }
      function vbars(ty) {
        document.getElementById("vcols").innerHTML = ty
          .map(function (x) {
            return (
              '<div class="vbar"><b>' +
              x[1] +
              '</b><span style="height:' +
              (x[1] / 12) * 100 +
              "%;background:" +
              x[2] +
              '"></span></div>'
            );
          })
          .join("");
        document.getElementById("vx").innerHTML = ty
          .map(function (x) {
            return "<span>" + x[0] + "</span>";
          })
          .join("");
      }
      function tasks() {
        var d = T[document.getElementById("t-period").value];
        rings(d.status);
        vbars(d.types);
      }
      document.getElementById("t-period").addEventListener("change", tasks);
      tasks();

      // Mailbox horizontal bars
      var H = [
        ["وارد غير مقروء", 4, "mail", "c-blue"],
        ["مذكرات مصدرة", 12, "send", "c-green"],
        ["المسودات", 2, "edit", "c-red"],
      ];
      document.getElementById("hbars").innerHTML = H.map(function (x) {
        return (
          '<div class="hbar ' +
          x[3] +
          '"><div class="hbar__l"><span>' +
          x[0] +
          '</span><span class="hbar__ic"><span class="icon" aria-hidden="true">' +
          x[2] +
          "</span></span></div>" +
          '<div class="hbar__track"><span style="width:calc((100% - 34px) * ' +
          x[1] / 12 +
          ')"></span><b>' +
          x[1] +
          "</b></div></div>"
        );
      }).join("");
    })();

    (function () {
      // Tasks progress
      var list = document.getElementById("tasks");
      var bar = document.getElementById("task-bar");
      var count = document.getElementById("task-count");
      var open = document.getElementById("open-count");
      function refreshTasks() {
        var boxes = list.querySelectorAll('input[type="checkbox"]');
        var done = 0;
        boxes.forEach(function (b) {
          b.nextElementSibling
            .querySelector(".t-title")
            .classList.toggle("done", b.checked);
          if (b.checked) done++;
        });
        count.textContent = done + " / " + boxes.length;
        bar.style.width = (done / boxes.length) * 100 + "%";
        if (open) open.textContent = boxes.length - done;
      }
      list.addEventListener("change", refreshTasks);
      refreshTasks();

      // Excuse for delay (UI only)
      var ex = document.getElementById("btn-excuse");
      if (ex)
        ex.addEventListener("click", function () {
          ex.textContent = "تم فتح نموذج العذر";
        });
    })();
  }, []);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"صفحة الموظف"} expanded={[7]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"صفحة الموظف"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="manager.html">
                {"صفحة المسؤول"}
              </a>
            </div>
          </header>
          <main
            className="content"
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div className="emp-grid">
              <section className="card dcard" aria-labelledby="d-att">
                <div className="dcard__head">
                  <div>
                    <h2 id="d-att">
                      <span className="icon" aria-hidden="true">
                        {"fingerprint"}
                      </span>
                      {"الحضور والانصراف"}
                    </h2>
                    <p>{"حركات الشهر والتأخيرات"}</p>
                  </div>
                  <div className="dcard__tools">
                    <button
                      className="collapse-btn"
                      type="button"
                      aria-expanded="true"
                      aria-label="طي البطاقة"
                      data-collapse=""
                    >
                      <span className="icon" aria-hidden="true">
                        {"expand_more"}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="dcard__body">
                  <p className="dcard__sub">
                    {"حركات الحضور والانصراف • الشهر الحالي"}
                  </p>
                  <div className="att-donut-row">
                    <div className="donut">
                      <svg id="att-donut" aria-label="توزيع أيام الحضور" />
                      <div className="donut__c">
                        <b className="big" id="att-c">
                          {"22"}
                        </b>
                        <small id="att-s">{"يوم عمل"}</small>
                      </div>
                    </div>
                    <ul className="dash-legend" id="att-legend" />
                  </div>
                  <div className="att-foot">
                    <span>
                      {"استئذانات هذا الشهر "}
                      <b className="n">{"2"}</b>
                    </span>
                    <span>
                      {"رصيد الإجازة "}
                      <b className="g">{"18"}</b>
                      {" يوم"}
                    </span>
                    <a className="btn btn--secondary" href="#">
                      {"تقرير الحضور "}
                      <span
                        className="icon"
                        aria-hidden="true"
                        style={{ fontSize: "16px" }}
                      >
                        {"chevron_left"}
                      </span>
                    </a>
                  </div>
                  <hr className="dsep" />
                  <div className="delay-head">
                    <h3>{"التأخيرات • الشهر الحالي"}</h3>
                    <span className="over-badge" id="d-badge">
                      {"تجاوز الحد المسموح"}
                    </span>
                  </div>
                  <div className="month-sw">
                    <button type="button" id="m-prev" aria-label="الشهر السابق">
                      <span className="icon">{"chevron_right"}</span>
                    </button>
                    <span id="m-name">{"ديسمبر 2026"}</span>
                    <button type="button" id="m-next" aria-label="الشهر التالي">
                      <span className="icon">{"chevron_left"}</span>
                    </button>
                  </div>
                  <div className="delay-total">
                    <b id="d-min">{"200"}</b>
                    <small>
                      {"دقيقة من "}
                      <span id="d-allow">{"105"}</span>
                      {" مسموحة"}
                    </small>
                  </div>
                  <div className="delay-bar">
                    <span id="d-bar" />
                  </div>
                  <div className="delay-meta">
                    <span id="d-over">{"تجاوز الحد بـ 95 دقيقة"}</span>
                    <span>
                      {"عدد مرات التأخير: "}
                      <b id="d-times">{"7"}</b>
                    </span>
                  </div>
                  <div className="weeks" id="weeks" />
                </div>
              </section>
              <section className="card dcard" aria-labelledby="d-tasks">
                <div className="dcard__head">
                  <div>
                    <h2 id="d-tasks">
                      <span className="icon" aria-hidden="true">
                        {"bar_chart"}
                      </span>
                      {"حالة مهامي"}
                    </h2>
                  </div>
                  <div className="dcard__tools">
                    <select className="dsel" id="t-period" aria-label="الفترة">
                      <option value="this">{"هذا الشهر"}</option>
                      <option value="last">{"الشهر الماضي"}</option>
                    </select>
                    <button
                      className="collapse-btn"
                      type="button"
                      aria-expanded="true"
                      aria-label="طي البطاقة"
                      data-collapse=""
                    >
                      <span className="icon" aria-hidden="true">
                        {"expand_more"}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="dcard__body">
                  <p className="dcard__sub" style={{ textAlign: "center" }}>
                    {"مهامي حسب الحالة"}
                  </p>
                  <div className="rings-row">
                    <div className="rings">
                      <svg id="rings" aria-label="المهام حسب الحالة" />
                      <b id="t-total">{"20"}</b>
                    </div>
                    <ul className="dash-legend" id="t-legend" />
                  </div>
                  <hr className="dsep" />
                  <p className="dcard__sub" style={{ textAlign: "center" }}>
                    {"مهامي حسب النوع"}
                  </p>
                  <div className="vbars">
                    <div className="vbars__plot">
                      <div className="vbars__grid">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="vbars__cols" id="vcols" />
                    </div>
                    <div className="vbars__y">
                      <span>{"12"}</span>
                      <span>{"9"}</span>
                      <span>{"6"}</span>
                      <span>{"3"}</span>
                      <span>{"0"}</span>
                    </div>
                    <div className="vbars__x" id="vx" />
                  </div>
                </div>
              </section>
              <section className="card dcard" aria-labelledby="d-mail">
                <div className="dcard__head">
                  <div>
                    <h2 id="d-mail">
                      <span className="icon" aria-hidden="true">
                        {"mail"}
                      </span>
                      {"صندوق مراسلاتي"}
                    </h2>
                    <p>{"وارد وصادر ومسودات"}</p>
                  </div>
                  <div className="dcard__tools">
                    <button
                      className="collapse-btn"
                      type="button"
                      aria-expanded="true"
                      aria-label="طي البطاقة"
                      data-collapse=""
                    >
                      <span className="icon" aria-hidden="true">
                        {"expand_more"}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="dcard__body">
                  <p className="dcard__sub">
                    {"لوحة المراسلات "}
                    <span style={{ color: "var(--text-2)", fontWeight: "500" }}>
                      {"عدد المذكرات حسب الحالة"}
                    </span>
                  </p>
                  <div className="hbars__plot">
                    <div className="hbars" id="hbars" />
                  </div>
                  <div className="hbars__x">
                    <span />
                    <div>
                      <span>{"0"}</span>
                      <span>{"3"}</span>
                      <span>{"6"}</span>
                      <span>{"9"}</span>
                      <span>{"12"}</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="two">
              <section className="card panel" aria-labelledby="att-h">
                <h2 id="att-h">
                  {"تسجيل الحضور اليوم "}
                  <span
                    className={
                      attendance?.present
                        ? "pill pill--ok"
                        : "pill pill--pending"
                    }
                    id="att-state"
                  >
                    {!attendance
                      ? "لم تسجل بعد"
                      : attendance.present
                        ? "حاضر"
                        : "انصرف"}
                  </span>
                </h2>
                <div className="clock">
                  <div className="clock__time" id="clock">
                    {time}
                  </div>
                  <div className="clock__state" id="att-msg">
                    {!attendance
                      ? "لم تسجل الحضور اليوم"
                      : (attendance.present
                          ? "تم تسجيل الحضور الساعة "
                          : "تم تسجيل الانصراف الساعة ") + attendance.time}
                  </div>
                </div>
                <div className="btn-row">
                  <button
                    className="btn-in"
                    id="btn-in"
                    type="button"
                    disabled={!!attendance}
                    onClick={() =>
                      setAttendance({ present: true, time: timeNow() })
                    }
                  >
                    {"تسجيل الحضور"}
                  </button>
                  <button
                    className="btn-out"
                    id="btn-out"
                    type="button"
                    disabled={!attendance?.present}
                    onClick={() =>
                      setAttendance({ present: false, time: timeNow() })
                    }
                  >
                    {"تسجيل الانصراف"}
                  </button>
                </div>
              </section>
              <section className="card panel" aria-labelledby="task-h">
                <h2 id="task-h">
                  {"قائمة مهامي "}
                  <span className="mono" id="task-count">
                    {"1 / 6"}
                  </span>
                </h2>
                <div className="progress" aria-hidden="true">
                  <span id="task-bar" />
                </div>
                <ul className="tasks" id="tasks">
                  <li>
                    <input type="checkbox" aria-label="إنهاء المهمة" />
                    <div>
                      <p className="t-title">{"مراجعة طلبات بطاقات الدخول"}</p>
                      <div className="t-meta">
                        <span className="pill pill--high">{"عالية"}</span>
                        <span className="mono">{"الاستحقاق 16/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="checkbox" aria-label="إنهاء المهمة" />
                    <div>
                      <p className="t-title">{"تحديث بيانات الحضور للقسم"}</p>
                      <div className="t-meta">
                        <span className="pill pill--med">{"متوسطة"}</span>
                        <span className="mono">{"الاستحقاق 18/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input
                      type="checkbox"
                      aria-label="إنهاء المهمة"
                      defaultChecked
                    />
                    <div>
                      <p className="t-title done">
                        {"تسجيل حضور ورشة الذكاء الاصطناعي"}
                      </p>
                      <div className="t-meta">
                        <span className="pill pill--low">{"منخفضة"}</span>
                        <span className="mono">{"الاستحقاق 22/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="checkbox" aria-label="إنهاء المهمة" />
                    <div>
                      <p className="t-title">
                        {"تعبئة نموذج تقييم الأداء الذاتي"}
                      </p>
                      <div className="t-meta">
                        <span className="pill pill--med">{"متوسطة"}</span>
                        <span className="mono">{"الاستحقاق 20/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="checkbox" aria-label="إنهاء المهمة" />
                    <div>
                      <p className="t-title">{"الرد على المراسلات الواردة"}</p>
                      <div className="t-meta">
                        <span className="pill pill--high">{"عالية"}</span>
                        <span className="mono">{"الاستحقاق 15/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="checkbox" aria-label="إنهاء المهمة" />
                    <div>
                      <p className="t-title">{"أرشفة المراسلات المنتهية"}</p>
                      <div className="t-meta">
                        <span className="pill pill--low">{"منخفضة"}</span>
                        <span className="mono">{"الاستحقاق 19/12/2026"}</span>
                      </div>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
            <div className="foot-note">
              <span>
                <span
                  className="icon"
                  aria-hidden="true"
                  style={{ fontSize: "14px", verticalAlign: "-2px" }}
                >
                  {"schedule"}
                </span>
                {" بتوقيت دولة الكويت"}
              </span>
              <span>{"جامعة عبدالله السالم"}</span>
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
