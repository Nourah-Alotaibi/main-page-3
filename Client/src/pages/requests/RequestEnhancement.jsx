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
  t.textContent = "تم حفظ الطلب كمسودة في «طلباتي» بنجاح.";
  t.classList.remove("hidden");
}
function handleSubmit(e) {
  e.preventDefault();
  var t = document.getElementById("action-toast");
  t.textContent = "البيانات مكتملة — جاري الانتقال إلى الخطوة 3 (المراجعة والإرسال)...";
  t.classList.remove("hidden");
}

export default function RequestEnhancementPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"تطوير أو إضافة خاصية"}</span>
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
                {"تبويب 1: نموذج الطلب (2 من 9)"}
              </span>
              <span className="text-light-on-surface-variant">{"تطوير أو إضافة خاصية"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestNewSystem.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ النموذج السابق"}
              </a>
              <a
                href="RequestBug.html"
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
            <section className="bg-light-primary-container text-light-on-primary-container border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {"tune"}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm">{"نوع الطلب المختار"}</span>
                  <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
                    {"تطوير أو إضافة خاصية لنظام قائم"}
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
                      {"سيُرسل هذا الطلب تلقائياً للاعتماد إلى مديرك المباشر: "}
                      <strong>{"د. خالد المطيري — عميد القبول والتسجيل"}</strong>
                    </span>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"تفاصيل الطلب الأساسية"}</h2>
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
                        placeholder="مثال: إضافة إشعار تلقائي لتأكيد تسجيل المقررات"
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
                        <option value="">{"اختر النظام القائم..."}</option>
                        <option>{"نظام معلومات الطلبة (Banner SIS)"}</option>
                        <option>{"بوابة الموظفين الداخلية (AASU Portal)"}</option>
                        <option>{"نظام الموارد البشرية (HRMS)"}</option>
                        <option>{"نظام التعليم الإلكتروني (LMS)"}</option>
                        <option>{"نظام المراسلات الإدارية"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="req-desc" className="font-label text-label-md text-light-on-surface">
                      {"وصف الاحتياج "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="req-desc"
                      rows="3"
                      required
                      placeholder="اشرح التحسين المطلوب ولماذا يحتاجه المستخدمون..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="req-benefit" className="font-label text-label-md text-light-on-surface">
                      {"الفائدة المتوقعة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="req-benefit"
                      rows="2"
                      required
                      placeholder="ما الأثر الإيجابي المتوقع على سرعة الإنجاز أو جودة الخدمة؟"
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
                        defaultValue={"أكثر من 100 مستخدم (على مستوى الجامعة)"}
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
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                        >
                          {"عادي"}
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            selectPill(event.currentTarget);
                          }}
                          className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="target-date" className="font-label text-label-md text-light-on-surface">
                        {"تاريخ الانتهاء المطلوب (اختياري)"}
                      </label>
                      <input
                        id="target-date"
                        type="date"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="date-reason" className="font-label text-label-md text-light-on-surface">
                        {"لماذا يجب الانتهاء في هذا التاريخ؟"}
                      </label>
                      <input
                        id="date-reason"
                        type="text"
                        placeholder="مثال: قبل بدء فترة التسجيل للفصل الدراسي"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"ما المعلومات المتوفرة لديكم؟ "}
                      <span className="text-light-error">{"*"}</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xs" data-pill-group="readiness">
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                      >
                        {"نعرف المتطلبات بالتفصيل"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"فكرة عامة فقط"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"كتاب رسمي أو تعميم فقط"}
                      </button>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="current-behavior" className="font-label text-label-md text-light-on-surface">
                        {"السلوك الحالي في النظام "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <textarea
                        id="current-behavior"
                        rows="3"
                        required
                        placeholder="ماذا يحدث حالياً عند تنفيذ هذا الإجراء؟"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="desired-behavior" className="font-label text-label-md text-light-on-surface">
                        {"السلوك أو الخاصية المطلوبة "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <textarea
                        id="desired-behavior"
                        rows="3"
                        required
                        placeholder="كيف تريد أن يعمل النظام بعد التطوير؟"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"هل يؤثر هذا التطوير على أنظمة أو جهات أخرى؟"}
                    </span>
                    <div className="grid grid-cols-3 gap-gutter-xs sm:max-w-md" data-pill-group="cross-impact">
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"نعم"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                      >
                        {"لا"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"لا أعلم"}
                      </button>
                    </div>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-lg text-light-on-surface">{"المرفقات"}</h2>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                      {"اختياري (إلزامي عند اختيار كتاب رسمي)"}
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
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"PDF, DOCX, PNG, JPG — بحد أقصى 10 ميجابايت للملف"}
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
                      <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-light-primary-container text-light-on-primary-container">
                        {"ENHANCEMENT"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"وثيقة المتطلبات (BRD)"}
                      </span>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"عند الحاجة (مختصرة)"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {"مناسب لإضافة شاشة أو تقرير أو تحسين وظيفة داخل نظام قائم بالجامعة."}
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
                        {"اعتماد مدير الإدارة أو الكلية"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"2"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"فرز ومراجعة مكتب إدارة المشاريع"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"3"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"إعداد متطلبات مختصرة عند الحاجة"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"4"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"تقييم الأثر الفني والجدولة"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"5"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"التنفيذ والاختبار المشترك (UAT)"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-status-green-bg text-status-green flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"6"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"الإطلاق وإغلاق الطلب"}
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
