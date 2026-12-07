import { motion } from "motion/react";
import { education, profile } from "@/content";
import { inView, revealUp, stagger } from "@/lib/motion";
import { Section } from "./Section";

const method = ["Question", "Data", "Clean", "Validate", "Analyse", "Visualise", "Report"];

export function About() {
  const degree = education.find((e) => e.kind === "degree");
  return (
    <Section id="about" eyebrow="About" title="Analyst focused on reliable reporting">
      <motion.div
        variants={stagger(0, 0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="grid gap-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-14"
      >
        <motion.figure variants={revealUp} className="mx-auto w-full max-w-[320px] lg:mx-0">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/mahesh-kale-480.webp 480w, /images/mahesh-kale-800.webp 800w"
              sizes="(min-width: 1024px) 320px, 80vw"
            />
            <img
              src="/images/mahesh-kale-480.jpg"
              srcSet="/images/mahesh-kale-480.jpg 480w, /images/mahesh-kale-800.jpg 800w"
              sizes="(min-width: 1024px) 320px, 80vw"
              alt={`Portrait of ${profile.displayName}`}
              width={480}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full border border-border object-cover"
            />
          </picture>
        </motion.figure>

        <div className="min-w-0">
          <motion.p variants={revealUp} className="max-w-2xl text-lg leading-8 text-foreground/90">
            {profile.summary}
          </motion.p>
          <motion.dl
            variants={revealUp}
            className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2"
          >
            <div className="bg-background p-4">
              <dt className="label-mono text-muted-foreground">Location</dt>
              <dd className="mt-2">{profile.location}</dd>
            </div>
            <div className="bg-background p-4">
              <dt className="label-mono text-muted-foreground">Availability</dt>
              <dd className="mt-2">{profile.availability}</dd>
            </div>
            {profile.currently && (
              <div className="bg-background p-4 sm:col-span-2">
                <dt className="label-mono text-muted-foreground">Currently</dt>
                <dd className="mt-2">{profile.currently}</dd>
              </div>
            )}
            {degree && (
              <div className="bg-background p-4 sm:col-span-2">
                <dt className="label-mono text-muted-foreground">Education</dt>
                <dd className="mt-2">
                  {degree.title} — {degree.institution} ({degree.period})
                </dd>
              </div>
            )}
          </motion.dl>

          <motion.div variants={revealUp} className="mt-8">
            <h3 className="label-mono text-muted-foreground">Focus areas</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <li key={area} className="tag">
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={revealUp} className="mt-8">
            <h3 className="label-mono text-muted-foreground">How I work</h3>
            <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
              {method.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="border border-border bg-panel px-2.5 py-1">{step}</span>
                  {i < method.length - 1 && (
                    <span className="text-primary" aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
