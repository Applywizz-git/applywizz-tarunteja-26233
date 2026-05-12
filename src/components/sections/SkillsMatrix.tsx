import { HiOutlineBolt, HiOutlineCpuChip, HiOutlineCog6Tooth, HiOutlineWrenchScrewdriver, HiOutlineCommandLine, HiOutlineAdjustmentsHorizontal, HiOutlineShieldCheck, HiOutlineDocumentText } from "react-icons/hi2";

const matrix = [
  {
    group: "Data Analysis & Querying",
    Icon: HiOutlineAdjustmentsHorizontal,
    items: [
      "Exploratory Data Analysis (EDA)",
      "Statistical Analysis",
      "Ad-hoc Analysis",
      "Data Integrity",
      "Machine Learning Evaluation Metrics (Precision, Recall, F1-score)",
      "NLP / Unstructured Data Processing",
    ],
  },
  {
    group: "Business Intelligence & Visualization",
    Icon: HiOutlineBolt,
    items: [
      "Power BI",
      "Tableau",
      "Dashboard Development",
      "KPI Tracking",
      "Data Visualization",
      "Data Storytelling",
      "DAX",
      "Power Query",
    ],
  },
  {
    group: "Data Engineering & Analytics Layer",
    Icon: HiOutlineCpuChip,
    items: [
      "ETL Pipelines",
      "Data Warehousing",
      "Data Modeling (Star Schema, Dimensional Modeling)",
      "Snowflake",
      "Alteryx",
      "Data Transformation",
    ],
  },
  {
    group: "Business Analysis & Product Analytics",
    Icon: HiOutlineDocumentText,
    items: [
      "Requirements Gathering",
      "Data Requirements Documentation",
      "BRD",
      "FRD",
      "User Stories",
      "Gap Analysis",
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Business Process Improvement",
      "Product Metrics",
      "Business KPIs",
    ],
  },
  {
    group: "Modern Data & Analytics Practices",
    Icon: HiOutlineShieldCheck,
    items: [
      "Data Pipeline Automation",
      "Data Quality Checks",
      "Data Governance Frameworks",
      "Data Lineage",
      "Data Observability (Great Expectations - Exposure)",
      "Data Integration",
    ],
  },
  {
    group: "Reporting & Operations Analytics",
    Icon: HiOutlineCog6Tooth,
    items: [
      "Root Cause Analysis",
      "Process Optimization",
      "Reporting Automation",
      "Operational Analytics",
      "Performance Metrics",
    ],
  },
  {
    group: "Automation & Tools",
    Icon: HiOutlineCommandLine,
    items: [
      "Advanced Excel",
      "VBA",
      "UiPath",
      "Jupyter Notebook",
      "Git",
    ],
  },
  {
    group: "Data Platforms & Reporting Systems",
    Icon: HiOutlineCpuChip,
    items: [
      "OLAP Systems",
      "Data Pipelines",
      "Analytics Workflows",
      "Reporting Layers",
    ],
  },
  {
    group: "Methodologies & Delivery",
    Icon: HiOutlineWrenchScrewdriver,
    items: [
      "Agile",
      "Scrum",
      "JIRA",
      "SDLC",
    ],
  },
  {
    group: "Risk & Compliance Analytics",
    Icon: HiOutlineShieldCheck,
    items: [
      "SOX",
      "ITGC",
      "ITAC",
      "Risk Analysis",
    ],
  },
];

export const SkillsMatrix = () => (
  <section id="skills" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Technical Skills</h2>
        <p className="text-metal">Engineering domains, tools, and professional standards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 perspective-1000">
        {matrix.map((m) => (
          <div key={m.group} className="panel bolts card-3d hover:border-primary">
            <div className="panel-header">
              <span className="flex items-center gap-2">
                <m.Icon size={16} className="text-primary" />
                {m.group}
              </span>
              <span className="text-primary">●</span>
            </div>
            <div className="p-3 flex flex-wrap gap-1.5">
              {m.items.map((s) => (
                <div
                  key={s}
                  className="group relative border border-border bg-steel/30 px-2.5 py-1.5 font-mono text-[11px] text-foreground/85 uppercase tracking-wider
                             hover:border-primary hover:text-primary hover:bg-primary/10 transition-all cursor-default hover:-translate-y-0.5"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
