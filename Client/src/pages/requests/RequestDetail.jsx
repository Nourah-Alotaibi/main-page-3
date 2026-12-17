import RequestMenu from "../../RequestMenu.jsx";

function showBanner(msg) {
  var el = document.getElementById("detail-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}
function switchTab(btn, id) {
  ["tab-details", "tab-messages", "tab-files", "tab-log"].forEach(function (t) {
    document.getElementById(t).classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
  Array.prototype.forEach.call(btn.parentElement.children, function (el) {
    el.classList.remove("font-title", "text-title-md", "text-light-primary", "border-b-2", "border-amber-gold");
    el.classList.add("font-label", "text-label-md", "text-light-on-surface-variant");
  });
  btn.classList.remove("font-label", "text-label-md", "text-light-on-surface-variant");
  btn.classList.add("font-title", "text-title-md", "text-light-primary", "border-b-2", "border-amber-gold");
}

export default function RequestDetailPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"MyRequests.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <a href="MyRequests.html" className="hover:underline">
                {"طلباتي"}
              </a>
              <span>{"/"}</span>
              <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                {"PRJ-2026-0038"}
              </span>
            </div>
            <a
              href="RequesterActions.html"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span>{"عرض جميع حالات الإجراء"}</span>
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 2: طلباتي والمتابعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 2 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="MyRequests.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: طلباتي"}
              </a>
              <a
                href="RequesterActions.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: لوحة الإجراء حسب الحالة ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <section className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  <span className="font-mono text-mono-sm" dir="ltr">
                    {"PRJ-2026-0038"}
                  </span>
                  {" • أتمتة إجراء • قُدّم "}
                  <span className="tabular-nums">{"02/12/2026"}</span>
                </span>
                <h1
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg text-light-on-surface"
                >
                  {"أتمتة نموذج طلب تأجيل الدراسة"}
                </h1>
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                  {"وثيقة المتطلبات بانتظار اعتمادك"}
                </span>
              </div>
              <button
                type="button"
                onClick={(event) => {
                  showBanner("تم تسجيل طلب الإلغاء وإشعار مكتب المشاريع.");
                }}
                className="px-gutter-md py-gutter-xs rounded-md border border-status-red text-status-red bg-light-surface-container-lowest font-label text-label-md hover:bg-status-red-bg"
              >
                {"إلغاء الطلب"}
              </button>
            </section>
            <section className="bg-light-tertiary-container border-2 border-amber-gold rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-light-on-tertiary-container">
                {"مطلوب منك: مراجعة وثيقة المتطلبات واعتمادها"}
              </h2>
              <p className="font-body text-body-md text-light-on-tertiary-container">
                {"أعدّ محلل الأعمال الوثيقة (النسخة 1.0). راجعها خلال "}
                <strong>{"5 أيام عمل"}</strong>
                {"."}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={(event) => {
                    showBanner("جاري فتح ملف وثيقة المتطلبات (BRD_v1.0.pdf)...");
                  }}
                  className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                >
                  {"فتح الوثيقة"}
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    showBanner("تم اعتماد وثيقة المتطلبات وإحالة الطلب للتقدير.");
                  }}
                  className="px-gutter-md py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-primary"
                >
                  {"اعتماد الوثيقة"}
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    showBanner("تم فتح نموذج طلب التعديل وإعادته لمحلل الأعمال.");
                  }}
                  className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                >
                  {"طلب تعديل"}
                </button>
              </div>
            </section>
            <div
              id="detail-toast"
              className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
                    <button
                      type="button"
                      onClick={(event) => {
                        switchTab(event.currentTarget, "tab-details");
                      }}
                      className="font-title text-title-md text-light-primary border-b-2 border-amber-gold pb-gutter-xs"
                    >
                      {"تفاصيل الطلب"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        switchTab(event.currentTarget, "tab-messages");
                      }}
                      className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs hover:text-light-primary"
                    >
                      {"المراسلات (3)"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        switchTab(event.currentTarget, "tab-files");
                      }}
                      className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs hover:text-light-primary"
                    >
                      {"المرفقات (4)"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        switchTab(event.currentTarget, "tab-log");
                      }}
                      className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs hover:text-light-primary"
                    >
                      {"سجل الطلب"}
                    </button>
                  </div>
                  <div id="tab-details" className="flex flex-col gap-gutter-md">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {"نوع الطلب"}
                        </span>
                        <span className="font-title text-title-md text-light-on-surface">
                          {"أتمتة إجراء أو تحويل نموذج ورقي"}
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
                          {"مدى الاستعجال"}
                        </span>
                        <span className="font-title text-title-md text-light-on-surface">{"مهم"}</span>
                      </div>
                      <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {"تاريخ الانتهاء المطلوب"}
                        </span>
                        <span className="font-title text-title-md text-light-on-surface tabular-nums">
                          {"01/02/2027 — بداية الفصل الثاني"}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        {"وصف الاحتياج"}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">
                        {
                          "طلب تأجيل الدراسة ورقي ويمر بثلاث جهات (المرشد الأكاديمي، رئيس القسم، عمادة القبول)، ويستغرق أسبوعين."
                        }
                      </p>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        {"الفائدة المتوقعة"}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">
                        {"تقليل زمن المعاملة إلى يومين وتمكين الطلبة من المتابعة إلكترونياً."}
                      </p>
                    </div>
                  </div>
                  <div id="tab-messages" className="hidden font-body text-body-md text-light-on-surface-variant">
                    {"عرض سجل المراسلات أدناه مع مكتب المشاريع."}
                  </div>
                  <div
                    id="tab-files"
                    className="hidden flex flex-col gap-gutter-xs font-mono text-mono-sm text-light-on-surface"
                  >
                    <span>{"1. نموذج_تأجيل_الدراسة.pdf"}</span>
                    <span>{"2. مسار_الاعتماد_الحالي.docx"}</span>
                    <span>{"3. وثيقة_المتطلبات_v1.0.pdf"}</span>
                    <span>{"4. مخطط_الشاشات_الأولي.png"}</span>
                  </div>
                  <div
                    id="tab-log"
                    className="hidden flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
                  >
                    <span>{"• 10/12/2026: رفع وثيقة المتطلبات v1.0 بواسطة محلل الأعمال (سارة الفهد)."}</span>
                    <span>{"• 04/12/2026: مراجعة مكتب المشاريع وتعيين محلل الأعمال."}</span>
                    <span>{"• 03/12/2026: اعتماد عميد القبول والتسجيل."}</span>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {"المراسلات مع مكتب المشاريع"}
                  </h2>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {"مكتب إدارة المشاريع • "}
                        <span className="tabular-nums">{"04/12/2026"}</span>
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">
                        {"نرجو إرفاق نموذج الطلب الحالي وتوضيح خطوات اعتماده."}
                      </p>
                    </div>
                    <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm">
                        {"أنت • "}
                        <span className="tabular-nums">{"05/12/2026"}</span>
                      </span>
                      <p className="font-body text-body-md">
                        {"تم إرفاق النموذج. يعتمده المرشد الأكاديمي ثم العميد."}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                    <label htmlFor="new-msg" className="font-label text-label-md text-light-on-surface">
                      {"رسالة أو تحديث جديد"}
                    </label>
                    <textarea
                      id="new-msg"
                      rows="2"
                      placeholder="اكتب رسالتك لمكتب المشاريع..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                    <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                      <button
                        type="button"
                        onClick={(event) => {
                          showBanner("تم إرسال الرسالة إلى مكتب إدارة المشاريع.");
                        }}
                        className="px-gutter-lg py-gutter-xs rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container"
                      >
                        {"إرسال"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          showBanner("اختر ملفاً لإرفاقه مع الرسالة.");
                        }}
                        className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"إرفاق ملف"}
                      </button>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"الرسائل لا تغيّر حالة الطلب."}
                      </span>
                    </div>
                  </div>
                </section>
              </div>
              <aside className="lg:col-span-1 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">{"مراحل الطلب"}</h2>
                <ol className="flex flex-col gap-gutter-sm">
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        {"check"}
                      </span>
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">{"تم تقديم الطلب"}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {"02/12/2026"}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        {"check"}
                      </span>
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">
                        {"اعتماد مدير الإدارة أو المسؤول"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {"03/12/2026"}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        {"check"}
                      </span>
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">
                        {"مراجعة مكتب المشاريع"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {"04/12/2026 • طُلبت معلومات وأُرسلت"}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        {"check"}
                      </span>
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">{"جمع المتطلبات"}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"محلل الأعمال: سارة الفهد"}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-amber-gold text-light-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                      {"5"}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">
                        {"اعتماد وثيقة المتطلبات"}
                      </span>
                      <span className="font-body text-body-sm text-status-amber">{"مطلوب منك الآن"}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-surface-container-high text-light-on-surface-variant flex items-center justify-center shrink-0 font-label text-label-sm">
                      {"6"}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {"تقدير الحجم وتحديد طريقة التنفيذ"}
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-surface-container-high text-light-on-surface-variant flex items-center justify-center shrink-0 font-label text-label-sm">
                      {"7"}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">{"التنفيذ"}</span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="w-6 h-6 rounded-full bg-light-surface-container-high text-light-on-surface-variant flex items-center justify-center shrink-0 font-label text-label-sm">
                      {"8"}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {"اعتماد التسليم"}
                    </span>
                  </li>
                </ol>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
