import { Portal, Sidebar, Scrim, MenuButton, Rsvp } from "../Portal.jsx";

export default function AnnouncementPage() {
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"الإعلانات"} expanded={[6]} />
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
                <span aria-current="page">{"الإعلانات"}</span>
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
            <div className="grid-detail">
              <article className="card article">
                <div className="cover ">
                  <img src="assets/img/innovation-center-wide.jpg" alt="صورة مركز الابتكار والتحول الرقمي" />
                </div>
                <div className="article__body">
                  <div className="article__meta">
                    <span className="chip chip--teal">{"إعلان مميز"}</span>
                    <span>{"إدارة العلاقات العامة والإعلام"}</span>
                    <span className="mono">{"14/12/2026"}</span>
                  </div>
                  <h1 className="article__title">
                    {"افتتاح مركز الابتكار والتحول الرقمي في الحرم الجامعي الرئيسي"}
                  </h1>
                  <div className="article__text">
                    <p>
                      {
                        "يسر إدارة جامعة عبدالله السالم دعوة جميع أعضاء الهيئة الأكاديمية والإدارية لحضور حفل الافتتاح الرسمي لمركز الابتكار والتحول الرقمي في الحرم الجامعي الرئيسي، وذلك يوم الاثنين الموافق "
                      }
                      <span className="mono">{"14/12/2026"}</span>
                      {" في تمام الساعة 10:00 صباحاً."}
                    </p>
                    <p>
                      {
                        "يتضمن المركز مختبرات متخصصة في الذكاء الاصطناعي، ومنصات تفاعلية لعرض الخدمات الرقمية الجديدة للموظفين والطلبة، بالإضافة إلى قاعات عمل مشتركة لدعم المشاريع البحثية والمبادرات التقنية."
                      }
                    </p>
                    <p>
                      {
                        "سيتم تقديم عروض حية حول منظومة الخدمات الذكية الجديدة، يليها جولة تعريفية في مرافق المركز."
                      }
                    </p>
                  </div>
                </div>
              </article>
              <div className="stack">
                <section className="card side-card" aria-labelledby="ev-title">
                  <h3 id="ev-title">{"تفاصيل الفعالية"}</h3>
                  <ul className="facts">
                    <li>
                      <span className="icon" aria-hidden="true">
                        {"calendar_today"}
                      </span>
                      <div>
                        <small>{"التاريخ"}</small>
                        <span className="mono">{"14/12/2026"}</span>
                      </div>
                    </li>
                    <li>
                      <span className="icon" aria-hidden="true">
                        {"schedule"}
                      </span>
                      <div>
                        <small>{"الوقت"}</small>
                        <span>{"10:00 صباحاً – 12:00 ظهراً"}</span>
                      </div>
                    </li>
                    <li>
                      <span className="icon" aria-hidden="true">
                        {"location_on"}
                      </span>
                      <div>
                        <small>{"الموقع"}</small>
                        <span>{"المبنى الرئيسي — البهو المركزي"}</span>
                      </div>
                    </li>
                  </ul>
                  <Rsvp off={"تأكيد الحضور"} on={"تم تأكيد حضورك"} />
                </section>
                <section className="card side-card" aria-labelledby="att-title">
                  <h3 id="att-title">{"المرفقات"}</h3>
                  <div className="file">
                    <span className="icon" aria-hidden="true">
                      {"picture_as_pdf"}
                    </span>
                    <span className="file__name">
                      {"برنامج حفل الافتتاح.pdf"}
                      <span className="file__size" dir="ltr">
                        {"285 KB"}
                      </span>
                    </span>
                    <a
                      className="btn btn--secondary btn--sm"
                      href="assets/docs/opening-ceremony-program.pdf"
                      download=""
                      aria-label="تحميل برنامج حفل الافتتاح"
                    >
                      <span className="icon" aria-hidden="true">
                        {"download"}
                      </span>
                    </a>
                  </div>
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
