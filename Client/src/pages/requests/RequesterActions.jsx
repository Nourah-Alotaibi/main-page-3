import RequestMenu from "../../RequestMenu.jsx";

function notify(msg) {
  var el = document.getElementById("state-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function RequesterActionsPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"لوحة الإجراء حسب الحالة"}</span>
            </div>
            <a
              href="RequestDetail.html"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span>{"العودة لتفاصيل الطلب"}</span>
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 2: طلباتي والمتابعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 3 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestDetail.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: تفاصيل الطلب"}
              </a>
              <a
                href="NotificationsCenter.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: مركز الإشعارات ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"لوحة الإجراء حسب الحالة"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {
                  "تظهر لوحة واحدة أعلى «تفاصيل الطلب» حسب حالته؛ البطاقات التي فيها أزرار تتطلب إجراءً من مقدم الطلب."
                }
              </p>
            </div>
            <div
              id="state-toast"
              className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
            />
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                  {"مسودة"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"مسودة"}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">{"لم يُرسل الطلب بعد."}</p>
                <div className="mt-auto flex flex-wrap gap-gutter-xs pt-gutter-sm">
                  <a
                    href="RequestEnhancement.html"
                    className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    {"إكمال الطلب"}
                  </a>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم حذف المسودة.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    {"حذف المسودة"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                  {"بانتظار اعتماد المدير"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"بانتظار اعتماد المدير"}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {"عند د. خالد المطيري منذ يوم واحد. المهلة 3 أيام عمل."}
                </p>
                <div className="mt-auto flex flex-col gap-gutter-xs pt-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم إلغاء الطلب بنجاح.");
                    }}
                    className="self-start px-gutter-md py-gutter-xs rounded border border-status-red text-status-red font-label text-label-md"
                  >
                    {"إلغاء الطلب"}
                  </button>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"الإلغاء متاح حتى بدء جمع المتطلبات."}
                  </span>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                  {"أُعيد إليك للتعديل"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"أُعيد إليك للتعديل"}</h2>
                <div className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {"د. خالد المطيري • "}
                    <span className="tabular-nums">{"11/12/2026"}</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface text-balance">
                    {"يرجى توضيح عدد الطلبة المستفيدين وإرفاق نموذج التقرير الحالي."}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-gutter-xs pt-gutter-sm">
                  <a
                    href="RequestEnhancement.html"
                    className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    {"تعديل الطلب وإعادة إرساله"}
                  </a>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم إلغاء الطلب.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded border border-status-red text-status-red font-label text-label-md"
                  >
                    {"إلغاء الطلب"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {"قيد مراجعة مكتب المشاريع"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"قيد مراجعة مكتب المشاريع"}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {"يراجع المكتب طلبك خلال يومي عمل. يمكنك إرسال تحديث من المراسلات."}
                </p>
                <div className="mt-auto pt-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم إلغاء الطلب.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded border border-status-red text-status-red font-label text-label-md"
                  >
                    {"إلغاء الطلب"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-amber-gold rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                  {"مطلوب معلومات منك"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"مطلوب معلومات منك"}</h2>
                <div className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {"مكتب إدارة المشاريع • "}
                    <span className="tabular-nums">{"08/12/2026"}</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface text-balance">
                    {"ما المؤشرات المطلوبة بالتحديد؟ وهل التقرير لكل كلية أم إجمالي؟"}
                  </p>
                </div>
                <textarea
                  rows="2"
                  placeholder="اكتب ردك هنا..."
                  className="w-full rounded border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                />
                <div className="mt-auto flex flex-wrap gap-gutter-xs">
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم إرسال الرد وإعادة الطلب لمراجعة المكتب.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    {"إرسال الرد"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("اختر ملفاً لإرفاقه.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    {"إرفاق ملف"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  {"قيد جمع المتطلبات"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"قيد جمع المتطلبات"}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {
                    "محلل الأعمال (سارة الفهد) سيتواصل معك لجمع المتطلبات، ثم تصلك وثيقة المتطلبات (PDF) لاعتمادها."
                  }
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-amber-gold rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                  {"وثيقة المتطلبات بانتظار اعتمادك"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  {"وثيقة المتطلبات بانتظار اعتمادك"}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {"النسخة 1.0 • باقي "}
                  <strong>{"4 أيام عمل"}</strong>
                  {"."}
                </p>
                <div className="mt-auto flex flex-wrap gap-gutter-xs pt-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("فتح ملف وثيقة المتطلبات PDF.");
                    }}
                    className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    {"فتح الوثيقة"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم اعتماد وثيقة المتطلبات.");
                    }}
                    className="px-gutter-sm py-gutter-xs rounded bg-light-secondary text-light-on-secondary font-label text-label-md"
                  >
                    {"اعتماد"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم إرسال طلب التعديل للمحلل.");
                    }}
                    className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    {"طلب تعديل"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {"قيد التقدير وتحديد طريقة التنفيذ"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">
                  {"قيد التقدير وتحديد طريقة التنفيذ"}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {"يحدد مكتب المشاريع الحجم والأولوية وطريقة التنفيذ حسب القدرات المتوفرة."}
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {"في قائمة التطوير"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"في قائمة التطوير"}</h2>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"ترتيبك في القائمة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {"3 من 12"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">{"الحجم"}</span>
                    <span className="font-title text-title-md text-light-on-surface">{"متوسط"}</span>
                  </div>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-green-bg text-status-green font-label text-label-sm">
                  {"قيد التنفيذ"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"قيد التنفيذ"}</h2>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"المرحلة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"التطوير"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"نسبة الإنجاز"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">{"65%"}</span>
                  </div>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {"التسليم المتوقع: "}
                  <span className="tabular-nums">{"28/12/2026"}</span>
                  {" • الفريق الداخلي"}
                </span>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-green-bg text-status-green font-label text-label-sm">
                  {"قيد الإصلاح"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"قيد الإصلاح (خلل برمجي)"}</h2>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"الخطورة"}
                    </span>
                    <span className="font-title text-title-md text-status-red">{"عالية"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"المهلة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"يومان عمل"}</span>
                  </div>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  {"قيد الطرح لجهة خارجية"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"قيد الطرح لجهة خارجية"}</h2>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"نوع الطرح"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"ممارسة"}</span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"المرحلة"}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">{"تقييم العروض"}</span>
                  </div>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-amber-gold rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                  {"بانتظار اعتمادك للتسليم"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"بانتظار اعتمادك للتسليم"}</h2>
                <div className="bg-light-tertiary-container rounded p-gutter-sm">
                  <p className="font-body text-body-sm text-light-on-tertiary-container">
                    {"إذا لم ترد خلال "}
                    <strong>{"5 أيام عمل"}</strong>
                    {" يُعتبر التسليم معتمداً تلقائياً ويُغلق الطلب."}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-gutter-xs pt-gutter-sm">
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم اعتماد التسليم وإغلاق الطلب بنجاح.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded bg-light-secondary text-light-on-secondary font-label text-label-md"
                  >
                    {"اعتماد التسليم"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      notify("تم فتح نموذج الملاحظات لإرسالها لفريق التنفيذ.");
                    }}
                    className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-label text-label-md"
                  >
                    {"لدي ملاحظات"}
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-grey-bg text-status-grey font-label text-label-sm">
                  {"مؤجل"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"مؤجل"}</h2>
                <div className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {"مكتب إدارة المشاريع • "}
                    <span className="tabular-nums">{"01/12/2026"}</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface">
                    {"تأجل الطلب لعدم توفر القدرة حالياً. موعد إعادة النظر: "}
                    <span className="tabular-nums">{"01/03/2027"}</span>
                    {"."}
                  </p>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm h-full">
                <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-status-green-bg text-status-green font-label text-label-sm">
                  {"مكتمل"}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">{"مكتمل"}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {"اعتُمد التسليم في "}
                  <span className="tabular-nums">{"20/11/2026"}</span>
                  {"."}
                </p>
              </article>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
