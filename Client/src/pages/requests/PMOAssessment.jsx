import RequestMenu from "../../RequestMenu.jsx";

function pickSize(btn) {
  Array.prototype.forEach.call(btn.parentElement.children, function (el) {
    el.classList.remove("border-light-primary", "bg-light-primary", "text-light-on-primary");
    el.classList.add("border-light-outline-variant", "bg-light-surface-container-lowest");
  });
  btn.classList.remove("border-light-outline-variant", "bg-light-surface-container-lowest");
  btn.classList.add("border-light-primary", "bg-light-primary", "text-light-on-primary");
}
function calcScore() {
  var sels = document.querySelectorAll(".score-sel");
  var outs = document.querySelectorAll(".score-out");
  var sum = 0.6;
  sels.forEach(function (s, i) {
    var val = parseFloat(s.value) * parseFloat(s.getAttribute("data-w"));
    outs[i].textContent = val.toFixed(2);
    sum += val;
  });
  document.getElementById("total-score").textContent = sum.toFixed(2) + " / 5";
}
function assessAct(msg) {
  var el = document.getElementById("assess-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
}

export default function PMOAssessmentPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"PMOTriage.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="PMOTriage.html" className="hover:underline">
                {"لوحة مكتب المشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-mono text-mono-md text-light-on-surface" dir="ltr">
                {"PRJ-2026-0039"}
              </span>
            </div>
            <a href="PMOReview.html" className="font-label text-label-md text-light-primary hover:underline">
              {"العودة لمراجعة الطلب"}
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 3 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="PMOReview.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: مراجعة الطلب"}
              </a>
              <a
                href="DevelopmentBacklog.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التالي: قائمة التطوير ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"التقدير وتحديد طريقة التنفيذ"}
              </h1>
              <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                {"قيد التقدير وتحديد طريقة التنفيذ"}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"1 • الحجم والقدرات"}</h2>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      {"الحجم التقديري "}
                      <span className="text-light-error">{"*"}</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs">
                      <button
                        type="button"
                        onClick={(event) => {
                          pickSize(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                      >
                        {"صغير • أقل من 10 أيام"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickSize(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-sm"
                      >
                        {"متوسط • 10–40 يوماً"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickSize(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                      >
                        {"كبير • 1–3 أشهر"}
                      </button>
                      <button
                        type="button"
                        onClick={(event) => {
                          pickSize(event.currentTarget);
                        }}
                        className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm"
                      >
                        {"كبير جداً • أكثر من 3 أشهر"}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="cap-select" className="font-label text-label-md text-light-on-surface">
                      {"القدرات المتوفرة لدى الإدارة "}
                      <span className="text-light-error">{"*"}</span>
                    </label>
                    <select
                      id="cap-select"
                      className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                      defaultValue={"متوفرة حالياً"}
                    >
                      <option>{"متوفرة حالياً"}</option>
                      <option>{"متوفرة خلال الربع القادم"}</option>
                      <option>{"غير متوفرة — يتطلب طرحاً خارجياً"}</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-gutter-sm cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface">
                      {"طلب إلزامي (تشريعي أو من الإدارة العليا) — يتصدر القائمة ولا يحتاج درجات"}
                    </span>
                  </label>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"2 • الأولوية"}</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"المعيار"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الوزن"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الدرجة (1–5)"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"المحصلة"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"التوافق مع أهداف الجامعة"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"25%"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <select
                              onChange={(event) => {
                                calcScore();
                              }}
                              className="score-sel rounded border-light-outline-variant text-body-sm"
                              data-w="0.25"
                              defaultValue={"4"}
                            >
                              <option value="5">{"5"}</option>
                              <option value="4">{"4"}</option>
                              <option value="3">{"3"}</option>
                              <option value="2">{"2"}</option>
                              <option value="1">{"1"}</option>
                            </select>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-mono text-mono-md tabular-nums score-out">
                            {"1.00"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"الأثر (عدد المستفيدين)"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"25%"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <select
                              onChange={(event) => {
                                calcScore();
                              }}
                              className="score-sel rounded border-light-outline-variant text-body-sm"
                              data-w="0.25"
                              defaultValue={"3"}
                            >
                              <option value="5">{"5"}</option>
                              <option value="4">{"4"}</option>
                              <option value="3">{"3"}</option>
                              <option value="2">{"2"}</option>
                              <option value="1">{"1"}</option>
                            </select>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-mono text-mono-md tabular-nums score-out">
                            {"0.75"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"الاستعجال والموعد"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"20%"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <select
                              onChange={(event) => {
                                calcScore();
                              }}
                              className="score-sel rounded border-light-outline-variant text-body-sm"
                              data-w="0.20"
                              defaultValue={"3"}
                            >
                              <option value="5">{"5"}</option>
                              <option value="4">{"4"}</option>
                              <option value="3">{"3"}</option>
                              <option value="2">{"2"}</option>
                              <option value="1">{"1"}</option>
                            </select>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-mono text-mono-md tabular-nums score-out">
                            {"0.60"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"مخاطر عدم التنفيذ"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"15%"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <select
                              onChange={(event) => {
                                calcScore();
                              }}
                              className="score-sel rounded border-light-outline-variant text-body-sm"
                              data-w="0.15"
                              defaultValue={"4"}
                            >
                              <option value="5">{"5"}</option>
                              <option value="4">{"4"}</option>
                              <option value="3">{"3"}</option>
                              <option value="2">{"2"}</option>
                              <option value="1">{"1"}</option>
                            </select>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-mono text-mono-md tabular-nums score-out">
                            {"0.60"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"الجهد (معكوس من الحجم)"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-md tabular-nums">
                            {"15%"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm text-light-on-surface-variant">
                            {"4 (تلقائي)"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-mono text-mono-md tabular-nums">
                            {"0.60"}
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr className="bg-light-surface-container-low">
                          <td
                            colSpan="3"
                            className="py-gutter-sm px-gutter-md font-title text-title-md text-light-on-surface"
                          >
                            {"مجموع الأولوية"}
                          </td>
                          <td
                            id="total-score"
                            className="py-gutter-sm px-gutter-md font-title text-title-md text-light-primary tabular-nums"
                          >
                            {"3.55 / 5"}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"3 • طريقة التنفيذ"}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xs">
                    <button
                      type="button"
                      onClick={(event) => {
                        pickSize(event.currentTarget);
                      }}
                      className="px-gutter-sm py-gutter-xs rounded-md border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      {"مشروع برمجي — الفريق الداخلي"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        pickSize(event.currentTarget);
                      }}
                      className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                    >
                      {"قائمة التطوير حسب الأولوية"}
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        pickSize(event.currentTarget);
                      }}
                      className="px-gutter-sm py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md"
                    >
                      {"جهة خارجية — مناقصة أو ممارسة"}
                    </button>
                  </div>
                  <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-body text-body-sm">
                      <strong>{"الفريق الداخلي:"}</strong>
                      {" يُنشأ المشروع في OpenProject فوراً والحالة «قيد التنفيذ»."}
                    </span>
                    <span className="font-body text-body-sm">
                      <strong>{"قائمة التطوير:"}</strong>
                      {" يُضاف للقائمة حسب مجموع الأولوية."}
                    </span>
                    <span className="font-body text-body-sm">
                      <strong>{"جهة خارجية:"}</strong>
                      {" يُرسل الطلب أولاً لاعتماد مدير خدمات الرقمنة ضمن الميزانية المعتمدة."}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="tender-type" className="font-label text-label-md text-light-on-surface">
                        {"نوع الطرح (عند اختيار جهة خارجية)"}
                      </label>
                      <select
                        id="tender-type"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                        defaultValue={"مناقصة"}
                      >
                        <option>{"مناقصة"}</option>
                        <option>{"ممارسة"}</option>
                        <option>{"أمر شراء مباشر"}</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="tender-cost" className="font-label text-label-md text-light-on-surface">
                        {"التكلفة التقديرية (د.ك)"}
                      </label>
                      <input
                        id="tender-cost"
                        type="text"
                        placeholder="مثال: 35,000 د.ك"
                        className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                      />
                    </div>
                  </div>
                  <div
                    id="assess-toast"
                    className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
                  />
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={(event) => {
                        assessAct("تم إنشاء المشروع في OpenProject وتحديث الحالة إلى «قيد التنفيذ».");
                      }}
                      className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      {"إنشاء المشروع في OpenProject"}
                    </button>
                    <a
                      href="DevelopmentBacklog.html"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low"
                    >
                      {"إضافة لقائمة التطوير"}
                    </a>
                    <a
                      href="DigitalDirectorApprovals.html"
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low"
                    >
                      {"إرسال لاعتماد مدير خدمات الرقمنة"}
                    </a>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {"4 • الإحالة لقسم مختص (اختياري)"}
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"القسم"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"المطلوب"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الرد قبل"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الحالة"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الرد"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"قسم البنية التحتية"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                            {"دراسة المتطلبات الفنية قبل الطرح"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm tabular-nums">
                            {"20/12/2026"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-green-bg text-status-green font-label text-label-sm">
                              {"تم الرد"}
                            </span>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm text-light-primary">
                            {"يُنصح بالمضي • دراسة_فنية.pdf"}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"قسم أمن المعلومات"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                            {"متطلبات الأمن في كراسة الشروط"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm tabular-nums">
                            {"22/12/2026"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-amber-bg text-status-amber font-label text-label-sm">
                              {"بانتظار الرد"}
                            </span>
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm text-light-on-surface-variant">
                            {"—"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <a
                    href="SectionReview.html"
                    className="self-start px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:bg-light-surface-container-low"
                  >
                    {"+ إحالة لقسم مختص"}
                  </a>
                </section>
              </div>
              <aside className="lg:col-span-1 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"ملخص الطلب"}</h2>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">{"الطلب"}</span>
                    <span className="font-title text-title-md text-light-on-surface">
                      <span className="font-mono text-mono-sm" dir="ltr">
                        {"PRJ-2026-0039"}
                      </span>
                      {" • ربط نظام الموارد البشرية مع جهة حكومية"}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"وثيقة المتطلبات"}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface">
                      {"النسخة 1.0 • اعتمدها مقدم الطلب "}
                      <span className="tabular-nums">{"10/12/2026"}</span>
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant block">
                      {"الاستعجال والموعد"}
                    </span>
                    <span className="font-title text-title-md text-status-red tabular-nums">
                      {"عاجل • قبل 01/03/2027"}
                    </span>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {"للاستشارة ودراسة الجدوى فقط"}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {"يمكن قبل رفع التوصية إحالة الاستشارة لقسم مختص لإبداء الرأي."}
                  </p>
                  <label className="font-label text-label-md text-light-on-surface">
                    {"ملف التوصية "}
                    <span className="text-light-error">{"*"}</span>
                  </label>
                  <input
                    type="file"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs font-body text-body-sm"
                  />
                  <span className="font-label text-label-md text-light-on-surface pt-gutter-xs">{"النتيجة"}</span>
                  <div className="flex flex-col gap-gutter-xs">
                    <label className="flex items-center gap-gutter-xs font-body text-body-sm">
                      <input type="radio" name="consult-res" defaultChecked className="text-light-primary" />
                      <span>{"تحتاج تنفيذاً — تحويل إلى طلب جديد"}</span>
                    </label>
                    <label className="flex items-center gap-gutter-xs font-body text-body-sm">
                      <input type="radio" name="consult-res" className="text-light-primary" />
                      <span>{"لا تحتاج — إغلاق بالتوصية"}</span>
                    </label>
                  </div>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
