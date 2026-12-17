import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useLayoutEffect } from "react";

export default function AdminAnnouncementsPage() {
  useLayoutEffect(() => {
    (function () {
      var rows = document.getElementById("rows");
      var filter = "all";
      var media = "image";

      function applyFilter() {
        rows.querySelectorAll("li").forEach(function (li) {
          li.hidden = filter !== "all" && li.dataset.type !== filter;
        });
      }
      function refreshStats() {
        var items = rows.querySelectorAll("li");
        var count = function (fn) {
          return Array.prototype.filter.call(items, fn).length;
        };
        document.getElementById("stat-total").textContent = items.length;
        // Shown on the portal = every published announcement in the list
        document.getElementById("stat-shown").textContent = count(function (li) {
          return li.dataset.hidden !== "true";
        });
      }

      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.addEventListener("click", function () {
          filter = b.dataset.filter;
          document.querySelectorAll("[data-filter]").forEach(function (x) {
            x.setAttribute("aria-pressed", String(x === b));
          });
          applyFilter();
        });
      });

      document.querySelectorAll("[data-media]").forEach(function (b) {
        b.addEventListener("click", function () {
          media = b.dataset.media;
          document.querySelectorAll("[data-media]").forEach(function (x) {
            x.setAttribute("aria-pressed", String(x === b));
          });
        });
      });

      document.getElementById("new-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var title = document.getElementById("f-title").value.trim();
        if (!title) return;
        var date = document.getElementById("f-date").value.split("-");
        var pinned = document.getElementById("f-pin").checked;
        var isVideo = media === "video";
        var li = document.createElement("li");
        li.dataset.type = media;
        li.dataset.pinned = String(pinned);
        li.innerHTML =
          '<div class="thumb-sm" style="display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.4)"><span class="icon">' +
          (isVideo ? "play_circle" : "image") +
          "</span></div>" +
          '<div style="min-width:0;flex:1"><div class="row__meta">' +
          (pinned ? '<span class="chip chip--gold">مميز</span>' : "") +
          '<span class="chip ' +
          (isVideo ? "chip--video" : "chip--img") +
          '">' +
          (isVideo ? "فيديو" : "صورة") +
          "</span>" +
          '<span class="mono">' +
          date[2] +
          "/" +
          date[1] +
          "/" +
          date[0] +
          "</span></div>" +
          '<p class="row__title"></p></div>';
        li.querySelector(".row__title").textContent = title;
        rows.insertBefore(li, rows.firstChild);
        applyFilter();
        refreshStats();
        e.target.reset();
        document.getElementById("f-date").value = "2026-12-12";
      });
    })();
  }, []);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"إدارة الإعلانات"} expanded={[6]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 style={{ fontSize: "16px", margin: "0" }}>{"إدارة الإعلانات (صور وفيديو)"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="btn btn--primary btn--pill" href="index.html">
                {"معاينة الصفحة الرئيسية"}
              </a>
            </div>
          </header>
          <main className="content">
            <section className="admin-stats" aria-label="ملخص">
              <div className="card stat">
                <div>
                  <small>{"إجمالي الإعلانات"}</small>
                  <strong id="stat-total">{"4"}</strong>
                </div>
                <span className="stat__ic" style={{ background: "var(--primary-container)" }}>
                  <span className="icon">{"campaign"}</span>
                </span>
              </div>
              <div className="card stat">
                <div>
                  <small>{"معروض"}</small>
                  <strong id="stat-shown">{"4"}</strong>
                </div>
                <span className="stat__ic" style={{ background: "#B9FFE6" }}>
                  <span className="icon">{"visibility"}</span>
                </span>
              </div>
            </section>
            <div className="admin-grid">
              <section className="card" style={{ padding: "20px" }}>
                <div className="list-head">
                  <h3>{"الإعلانات المنشورة"}</h3>
                  <div className="tabs" role="group" aria-label="تصفية">
                    <button type="button" data-filter="all" aria-pressed="true">
                      {"الكل"}
                    </button>
                    <button type="button" data-filter="image" aria-pressed="false">
                      {"صور"}
                    </button>
                    <button type="button" data-filter="video" aria-pressed="false">
                      {"فيديو"}
                    </button>
                  </div>
                </div>
                <ul className="rows" id="rows">
                  <li data-type="image" data-pinned="false">
                    <div className="thumb-sm">
                      <img src="assets/img/ai-workshop.jpg" alt="" />
                    </div>
                    <div style={{ minWidth: "0", flex: "1" }}>
                      <div className="row__meta">
                        <span className="chip chip--img">{"صورة"}</span>
                        <span className="mono">{"22/12/2026"}</span>
                      </div>
                      <p className="row__title">{"ورشة أدوات البحث والذكاء الاصطناعي"}</p>
                    </div>
                    <div className="row__actions">
                      <button className="icon-btn" type="button" aria-label="تعديل" disabled>
                        <span className="icon">{"edit"}</span>
                      </button>
                      <button className="icon-btn" type="button" aria-label="حذف" disabled>
                        <span className="icon">{"delete"}</span>
                      </button>
                    </div>
                  </li>
                  <li data-type="image" data-pinned="false">
                    <div className="thumb-sm">
                      <img src="assets/img/access-card.jpg" alt="" />
                    </div>
                    <div style={{ minWidth: "0", flex: "1" }}>
                      <div className="row__meta">
                        <span className="chip chip--img">{"صورة"}</span>
                        <span className="mono">{"20/12/2026"}</span>
                      </div>
                      <p className="row__title">{"تحديث بطاقات الدخول الذكية للموظفين"}</p>
                    </div>
                    <div className="row__actions">
                      <button className="icon-btn" type="button" aria-label="تعديل" disabled>
                        <span className="icon">{"edit"}</span>
                      </button>
                      <button className="icon-btn" type="button" aria-label="حذف" disabled>
                        <span className="icon">{"delete"}</span>
                      </button>
                    </div>
                  </li>
                  <li data-type="video" data-pinned="false">
                    <div className="thumb-sm">
                      <img src="assets/img/forum.jpg" alt="" />
                    </div>
                    <div style={{ minWidth: "0", flex: "1" }}>
                      <div className="row__meta">
                        <span className="chip chip--video">{"فيديو"}</span>
                        <span className="mono">{"18/12/2026"}</span>
                      </div>
                      <p className="row__title">{"فيديو تعريفي: جولة في مختبرات التحول الرقمي 2026"}</p>
                    </div>
                    <div className="row__actions">
                      <button className="icon-btn" type="button" aria-label="تعديل" disabled>
                        <span className="icon">{"edit"}</span>
                      </button>
                      <button className="icon-btn" type="button" aria-label="حذف" disabled>
                        <span className="icon">{"delete"}</span>
                      </button>
                    </div>
                  </li>
                  <li data-type="image" data-pinned="true">
                    <div className="thumb-sm">
                      <img src="assets/img/innovation-center.jpg" alt="" />
                    </div>
                    <div style={{ minWidth: "0", flex: "1" }}>
                      <div className="row__meta">
                        <span className="chip chip--gold">{"مميز"}</span>
                        <span className="chip chip--img">{"صورة"}</span>
                        <span className="mono">{"14/12/2026"}</span>
                      </div>
                      <p className="row__title">
                        {"افتتاح مركز الابتكار والتحول الرقمي في الحرم الجامعي الرئيسي"}
                      </p>
                    </div>
                    <div className="row__actions">
                      <button className="icon-btn" type="button" aria-label="تعديل" disabled>
                        <span className="icon">{"edit"}</span>
                      </button>
                      <button className="icon-btn" type="button" aria-label="حذف" disabled>
                        <span className="icon">{"delete"}</span>
                      </button>
                    </div>
                  </li>
                </ul>
              </section>
              <form className="card form" id="new-form" style={{ padding: "20px" }} autoComplete="off">
                <h3 style={{ margin: "0", fontSize: "16px" }}>{"إضافة إعلان جديد"}</h3>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-2)" }}>
                    {"وسائط الإعلان"}
                  </span>
                  <div className="media-toggle" role="group" aria-label="نوع الوسائط" style={{ marginTop: "6px" }}>
                    <button type="button" data-media="image" aria-pressed="true">
                      <span className="icon">{"image"}</span>
                      {"صورة"}
                    </button>
                    <button type="button" data-media="video" aria-pressed="false">
                      <span className="icon">{"videocam"}</span>
                      {"فيديو"}
                    </button>
                  </div>
                </div>
                <label>
                  {"عنوان الإعلان (بالعربية)\n            "}
                  <input
                    type="text"
                    id="f-title"
                    required
                    placeholder="مثال: جولة تعريفية مصورة في مركز الابتكار"
                  />
                </label>
                <label>
                  {"ملخص الإعلان\n            "}
                  <textarea id="f-summary" placeholder="اكتب تفاصيل الإعلان كما ستظهر في البوابة..." />
                </label>
                <label>
                  {"تاريخ النشر\n            "}
                  <input type="date" id="f-date" required defaultValue="2026-12-12" />
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    id="f-pin"
                    style={{ width: "16px", height: "16px", marginInlineEnd: "8px" }}
                  />
                  {" تثبيت كإعلان مميز في أعلى الصفحة الرئيسية"}
                </label>
                <button className="btn btn-teal" type="submit">
                  <span className="icon">{"publish"}</span>
                  {"نشر الإعلان في البوابة"}
                </button>
                <p className="note">
                  {"هذه صفحة تصميم ثابتة: النشر يضيف الإعلان إلى القائمة في هذه الصفحة فقط ولا يُحفظ."}
                </p>
              </form>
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
