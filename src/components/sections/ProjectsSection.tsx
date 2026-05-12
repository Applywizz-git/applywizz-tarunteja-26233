import { motion } from "framer-motion";
import imgBi from "@/assets/project-bi.png";
import imgProduct from "@/assets/project-product.png";
import imgPipeline from "@/assets/project-pipeline.png";

const projects = [
  {
    code: "PRJ-01",
    image: imgBi,
    title: "Enterprise BI & KPI Analytics Platform",
    tags: ["Power BI", "SQL", "ETL", "DAX"],
    bullets: [
      "Built a centralized Business Intelligence platform using Power BI and SQL with ETL workflows to consolidate multi-department KPI data.",
      "Designed star schema-based data models and optimized SQL queries to support high-volume data processing, reducing dashboard refresh time by 30%.",
      "Delivered interactive Power BI dashboards using DAX, drill-through, and KPI tracking, enabling stakeholders to monitor operational performance.",
    ],
  },
  {
    code: "PRJ-02",
    image: imgProduct,
    title: "Product Analytics & Customer Insights Dashboard",
    tags: ["Tableau", "Python", "SQL", "Cohort Analysis"],
    bullets: [
      "Developed Tableau dashboards integrated with Python and SQL-based data analysis to track user behavior and engagement metrics.",
      "Performed cohort analysis and segmentation using SQL and Python on large datasets, identifying retention trends.",
      "Delivered business reporting through Tableau visualizations and analytical insights, supporting data-driven product decisions.",
    ],
  },
  {
    code: "PRJ-03",
    image: imgPipeline,
    title: "Automated Reporting & Data Pipeline System",
    tags: ["UiPath", "SQL", "Excel", "Automation"],
    bullets: [
      "Designed automated business reporting workflows using UiPath, SQL, and Advanced Excel, reducing manual reporting effort by 70%.",
      "Built ETL pipelines using SQL to integrate multi-source data into centralized reporting datasets, improving data accuracy.",
      "Enabled faster access to reporting insights by delivering dashboard-ready datasets and automated pipelines.",
    ],
  },
];

export const ProjectsSection = () => (
  <section id="projects" className="px-4 lg:px-8 py-16">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="section-heading">Projects</h2>
        <p className="text-metal">Engineered systems and technical implementations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 perspective-1000">
        {projects.map((p, i) => (
          <motion.div
            key={p.code}
            initial={{ opacity: 0, y: 20, rotateY: -5 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -10, rotateX: 5, rotateY: -3, scale: 1.02 }}
            className="panel bolts group card-3d hover:border-primary flex flex-col overflow-hidden"
          >
            <div className="panel-header">
              <span>{p.code}</span>
              <span className="text-primary flex items-center gap-1.5">
                <span className="status-dot bg-primary text-primary" />
                Project
              </span>
            </div>

            {/* project image */}
            <div className="relative h-44 border-b border-border overflow-hidden bg-steel/40">
              <img
                src={p.image}
                alt={p.title}
                width={1024}
                height={640}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent pointer-events-none" />
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-heading text-lg uppercase tracking-wider text-foreground">{p.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-metal flex-1">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-primary/40 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
