import RequestMenu from "../../RequestMenu.jsx";

function selectQueue(btn) {
  Array.prototype.forEach.call(btn.parentElement.children, function (el) {
    el.classList.remove("border-2", "border-light-primary");
    el.classList.add("border", "border-light-outline-variant");
  });
  btn.classList.remove("border", "border-light-outline-variant");
  btn.classList.add("border-2", "border-light-primary");
}
function act(msg) {
  var el = document.getElementById("approval-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function DeptApprovalPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"DeptApproval.html"} />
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
              <span className="font-title text-title-md text-light-on-surface">{"اعتماد طلبات الموظفين"}</span>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {"العميد: د. خالد المطيري"}
            </span>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 3: الاعتمادات والمراجعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 1 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="NotificationsCenter.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: مركز الإشعارات"}
              </a>
              <a
                href="RequirementsBRD.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: جمع المتطلبات (BRD) ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"اعتماد طلبات الموظفين"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {"لمدير الإدارة أو المسؤول • المهلة 3 أيام عمل لكل طلب"}
              </p>
            </div>
            <div className="flex items-center gap-gutter-md border-b border-light-outline-variant pb-gutter-xs">
              <button
                type="button"
                className="font-title text-title-md text-light-primary border-b-2 border-amber-gold pb-gutter-xs"
              >
                {"بانتظار اعتمادي (3)"}
              </button>
              <button
                type="button"
                className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs"
              >
                {"تمت معالجتها"}
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-1 flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={(event) => {
                    selectQueue(event.currentTarget);
                  }}
                  className="text-start bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0045"}
                    </span>
                    {" • تطوير خاصية • د. نورة السالم"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"إضافة حقل الرقم الجامعي في نموذج الحضور"}
                  </span>
                  <span className="font-label text-label-sm text-status-amber">{"منذ يومين • باقي يوم عمل"}</span>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    selectQueue(event.currentTarget);
                  }}
                  className="text-start bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0044"}
                    </span>
                    {" • تقرير • أ. فهد العجمي"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"تقرير يومي بالطلبات المكتملة"}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {"أُعيد إرساله بعد التعديل • اليوم"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    selectQueue(event.currentTarget);
                  }}
                  className="text-start bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary"
                >
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0043"}
                    </span>
                    {" • نظام جديد • أ. شيخة الدوسري"}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {"بوابة طلبات معادلة المقررات"}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">{"منذ يوم"}</span>
                </button>
              </div>
              <section className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    <span className="font-mono text-mono-sm" dir="ltr">
                      {"PRJ-2026-0045"}
                    </span>
                    {" • مقدم الطلب: د. نورة السالم • "}
                    <span className="tabular-nums">{"10/12/2026"}</span>
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {"إضافة حقل الرقم الجامعي في نموذج الحضور"}
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">{"النوع"}</span>
                    <span className="font-title text-title-md text-light-on-surface">{"تطوير خاصية"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"النظام"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"نظام شؤون الطلبة"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"الاستعجال"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"مهم"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"المطلوب قبل"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"15/01/2027"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"وصف الاحتياج"}</span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {"يتم إدخال الرقم الجامعي يدوياً في كشف منفصل، مما يسبب أخطاء في المطابقة."}
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface-variant">{"المرفقات"}</span>
                  <span className="font-mono text-mono-sm text-light-primary">{"نموذج_الحضور.pdf"}</span>
                </div>
                <div className="bg-light-tertiary-container border border-amber-gold rounded-md p-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-tertiary-container">
                    <strong>{"ما تغيّر منذ آخر إرسال:"}</strong>
                    {" تم تحديث وصف الاحتياج وإرفاق نموذج الحضور المحدث."}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="dept-prio" className="font-label text-label-md text-light-on-surface">
                      {"أولوية الطلب داخل الإدارة (اختياري)"}
                    </label>
                    <select
                      id="dept-prio"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                      defaultValue={"عالية"}
                    >
                      <option>{"عالية"}</option>
                      <option>{"متوسطة"}</option>
                      <option>{"عادية"}</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="dept-note" className="font-label text-label-md text-light-on-surface">
                      {"ملاحظة"}
                    </label>
                    <input
                      id="dept-note"
                      type="text"
                      placeholder="اختيارية عند الاعتماد، إلزامية عند الإعادة أو الرفض"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                    />
                  </div>
                </div>
                <div
                  id="approval-toast"
                  className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                />
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      act("تم اعتماد الطلب وإرساله إلى مكتب إدارة المشاريع.");
                    }}
                    className="px-gutter-lg py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary"
                  >
                    {"اعتماد وإرسال لمكتب المشاريع"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      act("تمت إعادة الطلب لمقدم الطلب للتعديل.");
                    }}
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                  >
                    {"إعادة لمقدم الطلب للتعديل"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      act("تم رفض الطلب وإشعار مقدم الطلب.");
                    }}
                    className="px-gutter-md py-gutter-sm rounded-md border border-status-red text-status-red bg-light-surface-container-lowest font-label text-label-lg hover:bg-status-red-bg"
                  >
                    {"رفض الطلب"}
                  </button>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
