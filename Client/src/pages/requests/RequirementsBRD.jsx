import RequestMenu from "../../RequestMenu.jsx";

function showBrd(msg) {
  var el = document.getElementById("brd-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function RequirementsBRDPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"RequirementsBRD.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <span>{"جمع المتطلبات"}</span>
              <span>{"/"}</span>
              <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                {"PRJ-2026-0039"}
              </span>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {"محلل الأعمال: سارة الفهد"}
            </span>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 3: الاعتمادات والمراجعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 2 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="DeptApproval.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: اعتماد المدير"}
              </a>
              <a
                href="SectionReview.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: القسم المختص ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"ربط نظام الموارد البشرية مع جهة حكومية"}
              </h1>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                {"قيد جمع المتطلبات"}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"وثيقة المتطلبات (BRD)"}</h2>
                  <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-md">
                    <p className="font-body text-body-sm">
                      {
                        "تُجمع المتطلبات عبر ورش العمل والمراسلات، ثم تُرفع هنا الوثيقة النهائية بصيغة PDF ليعتمدها مقدم الطلب."
                      }
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"ملف BRD بصيغة PDF "}
                      <span className="text-light-error">{"*"}</span>
                      {" (حتى 10 ميجابايت)"}
                    </span>
                    <label className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-lg bg-light-surface-container-low flex flex-col items-center justify-center gap-gutter-xs text-center cursor-pointer hover:border-light-primary">
                      <span
                        className="material-symbols-outlined text-headline-lg text-light-primary"
                        aria-hidden="true"
                      >
                        {"upload_file"}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        {"اسحب ملف PDF هنا أو اختر من جهازك"}
                      </span>
                      <input type="file" accept=".pdf" className="hidden" />
                    </label>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="ba-note" className="font-label text-label-md text-light-on-surface">
                      {"ملاحظة لمقدم الطلب (اختيارية)"}
                    </label>
                    <textarea
                      id="ba-note"
                      rows="2"
                      placeholder="أضف ملخصاً لأبرز التعديلات في هذه النسخة..."
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                  <div
                    id="brd-toast"
                    className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                  />
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={(event) => {
                        showBrd("تم إرسال وثيقة المتطلبات إلى مقدم الطلب للاعتماد.");
                      }}
                      className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                    >
                      {"إرسال لمقدم الطلب للاعتماد"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        showBrd("جاري تحميل قالب وثيقة المتطلبات (AASU_BRD_Template.docx)...");
                      }}
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                    >
                      {"تحميل قالب BRD"}
                    </button>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"النسخ المرفوعة"}</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"النسخة"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"تاريخ الرفع"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الحالة"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"ملاحظات مقدم الطلب"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">
                            {"2"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"12/12/2026"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                              {"بانتظار الاعتماد"}
                            </span>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm text-light-on-surface-variant">
                            {"—"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md tabular-nums">
                            {"1"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"08/12/2026"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                              {"طُلب تعديلها"}
                            </span>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm text-light-on-surface">
                            {"إضافة حقل تاريخ التعيين، وتوضيح عدد مرات المزامنة اليومية."}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
              <aside className="lg:col-span-1 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">{"بيانات الطلب"}</h2>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"رقم الطلب"}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                      {"PRJ-2026-0039"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"الإدارة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {"إدارة الموارد البشرية"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"مقدم الطلب"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"أ. طارق العنزي"}</span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {"وصف الاحتياج"}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface">
                      {
                        "ربط نظام الموارد البشرية مع منصة حكومية لتبادل بيانات الموظفين، بناءً على كتاب رسمي من الجهة."
                      }
                    </p>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {"مرفقات الطلب"}
                    </span>
                    <span className="font-mono text-mono-sm text-light-primary">{"كتاب_الجهة.pdf"}</span>
                  </div>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
