import RequestMenu from "../../RequestMenu.jsx";

function awardMsg(msg) {
  var el = document.getElementById("award-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function ExternalTenderingPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"ExternalTendering.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="PMOTriage.html" className="hover:underline">
                {"لوحة مكتب المشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"متابعة الطرح الخارجي"}</span>
            </div>
            <a
              href="DigitalDirectorApprovals.html"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              {"اعتمادات مدير خدمات الرقمنة"}
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 5 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="DevelopmentBacklog.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: قائمة التطوير"}
              </a>
              <a
                href="ModuleSettings.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: إعدادات الوحدة ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"متابعة الطرح الخارجي"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {
                  "الطلبات المعتمدة من مدير إدارة خدمات الرقمنة للطرح. المراحل الفرعية: قيد الإعداد • مطروح • تقييم العروض."
                }
              </p>
            </div>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"رقم الطلب"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"العنوان"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"نوع الطرح"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"تاريخ الطرح"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"المرحلة"}
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                        {"الإجراء"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0036"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"شراء نظام إدارة المكتبة"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"مناقصة"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                        {"20/11/2026"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md">
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                          {"تقييم العروض"}
                        </span>
                      </td>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="#award-form"
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-primary hover:text-light-on-primary"
                        >
                          {"ترسية العقد"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md">
                        <a
                          href="RequestDetail.html"
                          className="font-mono text-mono-md text-light-primary hover:underline"
                          dir="ltr"
                        >
                          {"PRJ-2026-0029"}
                        </a>
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                        {"تطوير بوابة الخريجين"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md">{"ممارسة"}</td>
                      <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                        {"05/12/2026"}
                      </td>
                      <td className="py-gutter-sm px-gutter-md">
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                          {"مطروح"}
                        </span>
                      </td>
                      <td className="py-gutter-sm px-gutter-md">
                        <button
                          type="button"
                          onClick={(event) => {
                            awardMsg("تم تحديث مرحلة الطلب PRJ-2026-0029 إلى «تقييم العروض».");
                          }}
                          className="px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low"
                        >
                          {"تحديث المرحلة"}
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section
              id="award-form"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-on-surface">
                {"ترسية العقد — "}
                <span className="font-mono text-mono-md" dir="ltr">
                  {"PRJ-2026-0036"}
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contract-no" className="font-label text-label-md text-light-on-surface">
                    {"رقم العقد "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <input
                    id="contract-no"
                    type="text"
                    placeholder="مثال: CNT-2026-114"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="vendor-name" className="font-label text-label-md text-light-on-surface">
                    {"الجهة المنفذة "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <input
                    id="vendor-name"
                    type="text"
                    placeholder="اسم الشركة المرسى عليها العقد"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contract-val" className="font-label text-label-md text-light-on-surface">
                    {"قيمة العقد (د.ك) "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <input
                    id="contract-val"
                    type="text"
                    placeholder="مثال: 42,500 د.ك"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="start-date" className="font-label text-label-md text-light-on-surface">
                    {"تاريخ البدء "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <input
                    id="start-date"
                    type="date"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="contract-file" className="font-label text-label-md text-light-on-surface">
                  {"نسخة العقد "}
                  <span className="text-light-error">{"*"}</span>
                </label>
                <input
                  id="contract-file"
                  type="file"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs font-body text-body-sm"
                />
              </div>
              <div
                id="award-toast"
                className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
              />
              <div className="flex flex-col items-end gap-gutter-xs">
                <button
                  type="button"
                  onClick={(event) => {
                    awardMsg("تم حفظ الترسية وإنشاء المشروع في OpenProject وتحويل الحالة إلى «قيد التنفيذ».");
                  }}
                  className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                >
                  {"حفظ الترسية وإنشاء المشروع في OpenProject"}
                </button>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {"بعد الحفظ تصبح حالة الطلب «قيد التنفيذ»."}
                </span>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
