import RequestMenu from "../../RequestMenu.jsx";

export default function ModuleSettingsPage() {
  return (
    <>
      <div
        className="min-h-[1024px] flex flex-col lg:flex-row bg-light-surface"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <RequestMenu active={"ModuleSettings.html"} />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <a href="PMOTriage.html" className="hover:underline">
                {"لوحة مكتب المشاريع"}
              </a>
              <span>{"/"}</span>
              <span className="font-title text-title-md text-light-on-surface">{"الإعدادات"}</span>
            </div>
            <a
              href="NotificationsCenter.html"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              {"مركز الإشعارات"}
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 4: مكتب المشاريع"}
              </span>
              <span className="text-light-on-surface-variant">{"الشاشة 6 من 6 في التبويب"}</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="ExternalTendering.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: متابعة الطرح الخارجي"}
              </a>
              <a
                href="RequestsLanding.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-secondary text-light-on-secondary hover:opacity-90"
              >
                {"العودة لبداية المسار: تقديم طلب جديد ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"إعدادات الوحدة"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {"لمكتب المشاريع فقط • إدارة أنواع الطلبات، المهل (SLA)، أوزان الأولوية، والأنظمة."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md border-b border-light-outline-variant pb-gutter-xs">
              <span className="font-title text-title-md text-light-primary border-b-2 border-amber-gold pb-gutter-xs">
                {"أنواع الطلبات"}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs">
                {"المهل (SLA)"}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs">
                {"أوزان الأولوية"}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs">
                {"الأنظمة"}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs">
                {"محللو الأعمال"}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant pb-gutter-xs">
                {"قالب BRD"}
              </span>
            </div>
            <div
              id="settings-toast"
              className="hidden bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md"
            >
              {"تم حفظ إعدادات الوحدة بنجاح."}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <div className="lg:col-span-2 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"أنواع الطلبات"}</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"النوع"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"مفعّل"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"يحتاج BRD"}
                          </th>
                          <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                            {"الأسئلة"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"طلب نظام أو برنامج جديد"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"نعم"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestsLanding.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"تطوير أو إضافة خاصية لنظام قائم"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"عند الحاجة"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestEnhancement.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"الإبلاغ عن خلل برمجي"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"لا"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestBug.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"أتمتة إجراء أو نموذج ورقي"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"نعم"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestAutomation.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"ربط وتكامل بين الأنظمة"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"نعم"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestIntegration.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                            {"طلب تقرير أو لوحة بيانات"}
                          </td>
                          <td className="py-gutter-sm px-gutter-md">
                            <input type="checkbox" defaultChecked className="rounded text-light-primary" />
                          </td>
                          <td className="py-gutter-sm px-gutter-md font-body text-body-sm">{"لا"}</td>
                          <td className="py-gutter-sm px-gutter-md">
                            <a
                              href="RequestReport.html"
                              className="font-label text-label-sm text-light-primary underline"
                            >
                              {"تعديل الأسئلة"}
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"المهل (أيام عمل)"}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-title text-title-md">{"اعتماد المدير"}</span>
                      <input
                        type="number"
                        defaultValue="3"
                        className="w-20 rounded border-light-outline-variant text-center font-body text-body-md tabular-nums"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-title text-title-md">{"مراجعة مكتب المشاريع"}</span>
                      <input
                        type="number"
                        defaultValue="2"
                        className="w-20 rounded border-light-outline-variant text-center font-body text-body-md tabular-nums"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-title text-title-md">{"رد مقدم الطلب"}</span>
                      <input
                        type="number"
                        defaultValue="10"
                        className="w-20 rounded border-light-outline-variant text-center font-body text-body-md tabular-nums"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-title text-title-md">{"اعتماد وثيقة المتطلبات"}</span>
                      <input
                        type="number"
                        defaultValue="5"
                        className="w-20 rounded border-light-outline-variant text-center font-body text-body-md tabular-nums"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm">
                      <span className="font-title text-title-md">{"اعتماد التسليم (تلقائي بعدها)"}</span>
                      <input
                        type="number"
                        defaultValue="5"
                        className="w-20 rounded border-light-outline-variant text-center font-body text-body-md tabular-nums"
                      />
                    </div>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {"تجاوز المهلة يرسل تنبيهاً ويُظهر الطلب بالأحمر في لوحة المكتب."}
                  </span>
                </section>
              </div>
              <aside className="lg:col-span-1 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"أوزان الأولوية"}</h2>
                  <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                    <span className="font-body text-body-sm">{"التوافق مع أهداف الجامعة"}</span>
                    <input
                      type="number"
                      defaultValue="25"
                      className="w-20 rounded border-light-outline-variant text-center tabular-nums"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                    <span className="font-body text-body-sm">{"الأثر (عدد المستفيدين)"}</span>
                    <input
                      type="number"
                      defaultValue="25"
                      className="w-20 rounded border-light-outline-variant text-center tabular-nums"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                    <span className="font-body text-body-sm">{"الاستعجال والموعد"}</span>
                    <input
                      type="number"
                      defaultValue="20"
                      className="w-20 rounded border-light-outline-variant text-center tabular-nums"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs border-b border-light-outline-variant">
                    <span className="font-body text-body-sm">{"مخاطر عدم التنفيذ"}</span>
                    <input
                      type="number"
                      defaultValue="15"
                      className="w-20 rounded border-light-outline-variant text-center tabular-nums"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs">
                    <span className="font-body text-body-sm">{"الجهد (معكوس من الحجم)"}</span>
                    <input
                      type="number"
                      defaultValue="15"
                      className="w-20 rounded border-light-outline-variant text-center tabular-nums"
                    />
                  </div>
                  <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-gutter-sm font-body text-body-sm">
                    {"مجموع الأوزان يجب أن يساوي 100%."}
                  </div>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">{"القوائم والاعتمادات"}</h2>
                  <label className="font-label text-label-md">{"الأنظمة المعتمدة"}</label>
                  <textarea
                    rows="2"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    defaultValue={"نظام شؤون الطلبة (Banner SIS)\nنظام الموارد البشرية (HRMS)"}
                  />
                  <label className="font-label text-label-md">{"محللو الأعمال"}</label>
                  <select className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm">
                    <option>{"سارة الفهد"}</option>
                    <option>{"محمد العتيبي"}</option>
                  </select>
                  <label className="font-label text-label-md">{"الأقسام المختصة ومسؤولوها"}</label>
                  <textarea
                    rows="2"
                    className="w-full rounded-md border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    defaultValue={"قسم البنية التحتية — م. ناصر الشمري\nقسم أمن المعلومات — م. حصة القحطاني"}
                  />
                  <button
                    type="button"
                    onClick={(event) => {
                      document.getElementById("settings-toast").classList.remove("hidden");
                    }}
                    className="w-full mt-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container"
                  >
                    {"حفظ الإعدادات"}
                  </button>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
