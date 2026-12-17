import RequestMenu from "../../RequestMenu.jsx";

export default function RequestSubmittedPage() {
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
              <span className="font-title text-title-md text-light-on-surface">{"تم الإرسال"}</span>
            </div>
            <a
              href="MyRequests.html"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high"
            >
              <span>{"متابعة طلباتي (4 قيد المعالجة)"}</span>
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 1: تقديم طلب جديد"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 3 من 3 في مسار التقديم"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="ReviewSubmit.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: المراجعة والإرسال"}
              </a>
              <a
                href="MyRequests.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التبويب التالي: طلباتي ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <h1
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              {"تقديم طلب جديد"}
            </h1>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl max-w-2xl mx-auto w-full flex flex-col items-center text-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                  {"check"}
                </span>
              </div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">{"تم إرسال طلبك"}</h2>
              <p className="font-title text-title-lg text-light-on-surface">
                {"رقم الطلب: "}
                <span className="font-mono text-mono-md text-light-primary" dir="ltr">
                  {"PRJ-2026-0045"}
                </span>
              </p>
              <div className="w-full bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-md text-start">
                <p className="font-body text-body-md text-pretty">
                  {"الخطوة التالية: اعتماد "}
                  <strong>{"د. خالد المطيري (عميد القبول والتسجيل)"}</strong>
                  {" خلال 3 أيام عمل. ستصلك رسالة عند كل تغيير في حالة طلبك، وتتابعه من صفحة «طلباتي»."}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-sm">
                <a
                  href="RequestDetail.html"
                  className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                >
                  {"عرض الطلب"}
                </a>
                <a
                  href="MyRequests.html"
                  className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                >
                  {"طلباتي"}
                </a>
                <a
                  href="RequestsLanding.html"
                  className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                >
                  {"تقديم طلب آخر"}
                </a>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
