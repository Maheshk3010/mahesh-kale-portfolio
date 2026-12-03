import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { mainProjects } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";
import { StatusBadge } from "./StatusBadge";

const steps = [
  ["Source data", "Collect the extracts or exports and record where each one came from and when."],
  ["Cleaning", "Fix types, formats, duplicates and blanks so the fields are consistent."],
  [
    "Validation",
    "Check row counts, required fields, ranges and business rules, and flag records that fail.",
  ],
  [
    "Reconciliation",
    "Match totals and keys between source, transformed and reported data. Mismatches go on an exception list.",
  ],
  [
    "KPI calculation",
    "Calculate each KPI from one written definition, e.g. target vs actual, achievement % or SLA/TAT.",
  ],
  ["Reporting", "Publish daily, weekly and monthly MIS views in Excel or Power BI."],
  [
    "Management review",
    "Show variances and open exceptions so managers can decide what to follow up.",
  ],
] as const;

export function MisWorkflow() {
  const misProject = mainProjects.find((p) => p.slug === "mis-reporting-automation");
  const output = misProject?.evidence.screenshots ?? [];

  return (
    <Section
      id="mis"
      eyebrow="MIS & Analytics"
      title="How I build MIS reports"
      description="The workflow I follow for recurring MIS reporting. This describes a method, not a live connection to any company's systems."
    >
      <motion.ol
        variants={stagger(0, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"
      >
        {steps.map(([title, detail], i) => (
          <motion.li key={title} variants={revealUp} className="relative bg-background p-5">
            <span className="label-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
          </motion.li>
        ))}
      </motion.ol>

      {misProject && (
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="glass-card mt-8 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="label-mono text-muted-foreground">Project output</p>
              <h3 className="mt-2 font-display text-xl font-bold">{misProject.title}</h3>
            </div>
            <StatusBadge status={misProject.status} />
          </div>
          {output.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {output.map((shot) => (
                <figure key={shot.src} className="border border-border">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-border p-3 text-sm text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <p className="mt-4 leading-7 text-muted-foreground">
              Report screenshots will appear here when this project is finished. No sample or
              synthetic output is shown in the meantime.
            </p>
          )}
          {misProject.github && (
            <a
              href={misProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <Github className="h-4 w-4" /> Follow progress on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </motion.div>
      )}
    </Section>
  );
}
