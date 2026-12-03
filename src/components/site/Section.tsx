import { motion } from "motion/react";
import type { ReactNode } from "react";
import { inView, revealUp } from "@/lib/motion";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative mx-auto w-full max-w-7xl scroll-mt-16 px-5 py-16 sm:px-8 md:py-24 ${className}`}
    >
      <motion.header
        variants={revealUp}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="mb-10 max-w-3xl md:mb-14"
      >
        {eyebrow && <p className="label-mono text-primary">{eyebrow}</p>}
        <h2
          id={headingId}
          className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
        )}
      </motion.header>
      {children}
    </section>
  );
}
