import RequestMenu from "../../RequestMenu.jsx";

function submitFinal() {
  var cb = document.getElementById("confirm-check");
  var warn = document.getElementById("warn-msg");
  if (!cb.checked) {
    warn.classList.remove("hidden");
    return;
  }
  window.location.href = "RequestSubmitted.html";
}

export default function ReviewSubmitPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"RequestsLanding.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <a href="RequestsLanding.html" className="hover:underline">
                {"طلبات الأنظمة والمشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"مراجعة الطلب وإرساله"}</span>
            </div>
            <a
              href="MyRequests.html"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span>{"متابعة طلباتي (3 قيد المعالجة)"}</span>
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 1: تقديم طلب جديد"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 2 من 3 في مسار التقديم"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestsLanding.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: اختيار نوع الطلب"}
              </a>
              <a
                href="RequestSubmitted.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: تأكيد الإرسال ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <h1
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              {"تقديم طلب جديد"}
            </h1>
            <section
              aria-label="خطوات تقديم الطلب"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm"
            >
              <a
                href="RequestsLanding.html"
                className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-status-green-bg text-status-green"
              >
                <span className="w-7 h-7 rounded-full bg-status-green text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {"check"}
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm">{"الخطوة 1"}</span>
                  <span className="font-title text-title-md">{"نوع الطلب"}</span>
                </div>
              </a>
              <a
                href="RequestEnhancement.html"
                className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-status-green-bg text-status-green"
              >
                <span className="w-7 h-7 rounded-full bg-status-green text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {"check"}
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm">{"الخطوة 2"}</span>
                  <span className="font-title text-title-md">{"تفاصيل الطلب"}</span>
                </div>
              </a>
              <div className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-light-primary text-light-on-primary">
                <span className="w-7 h-7 rounded-full bg-amber-gold text-light-primary flex items-center justify-center shrink-0 font-title text-title-md">
                  {"3"}
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-primary-container">{"الخطوة 3"}</span>
                  <span className="font-title text-title-md">{"المراجعة والإرسال"}</span>
                </div>
              </div>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <section className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"ملخص الطلب"}</h2>
                  <a
                    href="RequestEnhancement.html"
                    className="font-label text-label-md text-light-primary underline hover:text-light-secondary"
                  >
                    {"تعديل البيانات"}
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">{"نوع الطلب"}</span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"تطوير أو إضافة خاصية لنظام قائم"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {"النظام المعني"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"نظام شؤون الطلبة (Banner SIS)"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {"عدد المستخدمين المتأثرين"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"100 – 1000 مستخدم"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {"مدى الاستعجال"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"مهم"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {"تاريخ الانتهاء المطلوب"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"15/01/2027"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-on-surface-variant">{"سبب الموعد"}</span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"بداية الفصل الدراسي الثاني"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"العنوان"}</span>
                  <p className="font-title text-title-md text-light-on-surface">
                    {"إضافة حقل الرقم الجامعي في نموذج الحضور"}
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"وصف الاحتياج"}</span>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {
                      "يتم إدخال الرقم الجامعي يدوياً في كشف منفصل، مما يسبب أخطاء في المطابقة وتأخيراً في رصد الغياب الأسبوعي."
                    }
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"المرفقات"}</span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface">
                      <span
                        className="material-symbols-outlined text-title-md text-light-primary"
                        aria-hidden="true"
                      >
                        {"description"}
                      </span>
                      <span>{"نموذج_الحضور.pdf"}</span>
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface">
                      <span
                        className="material-symbols-outlined text-title-md text-light-primary"
                        aria-hidden="true"
                      >
                        {"image"}
                      </span>
                      <span>{"لقطة_الشاشة.png"}</span>
                    </span>
                  </div>
                </div>
              </section>
              <aside className="lg:col-span-1 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">{"قبل الإرسال"}</h2>
                <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-sm">
                    {"سيُرسل الطلب إلى "}
                    <strong>{"د. خالد المطيري (عميد القبول والتسجيل)"}</strong>
                    {" للاعتماد، لأنك لست صاحب صلاحية اعتماد مباشرة."}
                  </span>
                </div>
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    id="confirm-check"
                    type="checkbox"
                    defaultChecked
                    className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface">
                    {"أقر بأن البيانات صحيحة وأن الطلب يعبّر عن احتياج القسم."}
                  </span>
                </label>
                <div
                  id="warn-msg"
                  className="hidden bg-status-red-bg text-status-red rounded-md p-gutter-sm font-body text-body-sm"
                >
                  {"يرجى تحديد إقرار صحة البيانات قبل الإرسال."}
                </div>
                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={(event) => {
                      submitFinal();
                    }}
                    className="flex-1 px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                  >
                    {"إرسال الطلب"}
                  </button>
                  <a
                    href="RequestEnhancement.html"
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                  >
                    {"رجوع للتعديل"}
                  </a>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
