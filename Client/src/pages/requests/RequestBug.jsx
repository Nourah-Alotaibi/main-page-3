import RequestMenu from "../../RequestMenu.jsx";

function selectPill(btn) {
  var group = btn.parentElement;
  Array.prototype.forEach.call(group.children, function (el) {
    el.classList.remove("border-light-primary", "bg-light-primary", "text-light-on-primary");
    el.classList.add("border-light-outline-variant", "bg-light-surface-container-lowest", "text-light-on-surface");
  });
  btn.classList.remove(
    "border-light-outline-variant",
    "bg-light-surface-container-lowest",
    "text-light-on-surface",
  );
  btn.classList.add("border-light-primary", "bg-light-primary", "text-light-on-primary");
}
function saveDraft() {
  var t = document.getElementById("action-toast");
  t.textContent = "تم حفظ البلاغ كمسودة في «طلباتي» بنجاح.";
  t.classList.remove("hidden");
}
function handleSubmit(e) {
  e.preventDefault();
  var t = document.getElementById("action-toast");
  t.textContent = "البيانات مكتملة — جاري الانتقال إلى الخطوة 3 (المراجعة والإرسال)...";
  t.classList.remove("hidden");
}

export default function RequestBugPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"الإبلاغ عن خلل برمجي"}</span>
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
                {"تبويب 1: نموذج الطلب (3 من 9)"}
              </span>
              <span className="text-light-on-surface-variant">{"الإبلاغ عن خلل برمجي"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestEnhancement.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ النموذج السابق"}
              </a>
              <a
                href="RequestAutomation.html"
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
              <div className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low text-light-on-surface-variant">
                <span className="w-7 h-7 rounded-full bg-light-surface-container-high text-light-on-surface-variant flex items-center justify-center shrink-0 font-title text-title-md">
                  {"3"}
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm">{"الخطوة 3"}</span>
                  <span className="font-title text-title-md">{"المراجعة والإرسال"}</span>
                </div>
              </div>
            </section>
            <section className="bg-light-error-container text-light-on-error-container border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded-md bg-status-red text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {"bug_report"}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm">{"نوع الطلب المختار"}</span>
                  <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
                    {"الإبلاغ عن خلل برمجي في نظام"}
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
                  handleSubmit(event);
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
                    <div className="bg-light-surface-container-low rounded-md p-gutter-sm flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {"البريد الإلكتروني الجامعي"}
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                        {"n.alsalem@aasu.edu.kw"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="phone" className="font-label text-label-md text-light-on-surface">
                        {"الهاتف الداخلي (اختياري)"}
                      </label>
                      <input
                        id="phone"
                        type="text"
                        defaultValue="2410"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="bg-light-secondary-container text-light-on-secondary-container rounded-md px-gutter-md py-gutter-sm flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                      {"info"}
                    </span>
                    <span className="font-body text-body-sm">
                      {"سيُرسل هذا البلاغ للاعتماد ثم الفرز المباشر عبر: "}
                      <strong>{"د. خالد المطيري — عميد القبول والتسجيل"}</strong>
                    </span>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"تفاصيل الخلل الأساسية"}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="req-title" className="font-label text-label-md text-light-on-surface">
                        {"عنوان الطلب "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <input
                        id="req-title"
                        type="text"
                        required
                        placeholder="مثال: تعطل حفظ جدول المحاضرات عند اختيار أكثر من شعبة"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="target-system" className="font-label text-label-md text-light-on-surface">
                        {"النظام المعني "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <select
                        id="target-system"
                        required
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                        defaultValue={"نظام معلومات الطلبة (Banner SIS)"}
                      >
                        <option value="">{"اختر النظام..."}</option>
                        <option>{"نظام معلومات الطلبة (Banner SIS)"}</option>
                        <option>{"بوابة الموظفين الداخلية (AASU Portal)"}</option>
                        <option>{"نظام الموارد البشرية (HRMS)"}</option>
                        <option>{"نظام التعليم الإلكتروني (LMS)"}</option>
                        <option>{"نظام المراسلات الإدارية"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="bug-desc" className="font-label text-label-md text-light-on-surface">
                      {"وصف المشكلة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="bug-desc"
                      rows="3"
                      required
                      placeholder="اشرح الخلل الذي ظهر لك ومتى يظهر..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="users-count" className="font-label text-label-md text-light-on-surface">
                        {"عدد المستخدمين المتأثرين "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <select
                        id="users-count"
                        required
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                        defaultValue={"من 20 إلى 100 مستخدم"}
                      >
                        <option>{"أقل من 20 موظفاً"}</option>
                        <option>{"من 20 إلى 100 مستخدم"}</option>
                        <option>{"أكثر من 100 مستخدم (على مستوى الجامعة)"}</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        {"مدى الاستعجال "}
                        <span className="text-light-error">{"*"}</span>
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs" data-pill-group="urgency">
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                        >
                          {"عادي"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                        >
                          {"مهم"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                        >
                          {"عاجل"}
                        </button>
                      </div>
                    </div>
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
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="repro-steps" className="font-label text-label-md text-light-on-surface">
                      {"خطوات تكرار الخلل "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="repro-steps"
                      rows="3"
                      required
                      placeholder="1. الدخول إلى شاشة الجدول... 2. اختيار الشعبة... 3. الضغط على حفظ..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="actual-result" className="font-label text-label-md text-light-on-surface">
                        {"النتيجة الحالية "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <textarea
                        id="actual-result"
                        rows="2"
                        required
                        placeholder="ما الذي يظهر فعلياً؟ (رسالة خطأ، شاشة فارغة...)"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="expected-result" className="font-label text-label-md text-light-on-surface">
                        {"النتيجة المتوقعة "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <textarea
                        id="expected-result"
                        rows="2"
                        required
                        placeholder="ما الذي يفترض أن يحدث بشكل صحيح؟"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        {"الأثر "}
                        <span className="text-light-error">{"*"}</span>
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs" data-pill-group="bug-impact">
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                        >
                          {"النظام متوقف"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                        >
                          {"جزء متوقف"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                        >
                          {"شكلي"}
                        </button>
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"درجة الخطورة النهائية يحددها مكتب المشاريع"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="since-date" className="font-label text-label-md text-light-on-surface">
                        {"منذ متى يحدث؟"}
                      </label>
                      <input
                        id="since-date"
                        type="date"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-lg text-light-on-surface">
                      {"المرفقات "}
                      <span className="text-light-error">{"*"}</span>
                    </h2>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                      {"لقطة شاشة واحدة على الأقل إلزامية"}
                    </span>
                  </div>
                  <label className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-lg bg-light-surface-container-low flex flex-col items-center justify-center gap-gutter-xs text-center cursor-pointer hover:border-light-primary">
                    <span
                      className="material-symbols-outlined text-headline-lg text-light-primary"
                      aria-hidden="true"
                    >
                      {"screenshot_monitor"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"أرفق لقطة شاشة توضح رسالة الخطأ أو الخلل"}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"PNG, JPG, PDF — بحد أقصى 10 ميجابايت للملف"}
                    </span>
                    <input type="file" multiple className="hidden" />
                  </label>
                </section>
                <div
                  id="action-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                />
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
                        saveDraft();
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
                      <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-status-red-bg text-status-red">
                        {"BUG"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"وثيقة المتطلبات (BRD)"}
                      </span>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                        {"لا"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {
                        "يُستخدم للإبلاغ عن أخطاء برمجية في الأنظمة القائمة ليتم معالجتها دون الحاجة لوثيقة متطلبات."
                      }
                    </p>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"ماذا يحدث بعد الإرسال؟"}</h2>
                  <ol className="flex flex-col gap-gutter-sm">
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"1"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"اعتماد مدير الإدارة والفرز السريع"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"2"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"تحديد درجة الخطورة وتوجيهه للفريق المختص"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"3"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"إصلاح الخلل واختباره في بيئة التجربة"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-status-green-bg text-status-green flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"4"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"تأكيدك للإصلاح وإغلاق البلاغ"}
                      </span>
                    </li>
                  </ol>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
