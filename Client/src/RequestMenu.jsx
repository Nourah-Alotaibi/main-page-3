const groups = [
  [
    "مقدم الطلب",
    [
      ["RequestsLanding", "تقديم طلب جديد"],
      ["MyRequests", "طلباتي"],
    ],
  ],
  ["المدير", [["DeptApproval", "اعتماد طلبات الموظفين"]]],
  [
    "مكتب المشاريع",
    [
      ["PMOTriage", "لوحة مكتب المشاريع"],
      ["DevelopmentBacklog", "قائمة التطوير"],
      ["ExternalTendering", "متابعة الطرح الخارجي"],
      ["ModuleSettings", "الإعدادات"],
    ],
  ],
  ["محلل الأعمال", [["RequirementsBRD", "جمع المتطلبات"]]],
  [
    "مدير خدمات الرقمنة",
    [["DigitalDirectorApprovals", "اعتمادات الشراء والطرح"]],
  ],
  ["القسم المختص", [["SectionReview", "طلبات الدراسة وإبداء الرأي"]]],
];
import { Fragment } from "react";
export default function RequestMenu({ active }) {
  return (
    <aside className="w-full lg:w-64 shrink-0 bg-light-primary text-light-on-primary p-gutter-md flex flex-col gap-gutter-md">
      <div className="bg-light-surface-container-lowest rounded-md px-gutter-md py-gutter-sm flex items-center justify-center">
        <img
          src="../assets/img/logo-r.png"
          alt="جامعة عبدالله السالم"
          className="h-10 w-auto object-contain"
        />
      </div>
      <nav
        aria-label="القائمة الرئيسية للوحدة"
        className="flex flex-col gap-gutter-sm"
      >
        <a
          href="../index.html"
          className="px-gutter-sm py-gutter-xs rounded text-light-primary-container hover:bg-light-on-primary-container font-label text-label-md"
        >
          الرئيسية
        </a>
        <div className="bg-light-on-primary-container rounded-md p-gutter-sm flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-amber-gold px-gutter-xs">
            طلبات الأنظمة والمشاريع
          </span>
          {groups.map(([heading, links]) => (
            <Fragment key={heading}>
              <span className="font-label text-label-sm text-light-primary-container px-gutter-xs pt-gutter-xs">
                {heading}
              </span>
              {links.map(([name, label]) => {
                const href = name + ".html";
                return (
                  <a
                    key={name}
                    href={href}
                    aria-current={active === href ? "page" : undefined}
                    className={
                      active === href
                        ? "px-gutter-sm py-gutter-xs rounded bg-amber-gold text-light-primary font-label text-label-md"
                        : "px-gutter-sm py-gutter-xs rounded text-light-on-primary hover:bg-light-primary font-label text-label-md"
                    }
                  >
                    {label}
                  </a>
                );
              })}
            </Fragment>
          ))}
        </div>
      </nav>
    </aside>
  );
}
