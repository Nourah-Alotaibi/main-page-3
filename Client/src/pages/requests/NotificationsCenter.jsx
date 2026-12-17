import RequestMenu from "../../RequestMenu.jsx";

import { useState } from "react";
export default function NotificationsCenterPage() {
  const [read, setRead] = useState(false);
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
              <span className="font-title text-title-md text-light-on-surface">
                {"الإشعارات"}
              </span>
            </div>
            <a
              href="MyRequests.html"
              className="font-label text-label-md text-light-primary hover:underline"
            >
              {"العودة إلى طلباتي"}
            </a>
          </header>
          <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-lg py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary">
                {"تبويب 2: طلباتي والمتابعة"}
              </span>
              <span className="text-light-on-surface-variant">
                {"الشاشة 4 من 4 في التبويب"}
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <a
                href="RequesterActions.html"
                className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
              >
                {"→ السابق: لوحة الإجراء حسب الحالة"}
              </a>
              <a
                href="DeptApproval.html"
                className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary hover:opacity-90"
              >
                {"التبويب التالي: اعتماد المدير ←"}
              </a>
            </div>
          </div>
          <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                {"الإشعارات"}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {
                  "كل إشعار يظهر في جرس البوابة ويُرسل بالبريد الإلكتروني؛ الضغط عليه يفتح الطلب مباشرة."
                }
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <section className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {"متى يُرسل الإشعار؟"}
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                        <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                          {"الحدث"}
                        </th>
                        <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant text-start">
                          {"يُرسل إلى"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"تقديم الطلب"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"المدير (أو مكتب المشاريع لصاحب الصلاحية)"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"اعتماد / إعادة / رفض المدير"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب، ومكتب المشاريع عند الاعتماد"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"طلب معلومات أو رسالة جديدة"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"الطرف الآخر"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"تعيين محلل أعمال"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"المحلل ومقدم الطلب"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"وثيقة المتطلبات جاهزة"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"اعتماد أو تعديل الوثيقة"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"المحلل ومكتب المشاريع"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"إحالة لقسم مختص"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مسؤول القسم المختص"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"رد القسم المختص"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مكتب المشاريع"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"إرسال لاعتماد مدير الرقمنة"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مدير إدارة خدمات الرقمنة"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"تحديد طريقة التنفيذ / بدء التنفيذ"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"التسليم"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"قبل انتهاء مهلة التسليم بيوم"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"تجاوز مهلة أي مرحلة"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"صاحب المرحلة ومكتب المشاريع"}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-gutter-sm px-gutter-md font-title text-title-md">
                          {"الإغلاق (مكتمل، مرفوض، ملغى، تحوّل)"}
                        </td>
                        <td className="py-gutter-sm px-gutter-md font-body text-body-sm">
                          {"مقدم الطلب"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <aside className="lg:col-span-1 flex flex-col gap-gutter-lg">
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h2 className="font-title text-title-lg text-light-on-surface">
                      {"قائمة الجرس"}
                    </h2>
                    <button
                      type="button"
                      onClick={(event) => {
                        setRead(true);
                      }}
                      className="font-label text-label-sm text-light-primary underline"
                    >
                      {"تعليم الكل كمقروء"}
                    </button>
                  </div>
                  <a
                    href="RequestDetail.html"
                    className="bg-light-surface-container-low rounded-md p-gutter-sm flex flex-col gap-gutter-xs hover:bg-light-surface-container"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-title text-title-md text-light-on-surface">
                        {"أُعيد طلبك "}
                        <span className="font-mono text-mono-sm" dir="ltr">
                          {"PRJ-2026-0044"}
                        </span>
                        {" للتعديل"}
                      </span>
                      <span
                        className={
                          "unread-dot w-2 h-2 rounded-full bg-amber-gold shrink-0" +
                          (read ? " hidden" : "")
                        }
                      />
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"منذ ساعة"}
                    </span>
                  </a>
                  <a
                    href="RequestDetail.html"
                    className="bg-light-surface-container-low rounded-md p-gutter-sm flex flex-col gap-gutter-xs hover:bg-light-surface-container"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-title text-title-md text-light-on-surface">
                        {"مكتب المشاريع يطلب معلومات عن "}
                        <span className="font-mono text-mono-sm" dir="ltr">
                          {"PRJ-2026-0040"}
                        </span>
                      </span>
                      <span
                        className={
                          "unread-dot w-2 h-2 rounded-full bg-amber-gold shrink-0" +
                          (read ? " hidden" : "")
                        }
                      />
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"أمس"}
                    </span>
                  </a>
                  <a
                    href="RequestDetail.html"
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-col gap-gutter-xs hover:bg-light-surface-container-low"
                  >
                    <span className="font-title text-title-md text-light-on-surface">
                      {"وثيقة المتطلبات لطلب "}
                      <span className="font-mono text-mono-sm" dir="ltr">
                        {"PRJ-2026-0038"}
                      </span>
                      {" جاهزة لاعتمادك"}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"منذ يومين"}
                    </span>
                  </a>
                  <a
                    href="RequestDetail.html"
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex flex-col gap-gutter-xs hover:bg-light-surface-container-low"
                  >
                    <span className="font-title text-title-md text-light-on-surface">
                      {"اكتمل طلبك "}
                      <span className="font-mono text-mono-sm" dir="ltr">
                        {"PRJ-2026-0019"}
                      </span>
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"الأسبوع الماضي"}
                    </span>
                  </a>
                  <a
                    href="MyRequests.html"
                    className="text-center font-label text-label-md text-light-primary underline pt-gutter-xs"
                  >
                    {"عرض كل طلباتي"}
                  </a>
                </section>
                <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm text-center font-title text-title-md">
                    {"جامعة عبدالله السالم • طلبات الأنظمة والمشاريع"}
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {"الموضوع: "}
                      <span className="font-mono text-mono-sm" dir="ltr">
                        {"PRJ-2026-0044"}
                      </span>
                      {" — أُعيد الطلب للتعديل"}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface">
                      {"مرحباً د. نورة السالم،"}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface">
                      {"أعاد د. خالد المطيري طلبك رقم "}
                      <span className="font-mono text-mono-sm" dir="ltr">
                        {"PRJ-2026-0044"}
                      </span>
                      {" للتعديل."}
                    </p>
                    <div className="bg-light-surface-container-low rounded p-gutter-sm font-body text-body-sm text-light-on-surface">
                      {
                        "يرجى توضيح عدد الطلبة المستفيدين وإرفاق نموذج التقرير الحالي."
                      }
                    </div>
                    <a
                      href="RequestDetail.html"
                      className="self-end px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      {"فتح الطلب"}
                    </a>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {
                        "رسالة آلية، لا ترد عليها. للتواصل استخدم المراسلات داخل الطلب."
                      }
                    </span>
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
