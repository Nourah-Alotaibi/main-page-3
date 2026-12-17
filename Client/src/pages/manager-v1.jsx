import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useLayoutEffect } from "react";

export default function ManagerV1Page() {
  useLayoutEffect(() => {
    (function () {
      var reqs = document.getElementById("reqs");
      var empty = document.getElementById("reqs-empty");
      var countEl = document.getElementById("req-count");
      var pill = document.getElementById("req-pill");
      var lateToday = document.getElementById("late-today");

      function refresh() {
        var n = reqs.querySelectorAll("li").length;
        countEl.textContent = n;
        pill.textContent = n;
        empty.hidden = n !== 0;
      }

      reqs.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;
        var item = btn.closest("li");
        var approved = btn.classList.contains("ok-btn");
        var small = item.querySelector("small");
        small.textContent = (approved ? "تم الاعتماد" : "تم الرفض") + " • " + small.textContent;
        item.querySelector(".req-actions").remove();
        item.style.opacity = ".6";
        setTimeout(function () {
          item.remove();
          refresh();
        }, 600);
      });
    })();
  }, []);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"صفحة المسؤول"} expanded={[7]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"صفحة المسؤول"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="employee.html">
                {"صفحة الموظف"}
              </a>
            </div>
          </header>
          <main className="content" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <section className="banner" aria-label="ترحيب">
              <img src="assets/img/forum.jpg" alt="" />
              <div className="banner__text">
                <h1>{"لوحة متابعة الفريق"}</h1>
                <p>
                  {"الحضور والتأخير والمهام لجميع الموظفين في إدارتك • "}
                  <span className="mono">{"14/12/2026"}</span>
                </p>
              </div>
            </section>
            <section className="kpis" aria-label="ملخص">
              <div className="card kpi">
                <div>
                  <small>{"الحاضرون اليوم"}</small>
                  <strong>{"42 / 48"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#B9FFE6" }}>
                  <span className="icon">{"how_to_reg"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"متأخرون اليوم"}</small>
                  <strong id="late-today">{"5"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#FFF1CC" }}>
                  <span className="icon">{"schedule"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"غياب بدون إذن"}</small>
                  <strong>{"1"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#FFDAD6" }}>
                  <span className="icon">{"person_off"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"طلبات تأخير بانتظار الاعتماد"}</small>
                  <strong id="req-count">{"3"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "var(--tertiary-container)" }}>
                  <span className="icon">{"pending_actions"}</span>
                </span>
              </div>
            </section>
            <div className="two">
              <div
                className="main-col"
                style={{ display: "flex", flexDirection: "column", gap: "24px", minWidth: "0" }}
              >
                <section className="card panel" aria-labelledby="team-h">
                  <h2 id="team-h">{"حضور الفريق اليوم"}</h2>
                  <table>
                    <thead>
                      <tr>
                        <th>{"الموظف"}</th>
                        <th>{"القسم"}</th>
                        <th>{"الحضور"}</th>
                        <th>{"الانصراف"}</th>
                        <th>{"الحالة"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{"موظف 01"}</td>
                        <td>{"التسجيل"}</td>
                        <td className="mono">{"07:56"}</td>
                        <td className="mono">{"—"}</td>
                        <td>
                          <span className="pill pill--ok">{"حاضر"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>{"موظف 02"}</td>
                        <td>{"شؤون الطلبة"}</td>
                        <td className="mono">{"08:44"}</td>
                        <td className="mono">{"—"}</td>
                        <td>
                          <span className="pill pill--late">{"متأخر 44 د"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>{"موظف 03"}</td>
                        <td>{"التسجيل"}</td>
                        <td className="mono">{"08:01"}</td>
                        <td className="mono">{"—"}</td>
                        <td>
                          <span className="pill pill--ok">{"حاضر"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>{"موظف 04"}</td>
                        <td>{"المالية"}</td>
                        <td className="mono">{"08:19"}</td>
                        <td className="mono">{"—"}</td>
                        <td>
                          <span className="pill pill--late">{"متأخر 19 د"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>{"موظف 05"}</td>
                        <td>{"المالية"}</td>
                        <td className="mono">{"—"}</td>
                        <td className="mono">{"—"}</td>
                        <td>
                          <span className="pill pill--absent">{"غائب"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>{"موظف 06"}</td>
                        <td>{"تقنية المعلومات"}</td>
                        <td className="mono">{"07:50"}</td>
                        <td className="mono">{"14:30"}</td>
                        <td>
                          <span className="pill pill--ok">{"انصرف"}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </section>
                <section className="card panel" aria-labelledby="tasks-h">
                  <h2 id="tasks-h">{"إنجاز المهام حسب القسم"}</h2>
                  <div className="dept">
                    <div className="dept__head">
                      <span>{"التسجيل"}</span>
                      <span className="mono">{"8 / 10"}</span>
                    </div>
                    <div className="bar">
                      <span style={{ width: "80%" }} />
                    </div>
                  </div>
                  <div className="dept">
                    <div className="dept__head">
                      <span>{"شؤون الطلبة"}</span>
                      <span className="mono">{"5 / 9"}</span>
                    </div>
                    <div className="bar">
                      <span style={{ width: "56%" }} />
                    </div>
                  </div>
                  <div className="dept">
                    <div className="dept__head">
                      <span>{"المالية"}</span>
                      <span className="mono">{"3 / 6"}</span>
                    </div>
                    <div className="bar">
                      <span style={{ width: "50%" }} />
                    </div>
                  </div>
                  <div className="dept">
                    <div className="dept__head">
                      <span>{"تقنية المعلومات"}</span>
                      <span className="mono">{"7 / 8"}</span>
                    </div>
                    <div className="bar">
                      <span style={{ width: "88%" }} />
                    </div>
                  </div>
                </section>
              </div>
              <div className="stack-col" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <section className="card panel" aria-labelledby="req-h">
                  <h2 id="req-h">
                    {"استئذان تأخير "}
                    <span className="pill pill--pending" id="req-pill">
                      {"3"}
                    </span>
                  </h2>
                  <ul className="reqs" id="reqs">
                    <li>
                      <p>{"موظف 02 — تأخير 44 دقيقة"}</p>
                      <small>{"السبب: ازدحام الطريق • 14/12/2026"}</small>
                      <div className="req-actions">
                        <button className="ok-btn" type="button">
                          {"اعتماد"}
                        </button>
                        <button className="no-btn" type="button">
                          {"رفض"}
                        </button>
                      </div>
                    </li>
                    <li>
                      <p>{"موظف 04 — تأخير 19 دقيقة"}</p>
                      <small>{"السبب: موعد طبي صباحي • 14/12/2026"}</small>
                      <div className="req-actions">
                        <button className="ok-btn" type="button">
                          {"اعتماد"}
                        </button>
                        <button className="no-btn" type="button">
                          {"رفض"}
                        </button>
                      </div>
                    </li>
                    <li>
                      <p>{"موظف 07 — تأخير 26 دقيقة"}</p>
                      <small>{"السبب: عطل في الحافلة • 13/12/2026"}</small>
                      <div className="req-actions">
                        <button className="ok-btn" type="button">
                          {"اعتماد"}
                        </button>
                        <button className="no-btn" type="button">
                          {"رفض"}
                        </button>
                      </div>
                    </li>
                  </ul>
                  <p className="empty" id="reqs-empty" hidden>
                    {"لا توجد طلبات بانتظار الاعتماد"}
                  </p>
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
