import { motion } from "motion/react";
import { ArrowUpRight, Github, NotebookTabs } from "lucide-react";
import { Section } from "./Section";
import { SectionTransition } from "./SectionTransition";
import { inView, revealUp, stagger } from "@/lib/motion";
import { projects } from "@/mahi/portfolio";

const records = projects
  .filter((project) => project.tier === "archive" || project.tier === "supporting")
  .sort((a, b) => (a.tier === b.tier ? 0 : a.tier === "archive" ? -1 : 1))
  .map((project, index) => {
    const href = project.github || project.link || "";
    const isKaggle = href.includes("kaggle.com");
    return {
      number: String(index + 1).padStart(2, "0"),
      group: project.archiveGroup ?? project.category,
      title: project.title,
      description: project.description,
      tools: project.technologies,
      highlights: project.features,
      href,
      action: isKaggle ? "Open Kaggle" : "Open GitHub",
      icon: isKaggle ? NotebookTabs : Github,
    };
  });

export function TechnicalArchive() {
  return (
    <>
      <SectionTransition label="Technical records available" />
      <Section
        id="technical-archive"
        eyebrow="09 / Secondary research index"
        title="Technical archive"
        description="Additional analytical work across exploratory analysis, predictive modeling and recommendation systems."
        className="technical-archive-scene"
      >
        <motion.div
          variants={stagger(0.04, 0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="archive-index border-y border-border"
        >
          {records.map((record) => {
            const Icon = record.icon;
            return (
              <motion.article
                key={record.title}
                variants={revealUp}
                className="archive-record grid gap-4 border-b border-border py-5 md:grid-cols-[64px_minmax(0,1.35fr)_minmax(220px,.65fr)] md:items-start md:gap-8"
              >
                <span className="font-mono text-xs font-bold text-success">[{record.number}]</span>
                <div className="min-w-0">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[.14em] text-primary">
                    {record.group}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-bold uppercase sm:text-2xl">
                    {record.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {record.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] uppercase text-foreground">
                    {record.tools.map((tool) => (
                      <span key={tool}>• {tool}</span>
                    ))}
                  </div>
                </div>
                <div className="border-l border-border pl-5">
                  <p className="font-mono text-[8px] uppercase tracking-[.14em] text-muted-foreground">
                    <span className="hidden md:inline">Archive notes</span>
                  </p>
                  <ul className="mt-3 hidden space-y-1.5 text-xs leading-5 text-muted-foreground md:block">
                    {record.highlights.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                  <a
                    href={record.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[.12em] text-primary hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5" /> {record.action}{" "}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Section>
    </>
  );
}
