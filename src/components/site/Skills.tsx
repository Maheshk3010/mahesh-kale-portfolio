import { motion } from "motion/react";
import { projects } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";

const groups = [
  {
    name: "SQL",
    match: ["SQL", "MySQL"],
    items: ["Joins", "CTEs", "Window functions", "Group by & aggregations", "Subqueries"],
  },
  {
    name: "Power BI",
    match: ["Power BI", "DAX", "Power Query"],
    items: ["DAX measures", "Power Query", "Data modelling", "KPI dashboards", "Drill-through"],
  },
  {
    name: "Advanced Excel",
    match: ["Advanced Excel"],
    items: [
      "Pivot tables",
      "XLOOKUP / INDEX-MATCH",
      "SUMIFS / COUNTIFS",
      "MIS reports",
      "Data validation",
    ],
  },
  {
    name: "Python",
    match: ["Python", "Pandas", "NumPy"],
    items: ["Pandas", "NumPy", "Data cleaning", "EDA", "Automation scripts"],
  },
];

export function Skills() {
  const completed = projects.filter((p) => p.status === "completed");
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Core tools"
      description="The four tools I use most, and the completed projects that use each one."
    >
      <motion.div
        variants={stagger(0, 0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {groups.map((g) => {
          const usedIn = completed.filter((p) => p.tools.some((t) => g.match.includes(t)));
          return (
            <motion.div key={g.name} variants={revealUp} className="glass-card flex flex-col p-5">
              <h3 className="font-display text-xl font-bold">{g.name}</h3>
              <ul className="mt-4 grid gap-2 text-sm">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary" aria-hidden="true">
                      ›
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {usedIn.length > 0 && (
                <div className="mt-5 border-t border-border pt-4">
                  <p className="label-mono text-muted-foreground">Used in</p>
                  <ul className="mt-2 grid gap-1 text-sm">
                    {usedIn.map((p) => (
                      <li key={p.slug}>
                        <a href={`#${p.slug}`} className="text-primary hover:underline">
                          {p.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
