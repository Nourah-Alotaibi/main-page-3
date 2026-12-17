import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useLayoutEffect } from "react";

export default function ProjectsPage() {
  useLayoutEffect(() => {
    (function () {
      var R = [
        {
          id: "PRJ-2026-0046",
          t: "تعديل صلاحيات نظام الحضور",
          d: "عمادة شؤون الطلبة",
          ty: "تطوير خاصية",
          st: "review",
          w: "",
          an: "—",
          since: "3 أيام",
          late: true,
          desc: "تعديل صلاحيات المشرفين في نظام الحضور ليتمكنوا من تعديل سجلات طلبة أقسامهم فقط.",
        },
        {
          id: "PRJ-2026-0042",
          t: "نظام إدارة عهد المختبرات",
          d: "كلية الهندسة",
          ty: "نظام جديد",
          st: "review",
          w: "",
          an: "—",
          since: "يوم",
          late: false,
          desc: "نظام لتسجيل عهد المختبرات (الأجهزة والأدوات) وتسليمها واستلامها ومتابعة الجرد.",
        },
        {
          id: "PRJ-2026-0041",
          t: "خلل في حفظ الدرجات",
          d: "عمادة القبول والتسجيل",
          ty: "خلل برمجي",
          st: "review",
          w: "",
          an: "—",
          since: "اليوم",
          late: false,
          desc: "تظهر رسالة خطأ عند حفظ درجات بعض المقررات من شاشة إدخال الدرجات.",
        },
        {
          id: "PRJ-2026-0048",
          t: "أتمتة طلب صرف العهد",
          d: "الشؤون المالية",
          ty: "أتمتة إجراء",
          st: "req",
          w: "",
          an: "أ. نورة الدوسري",
          since: "6 أيام",
          late: false,
          desc: "تحويل طلب صرف العهد المالية من نموذج ورقي إلى مسار إلكتروني بالاعتمادات.",
        },
        {
          id: "PRJ-2026-0039",
          t: "ربط نظام الموارد البشرية مع جهة حكومية",
          d: "الموارد البشرية",
          ty: "ربط وتكامل",
          st: "est",
          w: "بانتظار رأي: أمن المعلومات",
          an: "م. أحمد العتيبي",
          since: "يومان",
          late: false,
          desc: "ربط بيانات الموظفين في نظام الموارد البشرية مع منصة حكومية لتبادل البيانات.",
        },
        {
          id: "PRJ-2026-0036",
          t: "شراء نظام إدارة المكتبة",
          d: "المكتبة المركزية",
          ty: "نظام جاهز",
          st: "dir",
          w: "",
          an: "—",
          since: "يومان",
          late: false,
          desc: "شراء نظام جاهز لإدارة المكتبة يشمل الفهرسة والإعارة والبحث الإلكتروني.",
        },
      ];
      var ST = {
        review: ["قيد مراجعة مكتب المشاريع", "pill--review"],
        req: ["قيد جمع المتطلبات", "pill--req"],
        est: ["قيد التقدير وتحديد طريقة التنفيذ", "pill--est"],
        dir: ["بانتظار اعتماد مدير خدمات الرقمنة", "pill--dir"],
      };
      var STEPS = [
        ["review", "مراجعة مكتب المشاريع"],
        ["req", "جمع المتطلبات (محلل الأعمال)"],
        ["est", "التقدير وتحديد طريقة التنفيذ"],
        ["dir", "اعتماد مدير خدمات الرقمنة"],
        ["run", "التنفيذ"],
      ];
      var tbody = document.querySelector("#proj tbody"),
        detail = document.getElementById("detail");
      var state = { f: "all", type: "", dept: "", an: "", q: "" };
      function esc(t) {
        var d = document.createElement("div");
        d.textContent = t;
        return d.innerHTML;
      }
      function inStage(r, f) {
        if (f === "all") return true;
        if (f === "dept") return r.w.indexOf("بانتظار رأي") === 0;
        return r.st === f;
      }

      function show(i) {
        var r = R[i],
          st = ST[r.st];
        tbody.querySelectorAll("tr").forEach(function (tr) {
          tr.classList.toggle("is-selected", Number(tr.dataset.i) === i);
        });
        var idx = STEPS.findIndex(function (s) {
          return s[0] === r.st;
        });
        var tl = STEPS.map(function (s, k) {
          return '<li class="' + (k < idx ? "done" : k === idx ? "now" : "") + '">' + s[1] + "</li>";
        }).join("");
        detail.innerHTML =
          '<h2 style="margin-bottom:8px">تفاصيل الطلب</h2>' +
          '<span class="rid">' +
          r.id +
          '</span><h3 style="margin-top:4px">' +
          esc(r.t) +
          "</h3>" +
          '<div class="meta-row"><span class="pill ' +
          st[1] +
          '">' +
          st[0] +
          "</span>" +
          (r.late ? '<span class="pill pill--absent">متأخر عن المهلة</span>' : "") +
          "</div>" +
          (r.w ? '<p class="waiting" style="margin:-4px 0 10px">' + esc(r.w) + "</p>" : "") +
          '<p class="desc">' +
          esc(r.desc) +
          "</p>" +
          '<div class="facts2"><div><small>الإدارة</small><b>' +
          esc(r.d) +
          "</b></div><div><small>النوع</small><b>" +
          esc(r.ty) +
          "</b></div>" +
          "<div><small>المحلل</small><b>" +
          esc(r.an) +
          "</b></div><div><small>في الحالة منذ</small><b" +
          (r.late ? ' class="since-late"' : "") +
          ">" +
          esc(r.since) +
          "</b></div></div>" +
          '<h2 style="font-size:14px;margin:4px 0 10px">مسار الطلب</h2><ul class="tl">' +
          tl +
          "</ul>" +
          '<div class="actions-row"><a class="btn btn--primary btn--sm" href="requests/PMOReview.html">فتح الطلب</a><a class="btn btn--secondary btn--sm" href="requests/RequesterActions.html">طلب توضيح من مقدم الطلب</a></div>';
      }
      function apply() {
        var shown = 0;
        tbody.querySelectorAll("tr").forEach(function (tr) {
          var r = R[Number(tr.dataset.i)];
          var ok =
            inStage(r, state.f) &&
            (!state.type || r.ty === state.type) &&
            (!state.dept || r.d === state.dept) &&
            (!state.an || r.an === state.an) &&
            (!state.q || (r.id + " " + r.t).toLowerCase().indexOf(state.q) !== -1);
          tr.hidden = !ok;
          if (ok) shown++;
        });
        document.getElementById("proj-empty").hidden = shown !== 0;
      }
      document.querySelectorAll("[data-f]").forEach(function (b) {
        b.querySelector(".n").textContent = R.filter(function (r) {
          return inStage(r, b.dataset.f);
        }).length;
        b.addEventListener("click", function () {
          state.f = b.dataset.f;
          document.querySelectorAll("[data-f]").forEach(function (x) {
            x.setAttribute("aria-pressed", String(x === b));
          });
          apply();
        });
      });
      [
        ["f-type", "type"],
        ["f-dept", "dept"],
        ["f-an", "an"],
      ].forEach(function (p) {
        document.getElementById(p[0]).addEventListener("change", function (e) {
          state[p[1]] = e.target.value;
          apply();
        });
      });
      document.getElementById("q").addEventListener("input", function (e) {
        state.q = e.target.value.trim().toLowerCase();
        apply();
      });
      tbody.addEventListener("click", function (e) {
        var tr = e.target.closest("tr");
        if (tr) show(Number(tr.dataset.i));
      });
      tbody.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          var tr = e.target.closest("tr");
          if (tr) show(Number(tr.dataset.i));
        }
      });
      show(0);
    })();
  }, []);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"لوحة مكتب المشاريع"} expanded={[19]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"لوحة مكتب المشاريع"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="index.html">
                {"الصفحة الرئيسية"}
              </a>
            </div>
          </header>
          <main className="content" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumbs2" aria-label="مسار الصفحة">
              <a href="index.html">{"الرئيسية"}</a>
              <span>{"/"}</span>
              <span>{"إدارة المشاريع"}</span>
              <span>{"/"}</span>
              <b style={{ color: "var(--text)" }}>{"لوحة مكتب المشاريع"}</b>
            </nav>
            <section className="kpis" aria-label="ملخص">
              <div className="card kpi">
                <div>
                  <small>{"جديدة للمراجعة"}</small>
                  <strong>{"3"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "var(--primary-container)" }}>
                  <span className="icon">{"fiber_new"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"بانتظار رد مقدم الطلب"}</small>
                  <strong>{"2"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "var(--tertiary-container)" }}>
                  <span className="icon">{"hourglass_top"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"قيد جمع المتطلبات"}</small>
                  <strong>{"4"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#B9FFE6" }}>
                  <span className="icon">{"fact_check"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"قيد التقدير"}</small>
                  <strong>{"2"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#FFF1CC" }}>
                  <span className="icon">{"calculate"}</span>
                </span>
              </div>
              <div className="card kpi">
                <div>
                  <small>{"متأخرة عن المهلة"}</small>
                  <strong style={{ color: "var(--danger)" }}>{"1"}</strong>
                </div>
                <span className="kpi__ic" style={{ background: "#FFDAD6" }}>
                  <span className="icon">{"warning"}</span>
                </span>
              </div>
            </section>
            <div className="two">
              <section className="card panel" aria-labelledby="proj-h" style={{ minWidth: "0" }}>
                <h2 id="proj-h">{"طلبات الأنظمة والمشاريع"}</h2>
                <div className="tabs" role="group" aria-label="تصفية حسب المرحلة" style={{ marginBottom: "12px" }}>
                  <button type="button" data-f="all" aria-pressed="true">
                    {"الكل"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="review" aria-pressed="false">
                    {"المراجعة"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="applicant" aria-pressed="false">
                    {"بانتظار مقدم الطلب"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="req" aria-pressed="false">
                    {"جمع المتطلبات"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="est" aria-pressed="false">
                    {"التقدير"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="dept" aria-pressed="false">
                    {"بانتظار رأي قسم مختص"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="dir" aria-pressed="false">
                    {"بانتظار مدير الرقمنة"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="run" aria-pressed="false">
                    {"قيد التنفيذ"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="hold" aria-pressed="false">
                    {"مؤجلة"}
                    <span className="n" />
                  </button>
                  <button type="button" data-f="closed" aria-pressed="false">
                    {"مغلقة"}
                    <span className="n" />
                  </button>
                </div>
                <div className="tools">
                  <div className="filters">
                    <select id="f-type" aria-label="النوع">
                      <option value="">{"كل الأنواع"}</option>
                      <option>{"نظام جديد"}</option>
                      <option>{"تطوير خاصية"}</option>
                      <option>{"ربط وتكامل"}</option>
                      <option>{"خلل برمجي"}</option>
                      <option>{"أتمتة إجراء"}</option>
                      <option>{"نظام جاهز"}</option>
                    </select>
                    <select id="f-dept" aria-label="الإدارة">
                      <option value="">{"كل الإدارات"}</option>
                      <option>{"عمادة شؤون الطلبة"}</option>
                      <option>{"كلية الهندسة"}</option>
                      <option>{"الموارد البشرية"}</option>
                      <option>{"عمادة القبول والتسجيل"}</option>
                      <option>{"الشؤون المالية"}</option>
                      <option>{"المكتبة المركزية"}</option>
                    </select>
                    <select id="f-an" aria-label="المحلل">
                      <option value="">{"كل المحللين"}</option>
                      <option>{"أ. نورة الدوسري"}</option>
                      <option>{"م. أحمد العتيبي"}</option>
                    </select>
                  </div>
                  <label className="search">
                    <span className="sr-only">{"بحث"}</span>
                    <span className="icon" aria-hidden="true">
                      {"search"}
                    </span>
                    <input type="search" id="q" placeholder="بحث برقم الطلب أو العنوان..." />
                  </label>
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table id="proj">
                    <thead>
                      <tr>
                        <th>{"رقم الطلب"}</th>
                        <th>{"العنوان"}</th>
                        <th>{"الإدارة"}</th>
                        <th>{"النوع"}</th>
                        <th>{"الحالة"}</th>
                        <th>{"المحلل"}</th>
                        <th>{"في الحالة منذ"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr data-i="0" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0046"}</td>
                        <td className="p-name">{"تعديل صلاحيات نظام الحضور"}</td>
                        <td>{"عمادة شؤون الطلبة"}</td>
                        <td>
                          <span className="type-chip">{"تطوير خاصية"}</span>
                        </td>
                        <td>
                          <span className="pill pill--review">{"قيد مراجعة مكتب المشاريع"}</span>
                        </td>
                        <td>{"—"}</td>
                        <td>
                          <span className="since-late">{"3 أيام • متأخر"}</span>
                        </td>
                      </tr>
                      <tr data-i="1" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0042"}</td>
                        <td className="p-name">{"نظام إدارة عهد المختبرات"}</td>
                        <td>{"كلية الهندسة"}</td>
                        <td>
                          <span className="type-chip">{"نظام جديد"}</span>
                        </td>
                        <td>
                          <span className="pill pill--review">{"قيد مراجعة مكتب المشاريع"}</span>
                        </td>
                        <td>{"—"}</td>
                        <td>
                          <span>{"يوم"}</span>
                        </td>
                      </tr>
                      <tr data-i="2" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0041"}</td>
                        <td className="p-name">{"خلل في حفظ الدرجات"}</td>
                        <td>{"عمادة القبول والتسجيل"}</td>
                        <td>
                          <span className="type-chip">{"خلل برمجي"}</span>
                        </td>
                        <td>
                          <span className="pill pill--review">{"قيد مراجعة مكتب المشاريع"}</span>
                        </td>
                        <td>{"—"}</td>
                        <td>
                          <span>{"اليوم"}</span>
                        </td>
                      </tr>
                      <tr data-i="3" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0048"}</td>
                        <td className="p-name">{"أتمتة طلب صرف العهد"}</td>
                        <td>{"الشؤون المالية"}</td>
                        <td>
                          <span className="type-chip">{"أتمتة إجراء"}</span>
                        </td>
                        <td>
                          <span className="pill pill--req">{"قيد جمع المتطلبات"}</span>
                        </td>
                        <td>{"أ. نورة الدوسري"}</td>
                        <td>
                          <span>{"6 أيام"}</span>
                        </td>
                      </tr>
                      <tr data-i="4" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0039"}</td>
                        <td className="p-name">{"ربط نظام الموارد البشرية مع جهة حكومية"}</td>
                        <td>{"الموارد البشرية"}</td>
                        <td>
                          <span className="type-chip">{"ربط وتكامل"}</span>
                        </td>
                        <td>
                          <span className="pill pill--est">{"قيد التقدير وتحديد طريقة التنفيذ"}</span>
                          <span className="waiting">{"بانتظار رأي: أمن المعلومات"}</span>
                        </td>
                        <td>{"م. أحمد العتيبي"}</td>
                        <td>
                          <span>{"يومان"}</span>
                        </td>
                      </tr>
                      <tr data-i="5" tabIndex="0">
                        <td className="rid">{"PRJ-2026-0036"}</td>
                        <td className="p-name">{"شراء نظام إدارة المكتبة"}</td>
                        <td>{"المكتبة المركزية"}</td>
                        <td>
                          <span className="type-chip">{"نظام جاهز"}</span>
                        </td>
                        <td>
                          <span className="pill pill--dir">{"بانتظار اعتماد مدير خدمات الرقمنة"}</span>
                        </td>
                        <td>{"—"}</td>
                        <td>
                          <span>{"يومان"}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="empty" id="proj-empty" hidden>
                  {"لا توجد طلبات في هذه المرحلة"}
                </p>
              </section>
              <section className="card panel detail" aria-live="polite" id="detail" />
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
