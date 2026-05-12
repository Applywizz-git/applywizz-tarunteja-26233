import { HiOutlineBolt, HiOutlineCpuChip, HiOutlineCog6Tooth, HiOutlineWrenchScrewdriver } from "react-icons/hi2";

const modules = [
  {
    code: "EXP-01",
    Icon: HiOutlineBolt,
    title: "Business Intelligence",
    desc: "Power BI & Tableau dashboard development, DAX, and automated reporting workflows.",
    metrics: [["Impact", "Better Visibility"], ["Result", "80% Less Manual Effort"]],
  },
  {
    code: "EXP-02",
    Icon: HiOutlineCpuChip,
    title: "Data Engineering",
    desc: "ETL pipelines, SQL optimization, data warehousing, and snowflake integration.",
    metrics: [["Impact", "Streamlined Data"], ["Result", "40% Faster Delivery"]],
  },
  {
    code: "EXP-03",
    Icon: HiOutlineCog6Tooth,
    title: "Product Analytics",
    desc: "User engagement tracking, cohort analysis, and data-driven product insights.",
    metrics: [["Impact", "Better Decisions"], ["Result", "18% More Accuracy"]],
  },
  {
    code: "EXP-04",
    Icon: HiOutlineWrenchScrewdriver,
    title: "Risk & Compliance",
    desc: "ITGC/ITAC control testing, SOX compliance, and regulatory reporting analytics.",
    metrics: [["Impact", "High Compliance"], ["Result", "95% Audit Reliability"]],
  },
];

export const SystemsSection = () => (
  <section id="systems" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Expertise</h2>
        <p className="text-metal max-w-2xl">Engineering capabilities and technical specializations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 perspective-1000">
        {modules.map(({ code, Icon, title, desc, metrics }) => (
          <div key={code} className="panel bolts group card-3d hover:border-primary">
            <div className="panel-header">
              <span>{code}</span>
              <span className="flex items-center gap-2 text-primary"><span className="status-dot bg-primary text-primary" />Verified</span>
            </div>
            <div className="p-5 flex gap-4">
              <div className="w-12 h-12 shrink-0 border border-border bg-steel/40 flex items-center justify-center text-primary group-hover:border-primary group-hover:glow-amber transition-all icon-3d">
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-xl uppercase tracking-wider text-foreground">{title}</h3>
                <p className="text-sm text-metal mt-1 leading-relaxed">{desc}</p>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {metrics.map(([k, v]) => (
                    <div key={k} className="flex justify-between border border-border bg-steel/30 px-2 py-1 font-mono text-[11px]">
                      <span className="text-metal-dim uppercase">{k}</span>
                      <span className="text-primary">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
