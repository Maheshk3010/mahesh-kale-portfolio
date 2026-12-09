import { motion } from "motion/react";
import { experience } from "@/content";
import { inView, revealUp } from "@/lib/motion";
import { Section } from "./Section";

/** Renders only entries marked verified in src/content/experience.json. */
export function Experience() {
  if (experience.length === 0) return null;
  return (
    <Section id="experience" eyebrow="Experience" title="Internships and independent work">
      <ol className="grid gap-6">
        {experience.map((exp) => (
          <motion.li
            key={`${exp.company}-${exp.role}`}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="glass-card p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold sm:text-2xl">{exp.role}</h3>
                <p className="mt-1 text-primary">{exp.company}</p>
              </div>
              <p className="text-sm text-muted-foreground">
                {exp.period}
                {exp.location && ` · ${exp.location}`}
              </p>
            </div>
            {exp.responsibilities.length > 0 && (
              <ul className="mt-5 grid gap-1.5 leading-7">
                {exp.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span className="mt-3 h-1 w-1 shrink-0 bg-primary" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            )}
            {exp.tools.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tools.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
