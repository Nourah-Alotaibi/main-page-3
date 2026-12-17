import RequestMenu from "../../RequestMenu.jsx";

function selectType(btn) {
  var title = btn.querySelector(".font-title").textContent;
  var t = document.getElementById("type-toast");
  t.textContent = "تم اختيار: " + title + " — جاري فتح نموذج الطلب...";
  t.classList.remove("hidden");
}

export default function RequestsLandingPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"طلبات الأنظمة والمشاريع"}</span>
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
              <span className="text-light-on-surface-variant">{"الشاشة 1 من 3 في مسار التقديم"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestNewSystem.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"نموذج طلب نظام ←"}
              </a>
              <a
                href="ReviewSubmit.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: المراجعة والإرسال ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <section className="bg-light-primary text-light-on-primary rounded-lg p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="font-label text-label-md text-amber-gold">
                  {"خدمات نظم المعلومات • مكتب إدارة المشاريع"}
                </span>
                <h1
                  data-design-text-token="display-lg"
                  className="font-headline text-headline-lg text-light-on-primary"
                >
                  {"طلبات الأنظمة والمشاريع"}
                </h1>
                <p className="font-body text-body-md text-light-primary-container text-pretty">
                  {
                    "لطلب نظام جديد، أو تطوير نظام قائم، أو أتمتة إجراء ورقي، أو ربط الأنظمة. تُرسل جميع الطلبات إلى مكتب إدارة المشاريع بإدارة تقنية المعلومات لدراستها وتحديد طريقة تنفيذها."
                  }
                </p>
              </div>
              <div className="bg-light-on-primary-container rounded-md p-gutter-md max-w-xs shrink-0 flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-primary">
                  {"مشكلة في جهاز أو شبكة أو حساب؟"}
                </span>
                <p className="font-body text-body-sm text-light-primary-container">
                  {"هذه ليست من طلبات المشاريع. استخدم "}
                  <a href="../index.html" className="text-amber-gold underline">
                    {"خدمات الدعم الفني"}
                  </a>
                  {"."}
                </p>
              </div>
            </section>
            <section className="bg-light-surface-container-lowest border border-light-secondary rounded-lg overflow-hidden">
              <div className="bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md text-center flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md">{"اختر نوع الطلب"}</h2>
                <p className="font-body text-body-sm text-light-secondary-container">
                  {"تُرسل جميع الطلبات إلى مكتب إدارة المشاريع — إدارة تقنية المعلومات"}
                </p>
              </div>
              <div className="p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestNewSystem.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"add_box"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"طلب نظام أو برنامج جديد"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"New System / Application"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestEnhancement.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"tune"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"تطوير أو إضافة خاصية لنظام قائم"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Enhancement / New Feature"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestBug.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-status-red-bg text-status-red flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"bug_report"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"الإبلاغ عن خلل برمجي في نظام"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Report a System Bug"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestAutomation.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"description"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"أتمتة إجراء أو تحويل نموذج ورقي"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Process Automation / Digitize a Form"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestIntegration.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"link"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"ربط وتكامل بين الأنظمة"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"System Integration / API"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestReport.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"bar_chart"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"طلب تقرير أو لوحة بيانات"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Report / Dashboard"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestAcquisition.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"shopping_cart"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"شراء أو اقتناء نظام جاهز"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Ready-made System Acquisition"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestWebsite.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"language"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"تطوير موقع أو صفحة إلكترونية"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Website / Web Page"}
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    window.location.href = "RequestConsultation.html";
                  }}
                  className="border border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-lowest hover:border-light-primary flex flex-col items-end gap-gutter-sm text-start transition-colors"
                >
                  <span className="w-9 h-9 rounded bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center self-start">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {"lightbulb"}
                    </span>
                  </span>
                  <div className="w-full flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {"استشارة تقنية أو دراسة جدوى"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {"Consultation / Feasibility Study"}
                    </span>
                  </div>
                </button>
              </div>
            </section>
            <div
              id="type-toast"
              className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
            />
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface">{"كيف تتم معالجة طلبك؟"}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm">
                <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">{"1 · تقديم الطلب"}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"تختار النوع وتصف الاحتياج"}
                  </span>
                </div>
                <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">{"2 · اعتماد المدير"}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"إلا إذا كنت صاحب صلاحية"}
                  </span>
                </div>
                <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">{"3 · مراجعة مكتب المشاريع"}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"وقد نطلب منك معلومات"}
                  </span>
                </div>
                <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">{"4 · جمع المتطلبات"}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"نساعدك في تحديدها (BRD)"}
                  </span>
                </div>
                <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">{"5 · التنفيذ والمتابعة"}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"تتابع الحالة في «طلباتي»"}
                  </span>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
