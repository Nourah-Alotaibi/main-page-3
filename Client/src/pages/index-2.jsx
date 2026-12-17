import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";

export default function Index2Page() {
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"الرئيسية 2"} expanded={[]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 className="topbar__title">{"الرئيسية 2"}</h1>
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
            <section className="hero">
              <p className="hero__eyebrow">{"البوابة الداخلية للموظفين"}</p>
              <h1 className="hero__title">{"أهلاً بكم في بوابة جامعة عبدالله السالم"}</h1>
              <p className="hero__sub">
                {"الإعلانات والتعاميم والخدمات في مكان واحد • الجمعة، "}
                <span className="mono">{"11/12/2026"}</span>
              </p>
              <div className="hero__shapes" aria-hidden="true">
                <span className="shape-sq" />
                <span className="shape-tri" />
                <span className="shape-dia" />
                <span className="shape-dot" />
              </div>
            </section>
            <section className="stack" aria-labelledby="ann-title">
              <div className="section-head">
                <h2 className="section-title" id="ann-title">
                  <span className="diamond" aria-hidden="true" />
                  {"الإعلانات والتعاميم"}
                </h2>
              </div>
              <div className="grid-home">
                <div className="stack">
                  <a className="card feature" href="announcement.html">
                    <div className="cover cover--feature">
                      <img
                        src="assets/img/innovation-center.jpg"
                        alt="افتتاح مركز الابتكار والتحول الرقمي في الحرم الجامعي الرئيسي"
                      />
                    </div>
                    <div className="feature__body">
                      <div className="feature__row">
                        <span className="tag-teal">{"إعلان مميز"}</span>
                        <span className="meta">{"14/12/2026"}</span>
                      </div>
                      <h3 className="feature__title">
                        {"افتتاح مركز الابتكار والتحول الرقمي في الحرم الجامعي الرئيسي"}
                      </h3>
                      <p className="feature__text">
                        {
                          "ندعو جميع أعضاء الهيئة الإدارية والأكاديمية لحضور حفل الافتتاح الرسمي والتعرف على الخدمات الذكية الجديدة يوم الاثنين الساعة 10:00 صباحاً في المبنى الرئيسي."
                        }
                      </p>
                    </div>
                  </a>
                </div>
                <aside className="card circulars quick-side" aria-labelledby="qa-title">
                  <div className="circulars__head">
                    <h3 id="qa-title">{"إجراءات سريعة"}</h3>
                  </div>
                  <div className="quick quick--stack">
                    <a className="card quick__item" href="employee.html">
                      <span className="quick__txt">
                        <small>{"مهامي"}</small>
                        <strong aria-label="7 جديد">{"7"}</strong>
                      </span>
                      <span className="quick__ic bg-blue">
                        <span className="icon" aria-hidden="true">
                          {"task_alt"}
                        </span>
                      </span>
                    </a>
                    <a className="card quick__item" href="#">
                      <span className="quick__txt">
                        <small>{"المراسلات"}</small>
                        <strong aria-label="5 جديد">{"5"}</strong>
                      </span>
                      <span className="quick__ic bg-teal">
                        <span className="icon" aria-hidden="true">
                          {"mail"}
                        </span>
                      </span>
                    </a>
                    <a className="card quick__item" href="#">
                      <span className="quick__txt">
                        <small>{"نظام الحضور والانصراف"}</small>
                        <strong aria-label="4 جديد">{"4"}</strong>
                      </span>
                      <span className="quick__ic bg-amber">
                        <span className="icon" aria-hidden="true">
                          {"schedule"}
                        </span>
                      </span>
                    </a>
                    <a className="card quick__item" href="#">
                      <span className="quick__txt">
                        <small>{"الخدمات والدعم"}</small>
                        <strong aria-label="2 جديد">{"2"}</strong>
                      </span>
                      <span className="quick__ic bg-amber">
                        <span className="icon" aria-hidden="true">
                          {"headset_mic"}
                        </span>
                      </span>
                    </a>
                    <a className="card quick__item" href="requests/RequestsLanding.html">
                      <span className="quick__txt">
                        <small>{"طلب خدمة"}</small>
                        <strong aria-label="1 جديد">{"1"}</strong>
                      </span>
                      <span className="quick__ic bg-blue">
                        <span className="icon" aria-hidden="true">
                          {"assignment"}
                        </span>
                      </span>
                    </a>
                    <a className="card quick__item" href="#">
                      <span className="quick__txt">
                        <small>{"حجز قاعة"}</small>
                        <strong aria-label="2 جديد">{"2"}</strong>
                      </span>
                      <span className="quick__ic bg-teal">
                        <span className="icon" aria-hidden="true">
                          {"meeting_room"}
                        </span>
                      </span>
                    </a>
                  </div>
                </aside>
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
