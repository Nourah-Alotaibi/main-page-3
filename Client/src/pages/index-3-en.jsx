import { Portal, Sidebar, Scrim, MenuButton, HomeCharts } from "../Portal.jsx";

export default function Index3EnPage() {
  return (
    <>
      <Portal>
        <Sidebar menu={1} active={"Home 3"} expanded={[2]} />
        <Scrim />
        <div className="main">
          <header className="topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"Menu"} />
              <h1 className="topbar__title">{"Home Page"}</h1>
            </div>
            <div className="topbar__actions">
              <a className="icon-btn" href="#" aria-label="Notifications">
                <span className="icon" aria-hidden="true">
                  {"notifications"}
                </span>
                <span className="dot" />
              </a>
              <a className="btn btn--primary btn--pill" href="index-3.html" lang="ar">
                {"عربي"}
              </a>
            </div>
          </header>
          <main className="content">
            <section className="hero">
              <p className="hero__eyebrow">{"Internal Employee Portal"}</p>
              <h1 className="hero__title">{"Welcome to Abdullah Al Salem University Portal"}</h1>
              <p className="hero__sub">
                {"Announcements, circulars, and employee services in one place • Friday, "}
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
                {"Notifications"}
              </h2>
              <div className="quick">
                <a className="card quick__item" href="employee.html">
                  <span className="quick__txt">
                    <small>{"My Tasks"}</small>
                    <strong aria-label="7 new">{"7"}</strong>
                  </span>
                  <span className="quick__ic bg-blue">
                    <span className="icon" aria-hidden="true">
                      {"task_alt"}
                    </span>
                  </span>
                </a>
                <a className="card quick__item" href="#">
                  <span className="quick__txt">
                    <small>{"Correspondence"}</small>
                    <strong aria-label="5 new">{"5"}</strong>
                  </span>
                  <span className="quick__ic bg-teal">
                    <span className="icon" aria-hidden="true">
                      {"mail"}
                    </span>
                  </span>
                </a>
                <a className="card quick__item" href="#">
                  <span className="quick__txt">
                    <small>{"Services & Support"}</small>
                    <strong aria-label="2 new">{"2"}</strong>
                  </span>
                  <span className="quick__ic bg-amber">
                    <span className="icon" aria-hidden="true">
                      {"headset_mic"}
                    </span>
                  </span>
                </a>
                <a className="card quick__item" href="requests/RequestsLanding.html">
                  <span className="quick__txt">
                    <small>{"Service Request"}</small>
                    <strong aria-label="1 new">{"1"}</strong>
                  </span>
                  <span className="quick__ic bg-blue">
                    <span className="icon" aria-hidden="true">
                      {"assignment"}
                    </span>
                  </span>
                </a>
                <a className="card quick__item" href="#">
                  <span className="quick__txt">
                    <small>{"Room Booking"}</small>
                    <strong aria-label="2 new">{"2"}</strong>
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
                      {"My Dashboard"}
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
                      {"Announcements & Circulars"}
                    </h2>
                  </div>
                  <a className="card feature" href="announcement.html">
                    <div className="cover cover--feature">
                      <img
                        src="assets/img/innovation-center.jpg"
                        alt="Opening of the Innovation and Digital Transformation Center"
                      />
                    </div>
                    <div className="feature__body">
                      <div className="feature__row">
                        <span className="tag-teal">{"Featured Announcement"}</span>
                        <span className="meta">{"14/12/2026"}</span>
                      </div>
                      <h3 className="feature__title">
                        {"Opening of the Innovation & Digital Transformation Center"}
                      </h3>
                      <p className="feature__text">
                        {
                          "All faculty and administrative staff are invited to attend the official opening ceremony and explore the new smart campus services on Monday at 10:00 AM."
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
                        <h3 className="thumb__title">{"Research Tools and AI Workshop"}</h3>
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
                        <h3 className="thumb__title">{"Staff Smart Access Card Update"}</h3>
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
                        <h3 className="thumb__title">{"Video Tour of the Digital Transformation Labs 2026"}</h3>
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
                  <h3 id="circ-title">{"Latest Circulars"}</h3>
                  <span>{"5 items"}</span>
                </div>
                <ul className="circ-list">
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"10"}</b>
                        <small>{"Dec"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"Updated Working Hours"}</p>
                        <p className="circ-item__sub">{"Sun–Thu, 08:00 AM – 02:30 PM"}</p>
                        <p className="circ-item__time">{"Thu • 09:00 AM"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"08"}</b>
                        <small>{"Dec"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"Annual Leave Cutoff Notice"}</p>
                        <p className="circ-item__sub">{"Submit requests before 20/12/2026"}</p>
                        <p className="circ-item__time">{"Tue • 11:15 AM"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"05"}</b>
                        <small>{"Dec"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"Cybersecurity Policy Update"}</p>
                        <p className="circ-item__sub">{"MFA mandatory for all staff accounts"}</p>
                        <p className="circ-item__time">{"Sat • 10:00 AM"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"02"}</b>
                        <small>{"Dec"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"2026 Annual Appraisal Cycle"}</p>
                        <p className="circ-item__sub">{"Self-assessment portal open for heads"}</p>
                        <p className="circ-item__time">{"Wed • 08:45 AM"}</p>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a className="circ-item" href="circular.html">
                      <span className="date-chip">
                        <b>{"28"}</b>
                        <small>{"Nov"}</small>
                      </span>
                      <span>
                        <p className="circ-item__title">{"Admin Parking Maintenance"}</p>
                        <p className="circ-item__sub">{"Temporary access via East Gate"}</p>
                        <p className="circ-item__time">{"Thu • 01:20 PM"}</p>
                      </span>
                    </a>
                  </li>
                </ul>
                <a className="btn btn--primary btn--block" href="circular.html">
                  {"More Circulars "}
                  <span className="icon" aria-hidden="true">
                    {"arrow_forward"}
                  </span>
                </a>
              </aside>
            </div>
          </main>
          <footer className="footer">
            <span>{"© 2026 Abdullah Al Salem University — Internal Use Only"}</span>
            <span className="mono" dir="ltr">
              {"+965 24637000 • info@aasu.edu.kw"}
            </span>
          </footer>
        </div>
      </Portal>
    </>
  );
}
