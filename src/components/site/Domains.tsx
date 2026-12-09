import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";
import { domains } from "@/content/sections";

export function Domains() {
  return (
    <Section
      id="domains"
      eyebrow="Domains"
      title="Business areas I have worked through in projects"
      description="Each area is backed by a finished project on public or synthetic data. These are practice projects, not work for these industries."
    >
      <motion.div
        variants={stagger(0, 0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {domains.map((d) => (
          <motion.article key={d.name} variants={revealUp} className="glass-card p-4 sm:p-5">
            <h3 className="font-display text-lg font-bold">{d.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d.note}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Terms used in ${d.name}`}>
              {d.terms.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
            <p className="label-mono mt-4 text-muted-foreground">
              {d.projects.length > 1 ? "Projects" : "Project"}
            </p>
            <ul className="mt-2 space-y-1">
              {d.projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
