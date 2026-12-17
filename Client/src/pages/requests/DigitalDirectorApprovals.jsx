import RequestMenu from "../../RequestMenu.jsx";

function dirAct(msg) {
  var el = document.getElementById("dir-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function DigitalDirectorApprovalsPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"DigitalDirectorApprovals.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"اعتمادات الشراء والطرح"}</span>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {"مدير إدارة خدمات الرقمنة"}
            </span>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 3: الاعتمادات والمراجعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 4 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="SectionReview.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: القسم المختص"}
              </a>
              <a
                href="PMOTriage.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التبويب التالي: لوحة مكتب المشاريع ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"اعتمادات الشراء والطرح"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {"الطلبات التي تحتاج شراءً أو طرحاً لجهة خارجية ضمن الميزانية المعتمدة"}
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-1 flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  className="text-start bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0036"}
                    </span>
                    {" • شراء نظام جاهز • مناقصة"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"شراء نظام إدارة المكتبة"}
                  </span>
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {"التكلفة التقديرية: 45,000 د.ك"}
                  </span>
                </button>
                <button
                  type="button"
                  className="text-start bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0047"}
                    </span>
                    {" • نظام جديد • ممارسة"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">{"تطوير تطبيق الطالب"}</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {"التكلفة التقديرية: 28,500 د.ك"}
                  </span>
                </button>
              </div>
              <section className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0036"}
                    </span>
                    {" • المكتبة المركزية • أحاله مكتب المشاريع "}
                    <span className="tabular-nums">{"10/12/2026"}</span>
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {"شراء نظام إدارة المكتبة"}
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"التكلفة التقديرية"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"45,000 د.ك"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"نوع الطرح المقترح"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"مناقصة"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"مجموع الأولوية"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"3.80 / 5"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {"ملخص دراسة السوق"}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {
                      "تمت مقارنة 3 أنظمة متخصصة لإدارة المكتبات الجامعية مع دعم الفهرسة العربية والتكامل مع نظام شؤون الطلبة."
                    }
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"المرفقات"}</span>
                  <div className="flex flex-wrap gap-gutter-sm font-mono text-mono-sm text-light-primary">
                    <span>{"وثيقة_المتطلبات_1.0.pdf"}</span>
                    <span>{"دراسة_السوق.pdf"}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
                  <label htmlFor="budget-line" className="font-label text-label-md text-light-on-surface">
                    {"بند الميزانية المعتمدة (إلزامي عند الاعتماد) "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <select
                    id="budget-line"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    defaultValue={"البند 204 — مشاريع التحول الرقمي والأنظمة الأكاديمية"}
                  >
                    <option value="">{"اختر بند الميزانية..."}</option>
                    <option>{"البند 204 — مشاريع التحول الرقمي والأنظمة الأكاديمية"}</option>
                    <option>{"البند 210 — البنية التحتية والتراخيص السنوية"}</option>
                    <option>{"البند 305 — تطوير الخدمات الإدارية"}</option>
                  </select>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="dir-note" className="font-label text-label-md text-light-on-surface">
                    {"ملاحظة"}
                  </label>
                  <textarea
                    id="dir-note"
                    rows="2"
                    placeholder="أضف ملاحظات الاعتماد أو أسباب التأجيل..."
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </div>
                <div
                  id="dir-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                />
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      dirAct("تم اعتماد الطلب ضمن الميزانية وإحالته لمتابعة الطرح الخارجي.");
                    }}
                    className="px-gutter-lg py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary"
                  >
                    {"اعتماد ضمن الميزانية المعتمدة"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      dirAct("تم تأجيل الطلب لحين توفر الاعتماد المالي.");
                    }}
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                  >
                    {"تأجيل حتى توفر الميزانية"}
                  </button>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
