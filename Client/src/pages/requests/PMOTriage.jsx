import RequestMenu from "../../RequestMenu.jsx";

function filterStage(stage, btn) {
  document.querySelectorAll(".stage-tab").forEach(function (b) {
    b.classList.remove("border-b-2", "border-amber-gold", "font-title", "text-title-md", "text-light-primary");
    b.classList.add("font-body", "text-body-md", "text-light-on-surface-variant");
  });
  btn.classList.remove("font-body", "text-body-md", "text-light-on-surface-variant");
  btn.classList.add("border-b-2", "border-amber-gold", "font-title", "text-title-md", "text-light-primary");
  document.querySelectorAll("tbody tr").forEach(function (row) {
    if (stage === "all" || row.getAttribute("data-stage") === stage) {
      row.classList.remove("hidden");
    } else {
      row.classList.add("hidden");
    }
  });
}

function searchPmo(q) {
  var val = q.trim().toLowerCase();
  document.querySelectorAll("tbody tr").forEach(function (row) {
    if (!val || row.textContent.toLowerCase().indexOf(val) !== -1) {
      row.classList.remove("hidden");
    } else {
      row.classList.add("hidden");
    }
  });
}

export default function PMOTriagePage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"PMOTriage.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="../index.html" className="hover:underline">
                {"الرئيسية"}
              </a>
              <span>{"/"}</span>
              <a href="RequestsLanding.html" className="hover:underline">
                {"طلبات الأنظمة والمشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"لوحة مكتب المشاريع"}</span>
            </div>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 1 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="DigitalDirectorApprovals.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: مدير خدمات الرقمنة"}
              </a>
              <a
                href="PMOReview.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: مراجعة الطلب ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <h1
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              {"لوحة مكتب المشاريع"}
            </h1>
            <section className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-gutter-md">
              <article className="bg-light-surface-container-lowest border-2 border-amber-gold rounded-md p-gutter-md flex flex-col items-center justify-center gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">{"جديدة للمراجعة"}</span>
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">{"3"}</span>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col items-center justify-center gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {"بانتظار رد مقدم الطلب"}
                </span>
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">{"2"}</span>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col items-center justify-center gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {"قيد جمع المتطلبات"}
                </span>
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">{"4"}</span>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col items-center justify-center gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">{"قيد التقدير"}</span>
                <span className="font-mono text-headline-lg text-light-on-surface tabular-nums">{"2"}</span>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col items-center justify-center gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {"متأخرة عن المهلة"}
                </span>
                <span className="font-mono text-headline-lg text-status-red tabular-nums">{"1"}</span>
              </article>
            </section>
            <nav
              aria-label="مراحل الطلبات"
              className="border-b border-light-outline-variant flex flex-wrap items-center gap-gutter-md"
            >
              <button
                type="button"
                onClick={(event) => {
                  filterStage("all", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm border-b-2 border-amber-gold font-title text-title-md text-light-primary"
              >
                {"الكل"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("review", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"المراجعة"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("requester", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"بانتظار مقدم الطلب"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("brd", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"جمع المتطلبات"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("estimate", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"التقدير"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("specialist", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"بانتظار رأي قسم مختص"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("director", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"بانتظار مدير الرقمنة"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("progress", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"قيد التنفيذ"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("deferred", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"مؤجلة"}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  filterStage("closed", event.currentTarget);
                }}
                className="stage-tab pb-gutter-sm font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                {"مغلقة"}
              </button>
            </nav>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <select
                aria-label="تصفية حسب النوع"
                className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm"
              >
                <option>{"كل الأنواع"}</option>
                <option>{"نظام جديد"}</option>
                <option>{"تطوير خاصية"}</option>
                <option>{"ربط وتكامل"}</option>
              </select>
              <select
                aria-label="تصفية حسب الإدارة"
                className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm"
              >
                <option>{"كل الإدارات"}</option>
                <option>{"عمادة شؤون الطلبة"}</option>
                <option>{"كلية الهندسة"}</option>
                <option>{"الموارد البشرية"}</option>
              </select>
              <select
                aria-label="تصفية حسب المحلل"
                className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm"
              >
                <option>{"كل المحللين"}</option>
                <option>{"أ. نورة الدوسري"}</option>
                <option>{"م. أحمد العتيبي"}</option>
              </select>
              <input
                type="search"
                onInput={(event) => {
                  searchPmo(event.currentTarget.value);
                }}
                placeholder="بحث برقم الطلب أو العنوان"
                className="w-full sm:w-64 px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm"
              />
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <table className="w-full text-start border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"رقم الطلب"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"العنوان"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"الإدارة"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"النوع"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"الحالة"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"المحلل"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"في الحالة منذ"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  <tr data-stage="review">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="PMOReview.html" className="hover:opacity-80">
                        {"PRJ-2026-0046"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"تعديل صلاحيات نظام الحضور"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"عمادة شؤون الطلبة"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"تطوير خاصية"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                        {"قيد مراجعة مكتب المشاريع"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"—"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-label text-label-sm text-status-red tabular-nums">
                      {"3 أيام • متأخر"}
                    </td>
                  </tr>
                  <tr data-stage="review">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="PMOReview.html" className="hover:opacity-80">
                        {"PRJ-2026-0042"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"نظام إدارة عهد المختبرات"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"كلية الهندسة"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"نظام جديد"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                        {"قيد مراجعة مكتب المشاريع"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"—"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm tabular-nums">{"يوم"}</td>
                  </tr>
                  <tr data-stage="review">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="PMOReview.html" className="hover:opacity-80">
                        {"PRJ-2026-0041"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">{"خلل في حفظ الدرجات"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"عمادة القبول والتسجيل"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"خلل برمجي"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                        {"قيد مراجعة مكتب المشاريع"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"—"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"اليوم"}</td>
                  </tr>
                  <tr data-stage="brd">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequirementsBRD.html" className="hover:opacity-80">
                        {"PRJ-2026-0048"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">{"أتمتة طلب صرف العهد"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"الشؤون المالية"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"أتمتة إجراء"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                        {"قيد جمع المتطلبات"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"أ. نورة الدوسري"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm tabular-nums">{"6 أيام"}</td>
                  </tr>
                  <tr data-stage="estimate">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="PMOAssessment.html" className="hover:opacity-80">
                        {"PRJ-2026-0039"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"ربط نظام الموارد البشرية مع جهة حكومية"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"الموارد البشرية"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"ربط وتكامل"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <div className="flex flex-col items-start gap-gutter-xs">
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                          {"قيد التقدير وتحديد طريقة التنفيذ"}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {"بانتظار رأي: أمن المعلومات"}
                        </span>
                      </div>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"م. أحمد العتيبي"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"يومان"}</td>
                  </tr>
                  <tr data-stage="director">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="DigitalDirectorApprovals.html" className="hover:opacity-80">
                        {"PRJ-2026-0036"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"شراء نظام إدارة المكتبة"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"المكتبة المركزية"}</td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"نظام جاهز"}</td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                        {"بانتظار اعتماد مدير خدمات الرقمنة"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"—"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"يومان"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
