const experiences = [
  {
    company: "Wells Fargo",
    location: "Charlotte, NC",
    role: "Business Data Analyst",
    period: "Oct 2025 - Mar 2026",
    achievements: [
      "Reduced model validation cycle time by 15% by analyzing business and data requirements using SQL, Python, and Excel, ensuring validation workflows aligned with regulatory reporting and audit expectations.",
      "Led requirement gathering sessions with risk and compliance stakeholders to define data requirements documentation (BRDs, FRDs, user stories) improving clarity of validation processes and reducing rework in downstream analytics delivery.",
      "Built automated ETL pipelines and reporting workflows using SQL, Python, and VBA to support business reporting needs, reducing manual effort by 40% and improving turnaround for validation outputs.",
      "Structured analytical outputs into FRDs and audit-ready documentation using standardized templates, improving documentation quality and accelerating stakeholder approvals.",
      "Strengthened data quality by performing data validation, reconciliation, and exploratory data analysis using SQL and Python, ensuring business rules and regulatory requirements were consistently met.",
      "Delivered Business Intelligence dashboards in Power BI to track model risk KPIs and reporting metrics, enabling stakeholders to monitor performance and make informed business decisions.",
      "Identified process gaps and root causes of model discrepancies through SQL-driven analysis, reducing revalidation cycles by 20% and reducing reporting latency in validation workflows.",
      "Designed reusable reporting frameworks and SQL-based data models to support multiple business use cases, improving reporting consistency and enabling scalable analytics across risk functions.",
    ],
  },
  {
    company: "Hearst Television",
    location: "Charlotte, NC",
    role: "Data Analyst Intern - BI & Reporting",
    period: "May 2025 - Aug 2025",
    achievements: [
      "Delivered Business Intelligence dashboards in Power BI connected to OLAP systems to support business reporting of revenue and KPI metrics, improving visibility into media performance trends for leadership teams.",
      "Reduced manual reporting effort by 80% by automating recurring business reporting workflows using UiPath and Advanced Excel, improving turnaround time and consistency of operational reports.",
      "Identified revenue discrepancies through data analysis using SQL and Excel on weekly financial datasets, improving decision accuracy by 15% and supporting corrective actions in campaign performance tracking.",
      "Established unified reporting layers by integrating multi-source datasets using SQL-based ETL workflows, improving data availability and strengthening consistency across business reporting systems.",
      "Gathered reporting requirements from finance and operations stakeholders and translated them into BRDs and user stories, ensuring Business Intelligence solutions aligned with operational reporting needs.",
      "Improved dashboard usability and report performance by optimizing SQL queries and refining Power BI visualizations, reducing load time and enhancing experience for business users.",
    ],
  },
  {
    company: "University of North Carolina",
    location: "Charlotte, NC",
    role: "Product & Business Data Analyst",
    period: "Aug 2024 - Dec 2025",
    achievements: [
      "Designed NLP-based data workflows in Python to process over 1M unstructured records, enabling scalable business analysis on unstructured data and improving access to product insights for research and business teams.",
      "Data quality improved after applying feature engineering and preprocessing techniques in Python, strengthening model inputs and supporting more reliable analytics outcomes for product use cases.",
      "Increased decision accuracy by 18% by applying machine learning evaluation metrics (precision, recall, F1-score) to support data-driven model selection aligned with business requirements.",
      "Built Business Intelligence dashboards in Power BI and Tableau to support reporting of product KPIs and user engagement metrics, improving visibility into performance trends for stakeholders.",
      "Optimized Python-based data processing workflows to handle large-scale datasets efficiently, reducing processing delays and improving analytics throughput for business reporting use cases.",
      "Translated data analysis outputs into business insights and product recommendations, enabling cross-functional teams to align decisions with measurable data-driven findings.",
    ],
  },
  {
    company: "Ernst & Young",
    location: "Mumbai, India",
    role: "Business Analyst - Technology Risk & Reporting",
    period: "Jul 2022 - Dec 2023",
    achievements: [
      "Performed ITGC and ITAC control testing using SQL and Excel across large financial datasets, achieving 95% compliance and strengthening audit reliability for regulatory reporting.",
      "Built Business Intelligence dashboards in Power BI to support business reporting of control effectiveness and key risk indicators, improving visibility for stakeholders across audit and compliance teams.",
      "Reduced manual audit effort by 35% by automating control testing workflows using SQL-based data analysis and Excel, improving efficiency of recurring compliance processes.",
      "Strengthened data integrity by conducting reconciliation and validation across multiple financial systems using SQL and Excel, reducing reporting inconsistencies and improving audit accuracy.",
      "Converted audit findings and control gaps into BRDs and actionable business requirements, enabling remediation initiatives aligned with governance and compliance objectives.",
      "Partnered with audit, IT, and finance teams through cross-functional collaboration to gather requirements and deliver reporting solutions, ensuring alignment with regulatory standards and improving cross-functional execution.",
      "Established standardized reporting frameworks using Power BI and Excel to track control performance, enabling consistent business reporting across multiple business units.",
      "Improved audit cycle timelines by 20% by optimizing data extraction and reporting processes using SQL and automation techniques, accelerating delivery of audit insights to stakeholders.",
    ],
  },
];

export const ExperienceSection = () => (
  <section id="experience" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Professional Experience</h2>
        <p className="text-metal">Business Data Analyst with expertise in BI, SQL, and Reporting.</p>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="panel bolts card-3d perspective-1000">
            <div className="panel-header">
              <span className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
                <span className="font-heading text-lg text-foreground">{exp.role}</span>
                <span className="text-metal-dim hidden md:inline">|</span>
                <span className="text-primary">{exp.company}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="status-dot bg-primary text-primary" />
                <span className="text-primary font-mono text-xs">{exp.period}</span>
              </span>
            </div>
            <div className="p-5">
              <div className="text-xs font-mono text-metal-dim mb-4 uppercase tracking-widest">{exp.location}</div>
              <div className="space-y-3">
                {exp.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0 hover:bg-steel/20 transition-colors px-2 -mx-2 rounded">
                    <span className="text-primary mt-0.5">▸</span>
                    <span className="text-foreground/90 leading-relaxed text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
