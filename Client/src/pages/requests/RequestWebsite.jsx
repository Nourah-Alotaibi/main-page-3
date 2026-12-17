import RequestMenu from "../../RequestMenu.jsx";

function selectPill(btn) {
  Array.prototype.forEach.call(btn.parentElement.children, function (el) {
    el.classList.remove("border-light-primary", "bg-light-primary", "text-light-on-primary");
    el.classList.add("border-light-outline-variant", "bg-light-surface-container-lowest");
  });
  btn.classList.remove("border-light-outline-variant", "bg-light-surface-container-lowest");
  btn.classList.add("border-light-primary", "bg-light-primary", "text-light-on-primary");
}

export default function RequestWebsitePage() {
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
              <span className="font-title text-title-md text-light-on-surface">
                {"تطوير موقع أو صفحة إلكترونية"}
              </span>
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
                {"تبويب 1: نموذج الطلب (8 من 9)"}
              </span>
              <span className="text-light-on-surface-variant">{"تطوير موقع أو صفحة إلكترونية"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestAcquisition.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ النموذج السابق"}
              </a>
              <a
                href="RequestConsultation.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"النموذج التالي ←"}
              </a>
              <a
                href="ReviewSubmit.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"المراجعة والإرسال ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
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
              <div className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-light-primary text-light-on-primary">
                <span className="w-7 h-7 rounded-full bg-amber-gold text-light-primary flex items-center justify-center shrink-0 font-title text-title-md">
                  {"2"}
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-primary-container">{"الخطوة 2"}</span>
                  <span className="font-title text-title-md">{"تفاصيل الطلب"}</span>
                </div>
              </div>
              <a
                href="ReviewSubmit.html"
                className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <span className="w-7 h-7 rounded-full bg-light-surface-container-high text-light-on-surface-variant flex items-center justify-center shrink-0 font-title text-title-md">
                  {"3"}
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm">{"الخطوة 3"}</span>
                  <span className="font-title text-title-md">{"المراجعة والإرسال"}</span>
                </div>
              </a>
            </section>
            <section className="bg-light-primary-container text-light-on-primary-container border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {"language"}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm">{"نوع الطلب المختار"}</span>
                  <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
                    {"تطوير موقع أو صفحة إلكترونية"}
                  </h1>
                </div>
              </div>
              <a
                href="RequestsLanding.html"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {"swap_horiz"}
                </span>
                <span>{"تغيير النوع"}</span>
              </a>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <form
                onSubmit={(event) => {
                  window.location.href = "ReviewSubmit.html";
                  event.preventDefault();
                }}
                className="lg:col-span-2 flex flex-col gap-gutter-lg"
              >
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"بيانات مقدم الطلب"}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {"الاسم الكامل"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">{"د. نورة السالم"}</span>
                    </div>
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {"الإدارة / الكلية"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        {"عمادة القبول والتسجيل"}
                      </span>
                    </div>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"تفاصيل الطلب الأساسية"}</h2>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="req-title" className="font-label text-label-md text-light-on-surface">
                      {"عنوان الطلب "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <input
                      id="req-title"
                      type="text"
                      required
                      placeholder="مثال: تطوير صفحة الأسئلة الشائعة لبوابة القبول"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="req-desc" className="font-label text-label-md text-light-on-surface">
                      {"الهدف من الموقع أو الصفحة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="req-desc"
                      rows="3"
                      required
                      placeholder="ما الرسالة والمحتوى المطلوب عرضه للزوار أو الموظفين؟"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border-2 border-dashed border-amber-gold rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-light-tertiary text-title-lg"
                      aria-hidden="true"
                    >
                      {"auto_awesome"}
                    </span>
                    <h2 className="font-title text-title-lg text-light-on-surface">{"أسئلة خاصة بهذا النوع"}</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        {"نطاق العمل "}
                        <span className="text-light-error">{"*"}</span>
                      </span>
                      <div className="grid grid-cols-2 gap-gutter-xs">
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-sm"
                        >
                          {"صفحة ضمن البوابة"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                        >
                          {"موقع مستقل كامل"}
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        {"اللغات المطلوبة "}
                        <span className="text-light-error">{"*"}</span>
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs">
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                        >
                          {"العربية"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                        >
                          {"الإنجليزية"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-sm"
                        >
                          {"ثنائي اللغة"}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="pages-tree" className="font-label text-label-md text-light-on-surface">
                      {"الأقسام والصفحات المقترحة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="pages-tree"
                      rows="2"
                      required
                      placeholder="مثال: الرئيسية، شروط القبول، التقويم الجامعي، الأسئلة الشائعة، تواصل معنا"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="content-owner" className="font-label text-label-md text-light-on-surface">
                      {"من سيتولى تحديث المحتوى بعد الإطلاق؟ "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <input
                      id="content-owner"
                      type="text"
                      required
                      placeholder="اسم الموظف أو القسم المسؤول عن المحتوى"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-lg text-light-on-surface">{"المرفقات"}</h2>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                      {"اختياري (نصوص، صور، أو أمثلة مرجعية)"}
                    </span>
                  </div>
                  <label className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-lg bg-light-surface-container-low flex flex-col items-center justify-center gap-gutter-xs text-center cursor-pointer hover:border-light-primary">
                    <span
                      className="material-symbols-outlined text-headline-lg text-light-primary"
                      aria-hidden="true"
                    >
                      {"cloud_upload"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"اسحب الملفات هنا أو اضغط للاختيار"}
                    </span>
                    <input type="file" multiple className="hidden" />
                  </label>
                </section>
                <div
                  id="draft-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                >
                  {"تم حفظ الطلب كمسودة في «طلباتي»."}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <a
                    href="RequestsLanding.html"
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                  >
                    {"إلغاء"}
                  </a>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={(event) => {
                        document.getElementById("draft-toast").classList.remove("hidden");
                      }}
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                    >
                      {"حفظ كمسودة"}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                    >
                      <span>{"التالي: المراجعة"}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {"arrow_back"}
                      </span>
                    </button>
                  </div>
                </div>
              </form>
              <aside className="lg:col-span-1 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"عن هذا النوع"}</h2>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">{"رمز النوع"}</span>
                      <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-light-primary-container text-light-on-primary-container">
                        {"WEBSITE"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"وثيقة المتطلبات (BRD)"}
                      </span>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"للموقع الكامل فقط"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {
                        "لإنشاء صفحات معلوماتية جديدة أو مواقع تعريفية للفعاليات والكليات وفق الهوية البصرية للجامعة."
                      }
                    </p>
                  </div>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
