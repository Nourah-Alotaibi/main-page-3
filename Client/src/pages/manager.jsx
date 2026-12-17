import { Portal, Sidebar, Scrim, MenuButton } from "../Portal.jsx";
import { useState, useRef, useEffect } from "react";
const initial = {
  groups: [
    {
      id: "perm",
      kind: "att",
      label: "أذونات للاعتماد",
      icon: "schedule",
      items: [
        {
          t: "موظف 02 — استئذان تأخير 44 دقيقة",
          s: "السبب: ازدحام الطريق • 14/12/2026",
        },
        {
          t: "موظف 04 — استئذان تأخير 19 دقيقة",
          s: "السبب: موعد طبي صباحي • 14/12/2026",
        },
        {
          t: "موظف 07 — استئذان تأخير 26 دقيقة",
          s: "السبب: عطل في الحافلة • 13/12/2026",
        },
      ],
    },
    {
      id: "task",
      kind: "att",
      label: "مهام عمل",
      icon: "work",
      items: [
        {
          t: "مراجعة تقرير الحضور الشهري",
          s: "مُسندة من: إدارة الموارد البشرية • مطلوب قبل 18/12/2026",
        },
      ],
    },
    {
      id: "leave",
      kind: "att",
      label: "اعتماد إجازات",
      icon: "event",
      items: [
        {
          t: "موظف 01 — إجازة دورية 5 أيام",
          s: "من 21/12/2026 إلى 25/12/2026",
        },
        {
          t: "موظف 03 — إجازة مرضية يومان",
          s: "15/12/2026 – 16/12/2026 • مرفق تقرير",
        },
        { t: "موظف 05 — إجازة طارئة يوم", s: "17/12/2026" },
        {
          t: "موظف 06 — إجازة دورية 10 أيام",
          s: "من 28/12/2026 إلى 08/01/2027",
        },
        {
          t: "موظف 09 — إجازة بدون راتب 3 أيام",
          s: "من 04/01/2027 إلى 06/01/2027",
        },
      ],
    },
    {
      id: "finger",
      kind: "att",
      label: "نسيان البصمة",
      icon: "fingerprint",
      items: [
        {
          t: "موظف 02 — نسيان بصمة الانصراف",
          s: "15/12/2026 • وقت الانصراف المذكور 02:35 م",
        },
        {
          t: "موظف 08 — نسيان بصمة الحضور",
          s: "16/12/2026 • وقت الحضور المذكور 07:55 ص",
        },
      ],
    },
    {
      id: "train",
      kind: "trn",
      label: "دورات تدريبية",
      icon: "school",
      items: [
        {
          t: "موظف 04 — دورة إدارة المشاريع الاحترافية",
          s: "5 أيام • تبدأ 11/01/2027",
        },
        {
          t: "موظف 06 — دورة الأمن السيبراني للموظفين",
          s: "يومان • تبدأ 20/01/2027",
        },
      ],
    },
  ],
  notifs: [
    {
      i: "schedule",
      t: "3 طلبات استئذان تأخير بانتظار اعتمادك",
      w: "قبل 10 دقائق",
      u: true,
    },
    {
      i: "event",
      t: "موظف 09 قدّم طلب إجازة بدون راتب",
      w: "قبل 25 دقيقة",
      u: true,
    },
    {
      i: "fingerprint",
      t: "طلب نسيان بصمة من موظف 08",
      w: "قبل ساعة",
      u: true,
    },
    {
      i: "groups",
      t: "تذكير: اجتماع لجنة التحول الرقمي 11:00 ص",
      w: "اليوم",
      u: true,
    },
    { i: "school", t: "طلب التحاق بدورة الأمن السيبراني", w: "أمس", u: false },
  ],
};

function pending(group) {
  return group.items.filter((item) => !item.done).length;
}

function ApprovalRows({ groups, update }) {
  const [open, setOpen] = useState(null);
  const max = Math.max(1, ...groups.map(pending));
  return (
    <ul className="arows" id="arows">
      {groups.map((g) => {
        const count = pending(g);
        return (
          <li
            key={g.id}
            className={"arow c-" + g.kind + (g.id === open ? " open" : "")}
            data-id={g.id}
          >
            <button
              type="button"
              aria-expanded={g.id === open}
              onClick={() => setOpen(g.id === open ? null : g.id)}
            >
              <span className="aic">
                <span className="icon" aria-hidden="true">
                  {g.icon}
                </span>
                {count > 0 && <span className="dot" />}
              </span>
              <span>
                <div className="alabel">{g.label}</div>
                <div className="abar">
                  <span style={{ width: (count / max) * 100 + "%" }} />
                </div>
              </span>
              <span className="anum">{count}</span>
              <span className="icon achev" aria-hidden="true">
                chevron_right
              </span>
            </button>
            <ul className="aitems">
              {g.items.map((item, k) => (
                <li key={k} className={item.done ? "done" : ""}>
                  <div>
                    <p>{item.t}</p>
                    <small>{item.done || item.s}</small>
                  </div>
                  {!item.done && (
                    <div className="acts">
                      <button
                        className="ok-btn"
                        type="button"
                        data-g={g.id}
                        data-k={k}
                        data-a="ok"
                        onClick={() => update(g.id, k, "تم الاعتماد")}
                      >
                        اعتماد
                      </button>
                      <button
                        className="no-btn"
                        type="button"
                        data-g={g.id}
                        data-k={k}
                        data-a="no"
                        onClick={() => update(g.id, k, "تم الرفض")}
                      >
                        رفض
                      </button>
                    </div>
                  )}
                </li>
              ))}
              {!count && (
                <li
                  style={{
                    background: "none",
                    justifyContent: "center",
                    color: "var(--muted)",
                  }}
                >
                  لا توجد طلبات بانتظار الاعتماد
                </li>
              )}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

export default function ManagerPage() {
  const [groups, setGroups] = useState(initial.groups);
  const [expanded, setExpanded] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [read, setRead] = useState(false);
  const [mobile, setMobile] = useState(false);
  const bell = useRef(null);
  const count = (kind) =>
    groups.reduce((total, g) => total + (g.kind === kind ? pending(g) : 0), 0);
  function update(id, index, done) {
    setGroups((prev) =>
      prev.map((g) =>
        g.id !== id
          ? g
          : {
              ...g,
              items: g.items.map((item, i) =>
                i === index ? { ...item, done } : item,
              ),
            },
      ),
    );
  }
  useEffect(() => {
    const close = (e) => {
      if (!bell.current.contains(e.target)) setNotifications(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("mobile-preview", mobile);
    return () => document.body.classList.remove("mobile-preview");
  }, [mobile]);
  return (
    <>
      <Portal>
        <Sidebar menu={0} active={"صفحة المسؤول"} expanded={[7]} />
        <Scrim />
        <div className="main">
          <header className="boss-top">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <MenuButton label={"القائمة"} />
              <h1>{"صفحة المسؤول"}</h1>
            </div>
            <div className="boss-tools">
              <div className="user-chip">
                <span>
                  <b>{"نورة"}</b>
                  <small>{"حساب المسؤول"}</small>
                </span>
                <span className="user-av" aria-hidden="true">
                  {"ن"}
                </span>
              </div>
              <div ref={bell} style={{ position: "relative" }}>
                <button
                  className="tbtn"
                  type="button"
                  id="bell"
                  aria-expanded={notifications}
                  onClick={() => setNotifications(!notifications)}
                  aria-haspopup="true"
                  aria-label="الإشعارات"
                >
                  <span className="icon" aria-hidden="true">
                    {"notifications"}
                  </span>
                  <span
                    className="icon"
                    aria-hidden="true"
                    style={{ fontSize: "16px" }}
                  >
                    {"expand_more"}
                  </span>
                  <span className="badge" id="bell-n" hidden={read}>
                    {"12"}
                  </span>
                </button>
                <div className="notif" id="notif" hidden={!notifications}>
                  <header>
                    {"الإشعارات"}
                    <button
                      type="button"
                      id="read-all"
                      onClick={() => setRead(true)}
                    >
                      {"تحديد الكل كمقروء"}
                    </button>
                  </header>
                  <ul id="notif-list">
                    {initial.notifs.map((n, i) => (
                      <li key={i} className={n.u && !read ? "unread" : ""}>
                        <span
                          className="icon"
                          aria-hidden="true"
                          style={{ color: "var(--teal-dark)" }}
                        >
                          {n.i}
                        </span>
                        <div>
                          {n.t}
                          <small>{n.w}</small>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                className="tbtn"
                type="button"
                id="mobile"
                aria-pressed={mobile}
                onClick={() => setMobile(!mobile)}
                aria-label="معاينة الجوال"
                title="معاينة الجوال"
              >
                <span className="icon" aria-hidden="true">
                  {"smartphone"}
                </span>
              </button>
            </div>
          </header>
          <main className="content boss">
            <section className="date-card" aria-label="التاريخ">
              <b>
                <span className="icon" aria-hidden="true">
                  {"calendar_month"}
                </span>
                {"الأربعاء، 16 ديسمبر 2026"}
              </b>
              <small>{"بيانات توضيحية"}</small>
            </section>
            <section className="bkpis" aria-label="ملخص اليوم">
              <div className="card bkpi">
                <span
                  className="ic"
                  style={{ background: "#DDF5EE", color: "#179A7A" }}
                >
                  <span className="icon" aria-hidden="true">
                    {"schedule"}
                  </span>
                </span>
                <div className="grow">
                  <small>{"دقائق التأخير"}</small>
                  <strong>
                    {"50 "}
                    <em>{"/ 105"}</em>
                  </strong>
                </div>
              </div>
              <div className="card bkpi">
                <span
                  className="ic"
                  style={{ background: "#DDF5EE", color: "#179A7A" }}
                >
                  <span className="icon" aria-hidden="true">
                    {"calendar_month"}
                  </span>
                  <span className="dot" />
                </span>
                <div className="grow">
                  <small>{"اجتماعات اليوم"}</small>
                  <strong>{"2"}</strong>
                </div>
                <span
                  className="icon"
                  aria-hidden="true"
                  style={{ color: "var(--muted)" }}
                >
                  {"expand_more"}
                </span>
              </div>
            </section>
            <section className="card appr" aria-labelledby="appr-h">
              <div className="appr__head">
                <h2 id="appr-h">
                  {"بانتظار اعتمادك "}
                  <span
                    className="cnt"
                    style={{
                      background: "var(--surface-mid)",
                      color: "var(--text-2)",
                    }}
                    id="appr-total"
                  >
                    {count("att") + count("trn")}
                  </span>
                </h2>
                <button
                  className="collapse-btn"
                  type="button"
                  id="collapse"
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
                  aria-controls="appr-box"
                  aria-label={expanded ? "طي القائمة" : "عرض القائمة"}
                >
                  <span className="icon" aria-hidden="true">
                    {"expand_less"}
                  </span>
                </button>
              </div>
              <div className="appr__box" id="appr-box" hidden={!expanded}>
                <div className="legend2">
                  <span className="c-att">
                    <i />
                    {"طلبات الحضور والانصراف "}
                    <span className="cnt" id="g-att">
                      {count("att")}
                    </span>
                  </span>
                  <span className="c-trn">
                    <i />
                    {"التدريب "}
                    <span className="cnt" id="g-trn">
                      {count("trn")}
                    </span>
                  </span>
                </div>
                <ApprovalRows groups={groups} update={update} />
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
