import { Portal, Sidebar, Scrim, MenuButton, HomeCharts } from "../Portal.jsx";

export default function Index3Page() {
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"الرئيسية 3"} expanded={[4]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1 className="topbar__title">{"الصفحة الرئيسية"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="icon-btn" href="#" aria-label="الإشعارات">
                <span className="icon" aria-hidden="true">
                  {"notifications"}
                </span>
                <span className="dot" />
              </a>
              <a className="btn btn--primary btn--pill" href="index-3-en.html" lang="en">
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
            <section className="stack" aria-labelledby="quick-title">
              <h2 className="section-title" id="quick-title" style={{ fontSize: "16px" }}>
                {"الإشعارات"}
              </h2>
              <div className="quick">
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
            </section>
            <div className="home-overview">
              <div className="home-feed">
                <details className="home-dashboard" open>
                  <summary>
                    <h2 className="section-title" id="dashboard-title">
                      <span className="diamond" aria-hidden="true" />
                      {"لوحتي"}
                      <span className="icon" aria-hidden="true">
                        {"expand_more"}
                      </span>
                    </h2>
                  </summary>
                  <HomeCharts />
                </details>
                <section className="stack" aria-labelledby="ann-title">
                  <div className="section-head">
                    <h2 className="section-title" id="ann-title">
                      <span className="diamond" aria-hidden="true" />
                      {"الإعلانات والتعاميم"}
                    </h2>
                  </div>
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
                  <div className="thumbs">
                    <article className="card thumb">
                      <div className="cover cover--thumb">
                        <img src="assets/img/ai-workshop.jpg" alt="" loading="lazy" />
                      </div>
                      <div className="thumb__body">
                        <h3 className="thumb__title">{"ورشة أدوات البحث والذكاء الاصطناعي"}</h3>
                        <time className="meta" dir="ltr" dateTime="2026-12-22">
                          {"22/12/2026"}
                        </time>
                      </div>
                    </article>
                    <article className="card thumb">
                      <div className="cover cover--thumb">
                        <img src="assets/img/access-card.jpg" alt="" loading="lazy" />
                      </div>
                      <div className="thumb__body">
                        <h3 className="thumb__title">{"تحديث بطاقات الدخول الذكية للموظفين"}</h3>
                        <time className="meta" dir="ltr" dateTime="2026-12-20">
                          {"20/12/2026"}
                        </time>
                      </div>
                    </article>
                    <article className="card thumb">
                      <div className="cover cover--thumb">
                        <img src="assets/img/forum.jpg" alt="" loading="lazy" />
                      </div>
                      <div className="thumb__body">
                        <h3 className="thumb__title">{"فيديو تعريفي: جولة في مختبرات التحول الرقمي 2026"}</h3>
                        <time className="meta" dir="ltr" dateTime="2026-12-18">
                          {"18/12/2026"}
                        </time>
                      </div>
                    </article>
                  </div>
                </section>
              </div>
              <aside className="card circulars" aria-labelledby="circ-title">
                <div className="circulars__head">
                  <h3 id="circ-title">{"آخر التعاميم"}</h3>
                  <span>{"5 تعاميم"}</span>
                </div>
                <ul className="circ-list">
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"10"}</b>
                        <small>{"ديسمبر"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"مواعيد العمل الجديدة"}</p>
                        <p className="circ-item__sub">{"الأحد–الخميس، 08:00 ص – 02:30 م"}</p>
                        <p className="circ-item__time">{"الخميس • 09:00 ص"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"08"}</b>
                        <small>{"ديسمبر"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"إغلاق طلبات الإجازات السنوية"}</p>
                        <p className="circ-item__sub">{"يرجى تقديم الطلبات قبل 20/12/2026"}</p>
                        <p className="circ-item__time">{"الثلاثاء • 11:15 ص"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"05"}</b>
                        <small>{"ديسمبر"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"تحديث سياسة الأمن السيبراني"}</p>
                        <p className="circ-item__sub">{"تفعيل المصادقة الثنائية لجميع الحسابات"}</p>
                        <p className="circ-item__time">{"السبت • 10:00 ص"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"02"}</b>
                        <small>{"ديسمبر"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"تقييم الأداء السنوي 2026"}</p>
                        <p className="circ-item__sub">{"فتح بوابة التقييم الذاتي لرؤساء الأقسام"}</p>
                        <p className="circ-item__time">{"الأربعاء • 08:45 ص"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"28"}</b>
                        <small>{"نوفمبر"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"صيانة مواقف مبنى الإدارة"}</p>
                        <p className="circ-item__sub">{"تحويل الدخول مؤقتاً إلى البوابة الشرقية"}</p>
                        <p className="circ-item__time">{"الخميس • 01:20 م"}</p>
                      </span>
                    </a>
                  </li>
                </ul>
                <a className="btn btn--primary btn--block" href="circular.html">
                  {"المزيد من التعاميم "}
                  <span className="icon" aria-hidden="true">
                    {"arrow_back"}
                  </span>
                </a>
              </aside>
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
