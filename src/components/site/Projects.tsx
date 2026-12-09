import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { mainProjects, supportingProjects } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";
import { StatusBadge } from "./StatusBadge";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Analytics and reporting projects"
      description="Five end-to-end projects. Each card shows one finding; the full case study has the data, method, checks, charts and limitations."
    >
      <motion.div
        variants={stagger(0, 0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-6 lg:grid-cols-2"
      >
        {mainProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} featured={i === 0} />
        ))}
      </motion.div>

      {supportingProjects.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold tracking-tight">Supporting projects</h3>
          <p className="mt-2 text-muted-foreground">
            A Power BI report, exploratory Python notebooks and machine-learning work.
          </p>
          <motion.ul
            variants={stagger(0, 0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            {supportingProjects.map((p) => (
              <motion.li
                key={p.slug}
                id={p.slug}
                variants={revealUp}
                className="glass-card flex scroll-mt-20 flex-col p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h4 className="min-w-0 font-display text-lg font-bold leading-snug">{p.title}</h4>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-1 label-mono text-muted-foreground">{p.category}</p>
                <p className="mt-3 leading-7 text-foreground/90">{p.summary}</p>
                {(p.evidence.screenshots[0] ||
                  p.findings.length > 0 ||
                  p.limitations.length > 0) && (
                  <details className="group mt-3 text-sm" open={p.evidence.screenshots.length > 0}>
                    <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-primary hover:underline">
                      {p.evidence.screenshots[0]
                        ? "Screenshot, findings and limitations"
                        : "Findings and limitations"}
                    </summary>
                    {p.evidence.screenshots[0] && (
                      <a
                        href={p.evidence.screenshots[0].src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 block overflow-hidden rounded-md border border-border"
                      >
                        <img
                          src={p.evidence.screenshots[0].src}
                          alt={p.evidence.screenshots[0].alt}
                          loading="lazy"
                          decoding="async"
                          width={1166}
                          height={655}
                          className="h-auto w-full"
                        />
                      </a>
                    )}
                    {p.findings.length > 0 && (
                      <div className="mt-4">
                        <p className="label-mono text-primary">Key findings</p>
                        <ul className="mt-2 grid gap-1.5 text-sm leading-6">
                          {p.findings.map((f) => (
                            <li key={f} className="flex gap-3">
                              <span
                                className="mt-2.5 h-1 w-1 shrink-0 bg-primary"
                                aria-hidden="true"
                              />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {p.limitations.length > 0 && (
                      <div className="mt-4">
                        <p className="label-mono text-muted-foreground">Limitations</p>
                        <ul className="mt-2 grid gap-1.5 leading-6 text-muted-foreground">
                          {p.limitations.map((l) => (
                            <li key={l}>– {l}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </details>
                )}
                <div className="flex-1" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-x-6">
                  {p.notebook && (
                    <a
                      href={p.notebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      Kaggle notebook
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      <Github className="h-4 w-4" /> GitHub repository
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )}
    </Section>
  );
}
