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

export default function RequestReportPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"طلب تقرير أو لوحة بيانات"}</span>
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
                {"تبويب 1: نموذج الطلب (6 من 9)"}
              </span>
              <span className="text-light-on-surface-variant">{"طلب تقرير أو لوحة بيانات"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestIntegration.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ النموذج السابق"}
              </a>
              <a
                href="RequestAcquisition.html"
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
                    {"bar_chart"}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm">{"نوع الطلب المختار"}</span>
                  <h1 data-design-text-token="headline-md" className="font-headline text-headline-md">
                    {"طلب تقرير أو لوحة بيانات"}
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
                      {"سيُرسل الطلب للاعتماد إلى: "}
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
                        placeholder="مثال: لوحة مؤشرات القبول والتسجيل الفصلي"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="data-source" className="font-label text-label-md text-light-on-surface">
                        {"النظام مصدر البيانات "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <select
                        id="data-source"
                        required
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                        defaultValue={"نظام معلومات الطلبة (Banner SIS)"}
                      >
                        <option value="">{"اختر النظام مصدر البيانات..."}</option>
                        <option>{"نظام معلومات الطلبة (Banner SIS)"}</option>
                        <option>{"نظام الموارد البشرية (HRMS)"}</option>
                        <option>{"النظام المالي (ERP Finance)"}</option>
                        <option>{"بوابة الموظفين الداخلية (AASU Portal)"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="report-purpose" className="font-label text-label-md text-light-on-surface">
                      {"الغرض من التقرير "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="report-purpose"
                      rows="3"
                      required
                      placeholder="ما القرار أو المتابعة التي سيدعمها هذا التقرير أو لوحة البيانات؟"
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
                      placeholder="توفير وقت إعداد التقارير اليدوية، دقة الإحصاءات الدورية..."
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
                        defaultValue={"أقل من 10 مستخدمين"}
                      >
                        <option>{"أقل من 10 مستخدمين"}</option>
                        <option>{"من 10 إلى 50 مستخدماً"}</option>
                        <option>{"أكثر من 50 مستخدماً"}</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        {"مدى الاستعجال "}
                        <span className="text-light-error">{"*"}</span>
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs">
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
                        placeholder="مثال: موعد اجتماع مجلس الجامعة"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"ما المعلومات المتوفرة لديكم؟ "}
                      <span className="text-light-error">{"*"}</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xs">
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"نعرف المتطلبات بالتفصيل"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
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
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="kpis-fields" className="font-label text-label-md text-light-on-surface">
                      {"المؤشرات والحقول المطلوبة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <textarea
                      id="kpis-fields"
                      rows="3"
                      required
                      placeholder="مثال: عدد المقبولين حسب الكلية والجنس، نسبة الانسحاب، المعدل التراكمي..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="filters" className="font-label text-label-md text-light-on-surface">
                        {"الفلاتر (اختياري)"}
                      </label>
                      <input
                        id="filters"
                        type="text"
                        placeholder="مثال: حسب الكلية، الفصل الدراسي، التخصص"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="audience" className="font-label text-label-md text-light-on-surface">
                        {"من سيطلع عليه "}
                        <span className="text-light-error">{"*"}</span>
                      </label>
                      <input
                        id="audience"
                        type="text"
                        required
                        placeholder="مثال: عميد القبول والتسجيل، مدراء الإدارات"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-light-primary"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"التكرار "}
                      <span className="text-light-error">{"*"}</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs">
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"مرة واحدة"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"يومي"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low"
                      >
                        {"أسبوعي"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          selectPill(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                      >
                        {"شهري"}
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
                      {"اسحب نموذج التقرير المقترح أو اضغط للاختيار"}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"PDF, Excel, Word, صور — بحد أقصى 10 ميجابايت للملف"}
                    </span>
                    <input type="file" multiple className="hidden" />
                  </label>
                </section>
                <div
                  id="draft-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                >
                  {"تم حفظ طلب التقرير كمسودة في «طلباتي»."}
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
                        {"REPORT"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {"يحتاج وثيقة متطلبات (BRD)"}
                      </span>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                        {"لا"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {"مخصص لبناء التقارير الدورية ولوحات المؤشرات التحليلية دون الحاجة لوثيقة متطلبات مطولة."}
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
                        {"اعتماد مدير الإدارة أو المسؤول"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"2"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"مراجعة مكتب المشاريع والتحقق من البيانات"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"3"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">
                        {"قائمة التطوير حسب الأولوية"}
                      </span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"4"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">{"التنفيذ"}</span>
                    </li>
                    <li className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-status-green-bg text-status-green flex items-center justify-center shrink-0 font-label text-label-sm">
                        {"5"}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">{"اعتمادك للتسليم"}</span>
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
