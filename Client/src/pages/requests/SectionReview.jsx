import RequestMenu from "../../RequestMenu.jsx";

function pickRec(btn) {
  Array.prototype.forEach.call(btn.parentElement.children, function (el) {
    el.classList.remove("border-light-primary", "bg-light-primary", "text-light-on-primary");
    el.classList.add("border-light-outline-variant", "bg-light-surface-container-lowest");
  });
  btn.classList.remove("border-light-outline-variant", "bg-light-surface-container-lowest");
  btn.classList.add("border-light-primary", "bg-light-primary", "text-light-on-primary");
}
function secAct(msg) {
  var el = document.getElementById("sec-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function SectionReviewPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"SectionReview.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">
                {"طلبات الدراسة وإبداء الرأي"}
              </span>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant">{"قسم أمن المعلومات"}</span>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 3: الاعتمادات والمراجعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 3 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequirementsBRD.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: جمع المتطلبات (BRD)"}
              </a>
              <a
                href="DigitalDirectorApprovals.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: مدير خدمات الرقمنة ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"طلبات الدراسة وإبداء الرأي"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {"الطلبات التي أحالها مكتب المشاريع لدراستها وإبداء الرأي الفني"}
              </p>
            </div>
            <div className="flex items-center gap-gutter-md border-b border-light-outline-variant pb-gutter-xs">
              <button
                type="button"
                className="font-title text-title-md text-light-primary border-b-2 border-amber-gold pb-gutter-xs"
              >
                {"بانتظار ردنا (2)"}
              </button>
              <button
                type="button"
                className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs"
              >
                {"تم الرد"}
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-1 flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  className="text-start bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0039"}
                    </span>
                    {" • ربط وتكامل • قبل الطرح"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"ربط نظام الموارد البشرية مع جهة حكومية"}
                  </span>
                  <span className="font-label text-label-sm text-status-amber tabular-nums">
                    {"الرد قبل 22/12/2026"}
                  </span>
                </button>
                <button
                  type="button"
                  className="text-start bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0049"}
                    </span>
                    {" • استشارة"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"استشارة: منصة التعليم الإلكتروني"}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {"الرد قبل 24/12/2026"}
                  </span>
                </button>
              </div>
              <section className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0039"}
                    </span>
                    {" • الموارد البشرية • أحاله مكتب المشاريع "}
                    <span className="tabular-nums">{"12/12/2026"}</span>
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {"ربط نظام الموارد البشرية مع جهة حكومية"}
                  </h2>
                </div>
                <div className="bg-light-tertiary-container border border-amber-gold rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-md text-light-on-tertiary-container">
                    <strong>{"المطلوب من قسمكم:"}</strong>
                    {" مراجعة متطلبات أمن المعلومات وتحديد ما يجب إضافته في كراسة الشروط قبل الطرح."}
                  </span>
                  <span className="font-label text-label-sm text-light-on-tertiary-container tabular-nums">
                    {"الرد قبل 22/12/2026"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">{"النوع"}</span>
                    <span className="font-title text-title-md text-light-on-surface">{"ربط وتكامل"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"طريقة التنفيذ المقترحة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"جهة خارجية • مناقصة"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"الاستعجال"}
                    </span>
                    <span className="font-title text-title-md text-status-red">{"عاجل"}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"وصف الاحتياج"}</span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {"ربط نظام الموارد البشرية مع منصة حكومية لتبادل بيانات الموظفين."}
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"المرفقات"}</span>
                  <div className="flex flex-wrap gap-gutter-sm font-mono text-mono-sm text-light-primary">
                    <span>{"وثيقة_المتطلبات_2.pdf (معتمدة)"}</span>
                    <span>{"كتاب_الجهة.pdf"}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
                  <h3 className="font-title text-title-lg text-light-on-surface">{"رأي القسم"}</h3>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"التوصية "}
                      <span className="text-light-error">{"*"}</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs">
                      <button
                        type="button"
                        onClick={(event) => {
                          pickRec(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                      >
                        {"يُنصح بالمضي"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickRec(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                      >
                        {"يُنصح بالمضي بشروط"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickRec(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                      >
                        {"لا يُنصح"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickRec(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                      >
                        {"يحتاج معلومات إضافية"}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="sec-opinion" className="font-label text-label-md text-light-on-surface">
                      {"الرأي الفني والملاحظات "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="sec-opinion"
                      rows="3"
                      placeholder="اكتب التوصية الفنية والشروط الأمنية المطلوبة في كراسة الشروط..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="est-cost" className="font-label text-label-md text-light-on-surface">
                        {"التكلفة التقديرية (اختياري، د.ك)"}
                      </label>
                      <input
                        id="est-cost"
                        type="text"
                        placeholder="د.ك"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="study-file" className="font-label text-label-md text-light-on-surface">
                        {"ملف الدراسة (اختياري)"}
                      </label>
                      <input
                        id="study-file"
                        type="file"
                        className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs font-body text-body-sm"
                      />
                    </div>
                  </div>
                  <div
                    id="sec-toast"
                    className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                  />
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={(event) => {
                        secAct("تم إرسال الرأي الفني إلى مكتب المشاريع وإقفال الرد.");
                      }}
                      className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                    >
                      {"إرسال الرأي لمكتب المشاريع"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        secAct("تم حفظ المسودة.");
                      }}
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                    >
                      {"حفظ كمسودة"}
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
