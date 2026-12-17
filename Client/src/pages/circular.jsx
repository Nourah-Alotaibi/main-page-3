import { useState, useRef, useLayoutEffect } from "react";
import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";

export default function CircularPage() {
  const [zoom, setZoom] = useState(100);
  const paper = useRef(null);
  useLayoutEffect(() => {
    const node = paper.current;
    node.style.transform = "scale(" + zoom / 100 + ")";
    node.style.marginBottom = (zoom / 100 - 1) * node.offsetHeight + "px";
  }, [zoom]);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"التعاميم"} expanded={[6]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <nav className="crumbs" aria-label="مسار التنقل">
                <a href="index.html">
                  <span className="icon" aria-hidden="true">
                    {"arrow_forward"}
                  </span>
                  {"العودة إلى الرئيسية"}
                </a>
                <span aria-hidden="true">{"/"}</span>
                <span aria-current="page">{"التعاميم"}</span>
              </nav>
            </div>
            <div className="topbar__actions">
              <a className="icon-btn" href="#" aria-label="الإشعارات">
                <span className="icon" aria-hidden="true">
                  {"notifications"}
                </span>
                <span className="dot" />
              </a>
              <a className="btn btn--primary btn--pill" href="index-en.html" lang="en">
                {"English"}
              </a>
            </div>
          </header>
          <main className="content">
            <section className="card circ-header">
              <div>
                <div className="article__meta" style={{ margin: "0" }}>
                  <span className="chip chip--blue">{"CIR-2026-042"}</span>
                  <span className="chip chip--teal">{"إدارة الموارد البشرية"}</span>
                  <span className="mono">{"10/12/2026"}</span>
                </div>
                <h1>{"تعميم إداري رقم (42) بشأن مواعيد العمل الرسمية الجديدة"}</h1>
                <p>
                  {"يسري العمل بالمواعيد الجديدة اعتباراً من يوم الأحد الموافق "}
                  <span className="mono">{"13/12/2026"}</span>
                  {" لجميع الإدارات والكليات."}
                </p>
              </div>
              <a className="btn btn--primary" href="assets/docs/Circular_2026_042_Working_Hours.pdf" download="">
                <span className="icon" aria-hidden="true">
                  {"download"}
                </span>
                {"تحميل PDF "}
                <span dir="ltr">{"(420 KB)"}</span>
              </a>
            </section>
            <section className="card viewer" aria-label="عارض ملف التعميم">
              <div className="viewer__bar">
                <div className="viewer__file">
                  <span className="icon" aria-hidden="true">
                    {"picture_as_pdf"}
                  </span>
                  <span dir="ltr">{"Circular_2026_042_Working_Hours.pdf"}</span>
                </div>
                <div className="viewer__tools">
                  <button
                    className="zoom"
                    type="button"
                    data-zoom="-10"
                    onClick={() => setZoom(Math.max(60, zoom - 10))}
                    aria-label="تصغير"
                  >
                    <span className="icon" aria-hidden="true">
                      {"remove"}
                    </span>
                  </button>
                  <span data-zoom-label="" aria-live="polite" style={{ minWidth: "40px", textAlign: "center" }}>
                    {zoom}%
                  </span>
                  <button
                    className="zoom"
                    type="button"
                    data-zoom="10"
                    onClick={() => setZoom(Math.min(150, zoom + 10))}
                    aria-label="تكبير"
                  >
                    <span className="icon" aria-hidden="true">
                      {"add"}
                    </span>
                  </button>
                  <span className="sep" aria-hidden="true" />
                  <span>{"صفحة 1 من 1"}</span>
                  <span className="sep" aria-hidden="true" />
                  <a
                    className="btn btn--secondary btn--sm"
                    href="assets/docs/Circular_2026_042_Working_Hours.pdf"
                    download=""
                  >
                    <span className="icon" aria-hidden="true">
                      {"download"}
                    </span>
                    {"تنزيل"}
                  </a>
                </div>
              </div>
              <div className="viewer__stage">
                <div className="paper" ref={paper} data-zoom-target="">
                  <div className="paper__head">
                    <div>
                      <h2>{"جامعة عبدالله السالم"}</h2>
                      <p>{"مكتب الأمين العام — إدارة الموارد البشرية"}</p>
                    </div>
                    <img src="assets/img/logo-l.png" alt="شعار جامعة عبدالله السالم" />
                  </div>
                  <div className="paper__refs" dir="ltr">
                    <span>{"Date: 10/12/2026"}</span>
                    <span>{"Ref: AASU/HR/2026/042"}</span>
                  </div>
                  <div className="paper__subject">{"الموضوع: تعميم إداري بشأن مواعيد العمل الرسمية الجديدة"}</div>
                  <div className="paper__body">
                    <p>{"تحية طيبة وبعد،،،"}</p>
                    <p>
                      {
                        "استناداً إلى قرار مجلس الجامعة رقم (2026/18) وحرصاً على تنظيم سير العمل وتوحيد ساعات الدوام الرسمي في جميع مقار الجامعة، تقرر اعتماد مواعيد العمل الرسمية الجديدة اعتباراً من يوم الأحد الموافق 13/12/2026 على النحو التالي:"
                      }
                    </p>
                    <ul>
                      <li>{"أيام العمل الرسمية: من الأحد إلى الخميس."}</li>
                      <li>{"ساعات الدوام الرسمي: من الساعة 08:00 صباحاً حتى الساعة 02:30 ظهراً."}</li>
                      <li>{"تسجيل الحضور والانصراف عبر البوابة الداخلية للموظفين أو أجهزة البصمة المعتمدة."}</li>
                    </ul>
                    <p>
                      {
                        "يرجى من السادة عمداء الكليات ومديري الإدارات تعميم هذا القرار على جميع الموظفين والالتزام التام بما ورد فيه."
                      }
                    </p>
                  </div>
                  <div className="paper__sign">
                    <div>
                      <small>{"مع خالص التقدير،"}</small>
                      <b>{"الأمين العام لجامعة عبدالله السالم"}</b>
                    </div>
                    <span className="stamp" dir="ltr">
                      {"VERIFIED • E-STAMP"}
                    </span>
                  </div>
                </div>
              </div>
            </section>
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
