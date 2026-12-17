import {
  Fragment,
  useState,
  useEffect,
  useLayoutEffect,
  createContext,
  useContext,
} from "react";
import menus from "./menus.json";

const english = document.documentElement.lang === "en";
const t = (ar, en) => (english ? en : ar);
const MobileMenu = createContext(null);

export function Portal({ children }) {
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    document.body.classList.toggle("nav-open", open);
  }, [open]);
  useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  return (
    <MobileMenu.Provider value={{ open, setOpen }}>
      <div
        className="shell"
        onClick={(e) => {
          if (e.target.closest('a[href="#"]:not(.icon-btn)'))
            e.preventDefault();
        }}
      >
        {children}
      </div>
    </MobileMenu.Provider>
  );
}
export function MenuButton({ label }) {
  const { open, setOpen } = useContext(MobileMenu);
  return (
    <button
      type="button"
      className="icon-btn menu-btn"
      aria-label={label}
      aria-controls="sidebar"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
    >
      <span className="icon" aria-hidden="true">
        menu
      </span>
    </button>
  );
}
export function Scrim() {
  const { setOpen } = useContext(MobileMenu);
  return <div className="scrim" onClick={() => setOpen(false)} />;
}

function Link({ item, active, collapsed }) {
  const current = item.label === active;
  return (
    <a
      href={item.href}
      className={current ? "nav__link is-active" : "nav__link"}
      title={collapsed ? item.label : undefined}
      aria-current={current ? "page" : undefined}
    >
      {item.icon && (
        <span className="icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      {item.label}
    </a>
  );
}

export function Sidebar({ menu, active, expanded }) {
  const storageKey = "aasu-sidebar-collapsed";
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === "1";
    } catch {
      return false;
    }
  });
  const [groups, setGroups] = useState(expanded);
  const [search, setSearch] = useState("");
  useLayoutEffect(() => {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    try {
      localStorage.setItem(storageKey, collapsed ? "1" : "0");
    } catch {
      /* Private browsing */
    }
  }, [collapsed]);
  function toggle(i) {
    setCollapsed(false);
    setGroups((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );
  }
  const label = collapsed
    ? t("إظهار القائمة", "Show menu")
    : t("إخفاء القائمة", "Hide menu");
  return (
    <>
      <aside
        className="sidebar"
        id="sidebar"
        aria-label={t("القائمة الرئيسية", "Main menu")}
      >
        <a className="sidebar__logo" href={t("index.html", "index-en.html")}>
          <img
            src={t("assets/img/logo-r.png", "assets/img/logo-l.png")}
            alt={t("جامعة عبدالله السالم", "Abdullah Al Salem University")}
          />
        </a>
        <label className="sidebar__search">
          <span className="sr-only">{t("بحث في القائمة", "Search menu")}</span>
          <span className="icon" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            placeholder={t("بحث في القائمة...", "Search menu...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <nav>
          <ul className="nav">
            {menus[menu].map((item, i) => {
              const show = groups.includes(i);
              const matches = [item, ...(item.children || [])].some((x) =>
                (x.label + " " + (x.icon || ""))
                  .toLowerCase()
                  .includes(search.trim().toLowerCase()),
              );
              return (
                <li
                  key={i}
                  className={
                    "nav__item" +
                    (show ? " is-open" : "") +
                    (matches ? "" : " is-hidden")
                  }
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="nav__link"
                        aria-expanded={show}
                        onClick={() => toggle(i)}
                        title={collapsed ? item.label : undefined}
                      >
                        <span className="icon" aria-hidden="true">
                          {item.icon}
                        </span>
                        {item.label}
                        <span className="icon chev" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      <ul className="nav__sub">
                        {item.children.map((child, index) => (
                          <li key={index}>
                            <Link item={child} active={active} />
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link item={item} active={active} collapsed={collapsed} />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <button
        type="button"
        className="sidebar-toggle"
        aria-controls="sidebar"
        aria-expanded={!collapsed}
        aria-label={label}
        title={label}
        onClick={() => setCollapsed(!collapsed)}
      >
        <span className="icon" aria-hidden="true">
          chevron_right
        </span>
      </button>
    </>
  );
}

export function Rsvp({ off, on }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="btn btn--primary btn--block"
      type="button"
      data-rsvp=""
      aria-pressed={done}
      onClick={() => setDone(!done)}
    >
      <span className="icon" aria-hidden="true">
        {done ? "check_circle" : "event_available"}
      </span>
      <span data-rsvp-label="">{done ? on : off}</span>
    </button>
  );
}

export function HomeCharts() {
  const { tasks, mail } = JSON.parse(
    document.getElementById("dashboard-data").textContent,
  );
  const total = tasks.reduce((sum, count) => sum + count, 0);
  const statuses = t(
    ["مكتملة", "قيد التنفيذ", "لم تبدأ"],
    ["Completed", "In progress", "Not started"],
  );
  const labels = t(
    ["الوارد غير المقروء", "المذكرات الصادرة", "المسودات"],
    ["Unread inbox", "Memos issued", "Drafts"],
  );
  return (
    <div className="home-charts">
      <article className="card home-chart">
        <h3>{t("حالة مهامي", "My Task Status")}</h3>
        <div className="task-summary">
          <div className="task-rings">
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              fill="none"
              strokeWidth="9"
              transform="rotate(-90)"
            >
              {tasks.map((count, i) => (
                <Fragment key={i}>
                  <circle cx="60" cy="60" r={54 - 13 * i} stroke="#edf1f6" />
                  <circle
                    className={"series-" + i}
                    cx="60"
                    cy="60"
                    r={54 - 13 * i}
                    pathLength="100"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeDasharray={(100 * count) / (total || 1) + " 100"}
                  />
                </Fragment>
              ))}
            </svg>
            <b>{total}</b>
            {t("الإجمالي", "Total")}
          </div>
          <ul>
            {tasks.map((count, i) => (
              <li key={i}>
                <i className={"series-" + i} />
                {statuses[i]}
                <b>{count}</b>
              </li>
            ))}
          </ul>
        </div>
      </article>
      <article className="card home-chart">
        <h3>{t("صندوق مراسلاتي", "My Mailbox")}</h3>
        <ul className="mail-summary">
          {mail.map((value, i) => (
            <li key={i}>
              {labels[i]}
              <b>{value}</b>
              <div className={"series-" + i} style={{ "--value": value }} />
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
