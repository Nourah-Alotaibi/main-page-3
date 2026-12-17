import RequestMenu from "../../RequestMenu.jsx";

function startExec(code) {
  var el = document.getElementById("backlog-toast");
  el.textContent = "تم إنشاء المشروع للطلب " + code + " في OpenProject ونقله إلى «قيد التنفيذ».";
  el.classList.remove("hidden");
}

export default function DevelopmentBacklogPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"DevelopmentBacklog.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="PMOTriage.html" className="hover:underline">
                {"لوحة مكتب المشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"قائمة التطوير"}</span>
            </div>
            <a href="PMOAssessment.html" className="font-label text-label-md text-light-primary hover:underline">
              {"العودة لشاشة التقدير"}
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 4 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="PMOAssessment.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: التقدير وتحديد التنفيذ"}
              </a>
              <a
                href="ExternalTendering.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: متابعة الطرح الخارجي ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"قائمة التطوير"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {"مرتبة حسب مجموع الأولوية، والطلبات الإلزامية أولاً. «بدء التنفيذ» ينشئ المشروع في OpenProject."}
              </p>
            </div>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs text-center">
                <span className="font-label text-label-md text-light-on-surface-variant">{"في القائمة"}</span>
                <span className="font-display text-display-lg text-light-primary tabular-nums">{"5"}</span>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs text-center">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {"القدرة المتاحة هذا الشهر"}
                </span>
                <span className="font-display text-display-lg text-light-secondary tabular-nums">
                  {"24 يوم عمل"}
                </span>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs text-center">
                <span className="font-label text-label-md text-light-on-surface-variant">{"متوسط الانتظار"}</span>
                <span className="font-display text-display-lg text-light-on-surface tabular-nums">{"12 يوم"}</span>
              </div>
            </section>
            <div
              id="backlog-toast"
              className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
            />
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الترتيب"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"رقم الطلب"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"العنوان"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الإدارة"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الحجم"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الأولوية"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الإجراء"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"1"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0030"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"تعديل نموذج الإجازات"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"الموارد البشرية"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"صغير"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                          {"إلزامي"}
                        </span>
                      </td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            startExec("PRJ-2026-0030");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"بدء التنفيذ"}
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"2"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0033"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"تقرير الحضور الأسبوعي"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"شؤون الطلبة"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"صغير"}</td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"4.10"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            startExec("PRJ-2026-0033");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"بدء التنفيذ"}
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"3"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0022"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"صفحة الأسئلة الشائعة للقبول"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"القبول والتسجيل"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"صغير"}</td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"3.85"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            startExec("PRJ-2026-0022");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"بدء التنفيذ"}
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"4"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0028"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"أتمتة طلب بطاقة الموظف"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"الخدمات العامة"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"متوسط"}</td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"3.40"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            startExec("PRJ-2026-0028");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"بدء التنفيذ"}
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"5"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0035"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"إضافة فلتر في تقرير المقررات"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"الكليات"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"صغير"}</td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">{"2.90"}</td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            startExec("PRJ-2026-0035");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"بدء التنفيذ"}
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
