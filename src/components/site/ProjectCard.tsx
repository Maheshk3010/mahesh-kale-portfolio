import { shotSrcSet } from "@/lib/img";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import type { Project } from "@/content";
import { revealUp } from "@/lib/motion";
import { StatusBadge } from "./StatusBadge";

/** Short project card for the home page; the full case study lives on /projects/<slug>. */
export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const shot = project.evidence.screenshots[0];
  const keyFinding = project.findings[0];
  return (
    <motion.article
      id={project.slug}
      variants={revealUp}
      className={`glass-card group flex scroll-mt-20 flex-col overflow-hidden transition-colors hover:border-primary/60 ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_.95fr]" : ""}`}
      aria-labelledby={`${project.slug}-card-title`}
    >
      {shot && (
        <div
          className={`overflow-hidden border-b border-border bg-white ${featured ? "lg:order-2 lg:border-b-0 lg:border-l" : ""}`}
        >
          <img
            src={shot.src}
            srcSet={shotSrcSet(shot.src)}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={shot.alt}
            loading="lazy"
            decoding="async"
            className={`w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${featured ? "h-64 lg:h-full lg:max-h-[30rem]" : "h-64"}`}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="label-mono text-muted-foreground">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3
          id={`${project.slug}-card-title`}
          className="mt-3 font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl"
        >
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-muted-foreground">{project.summary}</p>
        {keyFinding && (
          <div className="mt-5 border-l-2 border-primary bg-panel p-4">
            <p className="label-mono text-primary">Key finding</p>
            <p className="mt-2 text-sm leading-6">{keyFinding}</p>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="flex-1" />
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
          >
            Read the case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">: {project.title}</span>
          </Link>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              <span className="sr-only"> repository for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
