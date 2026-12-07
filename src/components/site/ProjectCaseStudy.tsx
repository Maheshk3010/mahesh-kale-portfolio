import { shotSrcSet } from "@/lib/img";
import { motion } from "motion/react";
import { ArrowUpRight, Github, ImageOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { StatusBadge } from "./StatusBadge";

/**
 * Reusable case-study layout:
 * Business problem → Objective → Dataset → Tools → Implementation → Findings → Results → Limitations → GitHub,
 * plus an evidence panel for real screenshots, SQL samples and validation notes.
 * Empty fields are not rendered. Nothing here generates sample output.
 */
export function ProjectCaseStudy({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h1" | "h3";
}) {
  const Heading = headingLevel;
  const textFields: [string, string][] = [
    ["Business problem", project.problem],
    ["Objective", project.objective],
  ];
  const listFields: [string, string[]][] = [
    ["Implementation", project.implementation],
    ["Findings", project.findings],
    ["Results", project.results],
    ["Limitations", project.limitations],
  ];
  const { screenshots, sqlSample, validationNotes } = project.evidence;
  const hasEvidence = screenshots.length > 0 || Boolean(sqlSample) || Boolean(validationNotes);

  return (
    <motion.article
      id={project.slug}
      variants={stagger(0, 0.06)}
      // On its own page the case study is the main content: show it at once instead of waiting for the script.
      initial={headingLevel === "h1" ? false : "hidden"}
      whileInView="visible"
      viewport={inView}
      className="glass-card scroll-mt-20 p-5 sm:p-8"
      aria-labelledby={`${project.slug}-title`}
    >
      <motion.header
        variants={revealUp}
        className="flex flex-wrap items-start justify-between gap-3"
      >
        <div className="min-w-0 max-w-3xl">
          <p className="label-mono text-muted-foreground">{project.category}</p>
          <Heading
            id={`${project.slug}-title`}
            className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-3xl"
          >
            {project.title}
          </Heading>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{project.summary}</p>
        </div>
        <StatusBadge status={project.status} />
      </motion.header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <motion.dl variants={revealUp} className="grid content-start gap-6">
          {textFields
            .filter(([, v]) => v)
            .map(([label, value]) => (
              <div key={label}>
                <dt className="label-mono text-primary">{label}</dt>
                <dd className="mt-2 leading-7">{value}</dd>
              </div>
            ))}
          {(project.dataset || project.datasetSource) && (
            <div>
              <dt className="label-mono text-primary">Dataset</dt>
              <dd className="mt-2 leading-7">
                {project.dataset}
                {project.datasetSource && (
                  <>
                    {" "}
                    <a
                      href={project.datasetSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-4"
                    >
                      Source
                    </a>
                  </>
                )}
              </dd>
            </div>
          )}
          {project.tools.length > 0 && (
            <div>
              <dt className="label-mono text-primary">Tools</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          )}
          {listFields
            .filter(([, v]) => v.length > 0)
            .map(([label, items]) => (
              <div key={label}>
                <dt className="label-mono text-primary">{label}</dt>
                <dd>
                  <ul className="mt-2 grid gap-1.5 leading-7">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-3 h-1 w-1 shrink-0 bg-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
        </motion.dl>

        <motion.div variants={revealUp} className="min-w-0">
          <p className="label-mono text-primary">Evidence</p>
          {hasEvidence ? (
            <div className="mt-3 grid gap-4">
              {screenshots.map((shot) => (
                <figure key={shot.src} className="border border-border bg-background">
                  <img
                    src={shot.src}
                    srcSet={shotSrcSet(shot.src)}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-border p-3 text-sm text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
              {sqlSample && (
                <pre className="max-h-80 overflow-auto border border-border bg-background p-4 font-mono text-[0.8125rem] leading-6">
                  <code>{sqlSample}</code>
                </pre>
              )}
              {validationNotes && (
                <div className="border-l-2 border-success bg-panel p-4">
                  <p className="label-mono text-success">Data validation notes</p>
                  <p className="mt-2 text-sm leading-6">{validationNotes}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-3 border border-dashed border-border-strong p-5 text-sm leading-6 text-muted-foreground">
              <ImageOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>
                {project.status === "planned"
                  ? "Work has not started yet."
                  : project.evidenceStatus === "pending-upload"
                    ? "Project files, screenshots and results are being prepared for publication on GitHub."
                    : "Screenshots are not published on this page yet. The notebooks and code are on GitHub."}
              </p>
            </div>
          )}
          {project.github && (
            <Button asChild className="mt-5">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github /> View on GitHub <ArrowUpRight />
              </a>
            </Button>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
