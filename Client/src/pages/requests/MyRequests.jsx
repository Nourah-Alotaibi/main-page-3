import RequestMenu from "../../RequestMenu.jsx";

function filterReq(cat, btn) {
  document.querySelectorAll(".req-pill").forEach(function (b) {
    b.classList.remove("bg-light-primary", "text-light-on-primary");
    b.classList.add(
      "bg-light-surface-container-lowest",
      "border",
      "border-light-outline-variant",
      "text-light-on-surface",
    );
  });
  btn.classList.remove(
    "bg-light-surface-container-lowest",
    "border",
    "border-light-outline-variant",
    "text-light-on-surface",
  );
  btn.classList.add("bg-light-primary", "text-light-on-primary");
  document.querySelectorAll("tbody tr").forEach(function (row) {
    if (cat === "all" || row.getAttribute("data-cat") === cat) {
      row.classList.remove("hidden");
    } else {
      row.classList.add("hidden");
    }
  });
}

function searchReq(q) {
  var val = q.trim().toLowerCase();
  document.querySelectorAll("tbody tr").forEach(function (row) {
    if (!val || row.textContent.toLowerCase().indexOf(val) !== -1) {
      row.classList.remove("hidden");
    } else {
      row.classList.add("hidden");
    }
  });
}

export default function MyRequestsPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"MyRequests.html"} />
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
              <span className="font-title text-title-md text-light-on-surface">{"طلباتي"}</span>
            </div>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 2: طلباتي والمتابعة"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 1 من 4 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequestSubmitted.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: تأكيد الإرسال"}
              </a>
              <a
                href="RequestDetail.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: تفاصيل الطلب ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"طلباتي"}
              </h1>
              <a
                href="RequestsLanding.html"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {"add"}
                </span>
                <span>{"طلب جديد"}</span>
              </a>
            </div>
            <div className="bg-light-tertiary-container border border-amber-gold rounded-md px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-tertiary-container">
                <strong className="font-title">{"مطلوب منك (4):"}</strong>
                {" طلب أُعيد للتعديل، طلب معلومات، وثيقة متطلبات، وتسليم بانتظار اعتمادك."}
              </p>
              <button
                type="button"
                onClick={(event) => {
                  filterReq("action", document.getElementById("pill-action"));
                }}
                className="font-label text-label-md text-light-primary underline"
              >
                {"عرض المطلوب"}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={(event) => {
                    filterReq("all", event.currentTarget);
                  }}
                  className="req-pill px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  {"الكل (9)"}
                </button>
                <button
                  type="button"
                  id="pill-action"
                  onClick={(event) => {
                    filterReq("action", event.currentTarget);
                  }}
                  className="req-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md"
                >
                  {"مطلوب مني (4)"}
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    filterReq("progress", event.currentTarget);
                  }}
                  className="req-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md"
                >
                  {"قيد المعالجة (3)"}
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    filterReq("closed", event.currentTarget);
                  }}
                  className="req-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md"
                >
                  {"مغلقة (2)"}
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    filterReq("draft", event.currentTarget);
                  }}
                  className="req-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md"
                >
                  {"مسودات (0)"}
                </button>
              </div>
              <input
                type="search"
                onInput={(event) => {
                  searchReq(event.currentTarget.value);
                }}
                placeholder="رقم الطلب أو العنوان"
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
                      {"النوع"}
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-gutter-sm text-start font-label text-label-sm text-light-on-surface-variant"
                    >
                      {"تاريخ التقديم"}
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
                      {"المطلوب / الخطوة التالية"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  <tr data-cat="action">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"PRJ-2026-0044"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"تقرير يومي بالطلبات المكتملة"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"تقرير"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"10/12/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"أُعيد إليك للتعديل"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-primary underline">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"عدّل الطلب"}
                      </a>
                    </td>
                  </tr>
                  <tr data-cat="action">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"PRJ-2026-0040"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"تقرير شهري بأعداد المقبولين"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"تقرير"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"06/12/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"مطلوب معلومات منك"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-primary underline">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"أضف المعلومات"}
                      </a>
                    </td>
                  </tr>
                  <tr data-cat="action">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"PRJ-2026-0038"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"أتمتة نموذج طلب تأجيل الدراسة"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"أتمتة إجراء"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"02/12/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"وثيقة المتطلبات بانتظار اعتمادك"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-label text-label-sm text-light-primary underline">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"راجع الوثيقة"}
                      </a>
                    </td>
                  </tr>
                  <tr data-cat="action">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequesterActions.html" className="hover:opacity-80">
                        {"PRJ-2026-0031"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"إضافة فلتر الكلية في تقرير القبول"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"تطوير خاصية"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"15/11/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                        {"بانتظار اعتمادك للتسليم"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">
                      <a
                        href="RequesterActions.html"
                        className="font-label text-light-primary underline hover:opacity-80"
                      >
                        {"اعتمد التسليم"}
                      </a>
                      {" (باقي يومان)"}
                    </td>
                  </tr>
                  <tr data-cat="progress">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequestDetail.html" className="hover:opacity-80">
                        {"PRJ-2026-0045"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"إضافة حقل الرقم الجامعي في نموذج الحضور"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"تطوير خاصية"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"12/12/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                        {"بانتظار اعتماد المدير"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"اعتماد المدير"}
                    </td>
                  </tr>
                  <tr data-cat="progress">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequestDetail.html" className="hover:opacity-80">
                        {"PRJ-2026-0027"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"ربط نظام القبول مع منصة حكومية"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"ربط وتكامل"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"10/11/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                        {"قيد التنفيذ"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"التطوير • 65%"}
                    </td>
                  </tr>
                  <tr data-cat="progress">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequestDetail.html" className="hover:opacity-80">
                        {"PRJ-2026-0022"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"صفحة الأسئلة الشائعة للقبول"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"موقع / صفحة"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"01/11/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                        {"في قائمة التطوير"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"الترتيب 2 في القائمة"}
                    </td>
                  </tr>
                  <tr data-cat="closed">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequestDetail.html" className="hover:opacity-80">
                        {"PRJ-2026-0019"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"خلل في طباعة كشف الدرجات"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"خلل برمجي"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"21/10/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-green-bg text-status-green font-label text-label-sm">
                        {"مكتمل"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                      {"—"}
                    </td>
                  </tr>
                  <tr data-cat="closed">
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-light-primary underline tabular-nums">
                      <a href="RequestDetail.html" className="hover:opacity-80">
                        {"PRJ-2026-0012"}
                      </a>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md">
                      {"نظام حجز مواعيد الإرشاد"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">{"نظام جديد"}</td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums">
                      {"03/10/2026"}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-red-bg text-status-red font-label text-label-sm">
                        {"مرفوض من المدير"}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm">
                      <a
                        href="RequestDetail.html"
                        className="font-label text-light-primary underline hover:opacity-80"
                      >
                        {"انظر السبب"}
                      </a>
                    </td>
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
