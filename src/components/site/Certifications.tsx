import { motion } from "motion/react";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { credentialKindLabel, credentials, education } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";

/** Only entries marked verified in the content JSON are rendered. */
export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Education and certifications">
      <motion.div
        variants={stagger(0, 0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-4 md:grid-cols-2"
      >
        {education.map((e) => (
          <motion.article key={e.title} variants={revealUp} className="glass-card p-5 sm:p-6">
            <p className="flex items-center gap-2 label-mono text-primary">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              {e.kind === "degree" ? "Degree" : "Training program"}
            </p>
            <h3 className="mt-3 font-display text-xl font-bold">{e.title}</h3>
            <p className="mt-1 text-muted-foreground">{e.institution}</p>
            <p className="mt-2 text-sm">
              {e.period}
              {e.grade && ` · ${e.grade}`}
            </p>
          </motion.article>
        ))}
        {credentials.map((c) => (
          <motion.article key={c.name} variants={revealUp} className="glass-card p-5 sm:p-6">
            <p className="flex items-center gap-2 label-mono text-primary">
              <Award className="h-4 w-4" aria-hidden="true" />
              {credentialKindLabel[c.kind]}
            </p>
            <h3 className="mt-3 font-display text-xl font-bold">{c.name}</h3>
            <p className="mt-1 text-muted-foreground">
              {c.issuer}
              {c.year && ` · ${c.year}`}
            </p>
            {c.credentialId && (
              <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
                ID: {c.credentialId}
              </p>
            )}
            {c.verifyUrl && (
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Verify credential <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
