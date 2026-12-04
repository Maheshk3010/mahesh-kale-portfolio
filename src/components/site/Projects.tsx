import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "./Section";
import { ProjectWorkflow } from "./ProjectWorkflow";
import { projects } from "@/mahi/portfolio";
import type { Project } from "@/mahi/types";
import { inView, revealLeft, revealScale, revealUp, stagger } from "@/lib/motion";

export function Projects() {
  const featured = projects.filter((project) => project.tier === "featured");
  return (
    <Section
      id="projects"
      eyebrow="05 / Investigation archive"
      title="Case files"
      description="Business-focused analytical records across sales intelligence, SQL & ETL, MIS operations, customer retention and predictive analytics."
      className="casefiles-scene"
    >
      <div className="space-y-10 md:space-y-16 lg:space-y-24">
        {featured.map((project, index) => (
          <ProjectCase key={project.title} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCase({ project, reverse }: { project: Project; reverse: boolean }) {
  const [open, setOpen] = useState(false);
  const detailsId = `case-${project.number}-details`;
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      variants={stagger(0.04, 0.08)}
      className="project-case scroll-mt-20 border-t border-border pt-5"
    >
      <div className="grid gap-6 lg:gap-10 lg:grid-cols-[.82fr_1.18fr]">
        <motion.div variants={revealLeft} className={reverse ? "lg:order-2" : ""}>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em]">
            <span className="text-primary">Case {project.number}</span>
            <span className="text-muted-foreground">{project.category}</span>
          </div>
          <h3 className="mt-4 max-w-xl font-display text-3xl font-bold uppercase leading-[.98] sm:text-4xl lg:mt-7 lg:text-5xl">
            {project.title}
          </h3>
          <div className="mt-5 border-y border-border lg:mt-7">
            <ProjectField label="Business problem" value={project.problem} />
          </div>
          <div className="mt-5 lg:mt-6">
            <p className="font-mono text-[8px] uppercase tracking-[.14em] text-primary">
              Tech stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tool) => (
                <span key={tool} className="control-tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          {project.github && (
            <div className="mt-6 lg:mt-7">
              <Button asChild size="lg">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github /> View GitHub <ArrowUpRight />
                </a>
              </Button>
            </div>
          )}
        </motion.div>
        <motion.div variants={revealScale} className={reverse ? "lg:order-1" : ""}>
          <div className="case-workflow border-x border-t border-border bg-surface px-5 py-4">
            <p className="font-mono text-[8px] uppercase tracking-[.14em] text-primary">
              Analytical workflow
            </p>
          </div>
          <ProjectWorkflow project={project} compact />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="flex w-full items-center justify-between border-x border-b border-border bg-surface px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-primary lg:hidden"
          >
            {open ? "Hide case details" : "View case details"}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          <div
            id={detailsId}
            className={`${open ? "grid" : "hidden"} border-x border-b border-border sm:grid-cols-2 lg:grid`}
          >
            {project.solution && (
              <ProjectField label="Analytical approach" value={project.solution} compact />
            )}
            <ProjectField label="Output" value={project.output || project.description} compact />
            <div className="border-t border-border p-5 sm:col-span-2">
              <p className="font-mono text-[8px] uppercase tracking-[.14em] text-primary">
                Key analysis areas
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] font-bold uppercase text-foreground">
                {(project.keyFindings.length ? project.keyFindings : project.features).map(
                  (item) => (
                    <li key={item}>
                      <span className="mr-1.5 text-success">+</span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

function ProjectField({
  label,
  value,
  compact = false,
}: {
  label: string;
  value: string | string[];
  compact?: boolean;
}) {
  return (
    <motion.div variants={revealUp} className={compact ? "border-t border-border p-5" : "py-4"}>
      <p className="font-mono text-[8px] uppercase tracking-[.14em] text-primary">{label}</p>
      <p className="mt-2 text-sm leading-6 text-foreground/85">{value}</p>
    </motion.div>
  );
}
