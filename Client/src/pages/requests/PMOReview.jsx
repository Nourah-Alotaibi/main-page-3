import RequestMenu from "../../RequestMenu.jsx";

function pmoAct(msg) {
  var el = document.getElementById("pmo-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function PMOReviewPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"PMOTriage.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="PMOTriage.html" className="hover:underline">
                {"لوحة مكتب المشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                {"PRJ-2026-0042"}
              </span>
            </div>
            <a
              href="PMOAssessment.html"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span>{"الانتقال للتقدير وتحديد طريقة التنفيذ"}</span>
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 2 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="PMOTriage.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: لوحة مكتب المشاريع"}
              </a>
              <a
                href="PMOAssessment.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: التقدير وتحديد التنفيذ ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <h1
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              {"مراجعة الطلب"}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        <span className="font-mono text-mono-sm" dir="ltr">
                          {"PRJ-2026-0042"}
                        </span>
                        {" • كلية الهندسة • اعتمده د. طلال الشمري "}
                        <span className="tabular-nums">{"11/12/2026"}</span>
                        {" • أولوية الإدارة: عالية"}
                      </span>
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        {"نظام إدارة عهد المختبرات"}
                      </h2>
                    </div>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                      {"قيد مراجعة مكتب المشاريع"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant block">
                        {"النوع"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">{"نظام جديد"}</span>
                    </div>
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant block">
                        {"المستخدمون"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface tabular-nums">
                        {"100 – 1000"}
                      </span>
                    </div>
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant block">
                        {"الاستعجال"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">{"مهم"}</span>
                    </div>
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant block">
                        {"المعلومات المتوفرة"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">{"فكرة عامة فقط"}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {"وصف الاحتياج"}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {
                        "تُسجّل عهد المختبرات في ملفات Excel منفصلة لكل مختبر، ولا يمكن معرفة مكان الجهاز أو المسؤول عنه."
                      }
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {"الأسئلة الخاصة بالنوع"}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface">
                      {
                        "الأهداف: تتبع الأجهزة ومواعيد الصيانة • المستخدمون: فنيو المختبرات • الأقسام المشاركة: الشؤون المالية"
                      }
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">{"المرفقات"}</span>
                    <span className="font-mono text-mono-sm text-light-primary">{"ملف_العهد.xlsx"}</span>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"المراسلات مع مقدم الطلب"}</h2>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"مكتب إدارة المشاريع — لا توجد مراسلات بعد."}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="pmo-msg" className="font-label text-label-md text-light-on-surface">
                      {"رسالة جديدة"}
                    </label>
                    <textarea
                      id="pmo-msg"
                      rows="2"
                      placeholder="اكتب استفساراً لمقدم الطلب..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                    <button
                      type="button"
                      onClick={(event) => {
                        pmoAct("تم إرسال الرسالة إلى مقدم الطلب.");
                      }}
                      className="self-start px-gutter-lg py-gutter-xs rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      {"إرسال"}
                    </button>
                  </div>
                </section>
              </div>
              <aside className="lg:col-span-1 flex flex-col gap-gutter-lg">
                <div
                  id="pmo-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-sm"
                />
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"1 • التحقق"}</h2>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"هل الطلب واضح ومكتمل؟"}
                    </span>
                    <div className="grid grid-cols-2 gap-gutter-xs">
                      <button
                        type="button"
                        className="px-gutter-sm py-gutter-xs rounded border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                      >
                        {"نعم"}
                      </button>
                      <button
                        type="button"
                        className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                      >
                        {"لا — يحتاج معلومات"}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="req-type-fix" className="font-label text-label-md text-light-on-surface">
                      {"نوع الطلب (التغيير يُسجّل في السجل)"}
                    </label>
                    <select
                      id="req-type-fix"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                      defaultValue={"نظام جديد (صحيح)"}
                    >
                      <option>{"نظام جديد (صحيح)"}</option>
                      <option>{"تطوير خاصية لنظام قائم"}</option>
                      <option>{"شراء أو اقتناء نظام جاهز"}</option>
                    </select>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"2 • الإجراء"}</h2>
                  <button
                    type="button"
                    onClick={(event) => {
                      pmoAct("تم تعيين محلل الأعمال (سارة الفهد) وبدء جمع المتطلبات.");
                    }}
                    className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container"
                  >
                    {"بدء جمع المتطلبات وتعيين محلل أعمال"}
                  </button>
                  <a
                    href="PMOAssessment.html"
                    className="w-full text-center px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                  >
                    {"تخطي BRD والانتقال للتقدير"}
                  </a>
                  <button
                    type="button"
                    onClick={(event) => {
                      pmoAct("تم تحويل حالة الطلب إلى «مطلوب معلومات منك».");
                    }}
                    className="w-full px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                  >
                    {"طلب معلومات من مقدم الطلب"}
                  </button>
                  <div className="grid grid-cols-2 gap-gutter-xs pt-gutter-xs">
                    <button
                      type="button"
                      onClick={(event) => {
                        pmoAct("تم تأجيل الطلب.");
                      }}
                      className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant text-light-on-surface font-label text-label-md"
                    >
                      {"تأجيل"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        pmoAct("تم رفض الطلب.");
                      }}
                      className="px-gutter-md py-gutter-xs rounded-md border border-status-red text-status-red font-label text-label-md"
                    >
                      {"رفض"}
                    </button>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"ملاحظات داخلية"}</h2>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"لا تظهر لمقدم الطلب"}
                  </span>
                  <textarea
                    rows="2"
                    placeholder="أضف ملاحظة داخلية لفريق مكتب المشاريع..."
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                  <button
                    type="button"
                    onClick={(event) => {
                      pmoAct("تم حفظ الملاحظة الداخلية.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low"
                  >
                    {"حفظ"}
                  </button>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
